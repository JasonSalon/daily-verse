// Interpretations are authored offline into .cache/interp-batches/out-*.json
// then merged into src/data/interpretations.ts.
// Re-run the merge by regenerating batches + assembling (see agent workflow),
// or edit src/data/interpretations.ts directly for hand fixes.
console.error('Theme-template generation removed. Edit src/data/interpretations.ts or re-merge batch outs.');
process.exit(1);
