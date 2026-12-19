<script lang="ts">
  import { localeStore } from '$lib/stores/locale.svelte';
  import CaseEnd from './CaseEnd.svelte';
  import HandDrawnUnderline from '$lib/components/ui/HandDrawnUnderline.svelte';
  let {
    slug,
    title,
    intro,
    sections,
    back,
  }: { slug: string; title: string; intro: string; sections: string[][]; back: string } = $props();
</script>

<svelte:head
  ><title>{title} · Ryan Prayoga</title><meta name="description" content={intro} /><link
    rel="canonical"
    href="https://ryanprayoga.dev/{slug}"
  /></svelte:head
>
<main id="top" class="mx-auto max-w-3xl px-6 pt-28 pb-14 sm:pt-36">
  <a href={back} class="font-display text-lg text-accent hover:underline"
    >← {slug === 'leadership' ? (localeStore.value === 'id' ? 'Pengalaman kerja' : 'Experience') : 'Kas Badminton'}</a
  >
  <h1 class="text-4xl sm:text-5xl text-balance leading-tight mt-6">{title}</h1>
  <HandDrawnUnderline class="w-44 mt-3" />
  <p class="my-8 text-lg leading-relaxed">{intro}</p>
  {#each sections as section (section[0])}<section class="mt-8">
      <h2 class="font-display text-2xl mb-2">{section[0]}</h2>
      <p class="leading-7 text-muted">{section[1]}</p>
    </section>{/each}
  <CaseEnd {slug} />
</main>
