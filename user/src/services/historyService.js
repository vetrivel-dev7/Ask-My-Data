
const HISTORY_KEY = 'askmydata_query_history'

export const getHistory = () => {
    try {
        const history = localStorage.getItem(HISTORY_KEY)
        return history ? JSON.parse(history) : []
    } catch {
        return []
    }
}

export const saveHistory = (question, status = 'success') => {
    const history = getHistory()

    const newEntry = {
        id: Date.now(),
        question,
        status,
        createdAt: new Date().toISOString(),
    }

    const updatedHistory = [newEntry, ...history].slice(0, 100)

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
