import type { LocalContext } from "../src/context";

export const buildContextForTest = () =>
	({
		process: {
			stdout: {
				write: vi.fn(),
			},
			stderr: {
				write: vi.fn(),
			},
			exit: vi.fn(),
		},
		console: {
			log: vi.fn(),
		},
	}) as unknown as LocalContext;
