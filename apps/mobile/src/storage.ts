import AsyncStorage from "@react-native-async-storage/async-storage"
import { GOALS_STORAGE_KEY, goalsStore, persist } from "@husky-goals/core"

// Load saved state once at startup (AsyncStorage uses localStorage on web).
export const ready = persist(goalsStore, GOALS_STORAGE_KEY, AsyncStorage)
