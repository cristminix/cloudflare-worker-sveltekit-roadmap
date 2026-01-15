<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
	import { Label } from '$lib/components/ui/label';
	import { Input } from '$lib/components/ui/input';
	import { Textarea } from '$lib/components/ui/textarea';
</script>

<svelte:head>
	<title>Home - Cloudflare SvelteKit</title>
	<meta name="description" content="Modern web app built with SvelteKit, Shadcn, and deployed on Cloudflare" />
</svelte:head>

<div class="container py-8">
	<!-- Hero Section -->
	<section class="mb-16 text-center">
		<Card class="mx-auto max-w-2xl">
			<CardHeader>
				<CardTitle class="text-3xl">Welcome to Cloudflare SvelteKit</CardTitle>
				<CardDescription>
					A modern web application built with SvelteKit, Shadcn UI components, and deployed on Cloudflare Workers
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="flex justify-center gap-4">
					<Button asChild>
						<a href="/about">Learn More</a>
					</Button>
					<Button variant="outline" asChild>
						<a href="https://svelte.dev/docs/kit">Documentation</a>
					</Button>
				</div>
			</CardContent>
		</Card>
	</section>

	<!-- Features Section -->
	<section class="mb-16">
		<h2 class="mb-8 text-2xl font-bold text-center">Features</h2>
		<div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
			<Card>
				<CardHeader>
					<CardTitle class="text-lg">SvelteKit</CardTitle>
					<CardDescription>Full-stack framework for web applications</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Lightning fast, with excellent developer experience and flexible routing.</p>
				</CardContent>
				<CardFooter>
					<Badge>Framework</Badge>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle class="text-lg">Shadcn UI</CardTitle>
					<CardDescription>Beautifully designed components</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Accessible, customizable, and easy to use UI components.</p>
				</CardContent>
				<CardFooter>
					<Badge>UI Library</Badge>
				</CardFooter>
			</Card>

			<Card>
				<CardHeader>
					<CardTitle class="text-lg">Cloudflare Workers</CardTitle>
					<CardDescription>Deploy globally at the edge</CardDescription>
				</CardHeader>
				<CardContent>
					<p>Fast, secure, and scalable deployment platform.</p>
				</CardContent>
				<CardFooter>
					<Badge>Deployment</Badge>
				</CardFooter>
			</Card>
		</div>
	</section>

	<!-- Interactive Section -->
	<section class="mb-16">
		<h2 class="mb-8 text-2xl font-bold text-center">Try Our Components</h2>
		<Card class="max-w-2xl mx-auto">
			<CardHeader>
				<CardTitle class="text-lg">Interactive Demo</CardTitle>
				<CardDescription>Experience the power of Shadcn UI components</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="space-y-4">
					<div>
						<Label for="email">Email</Label>
						<Input id="email" type="email" placeholder="your.email@example.com" />
					</div>
					<div>
						<Label for="message">Message</Label>
						<Textarea id="message" placeholder="Type your message here..." rows={4} />
					</div>
					<div class="flex items-center space-x-2">
						<Button type="submit">Submit</Button>
						<Button variant="outline">Cancel</Button>
					</div>
				</div>
			</CardContent>
		</Card>
	</section>

	<!-- Team Section -->
	<section>
		<h2 class="mb-8 text-2xl font-bold text-center">Our Team</h2>
		<div class="flex justify-center gap-8">
			<div class="flex flex-col items-center">
				<Avatar class="h-16 w-16">
					<AvatarImage src="https://github.com/shadcn.png" alt="@shadcn" />
					<AvatarFallback>CN</AvatarFallback>
				</Avatar>
				<p class="mt-2 font-medium">Svelte Developer</p>
			</div>
			<div class="flex flex-col items-center">
				<Avatar class="h-16 w-16">
					<AvatarImage src="https://github.com/svelte.png" alt="@svelte" />
					<AvatarFallback>SV</AvatarFallback>
				</Avatar>
				<p class="mt-2 font-medium">Frontend Expert</p>
			</div>
		</div>
	</section>

	<Separator class="my-12" />

	<div class="text-center">
		<p class="text-muted-foreground">Built with ❤️ using SvelteKit and Shadcn UI</p>
	</div>
</div>
