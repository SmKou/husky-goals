import type { ReactNode } from "react"
import {
	Pressable,
	StyleSheet,
	Text,
	type PressableProps,
	type StyleProp,
	type ViewStyle,
} from "react-native"
import { colors, radius, space } from "../theme.ts"

export type ButtonVariant = "primary" | "secondary" | "danger"

export interface ButtonProps extends Omit<PressableProps, "style" | "children"> {
	variant?: ButtonVariant
	children: ReactNode
	style?: StyleProp<ViewStyle>
}

const variantStyles = {
	primary: {
		box: { backgroundColor: colors.primary, borderColor: colors.primary },
		text: { color: colors.onPrimary },
	},
	secondary: {
		box: { backgroundColor: colors.surface, borderColor: colors.border },
		text: { color: colors.text },
	},
	danger: {
		box: { backgroundColor: colors.danger, borderColor: colors.danger },
		text: { color: colors.onDanger },
	},
} as const

export function Button({
	variant = "secondary",
	children,
	style,
	disabled,
	...props
}: ButtonProps) {
	const v = variantStyles[variant]
	return (
		<Pressable
			accessibilityRole="button"
			disabled={disabled}
			style={({ pressed }) => [
				styles.box,
				v.box,
				pressed && styles.pressed,
				disabled && styles.disabled,
				style,
			]}
			{...props}
		>
			{typeof children === "string" ? (
				<Text style={[styles.text, v.text]}>{children}</Text>
			) : (
				children
			)}
		</Pressable>
	)
}

const styles = StyleSheet.create({
	box: {
		minHeight: 44,
		paddingHorizontal: space.lg,
		borderWidth: 2,
		borderRadius: radius.pill,
		alignItems: "center",
		justifyContent: "center",
		flexDirection: "row",
		gap: space.sm,
	},
	text: { fontSize: 16, fontWeight: "600" },
	pressed: { opacity: 0.75 },
	disabled: { opacity: 0.4 },
})
