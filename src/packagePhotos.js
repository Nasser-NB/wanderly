// Locally optimized gallery supplements; package content still comes from the API.
const photo = (file, alt) => ({ image: `/images/packages/${file}.jpg`, alt })

export const packagePhotos = {
  '2': [photo('swiss-glacier', 'Stein Glacier and its alpine lake in Switzerland')],
  '3': [photo('kyoto-kiyomizu', 'Kiyomizu-dera temple above Kyoto')],
  '4': [photo('patagonia-ice', 'Blue ice formations of Perito Moreno Glacier, Patagonia')],
  '5': [photo('serengeti-elephants', 'Elephants walking across the Serengeti savanna'), photo('serengeti-herd', 'An elephant herd grazing in the Serengeti')],
  '6': [photo('milos-coast', 'Turquoise water along the rocky coastline of Milos'), photo('milos-sarakiniko', 'White volcanic rocks at Sarakiniko Beach, Milos')],
  '7': [photo('wadi-rum', 'Sandstone formations in the Wadi Rum desert'), photo('wadi-rum-valley', 'Open desert valley beneath the mountains of Wadi Rum')],
  '8': [photo('costa-rica-waterfall', 'Waterfall surrounded by Costa Rican rainforest'), photo('costa-rica-jungle', 'A red suspension bridge through the forest in Monteverde, Costa Rica')],
  '9': [photo('seychelles-granite', 'Granite boulders on the coast of La Digue, Seychelles'), photo('seychelles-palms', 'Palms beside the turquoise sea on La Digue')],
}

export function getPackageGallery(record) {
  const original = Array.isArray(record.gallery) ? record.gallery : []
  const combined = [...original, ...(packagePhotos[String(record.id)] ?? [])]
  const unique = combined.filter((item, index, all) => item?.image && all.findIndex(other => other?.image === item.image) === index)
  return unique.length ? unique : [{ image: record.image, alt: record.alt || record.name }]
}
