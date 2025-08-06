<script lang="ts">
	let {
		size = "md",
		variant = "secondary",
		href = "",
		class: additionalClasses = "",
		children = () => {},
		...rest
	} = $props();

	const buttonSizes: Record<string, string> = {
		sm: "px-2 py-1 text-xs rounded-md",
		md: "px-3 py-1.5 text-sm rounded-md",
		lg: "px-5 py-2.5 text-lg rounded-lg",
		xl: "px-7 py-3.5 text-xl rounded-lg"
	};

	const buttonVariants: Record<string, string> = {
		primary: "bg-blue-500 text-white not-disabled:hover-only:highlight-white/10",
		secondary: "bg-zinc-400 text-white not-disabled:hover-only:highlight-white/10",
		light:
			"bg-white text-black border border-zinc-400/50 not-disabled:hover-only:highlight-black/2",
		dark: "bg-zinc-900 text-white not-disabled:hover-only:highlight-white/10"
	};

	const buttonBase =
		"highlight not-disabled:cursor-pointer not-disabled:hover-only:shadow-sm select-none";
</script>

{#if !href}
	<button
		class={[additionalClasses, buttonBase, buttonSizes[size], buttonVariants[variant]]}
		{...rest}
	>
		{@render children()}
	</button>
{:else}
	<a
		style="appearance: button;"
		{href}
		class={[additionalClasses, buttonBase, buttonSizes[size], buttonVariants[variant]]}
		{...rest}
	>
		{@render children()}
	</a>
{/if}
