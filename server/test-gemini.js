import gemini from './services/geminiService.js'

try {
    const response = await gemini.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: 'Reply with: Gemini connected successfully!',
    })

    console.log(response.text)
} catch (error) {
    console.error('Gemini API Error:', error.message)
}