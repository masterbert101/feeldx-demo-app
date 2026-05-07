<script>
	let { room, selections, catalogue } = $props();
	let missing = $state();
	$effect(() => {
		missing = Object.keys(catalogue).filter((k) => !selections[k]);
	});
</script>

<div class="summary">
	<h2>Current Selection Summary</h2>
	<p><strong>Room:</strong> {room || '—'}</p>

	{#if Object.keys(selections)?.length > 0}
		<ul>
			{#each Object.entries(selections) as [cat, val]}
				<li><strong>{cat}:</strong> {val}</li>
			{/each}
		</ul>
	{:else}
		<p>No materials selected yet.</p>
	{/if}

	{#if missing?.length > 0}
		<p class="missing">⚠️ Not yet selected: {missing.join(', ')}</p>
	{/if}
</div>

<style>
	.summary {
		background: #f9f9f9;
		border: 1px solid #ddd;
		border-radius: 6px;
		padding: 16px;
	}
	ul {
		padding-left: 20px;
		margin: 8px 0;
	}
	li {
		margin-bottom: 4px;
		font-size: 0.95rem;
		text-transform: capitalize;
	}
	.missing {
		color: #b45309;
		font-size: 0.9rem;
	}
</style>
