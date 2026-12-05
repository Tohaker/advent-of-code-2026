import { existsSync, unlinkSync, writeFileSync } from "node:fs";
import { resolve } from "node:path";
import { buildContextForTest } from "../../../../test/utils";
import {
	checkInstructionMatches,
	findMinimumInstructions,
	part1,
} from "./impl";

describe("Day 4", () => {
	const context = buildContextForTest();
	const exampleInputFilename = resolve(__dirname, "example.txt");
	const realInputFilename = resolve(__dirname, "input.txt");

	beforeEach(() => {
		vi.resetAllMocks();
	});

	afterEach(() => {
		if (existsSync(exampleInputFilename)) unlinkSync(exampleInputFilename);
	});

	describe("checkInstructionMatches", () => {
		it.each([
			{
				instruction: "rgb",
				barcode: "rgbrgbrgbr",
			},
			{
				instruction: "vr",
				barcode: "?rv",
			},
			{
				instruction: "ovyvo",
				barcode: "o??v???y",
			},
			{
				instruction: "bvbg",
				barcode: "??bg?v??",
			},
			{
				instruction: "b",
				barcode: "??b?????",
			},
			{
				instruction: "r",
				barcode: "???",
			},
		])("should match $instruction to $barcode", ({ instruction, barcode }) => {
			expect(
				checkInstructionMatches(instruction.split(""), barcode.split("")),
			).toBe(true);
		});

		it.each([
			{
				instruction: "rg",
				barcode: "rgbrgbrgbr",
			},
			{
				instruction: "vvv",
				barcode: "?rv",
			},
			{
				instruction: "ovyv",
				barcode: "o??v???y",
			},
			{
				instruction: "bg",
				barcode: "??bg?v??",
			},
			{
				instruction: "g",
				barcode: "??b?????",
			},
		])(
			"should not match $instruction to $barcode",
			({ instruction, barcode }) => {
				expect(
					checkInstructionMatches(instruction.split(""), barcode.split("")),
				).toBe(false);
			},
		);
	});

	describe("findMinimumInstructions", () => {
		it.each([
			{
				barcode: "rgbrgbrgbr",
				expected: 3,
			},
			{
				barcode: "?rv",
				expected: 2,
			},
			{
				barcode: "o??v???y",
				expected: 5,
			},
			{
				barcode: "??bg?v??",
				expected: 4,
			},
			{
				barcode: "??b?????",
				expected: 1,
			},
			{
				barcode: "???",
				expected: 1,
			},
		])(
			"should have a sequence of $expected for $barcode",
			({ barcode, expected }) => {
				expect(findMinimumInstructions(barcode.split(""))).toBe(expected);
			},
		);
	});

	describe("Part 1", () => {
		const example = `rgbrgbrgbr
?rv
o??v???y
??bg?v??
??b?????
???`;

		it("should total the required minimum instructions", async () => {
			writeFileSync(exampleInputFilename, example);

			await part1.call(context, { input: exampleInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(16);
		});

		it.skip("should total the real required minimum instructions", async () => {
			const expected = 0;

			await part1.call(context, { input: realInputFilename });

			expect(context.console.log).toHaveBeenCalledWith(expected);
		});
	});
});
