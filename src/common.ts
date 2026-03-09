// non browser/server dependent code

export type GradientType = "linear" | "radial";
export const ETHEREUM_ADDRESS_REGEX = /^0x[a-fA-F0-9]{40}$/;
export const DEFAULT_PALETTE = [
    "#EAFFCE",
    "#474578",
    "#171717",
    "#FAFAFA",
    "#c15353",
    "#6cb587",
    "#5b81ad",
];

/**
 * Generates a CSS linear-gradient string from an Ethereum address.
 * @param address The Ethereum address to generate the gradient from.
 * @param type The type of gradient to generate ('linear' or 'radial').
 * @param palette Optional custom color palette (must contain exactly 7 colors).
 * @returns A CSS linear-gradient string.
 * @throws Error if the address is invalid or if the palette is invalid.
 */
export async function generateGradient(
    address: string,
    type: GradientType = "linear",
    palette?: string[],
): Promise<string> {
    if (!(await isValidEthereumAddress(address))) {
        throw new Error("Invalid Ethereum address");
    }

    const colors = await generateColors(address, palette);
    if (type === "linear") {
        return `linear-gradient(to bottom, ${colors.join(", ")})`;
    }
    return `radial-gradient(circle, ${colors.join(", ")})`;
}

/**
 * Checks if the given string is a valid Ethereum address.
 * @param address The string to check.
 * @returns True if the address is valid, false otherwise.
 */
export async function isValidEthereumAddress(
    address: string,
): Promise<boolean> {
    return ETHEREUM_ADDRESS_REGEX.test(address);
}

/**
 * Generates an array of color strings from the Ethereum address.
 * @param address The Ethereum address to generate colors from.
 * @param palette Optional custom color palette.
 * @returns An array of hexadecimal color strings.
 */
export async function generateColors(
    address: string,
    palette?: string[],
): Promise<string[]> {
    const cleanAddress = address.slice(2); // Remove '0x' prefix
    const colorCount = 3; // Number of colors in the gradient
    const selectedPalette =
        palette && (await isValidPalette(palette)) ? palette : DEFAULT_PALETTE;

    if (palette && !(await isValidPalette(palette))) {
        console.warn("Invalid custom palette provided. Using default palette.");
    }

    const colors: string[] = [];

    for (let i = 0; i < colorCount; i++) {
        const startIndex = i * (40 / colorCount);
        const endIndex = startIndex + 40 / colorCount;
        const segment = cleanAddress.slice(startIndex, endIndex);
        const paletteIndex = Number.parseInt(segment.slice(0, 2), 16) % 7;
        colors.push(selectedPalette[paletteIndex]);
    }

    return colors;
}

/**
 * Validates the custom color palette.
 * @param palette The custom color palette to validate.
 * @returns True if the palette is valid, false otherwise.
 */
async function isValidPalette(palette: string[]): Promise<boolean> {
    if (palette.length !== 7) return false;
    const hexColorRegex = /^#[0-9A-Fa-f]{6}$/;
    return palette.every((color) => hexColorRegex.test(color));
}
