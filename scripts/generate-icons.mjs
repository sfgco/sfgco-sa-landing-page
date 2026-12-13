// Generates public/favicon.svg, apple-touch-icon.png (180px) and og-image.png (1200×630)
// from the same logo geometry the <Logo> component uses.
// Run: pnpm icons   (Node ≥ 22.6 with type stripping; Node 26 has it on by default)
import { mkdirSync, writeFileSync } from 'node:fs'
import { dirname, join } from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'
import { BRAND_COLORS, markSvg } from '../src/components/logo/geometry.ts'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const out = join(root, 'public')
mkdirSync(out, { recursive: true })

// 1. favicon.svg — mark only, default tone (full detail; browsers scale it)
writeFileSync(join(out, 'favicon.svg'), markSvg('default') + '\n')

// 2. apple-touch-icon.png — 180px, default tone
await sharp(Buffer.from(markSvg('default')), { density: 300 })
  .resize(180, 180)
  .png()
  .toFile(join(out, 'apple-touch-icon.png'))

// 3. og-image.png — 1200×630, navy background, reversed logo.
//    Text is set in Space Grotesk via fontconfig (see FONTCONFIG_FILE below); if the font
//    is unavailable the rasteriser falls back to a system sans, so we check the result.
const fontsDir = join(root, 'node_modules/@fontsource/space-grotesk/files')
const fontsConf = join(root, 'node_modules/.tmp/fonts.conf')
mkdirSync(dirname(fontsConf), { recursive: true })
writeFileSync(
  fontsConf,
  `<?xml version="1.0"?><!DOCTYPE fontconfig SYSTEM "fonts.dtd">
<fontconfig><dir>${fontsDir}</dir><cachedir>${join(root, 'node_modules/.tmp/fc-cache')}</cachedir></fontconfig>`,
)
process.env.FONTCONFIG_FILE = fontsConf

const W = 1200
const H = 630
const markSize = 200
const markX = 120
const markY = (H - markSize) / 2
const textX = markX + markSize + 64
const og = `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">
  <rect width="${W}" height="${H}" fill="${BRAND_COLORS.navy}"/>
  <rect y="${H - 10}" width="${W}" height="10" fill="${BRAND_COLORS.signal}"/>
  <g transform="translate(${markX} ${markY}) scale(${markSize / 100})">
    ${markSvg('reversed').replace(/<\/?svg[^>]*>/g, '')}
  </g>
  <g font-family="Space Grotesk" font-weight="700">
    <text x="${textX}" y="${H / 2 - 6}" font-size="112" fill="${BRAND_COLORS.white}" letter-spacing="-3">SFGCO <tspan fill="${BRAND_COLORS.signal}">TECH</tspan></text>
    <text x="${textX + 4}" y="${H / 2 + 54}" font-size="26" font-weight="500" fill="${BRAND_COLORS.white}" fill-opacity="0.75" letter-spacing="7">TECHNOLOGY COMPANY</text>
  </g>
</svg>`

await sharp(Buffer.from(og)).png().toFile(join(out, 'og-image.png'))
console.log('✓ public/favicon.svg, apple-touch-icon.png, og-image.png')
