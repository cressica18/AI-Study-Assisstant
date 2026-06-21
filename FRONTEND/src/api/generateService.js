import axios from 'axios'

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'http://localhost:8000'

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
  timeout: 60000,
})

export async function generateContent({ feature, text, targetLanguage = null }) {
  try {
    const payload = {
      feature,
      text,
      target_language: feature === 'translate_text' ? targetLanguage : null,
    }

    const response = await apiClient.post('/api/generate', payload)
    return response.data
  } catch (error) {
    if (error.response) {
      const detail = error.response.data?.detail
      const message = Array.isArray(detail)
        ? detail.map((d) => d.msg).join(', ')
        : detail || 'Something went wrong while generating the response.'
      throw new Error(message)
    } else if (error.request) {
      throw new Error('Unable to reach the server. Make sure the backend is running.')
    } else {
      throw new Error(error.message || 'Unexpected error occurred.')
    }
  }
}