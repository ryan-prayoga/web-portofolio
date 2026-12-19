<script lang="ts">
  import Story from '$lib/components/sections/Story.svelte';
  import { localeStore } from '$lib/stores/locale.svelte';
  const id = $derived(localeStore.value === 'id');
</script>

<Story
  slug="notes/qris"
  back="/work/kasbadminton"
  title={id ? 'Satu pembayaran QRIS, satu pencatatan' : 'Recording a QRIS payment once'}
  intro={id
    ? 'Di Kas Badminton, pemeriksaan pembayaran bisa menemukan transaksi yang sama lebih dari sekali. Jika saldo pemain ikut berubah dua kali, laporan kas klub jadi keliru.'
    : 'Kas Badminton checks for incoming payments periodically. If the same transaction appears twice, crediting it twice would distort the club ledger.'}
  sections={id
    ? [
        [
          'Dua hal yang perlu dicek',
          'ID transaksi menunjukkan pembayaran mana yang sudah digunakan. Status tagihan menunjukkan apakah tagihan itu masih menunggu pembayaran. Keduanya menjawab pertanyaan berbeda.',
        ],
        [
          'Satu transaksi database',
          'Layanan Go memeriksa ID transaksi, mengunci baris tagihan di PostgreSQL dengan SELECT FOR UPDATE, lalu memeriksa kembali statusnya. Tagihan yang sudah dibayar tidak diproses lagi.',
        ],
        [
          'Jika proses terputus',
          'Pencatatan pembayaran dan perubahan status tagihan berada di dalam transaksi yang sama. Kalau salah satu langkah gagal, database membatalkan perubahan. Pemeriksaan berikutnya bisa mencoba lagi tanpa meninggalkan saldo yang baru diperbarui sebagian.',
        ],
      ]
    : [
        [
          'Two separate checks',
          'The transaction ID tells me whether the payment has already been used. The invoice status tells me whether the bill still needs to be paid. Both checks matter.',
        ],
        [
          'One database transaction',
          'The Go service checks the payment ID, locks the PostgreSQL invoice row with SELECT FOR UPDATE and reads its status under that lock. An invoice that has already been settled cannot proceed.',
        ],
        [
          'What happens on failure',
          'The balance change and invoice update share one transaction. If either fails, the database rolls back the changes. The next check can retry without inheriting a partially updated balance.',
        ],
      ]}
/>
