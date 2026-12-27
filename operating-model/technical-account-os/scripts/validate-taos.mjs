#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TAOS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SCHEMA_PATH = path.join(TAOS_ROOT, 'schemas', 'technical-account-plan.schema.json');
const TAP_SCHEMA = JSON.parse(readFileSync(SCHEMA_PATH, 'utf8'));

const REQUIRED_DOCS = [
  'README.md',
  'ASSET-RECONCILIATION-MAP.md',
  '01-discovery-and-qualification.md',
  '02-use-case-prioritization.md',
  '03-applied-ai-architecture-blueprint.md',
  '04-deployment-readiness-gate.md',
  '05-stakeholder-ownership-raci.md',
  '06-adoption-metrics-and-expansion.md',
  'schemas/technical-account-plan.schema.json',
  'examples/synthetic-energy-tap.json'
];

export function validateAgainstSchema(value, schema, at = '$') {
  const errors = [];
  if ('const' in schema && value !== schema.const) {
    errors.push(`${at}: expected const ${JSON.stringify(schema.const)}, got ${JSON.stringify(value)}`);
    return errors;
  }
  if (schema.type) {
    const allowed = Array.isArray(schema.type) ? schema.type : [schema.type];
    const actual = value === null ? 'null' : Array.isArray(value) ? 'array' : typeof value;
    const isInt = typeof value === 'number' && Number.isInteger(value);
    const matches = allowed.some((t) => {
      if (t === 'integer') return isInt;
      if (t === 'number') return typeof value === 'number' && Number.isFinite(value);
      return t === actual;
    });
    if (!matches) {
      errors.push(`${at}: expected ${allowed.join('|')}, got ${actual}`);
      return errors;
    }
  }
  if (Array.isArray(schema.enum) && !schema.enum.includes(value)) {
    errors.push(`${at}: value ${JSON.stringify(value)} not in enum [${schema.enum.join(', ')}]`);
  }
  if (typeof value === 'string' && typeof schema.minLength === 'number' && Array.from(value).length < schema.minLength) {
    errors.push(`${at}: string length must be >= ${schema.minLength} code points`);
  }
  if (typeof value === 'number') {
    if (typeof schema.minimum === 'number' && value < schema.minimum) {
      errors.push(`${at}: value ${value} < minimum ${schema.minimum}`);
    }
    if (typeof schema.maximum === 'number' && value > schema.maximum) {
      errors.push(`${at}: value ${value} > maximum ${schema.maximum}`);
    }
  }
  if (Array.isArray(value)) {
    if (typeof schema.minItems === 'number' && value.length < schema.minItems) {
      errors.push(`${at}: array length ${value.length} < minItems ${schema.minItems}`);
    }
    if (schema.items) {
      value.forEach((item, idx) => {
        errors.push(...validateAgainstSchema(item, schema.items, `${at}[${idx}]`));
      });
    }
  } else if (value && typeof value === 'object') {
    if (Array.isArray(schema.required)) {
      for (const req of schema.required) {
        if (!(req in value)) {
          errors.push(`${at}.${req}: missing required property`);
        }
      }
    }
    if (schema.additionalProperties === false && schema.properties) {
      for (const key of Object.keys(value)) {
        if (!(key in schema.properties)) {
          errors.push(`${at}.${key}: unexpected property`);
        }
      }
    }
    if (schema.properties) {
      for (const [key, subSchema] of Object.entries(schema.properties)) {
        if (key in value) {
          errors.push(...validateAgainstSchema(value[key], subSchema, `${at}.${key}`));
        }
      }
    }
  }
  return errors;
}

