<script>
	import { store, computed, reset, goTo } from '$lib/stores/Configuration.svelte';
	import { ROOMS } from '$lib/Catalogue';
	import { getSwatch, renderRoomSvg } from '$lib/assets/Roomsvgs';
	import { generateAISummary, computeCost } from '$lib/utils/Aisummary';

	const roomData = $derived(ROOMS.find((r) => r.id === store.selectedRoom));
	const roomLabel = $derived(roomData?.label ?? '');
	const roomIcon = $derived(roomData?.icon ?? '');
	const roomSvg = $derived(renderRoomSvg(store.selectedRoom, store.selections));

	let aiOutput = $state('');
	let generated = $state(false);
	let generating = $state(false);

	const cost = $derived(computeCost(store.selectedRoom, store.selections));

	const selectionEntries = $derived(Object.entries(store.selections ?? {}));
	const selectedCount = $derived(selectionEntries.length);
	const missingItems = $derived(computed.missing ?? []);

	const totalCategories = $derived(
		computed.categories?.length ?? Object.keys(computed.catalogue ?? {}).length
	);

	const completedCategories = $derived(Math.max(totalCategories - missingItems.length, 0));

	const completionPercent = $derived(
		totalCategories > 0 ? Math.round((completedCategories / totalCategories) * 100) : 0
	);

	const costClass = $derived(formatCostClass(cost.level));

	function formatCategory(category = '') {
		return category.charAt(0).toUpperCase() + category.slice(1);
	}

	function formatCostClass(level = 'n/a') {
		return (
			level
				.toLowerCase()
				.replace(/[^a-z0-9]+/g, '-')
				.replace(/^-|-$/g, '') || 'na'
		);
	}

	function generate() {
		generating = true;
		aiOutput = '';

		setTimeout(() => {
			aiOutput = generateAISummary(
				store.selectedRoom,
				roomLabel,
				store.selections,
				computed.catalogue
			);

			generated = true;
			generating = false;
		}, 600);
	}

	function handleReset() {
		if (confirm('Reset all selections and start over?')) {
			reset();
			generated = false;
			aiOutput = '';
		}
	}
</script>

