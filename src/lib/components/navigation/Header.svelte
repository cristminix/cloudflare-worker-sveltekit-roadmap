<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import ThemeToggle from '$lib/components/theme/ThemeToggle.svelte';
	import { Label } from '$lib/components/ui/label';
	import { Separator } from '$lib/components/ui/separator';
	import { Card, CardContent, CardHeader, CardTitle } from '$lib/components/ui/card';
</script>

<header class="sticky top-0 z-50 w-full border-b border-border/40 bg-background/95 backdrop-blur">
	<div class="container flex h-16 items-center">
		<div class="mr-4 flex">
			<a href="/" class="mr-6 flex items-center space-x-2">
				<span class="hidden font-bold sm:inline-block">Cloudflare SvelteKit</span>
			</a>
		</div>
		<nav class="flex flex-1 items-center justify-between space-x-2 md:space-x-4">
			<div class="flex items-center space-x-2">
				<Button variant="ghost" asChild>
					<a href="/">Home</a>
				</Button>
				<Button variant="ghost" asChild>
					<a href="/about">About</a>
				</Button>
			</div>
			<div class="flex items-center gap-2">
				<ThemeToggle />
			</div>
		</nav>
	</div>
</header>