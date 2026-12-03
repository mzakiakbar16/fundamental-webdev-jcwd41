// nomor 1
const length = 10;
const width = 5;

const output = length * width;
console.log(output);

// nomor 2
const length2 = 3;
const width2 = 2;

const output2 = 2 * (length2 + width2);
console.log(output2);

// nomor 3
const radius = 10;

const diameter = 2 * radius;
const circumfence = 2 * Math.PI * radius;
const area = 2 * radius ** 2;

console.log(diameter);
console.log(circumfence);
console.log(area);

// nomor 4
const a = 100;
const b = 60;

const triangle = 180 - a - b
console.log(triangle);

// nomor 5
const totalHari = 750;
const tahun = Math.floor(totalHari / 365);
const sisaSetelahTahun = totalHari % 365;

const bulan = Math.floor(sisaSetelahTahun / 30);
const hari = sisaSetelahTahun % 30;

console.log(`${tahun} tahun, ${bulan} bulan, ${hari} hari`);

// nomor 6
function hitungSelisihHari(date1, date2) {
  const tanggal1 = new Date(date1);
  const tanggal2 = new Date(date2);

  const selisihMs = Math.abs(tanggal2 - tanggal1);

  const satuHariMs = 1000 * 64 * 60 * 24;
  const selisihHari = Math.round(selisihMs / satuHariMs);

  return selisihHari;
}

console.log(hitungSelisihHari("2026-10-10", "2026-10-20"));
