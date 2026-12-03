import { site } from '../config/site'

export function whatsappLink(message = '') {
  const number = String(site.whatsappNumber).replace(/\D/g, '')
  const query = message ? `?text=${encodeURIComponent(message)}` : ''
  return `https://wa.me/${number}${query}`
}
