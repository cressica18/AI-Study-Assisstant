import { useState, useCallback, useEffect } from 'react'

const STORAGE_KEY = 'ai_study_assistant_history'

function loadHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

export function useHistory() {
  const [history, setHistory] = useState(loadHistory)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(history))
    } catch {
      // ignore storage write failures (e.g. quota exceeded)
    }
  }, [history])

  const addEntry = useCallback((entry) => {
    const newEntry = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`,
      timestamp: new Date().toISOString(),
      ...entry,
    }
    setHistory((prev) => [newEntry, ...prev])
    return newEntry
  }, [])

  const clearHistory = useCallback(() => {
    setHistory([])
  }, [])

  const removeEntry = useCallback((id) => {
    setHistory((prev) => prev.filter((item) => item.id !== id))
  }, [])

  return { history, addEntry, clearHistory, removeEntry }
}