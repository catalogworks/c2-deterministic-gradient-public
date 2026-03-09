import { createCanvas } from "@napi-rs/canvas";
import {
	type GradientType,
	generateColors,
	isValidEthereumAddress,
} from "./common";

/**
 * Generates a PNG image of the gradient from an Ethereum address.
 * @param address The Ethereum address to generate the gradient from.
 * @param width The width of the image (default: 200).
 * @param height The height of the image (default: 200).
 * @param type The type of gradient to generate ('linear' or 'radial').
 * @param palette Optional custom color palette (must contain exactly 7 colors).
 * @returns A Buffer containing the PNG data.
 * @throws Error if the address is invalid or if the palette is invalid.
 */
export async function generateGradientPNG_Server(
	address: string,
	width = 200,
	height = 200,
	type: GradientType = "linear",
	palette?: string[],
): Promise<Buffer> {
	if (!(await isValidEthereumAddress(address))) {
		throw new Error("Invalid Ethereum address");
	}

	const colors = await generateColors(address, palette);

	const canvas = createCanvas(width, height);
	const ctx = canvas.getContext("2d");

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

	return canvas.toBuffer("image/png");
}

/**
 * Saves the generated PNG gradient to a file.
 * @param address The Ethereum address to generate the gradient from.
 * @param filePath The path where the PNG file should be saved.
 * @param width The width of the image (default: 200).
 * @param height The height of the image (default: 200).
 * @param type The type of gradient to generate ('linear' or 'radial').
 * @param palette Optional custom color palette (must contain exactly 7 colors).
 */
export async function saveGradientPNG_Server(
	address: string,
	filePath: string,
	width = 200,
	height = 200,
	type: GradientType = "linear",
	palette?: string[],
): Promise<void> {
	const pngData = await generateGradientPNG_Server(
		address,
		width,
		height,
		type,
		palette,
	);
	await Bun.write(filePath, pngData);
}
