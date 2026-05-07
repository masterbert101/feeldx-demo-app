<script>
	import ProgressBar from '$lib/Progressbar.svelte';
	import RoomSelector from '$lib/RoomSelector.svelte';
	import MaterialPicker from '$lib/MaterialPicker.svelte';
	import ReviewSummary from '$lib/Reviewsummary.svelte';
	import { store } from '$lib/stores/Configuration.svelte';
</script>

<div class="app">
	<header>
		<h1>Room Configurator</h1>
		<p>Design your perfect room by selecting materials and furniture</p>
	</header>

	<main>
		<ProgressBar stage={store.stage} />

		{#if store.stage === 1}
			<RoomSelector />
		{:else if store.stage === 2}
			<MaterialPicker />
		{:else if store.stage === 3}
			<ReviewSummary />
		{/if}
	</main>
</div>

<style>
	:global(*, *::before, *::after) {
		box-sizing: border-box;
	}
	:global(body) {
		margin: 0;
		color: #1a1a1a;
		background:
			radial-gradient(circle at top left, rgba(74, 144, 226, 0.35), transparent 32%),
			radial-gradient(circle at bottom right, rgba(160, 120, 255, 0.25), transparent 34%),
			linear-gradient(135deg, #eef5ff, #f8fbff);
	}

	.app {
		max-width: 860px;
		margin: 0 auto;
		padding: 24px 16px 60px;
	}

	header {
		margin-bottom: 32px;
	}
	header h1 {
		margin: 0 0 4px;
		font-size: 1.8rem;
	}
	header p {
		margin: 0;
		color: #888;
		font-size: 0.95rem;
	}

	main {
		position: relative;

		background: rgba(255, 255, 255, 0.22);
		border: 1px solid rgba(255, 255, 255, 0.45);
		border-radius: 20px;

		padding: 28px 24px;

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 18px 45px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.7);

		overflow: hidden;
	}

	main::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.55), transparent 45%);

		opacity: 0.45;
	}
</style>
