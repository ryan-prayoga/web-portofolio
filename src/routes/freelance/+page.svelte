<script lang="ts">
  import { localeStore } from '$lib/stores/locale.svelte';
  import { FREELANCE_CONFIG, businessShowcases, getWhatsAppUrl } from '$lib/data/freelanceData';
  import FreelanceFaq from '$lib/components/sections/freelance/FreelanceFaq.svelte';
  import { freelanceCopy } from '$lib/data/freelanceCopy';
  import Icon from '$lib/components/Icon.svelte';
  import TapedPhoto from '$lib/components/ui/TapedPhoto.svelte';
  import SketchRule from '$lib/components/ui/SketchRule.svelte';
  import { drawButton, drawCard } from '$lib/actions/drawably';

  const locale = $derived(localeStore.value);

  const heroWork = businessShowcases.find((item) => item.project.slug === 'putraselamatmakmur')!;
  const SITE_URL = 'https://freelance.ryanprayoga.dev';
  const OG_IMAGE = 'https://ryanprayoga.dev/og-image.jpg';

  const TITLE = $derived(
    locale === 'id'
      ? 'Jasa Pembuatan Website Bisnis di Tangerang — Ryan Prayoga'
      : 'Business Website Development in Tangerang — Ryan Prayoga',
  );

  const DESCRIPTION = $derived(
    locale === 'id'
      ? 'Jasa pembuatan website portofolio dan profil bisnis profesional untuk usaha jasa, rental, travel, resto, dan UMKM. Konsultasi gratis langsung dengan Ryan lewat WhatsApp.'
      : 'Custom business website and portfolio development for services, rentals, travel, dining, and local enterprises. Get a free consultation with Ryan on WhatsApp.',
  );

  const serviceJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'ProfessionalService',
    name: 'Ryan Prayoga — Jasa Pembuatan Website Bisnis di Tangerang',
    url: SITE_URL,
    inLanguage: 'id',
    image: 'https://ryanprayoga.dev/photo/ryan-700.jpg',
    address: {
      '@type': 'PostalAddress',
      addressLocality: 'Tangerang',
      addressCountry: 'ID',
    },
    founder: {
      '@type': 'Person',
      name: 'Ryan Prayoga',
      jobTitle: 'Fullstack Developer',
      url: 'https://ryanprayoga.dev',
      sameAs: [FREELANCE_CONFIG.github, FREELANCE_CONFIG.linkedin],
    },
    hasOfferCatalog: {
      '@type': 'OfferCatalog',
      name: 'Layanan website',
      itemListElement: freelanceCopy.id.services.items.map((item) => ({
        '@type': 'Service',
        name: item.tag,
        description: item.body,
      })),
    },
  };
  const t = $derived(freelanceCopy[locale]);
  const id = $derived(locale === 'id');
  let scrollY = $state(0);
</script>

<svelte:head>
  <title>{TITLE}</title>
  <meta name="description" content={DESCRIPTION} />
  <meta name="author" content="Ryan Prayoga" />
  <meta name="robots" content="index, follow" />
  <link rel="canonical" href={SITE_URL} />
  <meta property="og:type" content="website" />
  <meta property="og:site_name" content="Ryan Prayoga Freelance" />
  <meta property="og:locale" content={locale === 'id' ? 'id_ID' : 'en_US'} />
  <meta property="og:locale:alternate" content={locale === 'id' ? 'en_US' : 'id_ID'} />
  <meta property="og:title" content={TITLE} />
  <meta property="og:description" content={DESCRIPTION} />
  <meta property="og:url" content={SITE_URL} />
  <meta property="og:image" content={OG_IMAGE} />
  <meta property="og:image:type" content="image/jpeg" />
  <meta property="og:image:width" content="1200" />
  <meta property="og:image:height" content="630" />
  <meta property="og:image:alt" content={TITLE} />
  <meta name="twitter:card" content="summary_large_image" />
  <meta name="twitter:title" content={TITLE} />
  <meta name="twitter:description" content={DESCRIPTION} />
  <meta name="twitter:image" content={OG_IMAGE} />
  {@html `<script type="application/ld+json">${JSON.stringify(serviceJsonLd)}</` + `script>`}
