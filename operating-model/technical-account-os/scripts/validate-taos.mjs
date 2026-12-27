#!/usr/bin/env node
import { existsSync, readFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const TAOS_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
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

export function validateTap(tap) {
  const errors = [];
  if (!tap || typeof tap !== 'object') return ['TAP must be an object'];
  if (tap.schema !== 'taos.technical-account-plan.v1') errors.push('Invalid schema constant');
  for (const key of ['accountId', 'accountLabel', 'dataClassification', 'updatedAt', 'owners', 'discovery', 'useCases', 'expansionPlan']) {
    if (!(key in tap)) errors.push(`Missing required field: ${key}`);
  }
  if (!['synthetic', 'public', 'private'].includes(tap.dataClassification)) {
    errors.push(`Invalid dataClassification: ${tap.dataClassification}`);
  }
  for (const role of ['accountDirector', 'appliedAiArchitect', 'customerSponsor', 'securityLead', 'deliveryLead']) {
    if (!tap.owners?.[role] || typeof tap.owners[role] !== 'string' || !tap.owners[role].trim()) {
      errors.push(`Missing owner role: ${role}`);
    }
  }
  if (!['verified', 'open', 'blocked'].includes(tap.discovery?.apiGateStatus)) {
    errors.push(`Invalid discovery.apiGateStatus: ${tap.discovery?.apiGateStatus}`);
  }
  if (!Array.isArray(tap.useCases) || tap.useCases.length === 0) {
    errors.push('useCases must be a non-empty array');
    return errors;
  }
  const seenIds = new Set();
  for (const uc of tap.useCases) {
    if (!uc.id || seenIds.has(uc.id)) errors.push(`Duplicate or missing useCase.id: ${uc.id}`);
    seenIds.add(uc.id);
    if (typeof uc.priorityScore !== 'number' || uc.priorityScore < 0 || uc.priorityScore > 100) {
      errors.push(`${uc.id}: priorityScore must be in [0, 100]`);
    }
    if (!['discovery', 'pov', 'pilot', 'production', 'parked'].includes(uc.status)) {
      errors.push(`${uc.id}: invalid status ${uc.status}`);
    }
    if (!Array.isArray(uc.openBlockingGates)) {
      errors.push(`${uc.id}: openBlockingGates must be an array`);
    }
    if (!uc.killCriterion || String(uc.killCriterion).trim().length < 5) {
      errors.push(`${uc.id}: missing killCriterion`);
    }
    // Fail-closed Readiness Gate enforcement
    if (uc.status === 'production') {
      if (tap.discovery?.apiGateStatus !== 'verified') {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_API_GATE (${tap.discovery?.apiGateStatus})`);
      }
      if (Array.isArray(uc.openBlockingGates) && uc.openBlockingGates.length > 0) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_OPEN_GATES (${uc.openBlockingGates.join(', ')})`);
      }
      if (!uc.evalBaselinePresent) {
        errors.push(`${uc.id}: PRODUCTION_BLOCKED_MISSING_EVAL_BASELINE`);
      }
      if (!uc.rollbackOwner || !String(uc.rollbackOwner).trim()) {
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
  console.log(`PASS validate-taos: ${REQUIRED_DOCS.length} files, links clean, TAP ${tap.accountId} valid (${tap.useCases.length} use cases).`);
}

if (process.argv[1] && path.resolve(process.argv[1]) === fileURLToPath(import.meta.url)) {
  main();
}
