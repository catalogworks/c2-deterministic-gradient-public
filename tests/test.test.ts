/// <reference lib="dom" />

// test.test.ts
import { describe, expect, test } from "bun:test";
import { existsSync, unlinkSync } from "node:fs";
import {
	generateGradient,
	generateGradientPNG_Server,
	saveGradientPNG_Server,
} from "../src/index";

describe("C2GradientGenerator", () => {
	const validAddress = "0x742d35Cc6634C0532925a3b844Bc454e4438f44e";
	const validAddress2 = "0x8a5847fd0e592B058c026C5fDc322AEE834B87F5";
	const invalidAddress = "0xinvalid";

	test("generates a valid CSS gradient string", async () => {
		const gradient = await generateGradient(validAddress);
		expect(gradient).toMatch(
			/^linear-gradient\(to bottom, #[0-9A-Fa-f]{6}, #[0-9A-Fa-f]{6}, #[0-9A-Fa-f]{6}\)$/,
		);
	});

	test("throws an error for invalid Ethereum address", async () => {
		await expect(generateGradient(invalidAddress)).rejects.toThrow(
			"Invalid Ethereum address",
		);
	});

	test("generates different gradients for different addresses", async () => {
		const gradient1 = await generateGradient(validAddress);
		const gradient2 = await generateGradient(
			"0x1234567890123456789012345678901234567890",
		);
		const gradient3 = await generateGradient(validAddress2);
		expect(gradient1).not.toBe(gradient2);
		expect(gradient1).not.toBe(gradient3);
		expect(gradient2).not.toBe(gradient3);
	});

	test("accepts custom color palette", async () => {
		const customPalette = [
			"#FF0000",
			"#00FF00",
			"#0000FF",
			"#FFFF00",
			"#FF00FF",
			"#00FFFF",
			"#FFFFFF",
		];
		const gradient = await generateGradient(
			validAddress,
			"linear",
			customPalette,
		);
		expect(gradient).toMatch(
			/^linear-gradient\(to bottom, #[0-9A-Fa-f]{6}, #[0-9A-Fa-f]{6}, #[0-9A-Fa-f]{6}\)$/,
		);
	});

	test("generates PNG data", async () => {
		const pngData = await generateGradientPNG_Server(validAddress);
		expect(pngData).toBeInstanceOf(Uint8Array);
		expect(pngData.length).toBeGreaterThan(0);
	});

	test("saves PNG file", async () => {
		const filePath = "test-gradient.png";
		await saveGradientPNG_Server(validAddress, filePath);
		expect(existsSync(filePath)).toBe(true);
		unlinkSync(filePath); // Clean up after test
	});

	test("saves PNG file with custom dimensions", async () => {
		const filePath = "test-gradient2.png";
		const width = 500;
		const height = 500;
		await saveGradientPNG_Server(validAddress, filePath, width, height);
		expect(existsSync(filePath)).toBe(true);
		// unlinkSync(filePath); // Clean up after test
	});

	test("saves PNG file with custom dimensions using radial gradient", async () => {
		const filePath = "test-gradient3.png";
		const width = 500;
		const height = 500;
		await saveGradientPNG_Server(
			validAddress,
			filePath,
			width,
			height,
			"radial",
		);
		expect(existsSync(filePath)).toBe(true);
		// unlinkSync(filePath); // Clean up after test
	});

	test("saves PNG file with custom dimensions using radial gradient using a different addres", async () => {
		const filePath = "test-gradient4.png";
		const width = 500;
		const height = 500;
		await saveGradientPNG_Server(
			validAddress2,
			filePath,
			width,
			height,
			"radial",
		);
		expect(existsSync(filePath)).toBe(true);
		// unlinkSync(filePath); // Clean up after test
	});

	test("throws an error when generating PNG with invalid address", async () => {
		await expect(generateGradientPNG_Server(invalidAddress)).rejects.toThrow(
			"Invalid Ethereum address",
		);
	});

	test("generates PNG with custom dimensions", async () => {
		const width = 500;
		const height = 200;
		const pngData = await generateGradientPNG_Server(
			validAddress,
			width,
			height,
		);
		expect(pngData).toBeInstanceOf(Uint8Array);
		expect(pngData.length).toBeGreaterThan(0);
	});

	test("generates consistent results for the same address", async () => {
		const gradient1 = await generateGradient(validAddress);
		const gradient2 = await generateGradient(validAddress);
		expect(gradient1).toBe(gradient2);
	});
});
