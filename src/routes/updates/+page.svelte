<script lang="ts">
	import BaseBody from "@/components/BaseBody.svelte";

	const modules = import.meta.glob("$lib/../content/updates/*.svx", { eager: true });

	interface Update {
		name: string;
		description: string;
		url: string;
		date: string;
	}

	const updates: Update[] = Object.entries(modules)
		.map(([path, module]) => {
			const slug = path.split("/").pop()?.replace(".svx", "");
			const { title, description, date } = (module as any).metadata;
			return {
				name: title,
				description: description,
				url: `/updates/${slug}`,
				date: new Date(date)
					.toLocaleDateString("en-US", { year: "numeric", month: "numeric", day: "numeric" })
					.replace(/\//g, "・")
			};
		})
		.sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
</script>

{#snippet post(name: string, description: string, url: string, date: string)}
	<div class="relative isolate items-center gap-4 sm:flex md:gap-8">
		<a href={url} class="peer absolute inset-0 z-10 -m-5" aria-label={`Read about ${name}`}></a>
		<div
			class="absolute inset-0 -z-50 -m-5 rounded-lg peer-hover:bg-zinc-100/50 peer-hover:shadow-sm"
		></div>
		<div class="flex select-none flex-col gap-2">
			<h2 class="xs:text-xl text-lg font-semibold">{name}</h2>
			<p class="text-sm text-zinc-500">
				{description}
			</p>
		</div>
		<hr class="hidden h-px min-w-8 grow text-zinc-200/75 sm:block" />
		<p class="mt-2 min-w-max text-xs text-zinc-400 md:text-sm">{date}</p>
	</div>
{/snippet}

<BaseBody title="Updates" class="flex flex-col gap-8">
	<h1 class="text-4xl font-bold">Updates</h1>
	<div class="mt-4 space-y-10">
		{#each updates as update}
			{@render post(update.name, update.description, update.url, update.date)}
		{/each}
	</div>
</BaseBody>
