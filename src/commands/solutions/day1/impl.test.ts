import { unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildContextForTest } from "../../../../test/utils";
import { part1, part2 } from "./impl";

describe("Day1", () => {
	const exampleInput = `57
57
55
57
76
78
57
45
43
78
43
76
43
78
57
45
57
76
43
43
76`;

	const exampleInputFilename = resolve(__dirname, "example.txt");
	const realInputFilename = resolve(__dirname, "input.txt");

	const context = buildContextForTest();

	beforeEach(() => {
		vi.resetAllMocks();

		// Write example input to file
		writeFileSync(exampleInputFilename, exampleInput);
	});

	afterEach(() => {
		// Delete example input file
		unlinkSync(exampleInputFilename);
	});

	describe("Part 1", () => {
		it("should find the most common IDs in the example input", async () => {
			await part1.call(context, { input: exampleInputFilename });
			const expected = 186276;

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});

		it("should find the most common IDs in the real input", async () => {
			await part1.call(context, { input: realInputFilename });
			const expected = 236505828;

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});

	describe("Part 2", () => {
		it("should find the least common IDs in the example input", async () => {
			await part2.call(context, { input: exampleInputFilename });
			const expected = 193050;

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});

		it("should find the least common IDs in the real input", async () => {
			await part2.call(context, { input: realInputFilename });
			const expected = 275757876;

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});
});