export function validateTap(tap) {
  const errors = validateAgainstSchema(tap, TAP_SCHEMA, '$');
  if (!tap || typeof tap !== 'object' || Array.isArray(tap)) return errors;

  // Semantic non-blank checks kept separate from Draft 2020-12 code-point minLength semantics
  for (const [label, val] of [
    ['$.accountId', tap.accountId],
    ['$.accountLabel', tap.accountLabel],
    ['$.owners.accountDirector', tap.owners?.accountDirector],
    ['$.owners.appliedAiArchitect', tap.owners?.appliedAiArchitect],
    ['$.owners.customerSponsor', tap.owners?.customerSponsor],
    ['$.owners.securityLead', tap.owners?.securityLead],
    ['$.owners.deliveryLead', tap.owners?.deliveryLead],
    ['$.expansionPlan.day30', tap.expansionPlan?.day30],
    ['$.expansionPlan.day60', tap.expansionPlan?.day60],
    ['$.expansionPlan.day90', tap.expansionPlan?.day90]
  ]) {
    if (typeof val === 'string' && val.trim().length === 0) {
      errors.push(`${label}: must not be blank`);
    }
  }

  if (!Array.isArray(tap.useCases)) return errors;

  const seenIds = new Set();
  for (const uc of tap.useCases) {
    if (!uc || typeof uc !== 'object') continue;
    for (const [label, val] of [
      [`${uc.id || 'useCase'}.id`, uc.id],
      [`${uc.id || 'useCase'}.title`, uc.title],
      [`${uc.id || 'useCase'}.humanApprovalGate`, uc.humanApprovalGate],
      [`${uc.id || 'useCase'}.killCriterion`, uc.killCriterion]
    ]) {
      if (typeof val === 'string' && val.trim().length === 0) {
        errors.push(`${label}: must not be blank`);
      }
    }
    if (uc.id && seenIds.has(uc.id)) {
      errors.push(`Duplicate useCase.id: ${uc.id}`);
    }
    if (uc.id) seenIds.add(uc.id);

    // Fail-closed programmatic production gates (subset of manual checklist; see 04-deployment-readiness-gate.md)
    if (uc.status === 'production') {
      if (tap.discovery?.apiGateStatus !== 'verified') {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_API_GATE (${tap.discovery?.apiGateStatus})`);
      }
      if (Array.isArray(tap.discovery?.dataQualityBlockers) && tap.discovery.dataQualityBlockers.length > 0) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_DATA_QUALITY_BLOCKERS (${tap.discovery.dataQualityBlockers.length})`);
      }
      if (Array.isArray(uc.openBlockingGates) && uc.openBlockingGates.length > 0) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_OPEN_GATES (${uc.openBlockingGates.join(', ')})`);
      }
      if (uc.evalBaselinePresent !== true) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_MISSING_EVAL_BASELINE`);
      }
      if (typeof uc.humanApprovalGate !== 'string' || uc.humanApprovalGate.trim().length < 5) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_MISSING_APPROVAL_GATE`);
      }
      if (typeof uc.rollbackOwner !== 'string' || uc.rollbackOwner.trim().length < 2) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_MISSING_ROLLBACK_OWNER`);
      }
    }
  }
  return errors;
}

export function validateMarkdownLinks(rootDir = TAOS_ROOT) {
  const errors = [];
  for (const file of REQUIRED_DOCS) {
    const full = path.join(rootDir, file);
    if (!existsSync(full)) {
      errors.push(`Missing required TAOS file: ${file}`);
      continue;
    }
    if (!file.endsWith('.md')) continue;
    const text = readFileSync(full, 'utf8');
    const linkMatches = text.matchAll(/\[[^\]]+\]\(([^)#]+)(?:#[^)]*)?\)/g);
    for (const m of linkMatches) {
      const target = m[1].trim();
      if (/^https?:\/\//i.test(target) || target.startsWith('mailto:')) continue;
      const resolved = path.resolve(path.dirname(full), target);
      if (!existsSync(resolved)) {
        errors.push(`Broken local link in ${file}: ${target}`);
      }
    }
  }
  return errors;
}

function main() {
  const tapPath = process.argv[2]
    ? path.resolve(process.argv[2])
    : path.join(TAOS_ROOT, 'examples', 'synthetic-energy-tap.json');
  const docErrors = validateMarkdownLinks(TAOS_ROOT);
  const tap = JSON.parse(readFileSync(tapPath, 'utf8'));
  const tapErrors = validateTap(tap);
  const all = [...docErrors, ...tapErrors];
  if (all.length > 0) {
    for (const e of all) console.error(`FAIL ${e}`);
    process.exit(1);
  }
  console.log(`PASS validate-taos: ${REQUIRED_DOCS.length} files, links clean, schema enforced, TAP ${tap.accountId} valid (${tap.useCases.length} use cases).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
