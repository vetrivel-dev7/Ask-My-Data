
const HISTORY_KEY = 'askmydata_query_history'
const MAX_HISTORY_ITEMS = 100

export const getHistory = () => {
    try {
        const history = localStorage.getItem(HISTORY_KEY)
        const parsedHistory = history ? JSON.parse(history) : []

        return Array.isArray(parsedHistory) ? parsedHistory : []
    } catch {
        return []
    }
}

export const saveHistory = (question, status = 'success') => {
    const history = getHistory()

    const newEntry = {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
        question: question.trim(),
        status,
        createdAt: new Date().toISOString(),
    }

    const updatedHistory = [
        newEntry,
        ...history,
    ].slice(0, MAX_HISTORY_ITEMS)

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory))

    return newEntry
}

export const deleteHistoryItem = (id) => {
    const updatedHistory = getHistory().filter(
        (item) => item.id !== id
    )

    localStorage.setItem(HISTORY_KEY, JSON.stringify(updatedHistory))

    return updatedHistory
}

export const clearHistory = () => {
    localStorage.removeItem(HISTORY_KEY)
}
