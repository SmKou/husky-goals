import { useState, useSyncExternalStore } from "react"
import { FlatList, Platform, Pressable, StyleSheet, Text, TextInput, View } from "react-native"
import {
	GOAL_TYPES,
	addGoal,
	goalsStore,
	removeGoal,
	setActiveGoal,
	type GoalType,
} from "@husky-goals/core"
import { Button, Card, colors, radius, space } from "@husky-goals/ui"

// Starter screen proving the packages are wired together: goals state from
// @husky-goals/core, components and theme from @husky-goals/ui.
export default function Home() {
	const { goals, activeId } = useSyncExternalStore(goalsStore.subscribe, goalsStore.get)
	const [title, setTitle] = useState("")
	const [type, setType] = useState<GoalType>("project")
	const active = goals.find(g => g.id === activeId) ?? null

	const submit = () => {
		if (!title.trim()) return
		addGoal({ title, type })
		setTitle("")
	}

	return (
		<FlatList
			contentContainerStyle={styles.container}
			data={goals}
			keyExtractor={goal => goal.id}
			ListHeaderComponent={
				<View style={styles.form}>
					<TextInput
						value={title}
						onChangeText={setTitle}
						onSubmitEditing={submit}
						placeholder="New goal"
						placeholderTextColor={colors.textMuted}
						accessibilityLabel="Goal name"
						returnKeyType="done"
						style={styles.input}
					/>
					<View style={styles.types} accessibilityRole="radiogroup">
						{GOAL_TYPES.map(t => (
							<Pressable
								key={t}
								accessibilityRole="radio"
								accessibilityState={{ checked: t === type }}
								onPress={() => setType(t)}
								style={[styles.typeChip, t === type && styles.typeChipActive]}
							>
								<Text style={[styles.typeText, t === type && styles.typeTextActive]}>{t}</Text>
							</Pressable>
						))}
					</View>
					<Button variant="primary" onPress={submit} disabled={!title.trim()}>
						Add goal
					</Button>
				</View>
			}
			renderItem={({ item: goal }) => (
				<View style={styles.row}>
					<Pressable
						accessibilityRole="button"
						accessibilityState={{ selected: goal.id === activeId }}
						onPress={() => setActiveGoal(goal.id)}
						style={[styles.goal, goal.id === activeId && styles.goalActive]}
					>
						<Text style={styles.goalTitle}>{goal.title}</Text>
						<Text style={styles.goalType}>{goal.type}</Text>
					</Pressable>
					<Button accessibilityLabel={`Remove ${goal.title}`} onPress={() => removeGoal(goal.id)}>
						×
					</Button>
				</View>
			)}
			ListFooterComponent={
				active ? (
					<Card style={styles.card}>
						<Text style={styles.cardType}>{active.type}</Text>
						<Text style={styles.cardTitle}>{active.title}</Text>
						<Text style={styles.platform}>Running on {Platform.OS}</Text>
					</Card>
				) : (
					<Text style={styles.empty}>No goals yet.</Text>
				)
			}
		/>
	)
}

const styles = StyleSheet.create({
	container: { padding: space.lg, gap: space.sm },
	form: { gap: space.md, marginBottom: space.md },
	input: {
		borderWidth: 2,
		borderColor: colors.border,
		borderRadius: radius.sm,
		backgroundColor: colors.surface,
		paddingHorizontal: space.md,
		paddingVertical: space.sm + 2,
		fontSize: 16,
		color: colors.text,
	},
	types: { flexDirection: "row", flexWrap: "wrap", gap: space.sm },
	typeChip: {
		paddingHorizontal: space.md,
		paddingVertical: space.xs + 2,
		borderWidth: 2,
		borderColor: colors.divider,
		borderRadius: radius.pill,
		backgroundColor: colors.surface,
	},
	typeChipActive: { borderColor: colors.primary, backgroundColor: colors.primary },
	typeText: { textTransform: "capitalize", color: colors.text, fontWeight: "600" },
	typeTextActive: { color: colors.onPrimary },
	row: { flexDirection: "row", alignItems: "center", gap: space.sm },
	goal: {
		flex: 1,
		paddingHorizontal: space.lg,
		paddingVertical: space.md,
		borderWidth: 2,
		borderColor: colors.divider,
		borderRadius: radius.md,
		backgroundColor: colors.surface,
	},
	goalActive: { borderColor: colors.primary, backgroundColor: colors.selected },
	goalTitle: { fontSize: 16, fontWeight: "600", color: colors.text },
	goalType: { fontSize: 14, color: colors.textMuted, textTransform: "capitalize" },
	card: { marginTop: space.md },
	cardType: {
		fontSize: 13,
		fontWeight: "700",
		color: colors.primary,
		textTransform: "uppercase",
		letterSpacing: 1,
	},
	cardTitle: { fontSize: 20, fontWeight: "700", color: colors.text },
	platform: { marginTop: space.sm, color: colors.textMuted },
	empty: { textAlign: "center", color: colors.textMuted, marginTop: space.lg },
})
