export const BOUQUET_PLACEHOLDER_IMAGE = '/images/bouquets/flower-bouquet.jpg';

export const CATEGORY_IMAGE_MAP = {
  'flower-bouquet': '/images/bouquets/flower-bouquet.jpg',
  'money-bouquet': '/images/bouquets/money-bouquet.jpg',
  'snack-bouquet': '/images/bouquets/snack-bouquet.jpg',
  'chocolate-bouquet': '/images/bouquets/chocolate-bouquet.jpg',
  'doll-bouquet': '/images/bouquets/doll-bouquet.svg',
  'beauty-skincare-bouquet': '/images/bouquets/beauty-bouquet.jpg',
  'graduation-bouquet': '/images/bouquets/graduation-bouquet.jpg',
  'birthday-bouquet': '/images/bouquets/birthday-bouquet.jpg',
  'anniversary-bouquet': '/images/bouquets/flower-bouquet.jpg',
  'custom-bouquet': '/images/bouquets/flower-bouquet.jpg',
  // Legacy category keys compatibility
  bunga: '/images/bouquets/flower-bouquet.jpg',
  uang: '/images/bouquets/money-bouquet.jpg',
  kustom: '/images/bouquets/flower-bouquet.jpg',
  boneka: '/images/bouquets/doll-bouquet.svg',
  wrap: '/images/bouquets/flower-bouquet.jpg',
};

const NAME_TO_CATEGORY_MAP = [
  { match: /bumbu|dapur|kitchen/i, img: '/images/bouquets/Buket%20bumbu%20dapur.jpg' },
  { match: /nuansa biru|bunga biru|blue bouquet/i, img: '/images/bouquets/Buket%20Bunga%20Nuansa%20Biru.jpg' },
  { match: /uang cantik/i, img: '/images/bouquets/Buket%20uang%20cantik.jpg' },
  { match: /gift for him|for him|pria/i, img: '/images/bouquets/Gift%20for%20him.jpg' },
  { match: /flower|mawar|tulip|lily|anggrek|hydrangea|bunga|pastel/i, img: '/images/bouquets/flower-bouquet.jpg' },
  { match: /money|uang|rupiah|pecahan/i, img: '/images/bouquets/money-bouquet.jpg' },
  { match: /snack|chitato|pocky|biskuit/i, img: '/images/bouquets/snack-bouquet.jpg' },
  { match: /choc|cokelat|ferrero|silverqueen|truffle/i, img: '/images/bouquets/chocolate-bouquet.jpg' },
  { match: /doll|boneka|teddy|bear/i, img: '/images/bouquets/doll-bouquet.svg' },
  { match: /beauty|skincare|serum|lip|makeup|cosmetic/i, img: '/images/bouquets/beauty-bouquet.jpg' },
  { match: /grad|wisuda|sunflower|matahari/i, img: '/images/bouquets/graduation-bouquet.jpg' },
  { match: /birth|ulang tahun|hbd|balon/i, img: '/images/bouquets/birthday-bouquet.jpg' },
  { match: /anniv|peony|romantis|valentine/i, img: '/images/bouquets/anniversary-bouquet.svg' },
];

export function resolveBouquetImage({ image, categoryId, category, name } = {}) {
  if (image && typeof image === 'string' && image.trim()) {
    return image;
  }
  const catKey = (categoryId || category || '').toLowerCase();
  if (catKey && CATEGORY_IMAGE_MAP[catKey]) {
    return CATEGORY_IMAGE_MAP[catKey];
  }
  const text = `${catKey} ${name || ''}`;
  const found = NAME_TO_CATEGORY_MAP.find((entry) => entry.match.test(text));
  if (found) {
    return found.img;
  }
  return '/images/bouquets/flower-bouquet.jpg';
}

export function onBouquetImageError(event) {
  const img = event.currentTarget;
  if (!img || img.dataset.fallbackApplied === 'true') return;
  img.dataset.fallbackApplied = 'true';
  img.src = BOUQUET_PLACEHOLDER_IMAGE;
}
