// HuskyGoals design tokens.
//
// 12-colour palette: University of Washington brand colours plus husky coat
// and eye colours. Text contrast (WCAG AA needs 4.5:1):
//   white text on uwPurple 10.4, eyeBrown 10.1, coatCopper 5.5
//   dark text on the golds, lavender, silver and ice blue
//   coatWolfGray is 3.9:1 on white: large text, icons and borders only
export const palette = {
	// University of Washington
	uwPurple: "#4B2E83",
	uwGold: "#B7A57A",
	uwSpiritGold: "#FFC700",
	uwLavender: "#C5B4E3",
	// Husky coat
	coatBlack: "#1C1B20",
	coatWhite: "#F7F5F0",
	coatWolfGray: "#7D8187",
	coatSilver: "#C8CCD2",
	coatCopper: "#A4532B",
	// Husky eyes
	eyeIceBlue: "#9FD3EE",
	eyeAmber: "#C98A1B",
	eyeBrown: "#5B3A24",
} as const

// Semantic roles used by components; change these rather than the palette.
export const colors = {
	background: palette.coatWhite,
	surface: "#FFFFFF",
	text: palette.coatBlack,
	textMuted: "#55585D",
	border: palette.coatBlack,
	divider: palette.coatSilver,
	primary: palette.uwPurple,
	onPrimary: "#FFFFFF",
	header: palette.uwSpiritGold,
	selected: palette.uwLavender,
	danger: palette.coatCopper,
	onDanger: "#FFFFFF",
	focus: palette.eyeIceBlue,
} as const

export const space = { xs: 4, sm: 8, md: 12, lg: 16, xl: 24 } as const
export const radius = { sm: 8, md: 12, lg: 16, pill: 999 } as const
