import 'dotenv/config'
import { generateQRCode } from './modules/qrcode-generator/index.js'
import logger from './utils/logger.js'

async function main() {
  try {
    const url = process.env.URL
    logger.info(`Gerando QR Code para: ${url}`)
    const qrCodeString = await generateQRCode(url)
    console.log(qrCodeString)
  } catch (err) {
    logger.error('Erro ao gerar QR Code:', err)
  }
}

main()

