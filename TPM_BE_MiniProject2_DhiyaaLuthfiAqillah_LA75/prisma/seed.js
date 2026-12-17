const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const METHODS_DATA = [
  { name: 'V60', description: 'Pour-over kerucut dengan filter kertas untuk hasil jernih dan aromatik.', recommendedTemp: 92 },
  { name: 'French Press', description: 'Metode immersion dengan saringan logam untuk body tebal dan kaya rasa.', recommendedTemp: 94 },
  { name: 'Aeropress', description: 'Seduhan tekanan udara cepat yang fleksibel antara clean dan bold.', recommendedTemp: 88 },
  { name: 'Moka Pot', description: 'Ekstraksi tekanan uap kompor menghasilkan karakter pekat mirip espresso.', recommendedTemp: 96 },
  { name: 'Kalita Wave', description: 'Pour-over flat-bottom dengan tiga lubang untuk ekstraksi yang lebih merata.', recommendedTemp: 92 },
  { name: 'Tubruk', description: 'Seduh langsung khas Nusantara dengan ampas mengendap alami.', recommendedTemp: 95 },
  { name: 'Cold Brew', description: 'Ekstraksi air dingin 12-18 jam untuk keasaman rendah dan rasa manis.', recommendedTemp: 60 },
  { name: 'Espresso', description: 'Ekstraksi bertekanan tinggi 9 bar dengan crema tebal.', recommendedTemp: 93 },
];

