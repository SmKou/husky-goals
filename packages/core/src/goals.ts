import { GOAL_TYPES, type Goal, type GoalType } from "./types.ts"

export const isGoalType = (value: unknown): value is GoalType =>
	typeof value === "string" && (GOAL_TYPES as readonly string[]).includes(value)

export const newId = (): string =>
	globalThis.crypto?.randomUUID?.() ?? Date.now().toString(36) + Math.random().toString(36).slice(2)

export interface NewGoalInput {
	title: string
	type: GoalType
	description?: string
}

/** Validate input and build a goal. Throws on invalid input. */
export function createGoal({ title, type, description = "" }: NewGoalInput): Goal {
	const trimmed = title.trim()
	if (!trimmed) throw new Error("A goal needs a title")
	if (!isGoalType(type)) throw new Error(`Unknown goal type: ${String(type)}`)
	return {
		id: newId(),
		type,
		title: trimmed,
		description: description.trim(),
		createdAt: Date.now(),
	}
}