</svelte:head>

<svelte:window bind:scrollY />
{#snippet consult()}
  <a
    href={getWhatsAppUrl(t.message)}
    target="_blank"
    rel="noopener noreferrer"
    use:drawButton={{ variant: 'solid', resketchOnHover: true }}
    class="inline-flex items-center gap-2 px-5 py-3 font-display text-lg bg-accent text-paper"
    ><Icon name="message" size={19} />{t.hero.cta}</a
  >
{/snippet}
{#snippet preview(project: (typeof businessShowcases)[number]['project'], hero = false)}
  <div class="group relative mr-4 mb-6">
    <TapedPhoto tilt={project.slug === 'putraselamatmakmur' ? -2 : 2}>
      <img
        width="1100"
        height="688"
        loading={hero ? 'eager' : 'lazy'}
        src={project.thumbnail}
        alt={project.name}
        class="w-full"
      />
    </TapedPhoto>
    <img
      width="390"
      height="800"
      loading={hero ? 'eager' : 'lazy'}
      src="/v3/projects/{project.slug}-mobile.webp"
      alt="{project.name} · mobile"
      class="absolute -right-4 -bottom-6 w-[24%] rotate-3 rounded-xl border-4 border-[#242424] shadow-lg"
    />
  </div>
{/snippet}
<main id="top">
  <header class="mx-auto max-w-6xl px-6 pt-28 pb-14 md:pt-36 md:pb-24 grid items-center gap-12 md:grid-cols-2">
    <div>
      <h1 class="text-4xl leading-[1.09] tracking-tight text-balance lg:text-5xl">{t.hero.title}</h1>
      <p class="mt-5 text-muted leading-relaxed max-w-prose">{t.hero.body}</p>
      <div class="mt-7 flex flex-wrap items-center gap-5">
        {@render consult()}<a
          class="font-display text-lg underline underline-offset-4 hover:text-accent"
          href="#showcase">{t.hero.see}</a
        >
      </div>
    </div>
    <a href="#showcase" aria-label={t.hero.see}
      >{@render preview(heroWork.project, true)}<span class="font-display text-muted text-lg"
        >{heroWork.project.name} · {heroWork.type[locale]}</span
      ></a
    >
  </header>
  <section id="showcase">
    <SketchRule seed={33} class="text-ink/40 mb-10" />
    <h2>{id ? 'Website dan aplikasi yang sudah digunakan' : 'Websites and apps in use'}</h2>
    {#each businessShowcases as item, i (item.project.slug)}
      <article class="grid gap-7 md:grid-cols-2 md:gap-14 items-center mt-12">
        <a
          href={item.project.destination.href}
          target="_blank"
          rel="noopener noreferrer"
          class={i % 2 === 0 ? 'md:order-last' : ''}>{@render preview(item.project)}</a
        >
        <div>
          <p class="font-display text-lg text-accent">{item.type[locale]}</p>
          <h3 class="text-3xl">{item.project.name}</h3>
          <p class="my-4 text-muted leading-relaxed">{item.body[locale]}</p>
          <div class="flex flex-wrap gap-4 font-display text-lg underline underline-offset-4">
            <a href={item.project.destination.href} target="_blank" rel="noopener noreferrer"
              >{id ? 'Buka website' : 'Visit site'}</a
            >
            <a
              class="text-accent"
              href={getWhatsAppUrl(
                id
                  ? 'Halo Ryan, saya ingin konsultasi gratis untuk website seperti ' + item.project.name
                  : 'Hi Ryan, I’d like a free consultation for a site like ' + item.project.name,
              )}>{id ? 'Diskusikan proyek serupa' : 'Discuss a similar project'}</a
            >
          </div>
        </div>
      </article>
    {/each}
  </section>

  <section id="why-us" class="flex flex-col sm:flex-row sm:items-center gap-9">
    <div class="w-32 shrink-0 sm:w-44">
      <TapedPhoto
        ><img src="/photo/ryan-480.webp" alt="Ryan Prayoga" loading="lazy" width="480" height="600" /></TapedPhoto
      >
    </div>
    <div>
      <h2>{id ? 'Halo, saya Ryan.' : 'Hi, I’m Ryan.'}</h2>
      <p class="my-4 max-w-prose leading-relaxed text-muted">
        {id
          ? 'Selama lebih dari empat tahun, saya membangun aplikasi web dan mobile untuk perusahaan dan instansi pemerintah. Di Traspac, saya pernah memimpin tim beranggotakan lima orang. Dari obrolan pertama sampai website online, Anda berkomunikasi langsung dengan saya.'
          : 'I’ve spent over four years building web and mobile apps for businesses and government agencies, including leading a team of five at Traspac. You’ll work directly with me from our first chat through launch.'}
      </p>
      <a href={FREELANCE_CONFIG.mainPortfolioUrl} class="font-display text-lg text-accent underline"
        >{id ? 'Lihat pengalaman saya' : 'Explore my experience'}</a
      >
    </div>
  </section>
  <section id="services">
    <h2>{t.services.heading}</h2>
    <div class="grid gap-5 mt-8 sm:grid-cols-2 lg:grid-cols-3">
      {#each t.services.items as service (service.icon)}
        <a
          use:drawCard={{ resketchOnHover: true }}
          class="p-6 hover:text-accent"
          href={getWhatsAppUrl(
            id
              ? 'Halo Ryan, saya ingin konsultasi gratis tentang ' + service.tag
              : 'Hi Ryan, I’d like a free consultation about ' + service.tag,
          )}
        >
          <Icon name={service.icon} size={25} />
          <h3 class="mt-3 text-2xl">{service.tag}</h3>
          <p class="my-3 text-muted leading-relaxed">{service.body}</p>
          <span class="text-accent font-display text-lg">{id ? 'Tanya via WhatsApp' : 'Ask on WhatsApp'}</span></a
        >
      {/each}
    </div>
  </section>
  <section id="process">
    <SketchRule seed={42} class="text-ink/40 mb-10" />
    <h2>{id ? 'Dari obrolan pertama sampai online' : 'From first chat to launch'}</h2>
    <ol class="grid gap-8 mt-8 md:grid-cols-3">
      {#each t.process as step, i (step[0])}<li>
          <h3 class="text-2xl"><span class="text-accent">0{i + 1}.</span> {step[0]}</h3>
          <p class="mt-3 text-muted leading-relaxed">{step[1]}</p>
        </li>{/each}
    </ol>
  </section>
  <FreelanceFaq />
  <section id="contact" class="text-center">
    <h2>{id ? 'Punya ide untuk website usaha Anda?' : 'Have a website in mind?'}</h2>
    <p class="mx-auto mt-4 mb-7 max-w-lg text-muted">
      {id
        ? 'Kirim cerita singkat tentang usaha Anda. Saya bantu pilih fitur yang paling berguna dan susun penawaran sesuai anggaran Anda.'
        : 'Tell me about your business. I’ll help you prioritise features and prepare a proposal that fits your budget.'}
    </p>
    {@render consult()}
    <div class="mt-6">
      <a class="underline text-sm" href="mailto:{FREELANCE_CONFIG.email}">{FREELANCE_CONFIG.email}</a>
    </div>
  </section>
  {#if scrollY > 650}<a
      href={getWhatsAppUrl(t.message)}
      aria-label={t.hero.cta}
      class="fixed z-40 right-4 bottom-5 rounded-full p-3 bg-accent text-paper shadow-lg md:hidden"
      ><Icon name="message" size={23} /></a
    >{/if}
</main>

<style>
  section {
    max-width: 64rem;
    margin: auto;
    padding: 2.5rem 1.5rem;
    scroll-margin-top: 4rem;
  }
  h2 {
    font-size: clamp(1.85rem, 4vw, 2.45rem);
    line-height: 1.12;
    text-wrap: balance;
  }
  a:hover {
    color: var(--color-accent);
  }
  a.bg-accent:hover {
    color: var(--color-paper);
    opacity: 0.9;
  }
</style>
