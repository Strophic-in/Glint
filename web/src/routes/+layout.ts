import { browser } from '$app/environment';
import posthog from 'posthog-js';

// Every page is static: content pages are prerendered, app pages (login, device,
// dashboard) opt out of SSR and prerender as an empty shell that renders on the client.
export const prerender = true;
export const trailingSlash = 'never';

// Analytics runs in the browser only; skipped on localhost so dev traffic stays out of the data.
if (browser) {
	const KEY = 'phc_zKeVKiZxcVY7EqdFSRWzEk87iLLyN3YdoKDqVWz6iM8N';
	const local = ['localhost', '127.0.0.1'].includes(location.hostname);

	if (!local) {
		posthog.init(KEY, {
			api_host: 'https://us.i.posthog.com',
			person_profiles: 'identified_only',
			capture_pageview: 'history_change',
			capture_pageleave: true,
			respect_dnt: true
		});
		posthog.register({ product: 'glint' });
	}
}
