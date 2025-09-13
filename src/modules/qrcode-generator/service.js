import QRCode from 'qrcode'

export async function createQRCode(data) {
  try {
    return await QRCode.toString(data, { type: 'terminal' })
  } catch (err) {
    throw new Error('Erro ao gerar QR Code: ' + err.message)
  }
}
