<script lang="ts">
	import { Button } from '$lib/components/ui/button';
	import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '$lib/components/ui/card';
	import { Badge } from '$lib/components/ui/badge';
	import { Separator } from '$lib/components/ui/separator';
	import { Label } from '$lib/components/ui/label';
	import { Input } from '$lib/components/ui/input';
	import { Textarea } from '$lib/components/ui/textarea';
	import { Select, SelectContent, SelectItem, SelectTrigger } from '$lib/components/ui/select';
	import { Switch } from '$lib/components/ui/switch';
	import { Avatar, AvatarFallback, AvatarImage } from '$lib/components/ui/avatar';
</script>

<svelte:head>
	<title>About - Cloudflare SvelteKit</title>
	<meta name="description" content="Learn more about our Cloudflare SvelteKit project" />
</svelte:head>

<div class="container py-8">
	<!-- About Section -->
	<section class="mb-16">
		<Card class="max-w-4xl mx-auto">
			<CardHeader>
				<CardTitle class="text-3xl">About Our Project</CardTitle>
				<CardDescription>
					Learn more about our Cloudflare SvelteKit application and its features
				</CardDescription>
			</CardHeader>
			<CardContent>
				<div class="space-y-6">
					<p>
						This project demonstrates a modern web application built with cutting-edge technologies.
						It combines the power of SvelteKit for full-stack development, Shadcn UI for beautiful
						and accessible components, and Cloudflare Workers for edge deployment.
					</p>
					<p>
						The application showcases best practices in web development, including responsive design,
						accessibility, and performance optimization.
					</p>

					<div class="grid grid-cols-1 md:grid-cols-2 gap-6 mt-8">
						<div>
							<h3 class="text-lg font-semibold mb-3">Technologies Used</h3>
							<div class="flex flex-wrap gap-2">
								<Badge variant="default">SvelteKit</Badge>
								<Badge variant="default">TypeScript</Badge>
								<Badge variant="default">Tailwind CSS</Badge>
								<Badge variant="default">Shadcn UI</Badge>
								<Badge variant="default">Cloudflare Workers</Badge>
								<Badge variant="default">Vitest</Badge>
							</div>
						</div>
						<div>
							<h3 class="text-lg font-semibold mb-3">Features</h3>
							<ul class="list-disc pl-5 space-y-1">
								<li>Responsive Design</li>
								<li>Dark/Light Mode</li>
								<li>Accessible Components</li>
								<li>Edge Deployment</li>
								<li>Modern UI/UX</li>
							</ul>
						</div>
					</div>
				</div>
			</CardContent>
		</Card>
	</section>

	<!-- Contact Form Section -->
	<section class="mb-16">
		<Card class="max-w-2xl mx-auto">
			<CardHeader>
				<CardTitle class="text-xl">Contact Us</CardTitle>
				<CardDescription>
					Have questions? Send us a message and we'll get back to you as soon as possible.
				</CardDescription>
			</CardHeader>
			<CardContent>
				<form class="space-y-6">
					<div class="grid grid-cols-1 md:grid-cols-2 gap-6">
						<div>
							<Label for="firstName">First Name</Label>
							<Input id="firstName" placeholder="John" />
						</div>
						<div>
							<Label for="lastName">Last Name</Label>
							<Input id="lastName" placeholder="Doe" />
						</div>
					</div>
					<div>
						<Label for="email">Email</Label>
						<Input id="email" type="email" placeholder="john.doe@example.com" />
					</div>
					<div>
						<Label for="subject">Subject</Label>
						<Select>
							<SelectTrigger>
								<span class="truncate">Select a subject</span>
							</SelectTrigger>
							<SelectContent>
								<SelectItem value="general">General Inquiry</SelectItem>
								<SelectItem value="support">Support</SelectItem>
								<SelectItem value="feedback">Feedback</SelectItem>
								<SelectItem value="feature">Feature Request</SelectItem>
							</SelectContent>
						</Select>
					</div>
					<div>
						<Label for="message">Message</Label>
						<Textarea id="message" placeholder="Type your message here..." rows={5} />
					</div>
					<div class="flex items-center space-x-2">
						<Switch id="newsletter" />
						<Label for="newsletter">Subscribe to newsletter</Label>
					</div>
					<div>
						<Button type="submit" class="w-full">Send Message</Button>
					</div>
				</form>
			</CardContent>
		</Card>
	</section>

	<!-- Team Section -->
	<section>
		<div class="text-center mb-10">
			<h2 class="text-2xl font-bold">Meet Our Team</h2>
			<p class="text-muted-foreground mt-2">The people behind this amazing project</p>
		</div>

		<div class="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-4xl mx-auto">
			<div class="flex flex-col items-center text-center">
				<Avatar class="h-24 w-24 mb-4">
					<AvatarImage src="https://github.com/shadcn.png" alt="Team Member" />
					<AvatarFallback class="text-xl">TM</AvatarFallback>
				</Avatar>
				<h3 class="text-lg font-semibold">Jane Cooper</h3>
				<p class="text-muted-foreground text-sm">Lead Developer</p>
				<p class="text-sm mt-2 text-muted-foreground">Expert in SvelteKit and modern web technologies</p>
			</div>

			<div class="flex flex-col items-center text-center">
				<Avatar class="h-24 w-24 mb-4">
					<AvatarImage src="https://github.com/svelte.png" alt="Team Member" />
					<AvatarFallback class="text-xl">SM</AvatarFallback>
				</Avatar>
				<h3 class="text-lg font-semibold">John Doe</h3>
				<p class="text-muted-foreground text-sm">UI/UX Designer</p>
				<p class="text-sm mt-2 text-muted-foreground">Specialist in Shadcn UI and accessibility</p>
			</div>

			<div class="flex flex-col items-center text-center">
				<Avatar class="h-24 w-24 mb-4">
					<AvatarImage src="https://github.com/cloudflare.png" alt="Team Member" />
					<AvatarFallback class="text-xl">CM</AvatarFallback>
				</Avatar>
				<h3 class="text-lg font-semibold">Alex Johnson</h3>
				<p class="text-muted-foreground text-sm">DevOps Engineer</p>
				<p class="text-sm mt-2 text-muted-foreground">Cloudflare Workers deployment specialist</p>
			</div>
		</div>
	</section>

	<Separator class="my-12" />

	<div class="text-center">
		<p class="text-muted-foreground">© {new Date().getFullYear()} Cloudflare SvelteKit Project. All rights reserved.</p>
	</div>
</div>