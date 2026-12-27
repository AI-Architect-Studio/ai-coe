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
  invalid.useCases[2].status = 'production';
  invalid.useCases[2].openBlockingGates = [];
  invalid.useCases[2].rollbackOwner = '';
  const errors = validateTap(invalid);
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_EVAL_BASELINE')));
  assert.ok(errors.some((e) => e.includes('PRODUCTION_BLOCKED_MISSING_ROLLBACK_OWNER')));
});
