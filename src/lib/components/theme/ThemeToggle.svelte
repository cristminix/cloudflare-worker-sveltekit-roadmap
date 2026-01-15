<script lang="ts">
	import { Moon, Sun } from 'lucide-svelte';
	import { Button } from '$lib/components/ui/button';
	import { browser } from '$app/environment';
	import { onMount } from 'svelte';

	let isDark = $state(false);

	const toggleTheme = () => {
		isDark = !isDark;
		document.documentElement.classList.toggle('dark', isDark);

		// Store preference in localStorage
		if (browser) {
			localStorage.setItem('theme', isDark ? 'dark' : 'light');
		}
	};

	// Apply saved theme from localStorage or system preference on mount
	onMount(() => {
		if (!browser) return;

		const savedTheme = localStorage.getItem('theme');

		if (savedTheme) {
			isDark = savedTheme === 'dark';
		} else {
			// Use system preference as fallback
			const systemPrefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
			isDark = systemPrefersDark;
		}

		document.documentElement.classList.toggle('dark', isDark);

		// Listen for system preference changes
		const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
		const handleSystemThemeChange = (e: MediaQueryListEvent) => {
			if (!localStorage.getItem('theme')) {
				isDark = e.matches;
				document.documentElement.classList.toggle('dark', e.matches);
			}
		};

		mediaQuery.addEventListener('change', handleSystemThemeChange);

		return () => {
			mediaQuery.removeEventListener('change', handleSystemThemeChange);
		};
	});
</script>

<Button
	variant="ghost"
	size="icon"
	on:click={toggleTheme}
	aria-label="Toggle theme"
	title="Toggle theme"
>
	<Sun class="h-5 w-5 rotate-0 scale-100 transition-all dark:-rotate-90 dark:scale-0" />
	<Moon class="absolute h-5 w-5 rotate-90 scale-0 transition-all dark:rotate-0 dark:scale-100" />
</Button>