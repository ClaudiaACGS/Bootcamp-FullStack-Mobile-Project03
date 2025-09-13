import { createQRCode } from './service.js'

export async function generateQRCode(data) {
  return await createQRCode(data)
}
