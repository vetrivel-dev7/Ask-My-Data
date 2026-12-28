import api from './api'

export const askQuestion = async (question) => {
    const response = await api.post('/query', {
        question,
    })

    return response.data
}