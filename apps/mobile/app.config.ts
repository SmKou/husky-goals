import type { ExpoConfig } from "expo/config"

// Native projects (android/, ios/) are generated from this file by
// `expo prebuild` or EAS Build, so they aren't committed. Native code such as
// the overlay service and picture-in-picture goes in local Expo modules
// (modules/) and config plugins, not hand-edited native folders.
const config: ExpoConfig = {
	name: "HuskyGoals",
	slug: "husky-goals",
	scheme: "huskygoals",
	version: "1.0.0",
	orientation: "portrait",
	icon: "./assets/icon.png",
	userInterfaceStyle: "light",
	ios: {
		bundleIdentifier: "com.huskygoals.app",
		supportsTablet: true,
	},
	android: {
		package: "com.huskygoals.app",
		adaptiveIcon: {
			backgroundColor: "#FFC700",
			foregroundImage: "./assets/android-icon-foreground.png",
			monochromeImage: "./assets/android-icon-monochrome.png",
		},
		predictiveBackGestureEnabled: false,
	},
	web: {
		favicon: "./assets/favicon.png",
		output: "single",
	},
	plugins: [
		"expo-router",
		[
			"expo-splash-screen",
			{ image: "./assets/splash-icon.png", imageWidth: 200, backgroundColor: "#FFC700" },
		],
	],
	experiments: {
		typedRoutes: true,
	},
}

export default config
