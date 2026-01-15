<script lang="ts">
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
</script>

<footer class="py-6 md:px-8 md:py-8">
	<Separator class="mb-6" />
	<div class="container flex flex-col items-center gap-4 md:flex-row md:justify-between">
		<div class="flex flex-col items-center gap-4 px-8 md:flex-row md:gap-2 md:px-0">
			<p class="text-center text-sm leading-loose text-muted-foreground md:text-left">
				Built with SvelteKit, Shadcn-Svelte, and Cloudflare Workers.
			</p>
		</div>
		<div class="flex items-center gap-2">
			<Badge variant="secondary">SvelteKit</Badge>
			<Badge variant="secondary">TypeScript</Badge>
			<Badge variant="secondary">Tailwind CSS</Badge>
			<Badge variant="secondary">Cloudflare</Badge>
		</div>
	</div>
</footer>