import test from 'node:test';
import assert from 'node:assert/strict';
import {
  CURATED_VARIABLE_CONTROLS,
  applyCuratedVariableControl,
  getCheckboxValidationState,
  parseCheckboxSelections,
  toggleCheckboxSelection,
} from './smartVariableControls';
import { getPromptVariableDefinitions } from '../utils/promptParser';

test('CR-03 curated controls map genuine bounded variables and leave open-ended variables as text/textarea', () => {
  assert.ok(Object.keys(CURATED_VARIABLE_CONTROLS).length >= 10);

  const defs = getPromptVariableDefinitions(
    'Buat konten [Rasio] untuk [Platform] berdurasi [Durasi] bagi [Nama Brand] dengan [Gaya Bahasa].',
    undefined,
    'id'
  );

  const rasio = defs.find((d) => d.name === 'Rasio');
  const platform = defs.find((d) => d.name === 'Platform');
  const durasi = defs.find((d) => d.name === 'Durasi');
  const brand = defs.find((d) => d.name === 'Nama Brand');

  assert.equal(rasio?.controlType, 'radio');
  assert.ok((rasio?.options?.length ?? 0) >= 3);

  assert.equal(platform?.controlType, 'checkbox');
  assert.ok((platform?.options?.length ?? 0) >= 4);
  assert.ok((platform?.maxSelections ?? 0) >= 2);

  assert.equal(durasi?.controlType, 'select');
  assert.ok((durasi?.options?.length ?? 0) >= 3);

  // Open-ended brand name MUST remain free text (never forced into fake radio/select)
  assert.equal(brand?.controlType ?? 'text', 'text');
  assert.equal(brand?.options, undefined);
});

test('CR-03 checkbox multi-select preserves deterministic catalog option order and enforces maxSelections', () => {
  const control = CURATED_VARIABLE_CONTROLS['platform'];
  assert.ok(control && control.options);
  const options = control.options;
  const maxSelections = control.maxSelections ?? 4;

  // Select options in reverse order: output string MUST still follow catalog option order
  let value = '';
  const third = options[2].value;
  const first = options[0].value;
  const second = options[1].value;
  const fourth = options[3].value;

  const r1 = toggleCheckboxSelection(value, third, options, maxSelections);
  assert.equal(r1.blockedByMax, false);
  value = r1.nextValue;
  assert.deepEqual(parseCheckboxSelections(value, options), [third]);

  const r2 = toggleCheckboxSelection(value, first, options, maxSelections);
  assert.equal(r2.blockedByMax, false);
  value = r2.nextValue;
  assert.deepEqual(parseCheckboxSelections(value, options), [first, third]);
  assert.equal(value, `${first}, ${third}`);

  const r3 = toggleCheckboxSelection(value, second, options, maxSelections);
  assert.equal(r3.blockedByMax, false);
  value = r3.nextValue;
  assert.deepEqual(parseCheckboxSelections(value, options), [first, second, third]);

  const r4 = toggleCheckboxSelection(value, fourth, options, maxSelections);
  assert.equal(r4.blockedByMax, false);
  value = r4.nextValue;
  assert.deepEqual(parseCheckboxSelections(value, options), [first, second, third, fourth]);

  // Attempting to select a 5th item beyond maxSelections (4) must be blocked cleanly
  const r5 = toggleCheckboxSelection(value, options[4].value, options, maxSelections);
  assert.equal(r5.blockedByMax, true);
  assert.equal(r5.nextValue, value);

  // Unchecking an item removes it cleanly
  const afterRemove = toggleCheckboxSelection(value, second, options, maxSelections);
  assert.equal(afterRemove.blockedByMax, false);
  assert.deepEqual(parseCheckboxSelections(afterRemove.nextValue, options), [
    first,
    third,
    fourth,
  ]);
});

test('CR-03 validation state reports empty/min/max accurately without auto-selecting values', () => {
  const def = applyCuratedVariableControl(
    { name: 'Platform', label: 'Platform', placeholder: 'Instagram' },
    'id'
  );
  assert.ok(def.options && def.options.length >= 4);

  const emptyState = getCheckboxValidationState('', def, 'id');
  assert.equal(emptyState.selectedCount, 0);
  assert.equal(emptyState.atMax, false);
  assert.equal(emptyState.belowMin, false);

  const max = def.maxSelections ?? 4;
  const fullVal = def.options
    .slice(0, max)
    .map((o) => o.value)
    .join(', ');
  const fullState = getCheckboxValidationState(fullVal, def, 'en');
  assert.equal(fullState.selectedCount, max);
  assert.equal(fullState.atMax, true);
  assert.equal(fullState.belowMin, false);
  assert.ok(fullState.message && fullState.message.includes(`Maximum of ${max}`));
});

test('CR-03 curated controls provide bilingual labels while preserving canonical variable names', () => {
  const baseDef = {
    name: 'Rasio',
    label: 'Aspect Ratio',
    placeholder: 'e.g., 9:16',
  };
  const enrichedEn = applyCuratedVariableControl(baseDef, 'en');
  assert.equal(enrichedEn.name, 'Rasio');
  assert.equal(enrichedEn.controlType, 'radio');
  assert.ok(enrichedEn.options && enrichedEn.options.length >= 3);
  assert.ok(
    enrichedEn.options.every(
      (opt) => opt.label.id.trim().length > 0 && opt.label.en.trim().length > 0
    )
  );
});
