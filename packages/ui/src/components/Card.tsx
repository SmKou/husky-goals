import { StyleSheet, View, type ViewProps } from "react-native"
import { colors, radius, space } from "../theme.ts"

export function Card({ style, ...props }: ViewProps) {
	return <View style={[styles.card, style]} {...props} />
}

const styles = StyleSheet.create({
	card: {
		padding: space.lg + 4,
		borderWidth: 2,
		borderColor: colors.border,
		borderRadius: radius.lg,
		backgroundColor: colors.surface,
	},
})
