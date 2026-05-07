<script>
	import { ROOMS } from '$lib/Catalogue';
	import { ROOM_SVGS } from '$lib/assets/Roomsvgs';
	import { store, setRoom, goTo } from '$lib/stores/Configuration.svelte';

	function chooseRoom(id) {
		setRoom(id);
		goTo(2);
	}
</script>

<div class="room-stage">
	<h2>Choose a room</h2>
	<p class="sub">Select the room you want to configure.</p>

	<div class="rooms">
		{#each ROOMS as room}
			{@const isActive = store.selectedRoom === room.id}
			<button
				type="button"
				class="room-card"
				class:active={isActive}
				aria-pressed={isActive}
				onclick={() => chooseRoom(room.id)}
			>
				<div class="room-preview" aria-hidden="true">
					{@html ROOM_SVGS[room.id]}
				</div>
				<div class="room-name">
					<span>{room.label}</span>
				</div>
			</button>
		{/each}
	</div>
</div>

<style>
	.room-stage {
		min-height: 100%;
		padding: 24px;
		border-radius: 24px;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.16));

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 14px 36px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.7);
	}

	h2 {
		margin: 0 0 6px;
		font-size: 1.4rem;
		color: #1f2937;
	}

	.sub {
		color: #64748b;
		margin: 0 0 24px;
		font-size: 0.95rem;
	}

	.rooms {
		display: grid;
		grid-template-columns: repeat(auto-fit, minmax(180px, 1fr));
		gap: 16px;
	}

	.room-card {
		position: relative;
		display: flex;
		flex-direction: column;
		gap: 12px;
		padding: 14px;

		border: 1px solid rgba(255, 255, 255, 0.45);
		border-radius: 18px;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.42), rgba(255, 255, 255, 0.16));

		backdrop-filter: blur(18px) saturate(160%);
		-webkit-backdrop-filter: blur(18px) saturate(160%);

		box-shadow:
			0 12px 30px rgba(15, 23, 42, 0.12),
			inset 0 1px 0 rgba(255, 255, 255, 0.65);

		cursor: pointer;
		text-align: left;
		overflow: hidden;

		transition:
			transform 0.18s ease,
			border-color 0.18s ease,
			background 0.18s ease,
			box-shadow 0.18s ease;
	}

	.room-card::before {
		content: '';
		position: absolute;
		inset: 0;
		pointer-events: none;

		background: linear-gradient(135deg, rgba(255, 255, 255, 0.55), transparent 45%);

		opacity: 0.45;
	}

	.room-card:hover,
	.room-card.active {
		border-color: rgba(74, 144, 226, 0.75);

		background: linear-gradient(135deg, rgba(240, 246, 255, 0.58), rgba(255, 255, 255, 0.22));

		box-shadow:
			0 18px 42px rgba(74, 144, 226, 0.22),
			inset 0 1px 0 rgba(255, 255, 255, 0.8);

		transform: translateY(-3px);
	}

	.room-card:focus-visible {
		outline: 3px solid rgba(74, 144, 226, 0.35);
		outline-offset: 3px;
	}

	.room-preview {
		position: relative;
		z-index: 1;

		aspect-ratio: 3 / 2;
		border-radius: 14px;
		overflow: hidden;

		background: rgba(255, 255, 255, 0.28);
		border: 1px solid rgba(255, 255, 255, 0.45);

		backdrop-filter: blur(10px);
		-webkit-backdrop-filter: blur(10px);

		box-shadow:
			inset 0 1px 0 rgba(255, 255, 255, 0.55),
			0 6px 18px rgba(15, 23, 42, 0.08);
	}

	.room-preview :global(svg) {
		width: 100%;
		height: 100%;
		display: block;
	}

	.room-name {
		position: relative;
		z-index: 1;

		display: flex;
		align-items: center;
		gap: 8px;

		font-weight: 700;
		color: #1f2937;
	}

	.room-card.active .room-name {
		color: #2563eb;
	}
</style>
