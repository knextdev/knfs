<script lang="ts">
	let { title = "", class: additionalClasses = "", children = () => {}, ...rest } = $props();
</script>

<svelte:head>
	<title>{`${title}`}</title>
</svelte:head>

<div
	class={[
		"xs:px-12 mx-auto h-max min-h-screen w-screen max-w-3xl px-8 py-36 sm:px-16 sm:py-40 md:py-48 lg:px-0",
		additionalClasses
	]}
	{...rest}
>
	{@render children()}
</div>
