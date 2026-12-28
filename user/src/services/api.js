
import axios from 'axios'

const api = axios.create({
    baseURL: 'http://localhost:5000/api',
    timeout: 30000,
    headers: {
        'Content-Type': 'application/json',
    },
})

api.interceptors.response.use(
    (response) => response,

    (error) => {
        let message = 'Something went wrong. Please try again.'

        if (error.code === 'ECONNABORTED') {
            message = 'Request timed out. Please try again.'
        } else if (!error.response) {
            message = 'Unable to connect to the server. Check your connection.'
        } else if (error.response.status === 400) {
            message =
                error.response.data?.message || 'Invalid request. Please check your input.'
        } else if (error.response.status === 429) {
            message = 'Too many requests. Please wait and try again.'
        } else if (error.response.status >= 500) {
            message = 'Server error. Please try again later.'
        }

        error.userMessage = message

        return Promise.reject(error)
    }
)

export default api