<div class="review-stage">
	<header class="stage-header">
		<div>
			<p class="eyebrow">Step 3</p>
			<h2>Review your design</h2>

			<p class="sub">
				Review your <strong>{roomLabel}</strong> selections, check the cost level, then generate your
				AI design summary.
			</p>
		</div>

		<div class="summary-stats">
			<div
				class="stat-card"
				aria-label="{completedCategories} of {totalCategories} categories completed"
			>
				<span>{completedCategories}/{totalCategories}</span>
				<small>Completed</small>
			</div>

			<div class="stat-card">
				<span class="cost-text cost-{costClass}">{cost.level}</span>
				<small>Cost level</small>
			</div>
		</div>
	</header>

	<div class="review-dashboard">
		<section class="preview-card">
			<div class="card-header">
				<div>
					<p>Room preview</p>
					<h3>{roomIcon} {roomLabel}</h3>
				</div>

				<span class="status-pill">{completionPercent}% done</span>
			</div>

			<div class="room-svg-wrap" aria-label="Final room preview">
				{@html roomSvg}
			</div>
		</section>

		<section class="details-card">
			<div class="card-header">
				<div>
					<p>Design choices</p>
					<h3>Your selections</h3>
				</div>

				<button type="button" class="edit-link" onclick={() => goTo(2)}> Edit materials </button>
			</div>

			{#if selectionEntries.length === 0}
				<div class="empty-state">
					<p>No selections yet.</p>

					<button type="button" class="btn-small" onclick={() => goTo(2)}>
						Choose materials
					</button>
				</div>
			{:else}
				<ul class="sel-list">
					{#each selectionEntries as [cat, label]}
						{@const swatch = getSwatch(label)}

						<li>
							<span class="sel-cat">{formatCategory(cat)}</span>

							<span class="sel-val">
								<span
									class="swatch"
									style="background:{swatch.bg}; border-color:{swatch.border};"
									aria-hidden="true"
								></span>

								<span>{label}</span>
							</span>
						</li>
					{/each}
				</ul>
			{/if}

			{#if missingItems.length > 0}
				<div class="missing-notice">
					<strong>Incomplete:</strong>
					<span>{missingItems.join(', ')}</span>
				</div>
			{/if}

			<div class="cost-meter">
				<div class="cost-label">
					<span>Estimated cost level</span>
					<strong class="cost-{costClass}">{cost.level}</strong>
				</div>

				<div class="cost-track">
					<div class="cost-fill cost-fill-{costClass}" style="width:{cost.score}%"></div>
				</div>
			</div>
		</section>
	</div>

	<section class="ai-card">
		<div class="ai-header">
			<div>
				<p>AI design summary</p>
				<h3>Generate a short design recommendation</h3>
			</div>

			<button type="button" class="btn-ai" onclick={generate} disabled={generating}>
				{generating ? 'Generating...' : generated ? 'Regenerate summary' : '✨ Generate summary'}
			</button>
		</div>

		{#if generating}
			<div class="ai-loading">
				<span></span>
				<span></span>
				<span></span>
			</div>
		{:else if generated && aiOutput}
			<pre class="ai-output">{aiOutput}</pre>
		{:else}
			<p class="ai-empty">Your AI summary will appear here after generation.</p>
		{/if}
	</section>

	<div class="nav">
		<button type="button" class="btn-secondary" onclick={() => goTo(2)}>
			← Back to materials
		</button>

		<button type="button" class="btn-reset" onclick={handleReset}> ↺ Start over </button>
	</div>
</div>

<style>
	.review-stage {
		display: grid;
		grid-template-rows: auto auto minmax(0, 1fr) auto auto;
		gap: 14px;

		min-height: clamp(560px, calc(100dvh - 210px), 760px);
	}

	.stage-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 18px;
	}

	.eyebrow {
		margin: 0 0 5px;
		font-size: 0.7rem;
		font-weight: 800;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #2563eb;
	}

	h2 {
		margin: 0 0 7px;
		font-size: clamp(1.35rem, 2.6vw, 1.85rem);
		line-height: 1.1;
		color: #172033;
	}

	.sub {
		max-width: 640px;
		margin: 0;
		color: #64748b;
		font-size: 0.92rem;
		line-height: 1.55;
	}

	.sub strong {
		color: #2563eb;
	}

	.summary-stats {
		display: flex;
		gap: 10px;
		flex-shrink: 0;
	}

	.stat-card {
		min-width: 108px;
		padding: 11px 12px;
		border-radius: 17px;

		border: 1px solid rgba(255, 255, 255, 0.45);
		background: linear-gradient(135deg, rgba(255, 255, 255, 0.52), rgba(255, 255, 255, 0.18));

		backdrop-filter: blur(16px) saturate(160%);
		-webkit-backdrop-filter: blur(16px) saturate(160%);

		box-shadow:
			0 10px 24px rgba(15, 23, 42, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);

		text-align: center;
	}

	.stat-card span {
		display: block;
		font-size: 1.05rem;
		font-weight: 700;
		color: #172033;
	}

	.stat-card small {
		display: block;
		margin-top: 2px;
		font-size: 0.68rem;
		font-weight: 800;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.progress-track {
		height: 8px;
		border-radius: 999px;
		overflow: hidden;

		background: rgba(255, 255, 255, 0.38);
		border: 1px solid rgba(255, 255, 255, 0.45);

		box-shadow:
			inset 0 1px 1px rgba(255, 255, 255, 0.65),
			0 8px 18px rgba(15, 23, 42, 0.08);
	}

	.progress-fill {
		height: 100%;
		border-radius: inherit;
		background: linear-gradient(90deg, #4a90e2, #48bb78);
		transition: width 0.3s ease;
	}

	.review-dashboard {
		min-height: 0;

		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.preview-card,
	.details-card,
	.ai-card,
	.nav {
		position: relative;

		border-radius: 22px;
		border: 1px solid rgba(255, 255, 255, 0.45);

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.45), rgba(255, 255, 255, 0.16));

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 14px 36px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.7);

		overflow: hidden;
	}

	.preview-card::before,
	.details-card::before,
	.ai-card::before,
	.nav::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.55), transparent 42%);

		opacity: 0.35;
	}

	.preview-card,
	.details-card {
		min-height: 0;
		padding: 15px;

		display: flex;
		flex-direction: column;
	}

	.card-header,
	.ai-header {
		position: relative;
		z-index: 1;

		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;

		margin-bottom: 13px;
	}

	.card-header p,
	.ai-header p {
		margin: 0 0 4px;
		font-size: 0.7rem;
		font-weight: 850;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #64748b;
	}

	.card-header h3,
	.ai-header h3 {
		margin: 0;
		font-size: 1rem;
		color: #172033;
	}

	.status-pill,
	.edit-link {
		flex-shrink: 0;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 850;
	}

	.status-pill {
		padding: 5px 9px;
		color: #2563eb;
		background: rgba(219, 234, 254, 0.65);
		border: 1px solid rgba(147, 197, 253, 0.6);
	}

	.edit-link {
		padding: 7px 10px;
		color: #2563eb;
		background: rgba(219, 234, 254, 0.55);
		border: 1px solid rgba(147, 197, 253, 0.62);
		cursor: pointer;

		transition:
			transform 0.16s ease,
			background 0.16s ease;
	}

	.edit-link:hover {
		transform: translateY(-1px);
		background: rgba(219, 234, 254, 0.78);
	}

	.room-svg-wrap {
		position: relative;
		z-index: 1;

		flex: 1;
		min-height: 0;
		width: 100%;
		border-radius: 18px;
		overflow: hidden;

		background:
			radial-gradient(circle at top left, rgba(255, 255, 255, 0.65), transparent 34%),
			rgba(250, 249, 247, 0.72);

		border: 1px solid rgba(255, 255, 255, 0.5);

		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.65),
			0 10px 26px rgba(15, 23, 42, 0.1);
	}

	.room-svg-wrap :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}

	.room-svg-wrap :global(*) {
		transition:
			fill 0.2s ease,
			stroke 0.2s ease;
	}

	.preview-footer {
		position: relative;
		z-index: 1;

		display: flex;
		gap: 8px;
		margin-top: 12px;
	}

	.empty-state {
		position: relative;
		z-index: 1;

		display: grid;
		place-items: center;
		gap: 12px;

		flex: 1;
		min-height: 150px;
		border-radius: 18px;

		background: rgba(255, 255, 255, 0.28);
		border: 1px dashed rgba(100, 116, 139, 0.3);

		color: #64748b;
		text-align: center;
	}

	.empty-state p {
		margin: 0;
	}

	.sel-list {
		position: relative;
		z-index: 1;

		list-style: none;
		padding: 0 4px 0 0;
		margin: 0;

		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(165px, 1fr));
		gap: 9px;

		max-height: clamp(145px, 26dvh, 260px);
		overflow: auto;
	}

	.sel-list li {
		min-width: 0;
		padding: 10px 11px;
		border-radius: 15px;

		background: rgba(255, 255, 255, 0.34);
		border: 1px solid rgba(255, 255, 255, 0.42);

		box-shadow:
			0 6px 16px rgba(15, 23, 42, 0.06),
			inset 0 1px 0 rgba(255, 255, 255, 0.55);
	}

	.sel-cat {
		display: block;
		margin-bottom: 7px;
		font-size: 0.7rem;
		font-weight: 850;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.sel-val {
		display: flex;
		align-items: center;
		gap: 8px;

		min-width: 0;
		font-size: 0.86rem;
		font-weight: 700;
		color: #172033;
	}

	.sel-val span:last-child {
		overflow: hidden;
		text-overflow: ellipsis;
		white-space: nowrap;
	}

	.swatch {
		display: inline-block;
		width: 18px;
		height: 18px;
		border-radius: 6px;
		border: 1.5px solid;
		flex-shrink: 0;

		box-shadow:
			inset 0 1px 1px rgba(255, 255, 255, 0.45),
			0 5px 12px rgba(15, 23, 42, 0.12);
	}

	.missing-notice {
		position: relative;
		z-index: 1;

		margin-top: 12px;
		padding: 10px 12px;
		border-radius: 15px;

		display: flex;
		gap: 6px;
		align-items: flex-start;

		background: rgba(254, 243, 199, 0.72);
		border: 1px solid rgba(253, 230, 138, 0.85);

		font-size: 0.8rem;
		line-height: 1.45;
		color: #92400e;
	}

	.missing-notice strong {
		flex-shrink: 0;
	}

	.cost-meter {
		position: relative;
		z-index: 1;

		margin-top: auto;
		padding-top: 13px;
	}

	.cost-label {
		display: flex;
		justify-content: space-between;
		gap: 12px;

		margin-bottom: 7px;
		font-size: 0.84rem;
		color: #475569;
	}

	.cost-label strong,
	.cost-text {
		font-weight: 850;
	}

	.cost-track {
		height: 9px;
		border-radius: 999px;
		overflow: hidden;

		background: rgba(255, 255, 255, 0.38);
		border: 1px solid rgba(255, 255, 255, 0.45);

		box-shadow:
			inset 0 1px 1px rgba(255, 255, 255, 0.65),
			0 8px 18px rgba(15, 23, 42, 0.08);
	}

	.cost-fill {
		height: 100%;
		border-radius: inherit;
		transition: width 0.35s ease;
	}

	.cost-fill-low {
		background: linear-gradient(90deg, #48bb78, #86efac);
	}

	.cost-fill-medium {
		background: linear-gradient(90deg, #ed8936, #fbbf24);
	}

	.cost-fill-high {
		background: linear-gradient(90deg, #e53e3e, #fb7185);
	}

	.cost-fill-na {
		background: #cbd5e1;
	}

	.cost-low {
		color: #15803d;
	}

	.cost-medium {
		color: #b45309;
	}

	.cost-high {
		color: #c53030;
	}

	.cost-na {
		color: #64748b;
	}

	.ai-card {
		padding: 14px;
	}

	.ai-header {
		margin-bottom: 0;
	}

	.btn-ai {
		position: relative;
		z-index: 1;

		min-height: 40px;
		padding: 9px 16px;
		border-radius: 14px;

		border: 1px solid rgba(37, 99, 235, 0.75);
		background: linear-gradient(135deg, #2563eb, #60a5fa);
		color: white;

		font-size: 0.86rem;
		font-weight: 850;
		cursor: pointer;

		box-shadow:
			0 12px 26px rgba(37, 99, 235, 0.28),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);

		transition:
			transform 0.16s ease,
			box-shadow 0.16s ease,
			opacity 0.16s ease;
	}

	.btn-ai:hover:not(:disabled) {
		transform: translateY(-2px);
		box-shadow:
			0 16px 34px rgba(37, 99, 235, 0.34),
			inset 0 1px 0 rgba(255, 255, 255, 0.35);
	}

	.btn-ai:disabled {
		opacity: 0.65;
		cursor: not-allowed;
	}

	.ai-empty {
		position: relative;
		z-index: 1;

		margin: 12px 0 0;
		padding: 12px;
		border-radius: 15px;

		background: rgba(255, 255, 255, 0.28);
		border: 1px dashed rgba(100, 116, 139, 0.28);

		font-size: 0.84rem;
		color: #64748b;
	}

	.ai-loading {
		position: relative;
		z-index: 1;

		display: flex;
		flex-direction: column;
		gap: 8px;

		margin-top: 12px;
	}

	.ai-loading span {
		height: 12px;
		border-radius: 999px;

		background: linear-gradient(
			90deg,
			rgba(255, 255, 255, 0.25),
			rgba(255, 255, 255, 0.7),
			rgba(255, 255, 255, 0.25)
		);

		animation: pulse 1s ease-in-out infinite;
	}

	.ai-loading span:nth-child(2) {
		width: 84%;
	}

	.ai-loading span:nth-child(3) {
		width: 62%;
	}

	@keyframes pulse {
		0%,
		100% {
			opacity: 0.45;
		}

		50% {
			opacity: 1;
		}
	}

	.ai-output {
		position: relative;
		z-index: 1;

		max-height: 500px;
		overflow: auto;

		margin: 1rem 0 0;
		padding: 1rem;
		border-radius: 1rem;

		background: rgba(15, 23, 42, 0.9);
		color: #e2e8f0;

		border: 1px solid rgba(255, 255, 255, 0.12);
		font-size: 0.82rem;
		line-height: 1.65;
		white-space: pre-wrap;
		word-break: break-word;

		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.08),
			0 12px 28px rgba(15, 23, 42, 0.18);
	}

	.nav {
		z-index: 5;

		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 14px;

		padding: 12px;
	}

	.btn-secondary,
	.btn-reset,
	.btn-small {
		position: relative;
		z-index: 1;

		min-height: 40px;
		padding: 9px 16px;
		border-radius: 14px;

		font-size: 0.88rem;
		font-weight: 850;
		cursor: pointer;

		transition:
			transform 0.16s ease,
			box-shadow 0.16s ease,
			background 0.16s ease,
			border-color 0.16s ease;
	}

	.btn-secondary,
	.btn-small {
		color: #334155;
		border: 1.5px solid rgba(255, 255, 255, 0.5);
		background: rgba(255, 255, 255, 0.38);

		box-shadow:
			0 8px 18px rgba(15, 23, 42, 0.08),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);
	}

	.btn-reset {
		color: #dc2626;
		border: 1.5px solid rgba(252, 165, 165, 0.75);
		background: rgba(254, 226, 226, 0.46);

		box-shadow:
			0 8px 18px rgba(220, 38, 38, 0.08),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);
	}

	.btn-secondary:hover,
	.btn-reset:hover,
	.btn-small:hover {
		transform: translateY(-2px);
	}

	.btn-secondary:hover,
	.btn-small:hover {
		background: rgba(255, 255, 255, 0.55);
	}

	.btn-reset:hover {
		background: rgba(254, 226, 226, 0.72);
	}

	.edit-link:focus-visible,
	.btn-ai:focus-visible,
	.btn-secondary:focus-visible,
	.btn-reset:focus-visible,
	.btn-small:focus-visible {
		outline: 3px solid rgba(74, 144, 226, 0.35);
		outline-offset: 3px;
	}

	@media (max-width: 860px) {
		.review-stage {
			min-height: auto;
		}

		.stage-header {
			flex-direction: column;
		}

		.summary-stats {
			width: 100%;
		}

		.stat-card {
			flex: 1;
		}

		.review-dashboard {
			grid-template-columns: 1fr;
			overflow: visible;
		}

		.room-svg-wrap {
			aspect-ratio: 3 / 2;
			flex: initial;
		}

		.sel-list,
		.ai-output {
			max-height: none;
			overflow: visible;
		}
	}

	@media (max-width: 560px) {
		.summary-stats {
			flex-direction: column;
		}

		.card-header,
		.ai-header {
			flex-direction: column;
			align-items: stretch;
		}

		.edit-link,
		.btn-ai {
			width: 100%;
		}

		.sel-list {
			grid-template-columns: 1fr;
		}

		.missing-notice {
			flex-direction: column;
		}

		.nav {
			flex-direction: column;
			align-items: stretch;
		}

		.btn-secondary,
		.btn-reset {
			width: 100%;
		}
	}
</style>
