export type AnalyticsEvents = {
	cta_click: { label: string; location: string };
	install_command_copy: { source: string };
	docs_search: { query: string };
	github_click: { location: string };
	download_click: { target: string };
};

declare global {
	interface Window {
		gtag?: (...args: unknown[]) => void;
	}
}

/** Sends a GA4 event. No-op outside production builds or when gtag is absent. */
export function track<E extends keyof AnalyticsEvents>(event: E, params: AnalyticsEvents[E]): void {
	if (!import.meta.env.PROD || typeof window === 'undefined') return;
	window.gtag?.('event', event, params);
}
