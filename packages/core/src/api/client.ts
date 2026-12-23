// Thin fetch wrapper for the optional API server (see /server).
export class ApiError extends Error {
	constructor(
		readonly status: number,
		message: string,
	) {
		super(message)
		this.name = "ApiError"
	}
}

export interface ApiClient {
	get<T>(path: string): Promise<T>
	post<T>(path: string, body: unknown): Promise<T>
	delete(path: string): Promise<void>
}

export function createApiClient(baseUrl: string, getToken?: () => string | null): ApiClient {
	async function request<T>(method: string, path: string, body?: unknown): Promise<T> {
		const token = getToken?.()
		const url = `${baseUrl.replace(/\/+$/, "")}/${path.replace(/^\/+/, "")}`
		const response = await fetch(url, {
			method,
			headers: {
				...(body !== undefined && { "Content-Type": "application/json" }),
				...(token && { Authorization: `Bearer ${token}` }),
			},
			body: body === undefined ? undefined : JSON.stringify(body),
		})
		if (!response.ok) throw new ApiError(response.status, await response.text())
		return (response.status === 204 ? undefined : await response.json()) as T
	}

	return {
		get: path => request("GET", path),
		post: (path, body) => request("POST", path, body),
		delete: path => request("DELETE", path),
	}
}
