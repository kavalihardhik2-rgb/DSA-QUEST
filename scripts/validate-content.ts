import { QUESTIONS, WORLDS } from '../src/content/index.ts';

const errors: string[] = [];
const worldIds = new Set(WORLDS.map((w) => w.id));
const seenIds = new Set<string>();

for (const q of QUESTIONS) {
  if (!q.id.trim()) {
    errors.push('Question has empty id');
  } else if (seenIds.has(q.id)) {
    errors.push(`Duplicate question id: ${q.id}`);
  } else {
    seenIds.add(q.id);
  }

  if (!worldIds.has(q.world)) {
    errors.push(`${q.id}: unknown world "${q.world}"`);
  }

  if (q.level < 1 || q.level > 5) {
    errors.push(`${q.id}: invalid level ${q.level}`);
  }

  if (!q.prompt.trim()) {
    errors.push(`${q.id}: missing prompt`);
  }

  if (!q.explanation.trim()) {
    errors.push(`${q.id}: missing explanation`);
  }

  if (q.options) {
    const optIds = new Set<string>();
    const optTexts = new Set<string>();
    for (const opt of q.options) {
      if (optIds.has(opt.id)) {
        errors.push(`${q.id}: duplicate option id "${opt.id}"`);
      }
      optIds.add(opt.id);

      const normalizedText = opt.text.trim().toLowerCase();
      if (optTexts.has(normalizedText)) {
        errors.push(`${q.id}: duplicate option text "${opt.text}"`);
      }
      optTexts.add(normalizedText);
    }

    const answers = Array.isArray(q.answer) ? q.answer : [q.answer];
    for (const ans of answers) {
      if (!optIds.has(ans)) {
        errors.push(`${q.id}: answer "${ans}" not found in options`);
      }
    }
  }
}

if (errors.length > 0) {
  console.error('Content validation failed:\n' + errors.map((e) => ` - ${e}`).join('\n'));
  process.exit(1);
}

console.log(`Content validation passed: ${QUESTIONS.length} questions across ${WORLDS.length} worlds.`);
