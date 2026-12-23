import { createGoal, type NewGoalInput } from "../goals.ts"
import type { Goal } from "../types.ts"
import { createStore } from "./store.ts"

export interface GoalsState {
	goals: Goal[]
	activeId: string | null
}

// The app persists this with persist(goalsStore, GOALS_STORAGE_KEY, storage).
export const goalsStore = createStore<GoalsState>({ goals: [], activeId: null })
export const GOALS_STORAGE_KEY = "husky-goals:goals"

export function addGoal(input: NewGoalInput): Goal {
	const goal = createGoal(input)
	goalsStore.set(s => ({ goals: [...s.goals, goal], activeId: goal.id }))
	return goal
}

export function removeGoal(id: string): void {
	goalsStore.set(s => {
		const index = s.goals.findIndex(g => g.id === id)
		if (index < 0) return s
		const goals = s.goals.filter(g => g.id !== id)
		const activeId =
			s.activeId === id ? (goals[Math.min(index, goals.length - 1)]?.id ?? null) : s.activeId
		return { goals, activeId }
	})
}

export function setActiveGoal(id: string): void {
	goalsStore.set(s => (s.goals.some(g => g.id === id) ? { ...s, activeId: id } : s))
}
