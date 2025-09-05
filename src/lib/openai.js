import OpenAI from 'openai'

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-key',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
})

export async function generateContentIdeas(keywords, count = 5) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: 'You are a creative content strategist. Generate engaging, unique content ideas based on the given keywords. Each idea should be specific, actionable, and designed to capture audience attention.'
        },
        {
          role: 'user',
          content: `Generate ${count} creative content ideas based on these keywords: ${keywords}. For each idea, provide:
          1. A catchy title
          2. A brief description (1-2 sentences)
          3. Target platform recommendation
          
          Format as JSON array with objects containing: title, description, platform`
        }
      ],
      temperature: 0.8,
      max_tokens: 1000
    })

    const content = response.choices[0].message.content
    return JSON.parse(content)
  } catch (error) {
    console.error('Error generating ideas:', error)
    throw new Error('Failed to generate content ideas')
  }
}

export async function generateContentDraft(prompt, type = 'social_post') {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are an expert content creator. Generate engaging ${type} content that is:
          - Attention-grabbing and engaging
          - Optimized for the platform
          - Includes relevant hashtags or formatting
          - Has a clear call-to-action when appropriate`
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: 500
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error generating draft:', error)
    throw new Error('Failed to generate content draft')
  }
}

export async function repurposeContent(originalContent, targetFormat) {
  try {
    const response = await openai.chat.completions.create({
      model: 'google/gemini-2.0-flash-001',
      messages: [
        {
          role: 'system',
          content: `You are a content repurposing expert. Transform the given content into the specified format while maintaining the core message and value. Optimize for the target platform's best practices.`
        },
        {
          role: 'user',
          content: `Transform this content into ${targetFormat}:

${originalContent}

Make sure to:
- Adapt the tone and length for ${targetFormat}
- Include relevant formatting (hashtags, mentions, etc.)
- Maintain the core message and value proposition`
        }
      ],
      temperature: 0.6,
      max_tokens: 800
    })

    return response.choices[0].message.content
  } catch (error) {
    console.error('Error repurposing content:', error)
    throw new Error('Failed to repurpose content')
  }
}