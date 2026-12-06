import { join } from "node:path";

try {
	process.loadEnvFile();
} catch {
	console.warn(".env file not found, falling back to process.env");
}

const inputBase = new URL("https://adventofcode.com");

export const fetchInput = async (day: string) => {
	// biome-ignore lint/complexity/useLiteralKeys: TypeScript doesn't agree here
	const sessionCookie = process.env["SESSION"];

	if (!sessionCookie) {
		throw new Error("SESSION environment variable missing");
	}

	const inputPath = join("2026", "day", day, "input");

	const data = await fetch(new URL(inputPath, inputBase), {
		method: "GET",
		headers: {
			Cookie: `session=${sessionCookie}`,
			"User-Agent": "Tohaker/advent-of-code-2026 Thank you Eric!",
		},
	});

	return data.text().then((t) => t.trim());
};
