<script>
	import { getSwatch, renderRoomSvg } from '$lib/assets/Roomsvgs';
	import { store, computed, setSelection, goTo } from '$lib/stores/Configuration.svelte';
	import { ROOMS } from '$lib/Catalogue';

	let activeIndex = $state(0);

	const roomLabel = $derived(ROOMS.find((r) => r.id === store.selectedRoom)?.label ?? '');
	const roomSvg = $derived(renderRoomSvg(store.selectedRoom, store.selections));

	const catalogueEntries = $derived(Object.entries(computed.catalogue ?? {}));
	const totalCategories = $derived(catalogueEntries.length);
	const completedCategories = $derived(totalCategories - (computed.missing?.length ?? 0));

	const progressPercent = $derived(
		totalCategories > 0 ? Math.round((completedCategories / totalCategories) * 100) : 0
	);

	const activeEntry = $derived(catalogueEntries[activeIndex] ?? ['', []]);
	const activeCategory = $derived(activeEntry[0]);
	const activeOptions = $derived(activeEntry[1]);

	$effect(() => {
		if (activeIndex > totalCategories - 1) {
			activeIndex = Math.max(totalCategories - 1, 0);
		}
	});

	function formatCategory(category = '') {
		return category.charAt(0).toUpperCase() + category.slice(1);
	}

	function chooseOption(category, label) {
		setSelection(category, label);
	}

	function previousStep() {
		if (activeIndex > 0) {
			activeIndex -= 1;
		} else {
			goTo(1);
		}
	}

	function nextStep() {
		if (activeIndex < totalCategories - 1) {
			activeIndex += 1;
		} else {
			goTo(3);
		}
	}
</script>

