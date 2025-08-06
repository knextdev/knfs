<script lang="ts">
	import { page } from "$app/state";

	let y = $state(0);
	let currentPath = $derived(page.url.pathname);

	const navLinkBase =
		"relative text-zinc-600 hover-only:text-zinc-800 before:absolute before:inset-0 before:-mx-2 before:-my-1 text-sm";
	const navLinkActive = "before:bg-zinc-500/10 before:-z-10 before:rounded-md";

	const navLinks = [
		{
			url: "/",
			text: "Home"
		},
		{
			url: "/updates",
			text: "Updates"
		}
	];
</script>

{#snippet navLink(url: string, text: string)}
	<a
		href={url}
		class={`${
			currentPath === url || (url === "/updates" && currentPath.startsWith("/updates/"))
				? `${navLinkActive} `
				: ""
		}${navLinkBase}`}
	>
		{text}
	</a>
{/snippet}

<nav
	class={`backdrop-blur-xs fixed inset-x-0 top-0 isolate z-20 h-max border-b-[1.5px] border-transparent py-8 transition w-screen${y > 15 ? " border-zinc-300/20 bg-white/85" : ""}`}
>
	<div class="xs:px-12 mx-auto w-screen max-w-3xl px-8 sm:px-16 lg:px-0">
		<div class="flex items-center justify-center gap-6">
			<img src="/logo.png" alt="Logo" class="size-7 select-none" />
			<div class="flex items-center gap-6 md:ml-3">
				{#each navLinks as link}
					{@render navLink(link.url, link.text)}
				{/each}
			</div>
		</div>
	</div>
</nav>

<svelte:window bind:scrollY={y} />
