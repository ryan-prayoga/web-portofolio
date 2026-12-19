<script lang="ts">
  import { tick } from 'svelte';
  import { localeStore } from '$lib/stores/locale.svelte';
  import { businessShowcases, getWhatsAppUrl } from '$lib/data/freelanceData';
  import { record } from '$lib/utils/analytics';
  import { getLenis } from '$lib/utils/lenis';
  import Icon from '$lib/components/Icon.svelte';
  let dialog: HTMLDialogElement;
  let item = $state<(typeof businessShowcases)[number]>();
  let mobile = $state(false);
  let detail = $state(false);
  let zoom = $state(false);
  const id = $derived(localeStore.value === 'id');
  const caption = $derived(detail && item ? item.detail[localeStore.value] : id ? 'Beranda' : 'Home');
  export async function open(slug: string) {
    const found = businessShowcases.find((s) => s.project.slug === slug);
    if (!found) return;
    item = found;
    detail = false;
    zoom = false;
    mobile = window.matchMedia('(max-width: 640px)').matches;
    await tick();
    dialog.showModal();
    record(
      'gallery_open',
      location.pathname === '/' && !location.hostname.startsWith('freelance.') ? 'work' : 'showcase',
      slug,
    );
    getLenis()?.stop();
  }
  function change() {
    detail = !detail;
    zoom = false;
  }
</script>

<dialog
  data-project={item?.project.slug}
  bind:this={dialog}
  aria-labelledby="gallery-title"
  data-lenis-prevent
  class="m-auto w-[94vw] max-w-5xl max-h-[94dvh] bg-paper text-ink rounded-md px-4 py-4 sm:p-6 backdrop:bg-black/70"
  onclose={() => {
    item = undefined;
    getLenis()?.start();
  }}
  onkeydown={(e) => {
    if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') change();
  }}
>
  {#if item}
    <div class="flex items-center justify-between gap-3">
      <h2 id="gallery-title" class="text-2xl">{item.project.name}</h2>
      <button type="button" class="p-2" aria-label={id ? 'Tutup' : 'Close'} onclick={() => dialog.close()}
        ><Icon name="close" size={22} /></button
      >
    </div>
    <div class="flex gap-5 font-display text-lg mb-3">
      {#each ['Desktop', id ? 'HP' : 'Mobile'] as label, i (label)}
        <button
          type="button"
          aria-pressed={mobile === Boolean(i)}
          onclick={() => {
            mobile = Boolean(i);
            zoom = false;
          }}>{label}</button
        >
      {/each}
    </div>
    <div class="overflow-auto max-h-[55dvh] bg-ink/5" data-lenis-prevent>
      <button
        class="block mx-auto"
        class:zoom
        aria-label={id ? 'Perbesar atau perkecil' : 'Toggle zoom'}
        aria-pressed={zoom}
        onclick={() => (zoom = !zoom)}
        ><img
          src="/v3/projects/{item.project.slug}{detail ? '-detail' : ''}{mobile ? '-mobile' : ''}.webp"
          alt="{item.project.name} · {caption}"
          class="max-h-[55dvh] object-contain"
        /></button
      >
    </div>
    <div class="flex justify-between items-center gap-3 mt-2">
      <button class="p-3" type="button" aria-label={id ? 'Sebelumnya' : 'Previous'} onclick={change}
        ><Icon name="arrowLeft" size={20} /></button
      >
      <span aria-live="polite" class="text-sm">{detail ? 2 : 1} / 2 · {caption}</span>
      <button class="p-3" type="button" aria-label={id ? 'Berikutnya' : 'Next'} onclick={change}
        ><Icon name="arrowRight" size={20} /></button
      >
    </div>
    <div class="flex flex-wrap justify-center gap-x-5 text-lg font-display text-accent underline underline-offset-4">
      <a href={item.project.destination.href} target="_blank" rel="noopener noreferrer"
        >{id ? 'Buka website' : 'Visit site'}</a
      >
      <a
        href={getWhatsAppUrl(
          (id
            ? 'Halo Ryan, saya ingin konsultasi tentang proyek seperti '
            : 'Hi Ryan, I’d like to discuss a project like ') + item.project.name,
        )}>{id ? 'Diskusi via WhatsApp' : 'Chat on WhatsApp'}</a
      >
    </div>
  {/if}
</dialog>

<style>
  button {
    cursor: pointer;
  }
  button[aria-pressed='true'] {
    color: var(--color-accent);
    text-decoration: underline;
    text-underline-offset: 4px;
  }
  button:has(img) {
    cursor: zoom-in;
  }
  button.zoom {
    cursor: zoom-out;
  }
  .zoom img {
    max-height: none;
    max-width: none;
    width: auto;
  }
  :global(html:has(dialog[open])) {
    overflow: hidden;
  }
</style>
