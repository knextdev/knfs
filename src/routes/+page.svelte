<script>
	import BaseBody from "@/components/BaseBody.svelte";
	import Button from "@/components/Button.svelte";
</script>

<BaseBody title="Home" class="flex flex-col justify-center gap-8">
	<h1 class="text-4xl font-bold">Home</h1>
	<div class="space-x-4">
		<Button variant="primary" href="https://www.roblox.com/games/10784432082">Go to game</Button>
		<Button href="/updates">Explore updates</Button>
	</div>
</BaseBody>
