<script lang="ts">
  import { localeStore } from '$lib/stores/locale.svelte';
  import { featuredProjects } from '$lib/data/projects';
  import { cvLinks } from '$lib/data/cvLinks';
  import { socials } from '$lib/data/socials';
  import { uiCopy } from '$lib/data/uiCopy';
  import { drawButton } from '$lib/actions/drawably';
  import SketchRule from '$lib/components/ui/SketchRule.svelte';
  let { slug }: { slug: string } = $props();
  const locale = $derived(localeStore.value);
  const t = $derived(uiCopy[locale]);
  const pages = [
    ...featuredProjects.map((p) => ({ name: p.name, url: '/work/' + p.slug })),
    { name: 'Team Lead · Traspac', url: '/leadership' },
  ];
  const next = $derived(pages[(pages.findIndex((p) => p.url.endsWith('/' + slug)) + 1) % pages.length]);
</script>

<section class="mt-14 mb-8">
  <SketchRule seed={99} class="mb-8 text-ink/50" />
  <h2 class="font-display text-3xl">{locale === 'id' ? 'Sedang mencari rekan satu tim?' : 'Hiring for your team?'}</h2>
  <p class="my-4 leading-relaxed">{t.contact.body}<br />{t.contact.emailNote}</p>
  <div class="flex gap-5 flex-wrap items-center font-display text-lg">
    <a href={cvLinks[locale]} download use:drawButton={{ variant: 'solid' }} class="bg-accent text-paper px-5 py-2"
      >{t.hero.downloadCv}</a
    >
    {#each socials.filter((s) => s.name !== 'GitHub') as link (link.name)}<a
        href={link.url}
        class="underline underline-offset-4 hover:text-accent">{link.name === 'Email' ? t.hero.contact : link.name}</a
      >{/each}
  </div>
  <a href={next.url} class="mt-9 inline-block font-display text-xl text-accent hover:underline"
    >{locale === 'id' ? 'Studi kasus berikutnya' : 'Next case study'} · {next.name} →</a
  >
</section>
