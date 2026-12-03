import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { part1, part2 } from "./impl";
import { buildContextForTest } from "../../../../test/utils";

describe("Day 2", () => {
	beforeEach(() => {
		vi.resetAllMocks();
	});

	afterEach(() => {
		if (existsSync(exampleInputFilename)) unlinkSync(exampleInputFilename);
	});

	const exampleInputFilename = resolve(__dirname, "example.txt");
	const realInputFilename = resolve(__dirname, "input.txt");

	const context = buildContextForTest();

	describe("Part 1", () => {
		it.each([
			{
				instructions: "obbvb",
				expected: 16,
			},
			{
				instructions: "roygbv",
				expected: 11,
			},
			{
				instructions: "vbgyor",
				expected: 30,
			},
			{
				instructions: "vvvvvv",
				expected: 35,
			},
		])(
			"should calculate distance travelled for $instructions",
			async ({ instructions, expected }) => {
				writeFileSync(exampleInputFilename, instructions);

				await part1.call(context, { input: exampleInputFilename });

				expect(context.console.log).toHaveBeenCalledWith(expected);
			},
		);

		it("should calculate distance travelled for the real input", async () => {
			const expected = 3582;

			await part1.call(context, { input: realInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});

	describe("Part 2", () => {
		it.each([
			{
				instructions: "rybryb",
				expected: 32,
			},
			{
				instructions: "vrvbvg",
				expected: 33,
			},
			{
				instructions: "groovyyoyo",
				expected: 55,
			},
			{
				instructions: "roygbvroygbvroygbv",
				expected: 103,
			},
		])(
			"should calculate maximum possible distance for $instructions",
			async ({ instructions, expected }) => {
				writeFileSync(exampleInputFilename, instructions);

				await part2.call(context, { input: exampleInputFilename });

				expect(context.console.log).toHaveBeenCalledWith(expected);
			},
		);

		it("should calculate maximum possible distance for the real input", async () => {
			const expected = 5695;

			await part2.call(context, { input: realInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});
});
