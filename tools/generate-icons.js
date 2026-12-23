// Generates the app's icons and splash image from apps/mobile/assets/husky.png.
// Run from the repo root: pnpm icons
import { fileURLToPath } from "node:url"
import path from "node:path"
import sharp from "sharp"

const assets = fileURLToPath(new URL("../apps/mobile/assets/", import.meta.url))
const source = path.join(assets, "husky.png")
const SPIRIT_GOLD = "#FFC700"
const TRANSPARENT = { r: 0, g: 0, b: 0, alpha: 0 }

// The logo faces left in the source; the app shows it mirrored (facing right).
const logo = size =>
	sharp(source)
		.flop()
		.resize(size, size, { fit: "contain", background: TRANSPARENT })
		.png()
		.toBuffer()

async function onCanvas(file, { canvas, logoSize, background }) {
	await sharp({ create: { width: canvas, height: canvas, channels: 4, background } })
		.composite([{ input: await logo(logoSize), gravity: "center" }])
		.png()
		.toFile(path.join(assets, file))
	console.log(`✓ ${file}`)
}

// iOS/store icon: full-bleed square (iOS rounds the corners itself).
await onCanvas("icon.png", { canvas: 1024, logoSize: 760, background: SPIRIT_GOLD })
// Android adaptive icon: logo within the central safe zone (~66%), background colour set in app.config.ts.
await onCanvas("android-icon-foreground.png", {
	canvas: 1024,
	logoSize: 600,
	background: TRANSPARENT,
})
// Android 13+ themed icon: Android uses only the shape (alpha), so keep the
// logo's dark fur as opaque and its white fur as transparent.
{
	const { data, info } = await sharp(await logo(600))
		.ensureAlpha()
		.raw()
		.toBuffer({ resolveWithObject: true })
	for (let i = 0; i < data.length; i += 4) {
		const luminance = 0.2126 * data[i] + 0.7152 * data[i + 1] + 0.0722 * data[i + 2]
		data[i + 3] = Math.round(data[i + 3] * (1 - luminance / 255))
		data[i] = data[i + 1] = data[i + 2] = 255
	}
	await sharp(data, { raw: info })
		.extend({ top: 212, bottom: 212, left: 212, right: 212, background: TRANSPARENT })
		.png()
		.toFile(path.join(assets, "android-icon-monochrome.png"))
	console.log("✓ android-icon-monochrome.png")
}
await onCanvas("splash-icon.png", { canvas: 1024, logoSize: 1024, background: TRANSPARENT })
await onCanvas("favicon.png", { canvas: 48, logoSize: 44, background: SPIRIT_GOLD })
