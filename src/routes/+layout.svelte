<script lang="ts">
	import Navbar from "@/components/Navbar.svelte";
	import "@/app.css";

	let { children } = $props();
</script>

<Navbar />
<main class="h-max min-h-screen w-screen">
	{@render children()}
</main>
