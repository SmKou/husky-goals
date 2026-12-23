// Minimal framework-agnostic store. React code can read it with
// useSyncExternalStore(store.subscribe, store.get).
export interface Store<T> {
	get(): T
	set(next: T | ((prev: T) => T)): void
	subscribe(listener: () => void): () => void
}

export function createStore<T>(initial: T): Store<T> {
	let state = initial
	const listeners = new Set<() => void>()
	return {
		get: () => state,
		set(next) {
			const value = typeof next === "function" ? (next as (prev: T) => T)(state) : next
			if (Object.is(value, state)) return
			state = value
			listeners.forEach(listener => listener())
		},
		subscribe(listener) {
			listeners.add(listener)
			return () => listeners.delete(listener)
		},
	}
}

/** Key-value storage. AsyncStorage (React Native) and localStorage both fit. */
export interface KeyValueStorage {
	getItem(key: string): string | null | Promise<string | null>
	setItem(key: string, value: string): void | Promise<void>
}

/**
 * Load a store from `storage` under `key`, then save every change back.
 * Resolves once the saved state (if any) has been loaded.
 */
export async function persist<T>(
	store: Store<T>,
	key: string,
	storage: KeyValueStorage,
): Promise<() => void> {
	try {
		const raw = await storage.getItem(key)
		if (raw != null) store.set(JSON.parse(raw) as T)
	} catch {
		// Unreadable storage: start from the initial state.
	}
	return store.subscribe(() => {
		Promise.resolve(storage.setItem(key, JSON.stringify(store.get()))).catch(() => {
			// Storage full or unavailable: keep working in memory.
		})
	})
}
