import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { validateMarkdownLinks, validateTap } from '../scripts/validate-taos.mjs';

const EXAMPLE_TAP = JSON.parse(
  readFileSync(new URL('../examples/synthetic-energy-tap.json', import.meta.url), 'utf8')
);

test('TAOS documentation set and local markdown links are complete', () => {
  assert.deepEqual(validateMarkdownLinks(), []);
});

test('synthetic energy TAP passes validation', () => {
  assert.deepEqual(validateTap(EXAMPLE_TAP), []);
});

test('readiness gate fails closed when promoting use case to production with open gates', () => {
  const invalid = structuredClone(EXAMPLE_TAP);
  invalid.useCases[0].status = 'production';
  const errors = validateTap(invalid);
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_API_GATE')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_OPEN_GATES')));
});

test('readiness gate fails closed when eval baseline or rollback owner is missing', () => {
  const invalid = structuredClone(EXAMPLE_TAP);
  invalid.discovery.apiGateStatus = 'verified';
  invalid.discovery.dataQualityBlockers = [];
  invalid.useCases[2].status = 'production';
  invalid.useCases[2].openBlockingGates = [];
  invalid.useCases[2].rollbackOwner = '';
  const errors = validateTap(invalid);
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_EVAL_BASELINE')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_ROLLBACK_OWNER')));
});

test('validator executes full JSON Schema and rejects all 5 malformed production bypass vectors', () => {
  const invalid = structuredClone(EXAMPLE_TAP);
  invalid.discovery.apiGateStatus = 'verified';
  // Vector 1: non-empty discovery.dataQualityBlockers remains set
  // Vector 2: missing humanApprovalGate
  delete invalid.useCases[0].humanApprovalGate;
  // Vector 3: string "false" instead of boolean evalBaselinePresent
  invalid.useCases[0].evalBaselinePresent = 'false';
  // Vector 4: numeric rollbackOwner
  invalid.useCases[0].rollbackOwner = 12345;
  // Vector 5: null expansionPlan
  invalid.expansionPlan = null;
  invalid.useCases[0].status = 'production';
  invalid.useCases[0].openBlockingGates = [];

  const errors = validateTap(invalid);
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_DATA_QUALITY_BLOCKERS')));
  assert.ok(errors.some((e) => e.includes('humanApprovalGate: missing required property')));
  assert.ok(errors.some((e) => e.includes('evalBaselinePresent: expected boolean, got string')));
  assert.ok(errors.some((e) => e.includes('rollbackOwner: expected string, got number')));
  assert.ok(errors.some((e) => e.includes('expansionPlan: expected object, got null')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_EVAL_BASELINE')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_APPROVAL_GATE')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_ROLLBACK_OWNER')));
});

test('validator measures Draft 2020-12 minLength in Unicode code points, not UTF-16 code units', () => {
  const singleCodePoint = structuredClone(EXAMPLE_TAP);
  singleCodePoint.useCases[0].id = '\u{1F600}'; // length 2 in UTF-16, 1 Unicode code point
  const errors = validateTap(singleCodePoint);
  assert.ok(errors.some((e) => e.includes('useCases[0].id') && e.includes('code points')));

  const twoCodePoints = structuredClone(EXAMPLE_TAP);
  twoCodePoints.useCases[0].id = '\u{1F600}a'; // 2 Unicode code points
  assert.deepEqual(validateTap(twoCodePoints), []);

  const whitespaceOnly = structuredClone(EXAMPLE_TAP);
  whitespaceOnly.useCases[0].id = '   ';
  assert.ok(validateTap(whitespaceOnly).some((e) => e.includes('must not be blank')));
});
