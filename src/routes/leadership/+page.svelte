<script lang="ts">
  import Story from '$lib/components/sections/Story.svelte';
  import { localeStore } from '$lib/stores/locale.svelte';
  const id = $derived(localeStore.value === 'id');
</script>

<Story
  slug="leadership"
  back="/#experience"
  title={id ? 'Memimpin lima orang di beberapa proyek pemerintah' : 'Leading a team of five across government projects'}
  intro={id
    ? 'Pada September 2024, saya dipromosikan menjadi Team Lead di Traspac. Bersama dua developer frontend dan dua backend, saya menangani tiga sampai lima proyek pemerintah sekaligus.'
    : 'In September 2024, Traspac promoted me to Team Lead. Two frontend developers, two backend developers and I worked on three to five government projects at a time.'}
  sections={id
    ? [
        [
          'Membagi kapasitas tim',
          'Beberapa proyek membutuhkan keahlian yang sama di waktu yang bersamaan. Saya menyusun prioritas mingguan bersama pemangku kepentingan dengan mempertimbangkan kapasitas frontend dan backend, lalu membahas perkembangannya setiap sprint.',
        ],
        [
          'Menjaga kualitas sambil ikut menulis kode',
          'Saya memperkenalkan standar kode dan tinjauan antarrekan. Saat pemuatan data di salah satu proyek melambat, saya ikut memperbaiki kode aplikasi dan menambahkan indeks database.',
        ],
        [
          'Membimbing tiga engineer',
          'Selain meninjau pekerjaan teknis, saya mendampingi anggota tim saat menyiapkan presentasi proyek. Selama periode tersebut satu orang beralih dari kontrak ke pegawai tetap dan satu lainnya naik jenjang.',
        ],
        [
          'Pelajaran yang saya bawa',
          'Kapasitas tim perlu dilihat per keahlian. Saat dua proyek membutuhkan developer backend yang sama, urutan pekerjaan perlu disepakati bersama orang yang menunggu hasilnya.',
        ],
      ]
    : [
        [
          'Allocating time across projects',
          'Several projects needed the same skills at the same time. I set weekly priorities with stakeholders based on frontend and backend capacity and kept them informed as each sprint progressed.',
        ],
        [
          'Staying hands-on',
          'I introduced shared coding standards and peer reviews. When a government application was slow to load data, I worked on the application code and added database indexes to address the bottleneck.',
        ],
        [
          'Coaching three engineers',
          'I coached engineers on their technical work and on presenting project demos. During that period, one engineer moved from a contract to a permanent position and another earned a promotion.',
        ],
        [
          'What I learned',
          'Capacity depends on which skills are needed. When two projects need the same backend engineer, the people waiting for delivery need to agree on the order of work.',
        ],
      ]}
/>
