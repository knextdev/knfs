<script>
	import BaseBody from "@/components/BaseBody.svelte";
	import Button from "@/components/Button.svelte";

	import { page } from "$app/state";
</script>

<BaseBody
	title={`Error ${page.status}`}
	class="flex flex-col items-center justify-center gap-4 text-center"
>
	<h1 class="select-none text-4xl font-bold">Something went wrong</h1>
	<h3 class="select-none text-xl font-medium text-zinc-400">Error {page.status}</h3>
	<div class="mt-8 flex w-full justify-center gap-2">
		<Button onclick={() => history.back()}>Go back</Button>
		<Button variant="primary" href="/">Go home</Button>
	</div>
</BaseBody>
