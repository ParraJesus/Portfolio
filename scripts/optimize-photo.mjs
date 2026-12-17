// Recorta el aire sobrante de foto.png y genera versiones AVIF/WebP para el hero.
import sharp from 'sharp'

const src = 'assets-src/foto.png'
const meta = await sharp(src).metadata()
console.log('origen', meta.width, meta.height, meta.channels, meta.hasAlpha)
const trimmed = sharp(src).trim({ threshold: 1 })
const buf = await trimmed.png().toBuffer({ resolveWithObject: true })
console.log('recortada', buf.info.width, buf.info.height)
for (const w of [480, 697]) {
  const img = sharp(buf.data).resize({ width: Math.min(w, buf.info.width) })
  await img.clone().webp({ quality: 82, alphaQuality: 90 }).toFile(`src/assets/foto-${w}.webp`)
  await img.clone().avif({ quality: 55 }).toFile(`src/assets/foto-${w}.avif`)
}
