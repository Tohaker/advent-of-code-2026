import { readFileSync } from "node:fs";
import type { LocalContext } from "../../../context";
import type { CommandFlags } from "../../../utils/flags";
import { fetchInput } from "../../../utils/input";

class ColourNode {
	readonly colour: string;
	private next: ColourNode | null;

	constructor(colour: string) {
		this.colour = colour;
		this.next = null;
	}

	getNext() {
		if (!this.next) {
			throw new Error(`Next colour for ${this.colour} not set`);
		}

		return this.next;
	}

	setNext(node: ColourNode) {
		this.next = node;
	}
}

const red = new ColourNode("r");
const orange = new ColourNode("o");
const yellow = new ColourNode("y");
const green = new ColourNode("g");
const blue = new ColourNode("b");
const violet = new ColourNode("v");

red.setNext(orange);
orange.setNext(yellow);
yellow.setNext(green);
green.setNext(blue);
blue.setNext(violet);
violet.setNext(red);

export async function part1(
	this: LocalContext,
	flags: CommandFlags,
): Promise<void> {
	const input = flags.input
		? readFileSync(flags.input, "utf-8").toString()
		: await fetchInput("2");

	const instructions = input.split("");

	let distance = 0;
	let currentColour = red;

	for (const instruction of instructions) {
		do {
			distance++;
			currentColour = currentColour.getNext();
		} while (currentColour.colour !== instruction);
	}

	this.console.log(distance);
}

export async function part2(
	this: LocalContext,
	flags: CommandFlags,
): Promise<void> {
	const input = flags.input
		? readFileSync(flags.input, "utf-8").toString()
		: await fetchInput("2");

	const instructions = input.split("");

	// Reorganise instructions in reverse-linked order
	const instructionMap = instructions.reduce<Map<string, number>>(
		(acc, curr) => {
			const instructionCount = acc.getOrInsert(curr, 0);

			acc.set(curr, instructionCount + 1);

			return acc;
		},
		new Map(),
	);
	const newIntructions = [
		...new Array(instructionMap.get(red.colour) ?? 0).fill(red.colour),
		...new Array(instructionMap.get(violet.colour) ?? 0).fill(violet.colour),
		...new Array(instructionMap.get(blue.colour) ?? 0).fill(blue.colour),
		...new Array(instructionMap.get(green.colour) ?? 0).fill(green.colour),
		...new Array(instructionMap.get(yellow.colour) ?? 0).fill(yellow.colour),
		...new Array(instructionMap.get(orange.colour) ?? 0).fill(orange.colour),
	];

	let distance = 0;
	let currentColour = red;

	for (const instruction of newIntructions) {
		do {
			distance++;
			currentColour = currentColour.getNext();
		} while (currentColour.colour !== instruction);
	}

	this.console.log(distance);
}