<div class="materials-stage">
	<div class="stage-header">
		<div>
			<p class="eyebrow">Step 2</p>
			<h2>Select materials</h2>

			<p class="sub">
				Configuring <strong>{roomLabel}</strong>. Choose one category at a time.
			</p>
		</div>

		<div class="completion-card">
			<span>{completedCategories}/{totalCategories}</span>
			<small>Completed</small>
		</div>
	</div>

	<!-- <div class="progress-track" aria-hidden="true">
		<div class="progress-fill" style="width: {progressPercent}%"></div>
	</div> -->

	<div class="picker-shell">
		<aside class="preview-panel">
			<div class="preview-header">
				<div>
					<p>Live preview</p>
					<h3>{roomLabel}</h3>
				</div>

				<span>{progressPercent}%</span>
			</div>

			<div class="room-svg-wrap" aria-label="Live room preview">
				{@html roomSvg}
			</div>
		</aside>

		<section class="picker-card">
			<div class="picker-header">
				<div>
					<p>Category {activeIndex + 1} of {totalCategories}</p>
					<h3>{formatCategory(activeCategory)}</h3>
				</div>

				{#if store.selections[activeCategory]}
					<span class="selected-badge">✓ {store.selections[activeCategory]}</span>
				{:else}
					<span class="empty-badge">Required</span>
				{/if}
			</div>

			<div class="options-grid">
				{#each activeOptions as option}
					{@const swatch = getSwatch(option.label)}
					{@const isActive = store.selections[activeCategory] === option.label}

					<button
						type="button"
						class="option-btn"
						class:active={isActive}
						onclick={() => chooseOption(activeCategory, option.label)}
						aria-pressed={isActive}
						title={`${option.label} — ${option.cost} cost`}
					>
						<span
							class="swatch"
							style="background:{swatch.bg}; border-color:{swatch.border};"
							aria-hidden="true"
						></span>

						<span class="option-text">
							<span class="opt-label">{option.label}</span>
							<!-- <span class="cost-pill cost-{option.cost}">{option.cost}</span> -->
						</span>

						{#if isActive}
							<span class="checkmark" aria-hidden="true">✓</span>
						{/if}
					</button>
				{/each}
			</div>
		</section>
	</div>

	<div class="nav">
		<button type="button" class="btn-secondary" onclick={previousStep}>
			{activeIndex > 0 ? '← Previous category' : '← Back to rooms'}
		</button>

		<button type="button" class="btn-primary" onclick={nextStep}>
			{activeIndex < totalCategories - 1
				? 'Next category →'
				: computed.missing.length > 0
					? `Review (${computed.missing.length} incomplete)`
					: 'Review summary →'}
		</button>
	</div>
</div>

<style>
	.materials-stage {
		display: grid;
		grid-template-rows: auto auto auto minmax(0, 1fr) auto;
		gap: 14px;

		min-height: clamp(560px, calc(100dvh - 210px), 760px);
	}

	.stage-header {
		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 16px;
	}

	.eyebrow {
		margin: 0 0 5px;
		font-size: 0.7rem;
		font-weight: 7-00;
		letter-spacing: 0.12em;
		text-transform: uppercase;
		color: #2563eb;
	}

	h2 {
		margin: 0 0 6px;
		font-size: clamp(1.35rem, 2.6vw, 1.8rem);
		line-height: 1.1;
		color: #172033;
	}

	.sub {
		margin: 0;
		color: #64748b;
		font-size: 0.9rem;
	}

	.sub strong {
		color: #2563eb;
	}

	.completion-card {
		min-width: 112px;
		padding: 10px 12px;
		border-radius: 16px;
		text-align: center;

		border: 1px solid rgba(255, 255, 255, 0.45);
		background: rgba(255, 255, 255, 0.34);
		backdrop-filter: blur(16px) saturate(160%);
		-webkit-backdrop-filter: blur(16px) saturate(160%);

		box-shadow:
			0 10px 24px rgba(15, 23, 42, 0.1),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);
	}

	.completion-card span {
		display: block;
		font-size: 1.1rem;
		font-weight: 700;
		color: #172033;
	}

	.completion-card small {
		display: block;
		margin-top: 2px;
		font-size: 0.68rem;
		font-weight: 700;
		color: #64748b;
		text-transform: uppercase;
		letter-spacing: 0.06em;
	}

	.picker-shell {
		min-height: 0;
		display: flex;
		flex-direction: column;
		gap: 1rem;
	}

	.preview-panel,
	.picker-card {
		position: relative;
		min-height: 0;

		border-radius: 22px;
		border: 1px solid rgba(255, 255, 255, 0.45);

		background: rgba(255, 255, 255, 0.38);
		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);
		box-shadow:
			0 12px 30px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);

		overflow: hidden;
	}

	.preview-panel::before,
	.picker-card::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;

		/* background: linear-gradient(135deg, rgba(255, 255, 255, 0.55), transparent 42%); */

		opacity: 0.36;
	}

	.preview-panel {
		display: flex;
		flex-direction: column;
		padding: 1rem;
	}

	.preview-header {
		position: relative;
		z-index: 1;

		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 1rem;
		margin-bottom: 1rem;
	}

	.preview-header p,
	.picker-header p {
		margin: 0 0 4px;
		font-size: 0.7rem;
		font-weight: 700;
		letter-spacing: 0.1em;
		text-transform: uppercase;
		color: #64748b;
	}

	.preview-header h3,
	.picker-header h3 {
		margin: 0;
		color: #172033;
		font-size: 1rem;
	}

	.preview-header span {
		padding: 5px 9px;
		border-radius: 999px;
		font-size: 0.72rem;
		font-weight: 700;
		color: #2563eb;

		background: rgba(219, 234, 254, 0.65);
		border: 1px solid rgba(147, 197, 253, 0.6);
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

	.picker-card {
		display: grid;
		grid-template-rows: auto minmax(0, 1fr);
		padding: 1rem;
	}

	.picker-header {
		position: relative;
		z-index: 1;

		display: flex;
		align-items: flex-start;
		justify-content: space-between;
		gap: 12px;

		margin-bottom: 14px;
	}

	.selected-badge,
	.empty-badge {
		flex-shrink: 0;
		padding: 5px 10px;
		border-radius: 999px;

		font-size: 0.72rem;
		font-weight: 700;
		white-space: nowrap;
	}

	.selected-badge {
		color: #15803d;
		background: rgba(220, 252, 231, 0.72);
		border: 1px solid rgba(134, 239, 172, 0.75);
	}

	.empty-badge {
		color: #92400e;
		background: rgba(254, 243, 199, 0.7);
		border: 1px solid rgba(253, 230, 138, 0.8);
	}

	.options-grid {
		position: relative;
		z-index: 1;

		min-height: 0;

		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
		align-content: start;
		gap: 10px;

		padding-right: 4px;
	}

	.option-btn {
		position: relative;

		display: flex;
		align-items: center;
		gap: 10px;

		min-height: 58px;
		padding: 10px 12px;
		border-radius: 16px;

		margin: 1rem 0 0.25rem;

		border: 1.5px solid rgba(255, 255, 255, 0.45);
		background: rgba(255, 255, 255, 0.3);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);

		box-shadow:
			0 8px 18px rgba(15, 23, 42, 0.08),
			inset 0 1px 0 rgba(255, 255, 255, 0.55);

		cursor: pointer;
		text-align: left;

		transition:
			transform 0.16s ease,
			border-color 0.16s ease,
			background 0.16s ease,
			box-shadow 0.16s ease;
	}

	.option-btn:hover {
		border-color: rgba(74, 144, 226, 0.7);
		background: rgba(240, 246, 255, 0.5);
		transform: translateY(-2px);
	}

	.option-btn.active {
		border-color: rgba(37, 99, 235, 0.85);
		background: rgba(219, 234, 254, 0.65);

		box-shadow:
			0 12px 28px rgba(37, 99, 235, 0.22),
			inset 0 1px 0 rgba(255, 255, 255, 0.75);
	}

	.swatch {
		display: inline-block;
		width: 30px;
		height: 30px;
		border-radius: 10px;
		border: 1.5px solid;
		flex-shrink: 0;

		box-shadow:
			inset 0 1px 1px rgba(255, 255, 255, 0.45),
			0 5px 12px rgba(15, 23, 42, 0.12);
	}

	.option-text {
		display: flex;
		flex-direction: column;
		gap: 5px;
		min-width: 0;
	}

	.opt-label {
		color: #172033;
		font-size: 0.88rem;
		font-weight: 700;
		line-height: 1.2;
	}

	.checkmark {
		position: absolute;
		top: 8px;
		right: 8px;

		width: 20px;
		height: 20px;
		border-radius: 50%;

		display: inline-flex;
		align-items: center;
		justify-content: center;

		font-size: 0.72rem;
		font-weight: 900;
		color: white;

		background: #2563eb;
		box-shadow: 0 6px 14px rgba(37, 99, 235, 0.28);
	}

	.nav {
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 14px;

		padding: 12px;
		border-radius: 18px;

		border: 1px solid rgba(255, 255, 255, 0.45);
		background: rgba(255, 255, 255, 0.38);

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 12px 30px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);
	}

	.btn-primary,
	.btn-secondary {
		min-height: 42px;
		padding: 10px 18px;
		border-radius: 14px;

		font-size: 0.9rem;
		font-weight: 700;
		cursor: pointer;

		transition:
			transform 0.16s ease,
			box-shadow 0.16s ease,
			background 0.16s ease,
			border-color 0.16s ease;
	}

	.btn-primary {
		border: 1px solid rgba(37, 99, 235, 0.75);
		background: linear-gradient(135deg, #2563eb, #60a5fa);
		color: white;

		box-shadow:
			0 12px 26px rgba(37, 99, 235, 0.28),
			inset 0 1px 0 rgba(255, 255, 255, 0.3);
	}

	.btn-secondary {
		color: #334155;
		border: 1.5px solid rgba(255, 255, 255, 0.5);
		background: rgba(255, 255, 255, 0.38);

		box-shadow:
			0 8px 18px rgba(15, 23, 42, 0.08),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);
	}

	.btn-primary:hover,
	.btn-secondary:hover {
		transform: translateY(-2px);
	}

	.option-btn:focus-visible,
	.btn-primary:focus-visible,
	.btn-secondary:focus-visible {
		outline: 3px solid rgba(74, 144, 226, 0.35);
		outline-offset: 3px;
	}

	@media (max-width: 820px) {
		.materials-stage {
			min-height: auto;
		}

		.stage-header {
			flex-direction: column;
		}

		.completion-card {
			width: 100%;
		}

		.picker-shell {
			grid-template-columns: 1fr;
			overflow: visible;
		}

		.room-svg-wrap {
			aspect-ratio: 3 / 2;
			flex: initial;
		}

		.options-grid {
			overflow: visible;
		}
	}

	@media (max-width: 560px) {
		.picker-header {
			flex-direction: column;
		}

		.options-grid {
			grid-template-columns: 1fr;
		}

		.nav {
			flex-direction: column-reverse;
			align-items: stretch;
		}

		.btn-primary,
		.btn-secondary {
			width: 100%;
		}
	}
</style>
