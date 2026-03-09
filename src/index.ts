// index.ts

export {
	generateGradientPNG_Server,
	saveGradientPNG_Server,
} from "./server.ts";

export {
	generateGradientPNG,
	saveGradientPNG,
} from "./browser.ts";

export type { GradientType } from "./common.ts";

export { generateGradient } from "./common.ts";
