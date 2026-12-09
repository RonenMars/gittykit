export type AnalyticsEvents = {
	cta_click: { label: string; location: string };
	install_command_copy: { source: string };
	docs_search: { query_length: number };
	github_click: { location: string };
	download_click: { target: string };
};

declare global {
	interface Window {
		dataLayer?: unknown[];
		gtag?: (...args: unknown[]) => void;
	}
}

const CONSENT_KEY = 'gitty-analytics-consent';

export type Consent = 'granted' | 'denied' | null;

export function getConsent(): Consent {
	try {
		const v = localStorage.getItem(CONSENT_KEY);
		return v === 'granted' || v === 'denied' ? v : null;
	} catch {
		return null;
	}
}

export function setConsent(value: 'granted' | 'denied'): void {
	try {
		localStorage.setItem(CONSENT_KEY, value);
	} catch {
		// storage blocked: choice lasts for this page only
	}
}

/** Loads GA4. Call only after consent is granted. */
export function loadGA(id: string): void {
	if (window.gtag) return;
	window.dataLayer = window.dataLayer || [];
	window.gtag = function () {
		// gtag.js requires the real `arguments` object, not a rest array
		// eslint-disable-next-line prefer-rest-params
		window.dataLayer!.push(arguments);
	};
	window.gtag('js', new Date());
	window.gtag('config', id);
	const s = document.createElement('script');
	s.async = true;
	s.src = `https://www.googletagmanager.com/gtag/js?id=${encodeURIComponent(id)}`;
	document.head.appendChild(s);
}

/** Sends a GA4 event. No-op outside production builds or unless consent is granted. */
export function track<E extends keyof AnalyticsEvents>(event: E, params: AnalyticsEvents[E]): void {
	if (!import.meta.env.PROD || typeof window === 'undefined' || getConsent() !== 'granted') return;
	window.gtag?.('event', event, params);
}
