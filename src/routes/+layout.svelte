<script lang="ts">
  import '../app.css';
  import 'lenis/dist/lenis.css';
  import { onMount } from 'svelte';
  import { localeStore } from '$lib/stores/locale.svelte';
  import { page } from '$app/state';
  import { initLenis } from '$lib/utils/lenis';
  import { defaultLocaleFor, isFreelanceUrl } from '$lib/utils/routeLocale';
  import Nav from '$lib/components/layout/Nav.svelte';
  import Footer from '$lib/components/layout/Footer.svelte';
  import FreelanceNav from '$lib/components/layout/FreelanceNav.svelte';
  import FreelanceFooter from '$lib/components/layout/FreelanceFooter.svelte';
  import NotebookMargin from '$lib/components/ui/NotebookMargin.svelte';

  let { children } = $props();
  let appMounted = $state(true);

  const isFreelance = $derived(isFreelanceUrl(page.url));

  // Bahasa bawaan route harus terpasang SEBELUM child dirender: sinkron untuk
  // SSR/prerender + hidrasi, lalu $effect.pre untuk navigasi client-side.
  localeStore.setRouteDefault(defaultLocaleFor(page.url));
  $effect.pre(() => {
    localeStore.setRouteDefault(defaultLocaleFor(page.url));
  });

  // Only send event names and public paths to the local analytics queue.
  // Do not include form fields, message text or query strings.
  function recordClick(event: MouseEvent) {
    if (!(event.target instanceof Element)) return;
    const link = event.target.closest('a');
    if (!link) return;
    const action =
      link.hostname === 'wa.me'
        ? 'whatsapp_click'
        : link.hostname.endsWith('linkedin.com')
          ? 'linkedin_click'
          : link.pathname.startsWith('/cv/')
            ? 'cv_download'
            : link.pathname.startsWith('/work/')
              ? 'case_study_open'
              : null;
    if (!action) return;
    const analytics = window as Window & { dataLayer?: Record<string, string>[] };
    (analytics.dataLayer ??= []).push({
      event: action,
      source: location.pathname,
      section: link.closest('section')?.id || link.closest('header,nav,footer')?.tagName.toLowerCase() || 'main',
      destination: link.origin === location.origin ? link.pathname : link.hostname,
    });
  }
  onMount(() => {
    localeStore.init();
    document.addEventListener('click', recordClick, true);
    document.documentElement.classList.add('hydrated');

    const cleanupLenis = initLenis();

    const enableTestTeardown = new URLSearchParams(window.location.search).has('test-teardown');
    const teardownApp = () => (appMounted = false);
    if (enableTestTeardown) window.addEventListener('portfolio:test-teardown', teardownApp, { once: true });

    return () => {
      document.removeEventListener('click', recordClick, true);
      cleanupLenis?.();
      if (enableTestTeardown) window.removeEventListener('portfolio:test-teardown', teardownApp);
    };
  });
</script>

{#if appMounted}
  <NotebookMargin />
  {#if isFreelance}
    <FreelanceNav />
    <div id="page-background">
      {@render children()}
      <FreelanceFooter />
    </div>
  {:else}
    <Nav />
    <div id="page-background">
      {@render children()}
      <Footer />
    </div>
  {/if}
{/if}
