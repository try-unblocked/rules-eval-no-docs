// Utility functions - no documentation in this repo

export function formatDate(date: Date): string {
  return date.toISOString()
}

export function sleep(ms: number): Promise<void> {
  return new Promise(resolve => setTimeout(resolve, ms))
}

export function parseJson(str: string): any {
  try {
    return JSON.parse(str)
  } catch {
    return null
  }
}

export async function fetchWithRetry(url: string, retries = 3): Promise<any> {
  for (let i = 0; i < retries; i++) {
    try {
      const res = await fetch(url)
      return await res.json()
    } catch (e) {
      if (i === retries - 1) throw e
      await sleep(1000 * (i + 1))
    }
  }
}
