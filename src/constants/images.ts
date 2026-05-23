/**
 * Alparsa Cipta Karya - Image Constants & Cloudinary Optimization
 * This module exports all static image resources and helpers for automatic 
 * compression and responsive width adjustments.
 */

export function getOptimizedUrl(url: string, width = 1200): string {
  if (!url) return '';
  // Check if it is a Cloudinary URL to add optimization parameters
  if (url.includes('res.cloudinary.com')) {
    // Replace "/upload/q_auto/f_auto/" or "/upload/" with optimized version
    const optimizedSegment = `/upload/f_auto,q_auto,w_${width}/`;
    if (url.includes('/upload/q_auto/f_auto/')) {
      return url.replace('/upload/q_auto/f_auto/', optimizedSegment);
    }
    if (url.includes('/upload/')) {
      return url.replace('/upload/', optimizedSegment);
    }
  }
  return url;
}

export const IMAGES = {
  // Logo
  logo: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1779535411/alparsa_1_upqov3.png',

  // Hero Carousel
  hero1: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
  hero2: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',

  // Highlight Services (Home)
  serviceHighlightMockup: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941746/naksha-banwao-3ddHcjHmiGw-unsplash_jdslxv.jpg',

  // Before/After Slider Mockup (Home)
  beforeHome: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941823/sebastian-herrmann-ysqlsEnWpLg-unsplash_pbv806.jpg',
  afterHome: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941801/ronnie-george-S0-e9aITeHc-unsplash_ogymgo.jpg',

  // Services Page
  serviceNewBuild: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941841/slide2_vlhgia.jpg',
  serviceRenovation: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
  serviceArchitecture: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
  serviceProjectManagement: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941346/etienne-girardet-sgYamIzhAhg-unsplash_vvnxjq.jpg',

  // About Us Page
  teamConstruction: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941792/ronnakorn-triraganon-IvEYfb-3B70-unsplash_fwhdz6.jpg',
  founder: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778943896/15ba0e3c10587844c0e73ad425d1adcd_gedrjd.jpg',

  // Porfolio Page - Projects
  projects: [
    {
      id: 1,
      title: 'Pembangunan Luxury Villa Serene',
      challenges: 'Lahan berkontur miring tajam dengan risiko erosi tinggi dan kebutuhan struktural ekstra kokoh di kawasan perbukitan.',
      solutions: 'Penerapan pondasi bore pile ganda yang diperkuat dengan dinding penahan tanah (retaining wall) artistik beton ekspos, dipadukan estetika modern tropis berkaca lebar.',
      before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941813/sandy-millar-u1KG_wZTnkg-unsplash_kglxsg.jpg',
      after: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',
      gallery: [
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941776/roberto-nickson-emqnSQwQQDo-unsplash_vrhxtd.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941755/naksha-banwao-nAFuA8t5K9Y-unsplash_v8sxdy.jpg'
      ]
    },
    {
      id: 2,
      title: 'Renovasi Interior & Studio Kreatif',
      challenges: 'Ruang kerja komersial tua yang gelap, sumpek, dan tidak memiliki sirkulasi udara yang baik, membatasi produktivitas.',
      solutions: 'Merancang ulang secara radikal dengan konsep open-plan minimalist modern, menambahkan skylight kaca tempered untuk pencahayaan alami melimpah, dan sekat akustik kayu ramah lingkungan.',
      before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941769/olek-buzunov-cm-gqu42F20-unsplash_gmblqa.jpg',
      after: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941852/spacejoy-4xRP0Ajk9ys-unsplash_olxzns.jpg',
      gallery: [
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941832/serhat-beyazkaya-ayWgRkCk2sQ-unsplash_whjzpo.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941380/iwood-R5v8Xtc0ecg-unsplash_nfr6rt.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941885/zac-gudakov-ztWpwTEx728-unsplash_b2wvie.jpg'
      ]
    },
    {
      id: 3,
      title: 'Restorasi Rumah Warisan & Desain Skandinavia',
      challenges: 'Kerusakan struktural berumur 30 tahun pada kayu atap utama dan rembesan dinding eksterior massal di area padat penduduk.',
      solutions: 'Melakukan perkuatan kolom struktur mikro (micro-reinforcements), injeksi beton anti-bocor (waterproofing injection), dan penyegaran estetis ala Scandinavian Living dengan aksen kayu cedar cerah dan palette warna hangat.',
      before: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941363/house_decoration_fgbtju.jpg',
      after: 'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941867/spacejoy-YI2YkyaREHk-unsplash_t2s8ka.jpg',
      gallery: [
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941396/john-fornander-Id7u0EkTjBE-unsplash_p7ftfx.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941859/spacejoy-9M66C_w_ToM-unsplash_kqkwhw.jpg',
        'https://res.cloudinary.com/di6ziqvtp/image/upload/q_auto/f_auto/v1778941100/collov-home-design-4_jQL4JCS98-unsplash_borowp.jpg'
      ]
    }
  ]
};
