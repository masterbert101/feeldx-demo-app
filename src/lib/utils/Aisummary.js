import { CATALOGUE, COST_WEIGHTS } from '$lib/Catalogue';

const DARK_TONES = ['dark'];

function getOption(roomId, category, label) {
  return CATALOGUE[roomId]?.[category]?.find(o => o.label === label);
}

function isDark(option) {
  return option && DARK_TONES.includes(option.tone);
}

export function computeCost(roomId, selections) {
  const entries = Object.entries(selections);
  if (entries.length === 0) return { level: 'N/A', score: 0, breakdown: [] };

  let total = 0;
  const breakdown = [];

  entries.forEach(([cat, label]) => {
    const opt = getOption(roomId, cat, label);
    if (!opt) return;
    const w = COST_WEIGHTS[opt.cost] ?? 1;
    total += w;
    breakdown.push({ category: cat, label, cost: opt.cost, tags: opt.tags ?? [] });
  });

  const avg = total / entries.length;
  const level = avg < 1.5 ? 'Low' : avg < 2.4 ? 'Medium' : 'High';
  return { level, score: Math.round((avg / 3) * 100), breakdown };
}

export function generateAISummary(roomId, roomLabel, selections, catalogue) {
  const lines = [];
  const missing = Object.keys(catalogue).filter(k => !selections[k]);
  const selected = Object.entries(selections);
  const { level: costLevel, breakdown } = computeCost(roomId, selections);

  lines.push(`📋 Design Report — ${roomLabel}`);
  lines.push('─'.repeat(40));

  if (selected.length === 0) {
    lines.push('No items selected yet. Please make selections first.');
    return lines.join('\n');
  }

  lines.push('\n🎨 Your Selections:');
  selected.forEach(([cat, label]) => {
    const opt = getOption(roomId, cat, label);
    lines.push(`  • ${cat.charAt(0).toUpperCase() + cat.slice(1)}: ${label} (${opt?.cost ?? '?'} cost)`);
  });

  lines.push(`\n💰 Estimated Cost Level: ${costLevel}`);
  const luxuryItems = breakdown.filter(b => b.tags.includes('luxury'));
  if (luxuryItems.length > 0) {
    lines.push(`  → Premium materials detected: ${luxuryItems.map(i => i.label).join(', ')}.`);
    lines.push(`     Budget for higher material and installation costs.`);
  }
  const budgetItems = breakdown.filter(b => b.tags.includes('budget'));
  if (budgetItems.length > 0) {
    lines.push(`  → Budget-friendly picks: ${budgetItems.map(i => i.label).join(', ')}.`);
  }

  const issues = [];

  const floorOpt = getOption(roomId, 'flooring', selections['flooring']);
  const wallOpt = getOption(roomId, 'wall finish', selections['wall finish']);
  if (isDark(floorOpt) && isDark(wallOpt)) {
    issues.push('Both flooring and wall finish are dark — the room may feel smaller and enclosed. Consider more lighting or a lighter accent.');
  }

  const porousItems = selected.filter(([cat, label]) => getOption(roomId, cat, label)?.tags?.includes('porous'));
  if (porousItems.length > 0) {
    issues.push(`Porous materials selected (${porousItems.map(([, l]) => l).join(', ')}) — require regular sealing and are prone to staining.`);
  }

  const maintItems = selected.filter(([cat, label]) => getOption(roomId, cat, label)?.tags?.includes('maintenance'));
  if (maintItems.length > 0) {
    issues.push(`Timber surfaces (${maintItems.map(([, l]) => l).join(', ')}) need oiling and protection from moisture.`);
  }

  const allTags = selected.flatMap(([cat, label]) => getOption(roomId, cat, label)?.tags ?? []);
  if (allTags.includes('industrial') && allTags.includes('luxury')) {
    issues.push('Mix of industrial and luxury elements detected — can work as "luxe industrial" but requires careful styling.');
  }
  if (allTags.includes('boho') && allTags.includes('luxury')) {
    issues.push('Boho and luxury elements together can clash. Consider choosing one dominant style.');
  }
  if (missing.includes('lighting')) {
    issues.push('No lighting selected — critical for ambiance and functionality. Add lighting before finalising.');
  }

  if (issues.length > 0) {
    lines.push('\n🔍 Design & Compatibility Notes:');
    issues.forEach(i => lines.push(`  ⚠️  ${i}`));
  } else {
    lines.push('\n✅ No major compatibility issues detected. Selections look cohesive!');
  }

  if (missing.length > 0) {
    lines.push(`\n❌ Incomplete: ${missing.join(', ')}`);
  } else {
    lines.push('\n✅ All categories selected — great work!');
  }

  lines.push('\n📌 Recommended Next Actions:');
  const steps = [];
  if (missing.length > 0) steps.push(`Complete missing selections: ${missing.join(', ')}.`);
  steps.push('Request quotes from at least 3 suppliers for shortlisted materials.');
  steps.push('Create a mood board to verify visual compatibility.');
  if (luxuryItems.length > 0) steps.push('Confirm budget with client before ordering luxury materials.');
  if (isDark(floorOpt) || isDark(wallOpt)) steps.push('Develop a lighting plan early to compensate for darker finishes.');
  if (porousItems.length > 0) steps.push('Brief client on sealing schedule for porous surfaces.');
  steps.forEach((s, i) => lines.push(`  ${i + 1}. ${s}`));

  return lines.join('\n');
}