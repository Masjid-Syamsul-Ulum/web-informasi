// Mengambil jadwal sholat resmi Kemenag untuk Kab. Bandung lalu menulis content/prayer-times.ts.
// Pakai: node scripts/prayer-times.mjs 2028
import { writeFile } from "node:fs/promises";

const year = Number(process.argv[2]);
if (!year) throw new Error("Tulis tahunnya, misalnya: node scripts/prayer-times.mjs 2028");

const CITY_ID = 1201; // KAB. BANDUNG di api.myquran.com (sumber data: Bimas Islam Kemenag)

const months = [];
for (let month = 1; month <= 12; month++) {
  const url = `https://api.myquran.com/v2/sholat/jadwal/${CITY_ID}/${year}/${String(month).padStart(2, "0")}`;
  const { data } = await (await fetch(url)).json();
  months.push(data.jadwal.map((d) => [d.subuh, d.dzuhur, d.ashar, d.maghrib, d.isya].join(" ")));
}

await writeFile(
  "content/prayer-times.ts",
  `// Dibuat oleh scripts/prayer-times.mjs, jangan diedit manual.
// Jadwal resmi Kemenag untuk Kab. Bandung tahun ${year}. Selisih antar tahun paling banyak 1 menit.
// prayerTimes[bulan][tanggal - 1] = "subuh dzuhur ashar maghrib isya"
export const prayerTimes: string[][] = ${JSON.stringify(months, null, 2)};
`,
);
console.log(`content/prayer-times.ts: ${months.flat().length} hari, tahun ${year}`);
