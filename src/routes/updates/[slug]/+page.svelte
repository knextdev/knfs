<script lang="ts">
	import Icon from "@iconify/svelte";
	import BaseBody from "@/components/BaseBody.svelte";
	import Button from "@/components/Button.svelte";

	export let data;

	let shareIcon = "lucide:link";

	function copyLink(this: HTMLButtonElement) {
		const link = window.location.href;
		navigator.clipboard.writeText(link);

		this.disabled = true;

		shareIcon = "lucide:check";

		setTimeout(() => {
			shareIcon = "lucide:link";
			this.disabled = false;
		}, 2000);
	}

	$: pageTitle = `${data.updateTitle} ・ Updates`;
</script>

<BaseBody title={pageTitle}>
	{#if data.updateComponent}
		<div class="flex flex-col-reverse justify-between sm:flex-row sm:items-center">
			<h1 class="mt-8 text-4xl font-bold sm:mt-0">{data.updateTitle}</h1>
			<div class="mb-6 flex items-center justify-center gap-2 sm:mb-0 sm:justify-start">
				<Button variant="light" class="flex items-center gap-2 text-zinc-500" href="/updates">
					<Icon icon="lucide:arrow-left" class="size-4" />
					Back
				</Button>
				<Button variant="light" class="flex items-center gap-2 text-zinc-500" onclick={copyLink}>
					<Icon icon={shareIcon} class="size-3.5" />
					Share
				</Button>
			</div>
		</div>
		<h3 class="mb-12 mt-2 text-lg font-semibold text-zinc-500">
			Update v{data.version}
		</h3>
		<article class="prose max-w-none">
			{@render data.updateComponent()}
		</article>
	{:else}
		<p>Loading update...</p>
	{/if}
</BaseBody>
