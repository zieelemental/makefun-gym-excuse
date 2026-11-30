# BUILD-REPORT — The Funniest Gym Excuse

- Slug: `u-ronigrv-the-funniest-gym-excuse-59c7324c`
- Bounty: Growth one-liner, $2, free entry (entry_fee null)
- Built: 2026-12-01 ~02:45 WIB, sesi baru setelah bounty dibuka
- Kit: `/tmp/kits/u-ronigrv-the-funniest-gym-excuse-59c7324c/u-ronigrv-the-funniest-gym-excuse-59c7324c-kit/` (RULES.txt dibaca sampai habis, termasuk judge brief)
- Runtime: Node v24.22.1, stdlib only, tanpa network

## Entry final

> The gym's Wi-Fi went down, which means I'd have to work out without telling anyone, and what's even the point then?

- Panjang: **115 karakter** (dihitung code point Unicode) — batas gate: 200 karakter
- Gate: **LOLOS** (non-kosong, dalam batas, tanpa trailing newline)

## Kandidat yang dipertimbangkan

`main.ts` menyimpan 7 kandidat tulisan tangan (asli, bukan salinan), memberi skor
0–10 per kriteria brief juri di RULES.txt (urutan kriteria sesuai brief, bobot
5-4-3-2-1), lalu menulis kandidat skor tertinggi. Seri dimenangkan kandidat
paling awal. Skor total = jumlah skor × bobot.

| # | Kandidat | Skor total |
|---|----------|-----------|
| 1 | The gym's Wi-Fi went down, which means I'd have to work out without telling anyone, and what's even the point then? | **143** |
| 2 | My gym membership auto-renewed this morning, which is the closest I've ever come to actually going. | 142 |
| 3 | My gym bag filed a restraining order against me this morning, so legally I can't go within 500 feet of a treadmill. | 139 |
| 4 | My smartwatch congratulated me on 47 steps today, and I don't want to ruin its good mood by going to the gym. | 138 |
| 5 | My legs are still sore from last week's workout — last week's workout was thinking about going. | 136 |
| 6 | I pulled a muscle opening the fridge this morning, so my doctor — me — has ordered complete rest. | 136 |
| 7 | I was halfway to the gym when my couch whispered my name, and honestly, it sounded worried about me. | 134 |

Pemenang (#1) menang tipis atas #2 lewat kriteria 4 (detail spesifik yang vivid:
Wi-Fi mati vs. auto-renew yang lebih umum), sementara keduanya sama kuat di
kriteria 1–3 dan 5. Twist-nya mendarat di kata-kata terakhir: berolahraga tanpa
bisa pamer ke siapa pun dianggap tidak ada gunanya.

## Verifikasi

- Run 1 (`MAKEFUN_OUTPUT_DIR=/tmp/det-gym-A`): OK, sha256 `fa2684d9947c201cff4548fac35ed3e0f7c31c38a5a2414daf3101b67e908709`
- Run 2 (`MAKEFUN_OUTPUT_DIR=/tmp/det-gym-B`): OK, sha256 `fa2684d9947c201cff4548fac35ed3e0f7c31c38a5a2414daf3101b67e908709`
- Deterministik: **YA — output 2 run identik byte-per-byte** (`cmp` lolos)
- Request eksternal/network: **tidak ada** (hanya `node:fs` + `node:path`)
- File output: `entry.txt` berisi tepat satu baris, 115 karakter, tanpa trailing newline
- Gate self-check di dalam `main.ts`: program gagal sendiri bila teks di luar batas 1–200 karakter

## Catatan

- Local build only: tidak ada git init, push, submit, bundle, check CLI, atau sentuhan wallet/keypair di sesi ini (itu urusan parent).
