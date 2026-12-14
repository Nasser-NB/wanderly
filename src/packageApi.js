import { today } from './tripPlan'
import { getPackageGallery } from './packagePhotos.js'

const packagesUrl = 'https://6b1a5f539db001fe3a89621b.mockapi.io/packages'

async function readPackages(path, signal) {
  const response = await fetch(packagesUrl + path, { signal })
  if (!response.ok) throw new Error(response.status === 404 ? 'This package could not be found.' : 'Could not load travel packages.')
  return response.json()
}

function normalizePackage(record) {
  if (!record || !record.id || typeof record.name !== 'string' ||
      !Array.isArray(record.perks) || !Array.isArray(record.highlights) ||
      !Number.isFinite(Number(record.price)) || !Number.isFinite(Number(record.rating))) {
    throw new Error('The package service returned an incomplete record.')
  }

  return {
    ...record,
    departures: record.departures.filter(item => item.startDate >= today()),
    gallery: getPackageGallery(record),
    id: String(record.id),
    highlights: record.highlights.map(highlight => typeof highlight === 'string' ? { title: highlight } : highlight),
    days: Number(record.days),
    nights: Number(record.nights),
    price: Number(record.price),
    rating: Number(record.rating),
    reviewCount: Number(record.reviewCount),
  }
}

export async function getPackages(signal) {
  const records = await readPackages('', signal)
  if (!Array.isArray(records)) throw new Error('The package service did not return a list.')
  return records.map(normalizePackage)
}

export async function getPackage(id, signal) {
  return normalizePackage(await readPackages('/' + encodeURIComponent(id), signal))
}

export function formatPackagePrice(amount, currency) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency, maximumFractionDigits: 0 }).format(amount)
}
