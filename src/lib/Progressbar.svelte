<script>
	let { stage = 1 } = $props();

	const steps = [
		{ n: 1, label: 'Choose Room' },
		{ n: 2, label: 'Select Materials' },
		{ n: 3, label: 'Review & Summary' }
	];
</script>

<div class="progress-bar">
	{#each steps as step, i}
		<div class="step" class:done={stage > step.n} class:active={stage === step.n}>
			<div class="circle">{stage > step.n ? '✓' : step.n}</div>
			<span class="label">{step.label}</span>
		</div>
		{#if i < steps.length - 1}
			<div class="line" class:filled={stage > step.n}></div>
		{/if}
	{/each}
</div>

<style>
	.progress-bar {
		position: relative;

		display: flex;
		align-items: center;
		gap: 0;

		margin-bottom: 32px;
		padding: 18px 20px;

		border-radius: 20px;
		border: 1px solid rgba(255, 255, 255, 0.45);

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.16));

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 14px 36px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.7);

		overflow: hidden;
	}

	.progress-bar::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.55), transparent 45%);

		opacity: 0.4;
	}

	.step {
		position: relative;
		z-index: 1;

		display: flex;
		flex-direction: column;
		align-items: center;
		gap: 8px;

		min-width: 90px;
	}

	.circle {
		width: 34px;
		height: 34px;
		border-radius: 50%;

		border: 1.5px solid rgba(255, 255, 255, 0.55);

		background: rgba(255, 255, 255, 0.28);
		backdrop-filter: blur(12px);
		-webkit-backdrop-filter: blur(12px);

		display: flex;
		align-items: center;
		justify-content: center;

		font-size: 0.85rem;
		font-weight: 700;
		color: #646d7b;

		box-shadow:
			0 8px 18px rgba(15, 23, 42, 0.08),
			inset 0 1px 0 rgba(255, 255, 255, 0.7);

		transition:
			background 0.2s ease,
			border-color 0.2s ease,
			color 0.2s ease,
			box-shadow 0.2s ease,
			transform 0.2s ease;
	}

	.step.active .circle {
		border-color: rgba(74, 144, 226, 0.8);

		background: linear-gradient(135deg, rgba(74, 144, 226, 0.95), rgba(96, 165, 250, 0.72));

		color: white;

		box-shadow:
			0 10px 24px rgba(74, 144, 226, 0.35),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);

		transform: translateY(-1px);
	}

	.step.done .circle {
		border-color: rgba(72, 187, 120, 0.85);

		background: linear-gradient(135deg, rgba(72, 187, 120, 0.95), rgba(104, 211, 145, 0.75));

		color: white;

		box-shadow:
			0 10px 24px rgba(72, 187, 120, 0.35),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);
	}

	.label {
		font-size: 0.75rem;
		font-weight: 600;
		/* color: #94a3b8; */
		color: #646d7b;
		white-space: nowrap;

		transition:
			color 0.2s ease,
			font-weight 0.2s ease;
	}

	.step.active .label {
		color: #2563eb;
		font-weight: 700;
	}

	.step.done .label {
		color: #16a34a;
		font-weight: 700;
	}

	.line {
		position: relative;
		z-index: 1;

		flex: 1;
		height: 4px;
		margin-bottom: 26px;

		border-radius: 999px;
		background: rgba(255, 255, 255, 0.35);

		box-shadow:
			inset 0 1px 1px rgba(255, 255, 255, 0.35),
			0 4px 10px rgba(15, 23, 42, 0.15);

		overflow: hidden;
		transition: background 0.3s ease;
	}

	.line.filled {
		background: linear-gradient(90deg, rgba(72, 187, 120, 0.95), rgba(104, 211, 145, 0.7));

		box-shadow:
			0 6px 16px rgba(72, 187, 120, 0.2),
			inset 0 1px 0 rgba(255, 255, 255, 0.5);
	}

	@media (max-width: 520px) {
		.progress-bar {
			padding: 16px 12px;
		}

		.step {
			min-width: 72px;
		}

		.label {
			font-size: 0.68rem;
		}

		.circle {
			width: 30px;
			height: 30px;
			font-size: 0.78rem;
		}
	}
</style>
