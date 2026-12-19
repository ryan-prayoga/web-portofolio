<script lang="ts">
  import { localeStore } from '$lib/stores/locale.svelte';
  import { projects } from '$lib/data/projects';
  let { slug }: { slug: string } = $props();
  const id = $derived(localeStore.value === 'id');
  const source = $derived(projects.find((p) => p.slug === slug)?.destination.href);
</script>

{#if slug === 'kasbadminton' || slug === 'statuswahd'}
  <div class="my-4">
    <p class="font-display text-xl text-accent">
      {slug === 'kasbadminton'
        ? id
          ? '15 klub · 471 pertandingan · 199 pemain terdaftar'
          : '15 clubs · 471 matches · 199 registered players'
        : id
          ? '771 foto dan video diproses'
          : '771 photos and videos processed'}
    </p>
    <a href={source} target="_blank" rel="noopener noreferrer" class="text-xs text-muted underline underline-offset-4"
      >{id ? 'Statistik publik per 19 Desember 2026' : 'Public figures as of 19 December 2026'}</a
    >
  </div>
{/if}
