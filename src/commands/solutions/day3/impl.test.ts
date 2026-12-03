import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildContextForTest } from "../../../../test/utils";
import { part1, part2 } from "./impl";

const ex1 = `
#...#
.....
.....
.....
#...#`;

const ex2 = `
.#..#
.....
.....
.#..#
.....`;

const ex3 = `
.....
.....
.##..
.##..
.....`;

const ex4 = `
#.###
.##.#
##.##
.#.#.
.##.#`;

const ex5 = `
#..#
.##.
.##.
#..#`;

const ex6 = `
#...#
.....
..#.#
.....
#.#.#`;

const ex7 = `
#...#..
.......
..#...#
.......
#...#..
.......
..#...#`;

const ex8 = `
.##..
.##.#
.....
#.##.
..##.`;

const ex9 = `
#.#.#
.....
#.#.#
.....
#.#.#`;

const ex10 = `
#####
#####
#####
#####
#####`;

const ex11 = `
.#...
....#
.....
#....
...#.`;

const ex12 = `
..#..
.....
#...#
.....
..#..`;

const ex13 = `
....#..
.......
#......
.......
......#
.......
..#....`;

const ex14 = `
#..#..#
.......
.......
#..#..#
.......
.......
#..#..#`;

const ex15 = `
..#....
....#..
.#....#
...#...
#....#.
..#....
....#..`;

const ex16 = `
#.###
.##.#
##.##
.#.#.
.##.#`;

const ex17 = `
#######
#######
#######
#######
#######
#######
#######`;

describe("Day 3", () => {
	const context = buildContextForTest();
	const exampleInputFilename = resolve(__dirname, "example.txt");
	const realInputFilename = resolve(__dirname, "input.txt");

	beforeEach(() => {
		vi.resetAllMocks();
	});

	afterEach(() => {
		if (existsSync(exampleInputFilename)) unlinkSync(exampleInputFilename);
	});

	describe("Part 1", () => {
		it.each([
			{ input: ex1, expected: 1 },
			{ input: ex2, expected: 1 },
			{ input: ex3, expected: 1 },
			{ input: ex4, expected: 1 },
			{ input: ex5, expected: 2 },
			{ input: ex6, expected: 2 },
			{ input: ex7, expected: 2 },
			{ input: ex8, expected: 2 },
			{ input: ex9, expected: 5 },
			{ input: ex10, expected: 30 },
		])(
			"should count the number of squares of trees",
			async ({ input, expected }) => {
				writeFileSync(exampleInputFilename, input.trim());

				await part1.call(context, { input: exampleInputFilename });

				expect(context.console.log).toHaveBeenCalledWith(expected);
			},
		);

		it("should count the number of squares of trees in the real input", async () => {
			const expected = 345;

			await part1.call(context, { input: realInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});

	describe("Part 2", () => {
		it.each([
			{ input: ex1, expected: 1 },
			{ input: ex11, expected: 1 },
			{ input: ex12, expected: 1 },
			{ input: ex13, expected: 1 },
			// { input: ex14, expected: 6 },
			// { input: ex15, expected: 6 },
			// { input: ex16, expected: 5 },
			// { input: ex17, expected: 196 },
		])(
			"should count the number of squares of trees",
			async ({ input, expected }) => {
				writeFileSync(exampleInputFilename, input.trim());

				await part2.call(context, { input: exampleInputFilename });

				expect(context.console.log).toHaveBeenCalledWith(expected);
			},
		);

		it.skip("should count the number of squares of trees in the real input", async () => {
			const expected = 345;

			await part2.call(context, { input: realInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});
});
