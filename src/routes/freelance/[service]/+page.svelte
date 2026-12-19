<script lang="ts">
  import { localeStore } from '$lib/stores/locale.svelte';
  import { businessShowcases, getWhatsAppUrl, FREELANCE_CONFIG } from '$lib/data/freelanceData';
  import { freelanceCopy } from '$lib/data/freelanceCopy';
  import TapedPhoto from '$lib/components/ui/TapedPhoto.svelte';
  import { drawButton } from '$lib/actions/drawably';
  import type { PageProps } from './$types';
  let { data }: PageProps = $props();
  const locale = $derived(localeStore.value);
  const id = $derived(locale === 'id');
  const content = $derived(data.service[locale]);
  const item = $derived(businessShowcases.find((s) => s.project.slug === data.service.example)!);
  const url = $derived(FREELANCE_CONFIG.mainPortfolioUrl + '/freelance/' + data.service.slug);
</script>

<svelte:head>
  <title>{content[0]} · Ryan Prayoga</title>
  <meta name="description" content={content[1]} />
  <link rel="canonical" href={url} />
  <meta property="og:title" content={content[0]} />
  <meta property="og:description" content={content[1]} />
  <meta property="og:url" content={url} />
  <meta property="og:image" content="{FREELANCE_CONFIG.mainPortfolioUrl}{item.project.thumbnail}" />
  {@html '<script type="application/ld+json">' +
    JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: content[0],
      description: content[1],
      url,
      provider: { '@type': 'Person', name: 'Ryan Prayoga', url: FREELANCE_CONFIG.mainPortfolioUrl },
    }) +
    '</' +
    'script>'}
</svelte:head>
<main id="top" class="max-w-5xl mx-auto px-6 pt-28 pb-16 sm:pt-36">
  <a class="font-display text-accent text-lg" href="/freelance#services">← {id ? 'Semua layanan' : 'All services'}</a>
  <div class="mt-6 grid md:grid-cols-[1.3fr_1fr] gap-12 items-start">
    <div>
      <h1 class="font-display text-4xl sm:text-5xl leading-tight">{content[0]}</h1>
      <p class="text-lg mt-5 leading-relaxed">{content[1]}</p>
      <p class="mt-4 leading-relaxed text-muted">{content[2]}</p>
      <h2 class="text-2xl mt-8">{id ? 'Untuk konsultasi pertama' : 'For our first conversation'}</h2>
      <p class="mt-2 leading-relaxed">{content[3]}</p>
      <a
        class="inline-flex mt-7 bg-accent text-paper font-display text-lg py-3 px-5"
        use:drawButton={{ variant: 'solid' }}
        data-service={data.service.slug}
        href={getWhatsAppUrl(
          (id ? 'Halo Ryan, saya ingin konsultasi gratis tentang ' : 'Hi Ryan, I’d like to discuss ') +
            content[0].toLowerCase() +
            '.',
        )}>{freelanceCopy[locale].hero.cta}</a
      >
      <p class="mt-4 text-muted text-sm">{freelanceCopy[locale].assurance}</p>
    </div>
    <aside>
      <h2 class="text-xl mb-6">{id ? 'Dari proyek saya' : 'From my portfolio'}</h2>
      <TapedPhoto
        ><img
          class="w-full"
          src={item.project.thumbnail}
          alt={item.project.name}
          width="1100"
          height="688"
        /></TapedPhoto
      >
      <h3 class="text-2xl mt-6">{item.project.name}</h3>
      <p class="my-3 text-muted leading-relaxed">{item.body[locale]}</p>
      <a class="text-accent underline" href="{FREELANCE_CONFIG.mainPortfolioUrl}/work/{item.project.slug}"
        >{id ? 'Baca studi kasus' : 'Read the case study'}</a
      >
    </aside>
  </div>
</main>
