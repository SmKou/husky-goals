import { useEffect, useState } from "react"
import { Stack } from "expo-router"
import * as SplashScreen from "expo-splash-screen"
import { StatusBar } from "expo-status-bar"
import { colors } from "@husky-goals/ui"
import "../src/env.ts"
import { ready } from "../src/storage.ts"

void SplashScreen.preventAutoHideAsync()

export default function RootLayout() {
	const [loaded, setLoaded] = useState(false)

	useEffect(() => {
		void ready.finally(() => {
			setLoaded(true)
			void SplashScreen.hideAsync()
		})
	}, [])

	if (!loaded) return null

	return (
		<>
			<StatusBar style="dark" />
			<Stack
				screenOptions={{
					headerStyle: { backgroundColor: colors.header },
					headerTintColor: colors.text,
					headerTitleStyle: { fontWeight: "700" },
					contentStyle: { backgroundColor: colors.background },
				}}
			>
				<Stack.Screen name="index" options={{ title: "HuskyGoals" }} />
			</Stack>
		</>
	)
}
