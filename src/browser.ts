import type { GradientType } from "./common";
import { generateColors, isValidEthereumAddress } from "./common";

/**
 * Generates a PNG image of the gradient from an Ethereum address.
 * @param address The Ethereum address to generate the gradient from.
 * @param width The width of the image (default: 200).
 * @param height The height of the image (default: 200).
 * @param type The type of gradient to generate ('linear' or 'radial').
 * @param palette Optional custom color palette (must contain exactly 7 colors).
 * @returns A Promise that resolves to a Uint8Array containing the PNG data.
 * @throws Error if the address is invalid or if the palette is invalid.
 */
export async function generateGradientPNG(
	address: string,
	width = 200,
	height = 200,
	type: GradientType = "linear",
	palette?: string[],
): Promise<Uint8Array> {
	if (!isValidEthereumAddress(address)) {
		throw new Error("Invalid Ethereum address");
	}

	const colors = await generateColors(address, palette);

	const canvas = new OffscreenCanvas(width, height);
	const ctx = canvas.getContext("2d");

	if (!ctx) {
		throw new Error("Failed to get 2D context");
	}

	let gradient: CanvasGradient;
	if (type === "linear") {
		gradient = ctx.createLinearGradient(0, 0, 0, height);
	} else {
		gradient = ctx.createRadialGradient(
			width / 2,
			height / 2,
			0,
			width / 2,
			height / 2,
			width / 2,
		);
	}

	for (let i = 0; i < colors.length; i++) {
		gradient.addColorStop(i / (colors.length - 1), colors[i]);
	}

	ctx.fillStyle = gradient;
	ctx.fillRect(0, 0, width, height);

	const blob = await canvas.convertToBlob({ type: "image/png" });
	const arrayBuffer = await blob.arrayBuffer();
	return new Uint8Array(arrayBuffer);
}

/**
 * Saves the generated PNG gradient to a file.
 * @param address The Ethereum address to generate the gradient from.
 * @param filePath The path where the PNG file should be saved.
 * @param width The width of the image (default: 300).
 * @param height The height of the image (default: 100).
 * @param palette Optional custom color palette (must contain exactly 7 colors).
 * @returns A Promise that resolves when the file has been written.
 */
export async function saveGradientPNG(
	address: string,
	filePath: string,
	width = 200,
	height = 200,
	type: GradientType = "linear",
	palette?: string[],
): Promise<void> {
	const pngData = await generateGradientPNG(
		address,
		width,
		height,
		type,
		palette,
	);
	await Bun.write(filePath, pngData);
}
