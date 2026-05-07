<script>
	let { room = '', selections, catalogue } = $props();
	let summary = $state('');
	let generated = $state(false);

	const HIGH_COST = [
		'marble',
		'granite',
		'timber slab',
		'marble round',
		'marble tile',
		'boucle platform'
	];
	const DARK_VALUES = ['paint – dark', 'dark oak', 'exposed brick', 'dark', 'limewash'];

	function isDark(val) {
		return (
			val &&
			DARK_VALUES.some((d) => val.toLowerCase().includes(d.toLowerCase().replace('paint – ', '')))
		);
	}

	function isHighCost(val) {
		return val && HIGH_COST.some((h) => val.toLowerCase().includes(h));
	}

	function generateSummary() {
		const lines = [];
		const missing = Object.keys(catalogue).filter((k) => !selections[k]);

		// Intro
		lines.push(`📋 AI Design Summary — ${room}`);
		lines.push('');

		// Selected items
		const selected = Object.entries(selections);
		if (selected.length === 0) {
			lines.push('No items selected yet. Please make some selections first.');
			summary = lines.join('\n');
			generated = true;
			return;
		}

		lines.push('🪑 Selected items:');
		selected.forEach(([cat, val]) => lines.push(`  • ${cat}: ${val}`));
		lines.push('');

		// Cost implication
		const highCostItems = selected.filter(([, v]) => isHighCost(v)).map(([k]) => k);
		if (highCostItems.length > 0) {
			lines.push(
				`💰 Cost: HIGH — Premium materials selected (${highCostItems.join(', ')}). Budget for higher material and installation costs.`
			);
		} else if (selected.length >= 3) {
			lines.push('💰 Cost: MEDIUM — Moderate selections. Costs will vary by finish and supplier.');
		} else {
			lines.push('💰 Cost: LOW — Simple selections. Should be budget-friendly.');
		}
		lines.push('');

		// Dark room warning
		const floorDark = isDark(selections['flooring']);
		const wallDark = isDark(selections['wall finish']);
		if (floorDark && wallDark) {
			lines.push(
				'⚠️ Design Issue: Both your flooring and wall finish are dark tones. The room may feel smaller and darker — consider adding more lighting or a lighter accent.'
			);
			lines.push('');
		}

		// Missing selections
		if (missing.length > 0) {
			lines.push(`❌ Missing selections: ${missing.join(', ')}`);
			if (missing.includes('lighting')) {
				lines.push(
					'  → Lighting is missing — this is important for ambiance and functionality. Add a lighting option.'
				);
			}
			lines.push('');
		} else {
			lines.push('✅ All categories selected. Great job!');
			lines.push('');
		}

		// Marble-specific note
		if (selected.some(([, v]) => v && v.toLowerCase().includes('marble'))) {
			lines.push(
				'🔧 Compatibility Note: Marble requires regular sealing and is prone to staining. Ensure your client is aware of maintenance requirements.'
			);
			lines.push('');
		}

		// Recommended next actions
		lines.push('📌 Recommended Next Actions:');
		if (missing.length > 0) {
			lines.push(`  1. Complete missing selections: ${missing.join(', ')}.`);
		}
		lines.push('  2. Request quotes from at least 3 suppliers for shortlisted materials.');
		lines.push('  3. Create a mood board to verify visual compatibility.');
		if (floorDark || wallDark) {
			lines.push('  4. Consider a lighting plan early to compensate for darker finishes.');
		}

		summary = lines.join('\n');
		generated = true;
	}
</script>

<div class="ai-summary">
	<h2>AI Summary</h2>
	<button onclick={generateSummary} disabled={!room}> ✨ Generate AI Summary </button>

	{#if !room}
		<p class="hint">Select a room first to generate a summary.</p>
	{/if}

	{#if generated}
		<pre class="output">{summary}</pre>
	{/if}
</div>

<style>
	.ai-summary {
		margin-top: 8px;
	}
	button {
		padding: 10px 20px;
		background: #4a90e2;
		color: white;
		border: none;
		border-radius: 4px;
		cursor: pointer;
		font-size: 1rem;
	}
	button:disabled {
		background: #aaa;
		cursor: not-allowed;
	}
	.hint {
		color: #888;
		font-size: 0.9rem;
		margin-top: 6px;
	}
	.output {
		margin-top: 16px;
		background: #f0f4ff;
		border: 1px solid #c3d4f5;
		border-radius: 6px;
		padding: 16px;
		white-space: pre-wrap;
		font-size: 0.92rem;
		line-height: 1.6;
	}
</style>
