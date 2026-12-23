export const GOAL_TYPES = ["project", "hobby", "task", "event"] as const
export type GoalType = (typeof GOAL_TYPES)[number]

export interface Goal {
	id: string
	type: GoalType
	title: string
	description: string
	createdAt: number
}