async function main() {
  console.log('Memulai seeding database Jurnal Seduh...');

  // Bersihkan data lama agar seeder idempoten
  await prisma.brew.deleteMany();
  await prisma.method.deleteMany();

  // Seed tabel Method (parent)
  const methodMap = {};
  for (const m of METHODS_DATA) {
    const created = await prisma.method.create({ data: m });
    methodMap[created.name] = created.id;
  }

  // Seed 20 data dummy Brew (child) dengan relasi methodId
  const brewsData = [
    {
      namaBiji: 'Gayo Wine Process',
      asal: 'Aceh Gayo',
      barista: 'Raka',
      tanggal: '2026-11-01',
      dosis: 15,
      air: 240,
      suhu: 92,
      rating: 5,
      catatan: 'Aroma buah merah, acidity bersih, aftertaste manis.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Java Preanger Honey',
      asal: 'Jawa Barat',
      barista: 'Sinta',
      tanggal: '2026-11-03',
      dosis: 30,
      air: 450,
      suhu: 94,
      rating: 4,
      catatan: 'Body tebal, cokelat hitam dan karamel. Seduh 4 menit.',
      methodId: methodMap['French Press'],
    },
    {
      namaBiji: 'Kintamani Natural',
      asal: 'Bali Kintamani',
      barista: 'Raka',
      tanggal: '2026-11-05',
      dosis: 17,
      air: 250,
      suhu: 88,
      rating: 4,
      catatan: 'Floral dengan sentuhan jeruk manis. Cocok gilingan medium-fine.',
      methodId: methodMap['Aeropress'],
    },
    {
      namaBiji: 'Toraja Sapan Washed',
      asal: 'Toraja',
      barista: 'Qilla',
      tanggal: '2026-11-07',
      dosis: 16,
      air: 250,
      suhu: 92,
      rating: 5,
      catatan: 'Earthy lembut, herbal segar, dan manis gula aren.',
      methodId: methodMap['Kalita Wave'],
    },
    {
      namaBiji: 'Flores Bajawa Full Washed',
      asal: 'Flores Bajawa',
      barista: 'Dimas',
      tanggal: '2026-11-09',
      dosis: 18,
      air: 180,
      suhu: 95,
      rating: 4,
      catatan: 'Kacang panggang dan kakao, klasik untuk pagi hari.',
      methodId: methodMap['Moka Pot'],
    },
    {
      namaBiji: 'Mandailing Semi Washed',
      asal: 'Sumatera Mandailing',
      barista: 'Sinta',
      tanggal: '2026-11-11',
      dosis: 14,
      air: 210,
      suhu: 95,
      rating: 4,
      catatan: 'Rempah hangat dan dark chocolate yang kuat.',
      methodId: methodMap['Tubruk'],
    },
    {
      namaBiji: 'Papua Wamena Organic',
      asal: 'Papua Wamena',
      barista: 'Qilla',
      tanggal: '2026-11-13',
      dosis: 15,
      air: 240,
      suhu: 91,
      rating: 5,
      catatan: 'Sangat seimbang, hint madu dan teh hitam.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Ijen Raung Anaerobic',
      asal: 'Jawa Timur',
      barista: 'Raka',
      tanggal: '2026-11-15',
      dosis: 16,
      air: 240,
      suhu: 90,
      rating: 5,
      catatan: 'Tropical fruit, nanas dan markisa yang cerah.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Puntang Classic Natural',
      asal: 'Jawa Barat',
      barista: 'Qilla',
      tanggal: '2026-11-17',
      dosis: 60,
      air: 720,
      suhu: 60,
      rating: 4,
      catatan: 'Steep 14 jam di kulkas, manis beri tanpa rasa pahit.',
      methodId: methodMap['Cold Brew'],
    },
    {
      namaBiji: 'Ethiopia Yirgacheffe',
      asal: 'Luar Negeri',
      barista: 'Dimas',
      tanggal: '2026-11-19',
      dosis: 15,
      air: 250,
      suhu: 93,
      rating: 5,
      catatan: 'Jasmine floral dan bergamot yang sangat wangi.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Gayo Pantan Musara',
      asal: 'Aceh Gayo',
      barista: 'Sinta',
      tanggal: '2026-11-21',
      dosis: 18,
      air: 60,
      suhu: 93,
      rating: 4,
      catatan: 'Crema tebal, rasa cokelat susu dan hazelnut.',
      methodId: methodMap['Espresso'],
    },
    {
      namaBiji: 'Ciwidey Black Honey',
      asal: 'Jawa Barat',
      barista: 'Qilla',
      tanggal: '2026-11-23',
      dosis: 15,
      air: 225,
      suhu: 89,
      rating: 4,
      catatan: 'Tekstur creamy dengan rasa manis tebu.',
      methodId: methodMap['Aeropress'],
    },
    {
      namaBiji: 'Kintamani Washed',
      asal: 'Bali Kintamani',
      barista: 'Raka',
      tanggal: '2026-11-25',
      dosis: 16,
      air: 260,
      suhu: 92,
      rating: 3,
      catatan: 'Sedikit over-extracted di akhir, perlu gilingan lebih kasar.',
      methodId: methodMap['Kalita Wave'],
    },
    {
      namaBiji: 'Colombia Huila Pink Bourbon',
      asal: 'Luar Negeri',
      barista: 'Dimas',
      tanggal: '2026-11-27',
      dosis: 15,
      air: 240,
      suhu: 92,
      rating: 5,
      catatan: 'Grapefruit segar, manis karamel, body silky.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Toraja Kalosi Natural',
      asal: 'Toraja',
      barista: 'Sinta',
      tanggal: '2026-11-29',
      dosis: 24,
      air: 360,
      suhu: 94,
      rating: 4,
      catatan: 'Buah plum dan cokelat hitam, cocok diminum sore hari.',
      methodId: methodMap['French Press'],
    },
    {
      namaBiji: 'Arjuno Yellow Honey',
      asal: 'Jawa Timur',
      barista: 'Qilla',
      tanggal: '2026-12-01',
      dosis: 15,
      air: 230,
      suhu: 91,
      rating: 4,
      catatan: 'Aroma aprikot dan madu hutan yang lembut.',
      methodId: methodMap['Kalita Wave'],
    },
    {
      namaBiji: 'Manggarai Robusta Fine',
      asal: 'Flores Bajawa',
      barista: 'Dimas',
      tanggal: '2026-12-03',
      dosis: 18,
      air: 150,
      suhu: 96,
      rating: 3,
      catatan: 'Pahit mantap dengan aroma kacang panggang, pas untuk kopi susu.',
      methodId: methodMap['Moka Pot'],
    },
    {
      namaBiji: 'Kerinci Kayu Aro',
      asal: 'Sumatera Mandailing',
      barista: 'Raka',
      tanggal: '2026-12-05',
      dosis: 15,
      air: 240,
      suhu: 92,
      rating: 5,
      catatan: 'Lemon tea, manis bersih, dan aftertaste panjang.',
      methodId: methodMap['V60'],
    },
    {
      namaBiji: 'Papua Moanemani',
      asal: 'Papua Wamena',
      barista: 'Sinta',
      tanggal: '2026-12-08',
      dosis: 12,
      air: 180,
      suhu: 95,
      rating: 4,
      catatan: 'Tubruk klasik tanpa gula, manis alami dan ringan.',
      methodId: methodMap['Tubruk'],
    },
    {
      namaBiji: 'Brazil Santos Espresso',
      asal: 'Luar Negeri',
      barista: 'Qilla',
      tanggal: '2026-12-10',
      dosis: 18,
      air: 36,
      suhu: 93,
      rating: 5,
      catatan: 'Rasio 1:2 sempurna, kacang almond dan cokelat susu.',
      methodId: methodMap['Espresso'],
    },
  ];

  await prisma.brew.createMany({ data: brewsData });

  console.log(`Seeding selesai: ${METHODS_DATA.length} metode dan ${brewsData.length} catatan seduhan berhasil ditambahkan.`);
}

main()
  .catch((e) => {
    console.error('Terjadi kesalahan saat seeding:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
