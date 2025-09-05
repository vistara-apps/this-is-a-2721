import { useState } from 'react'
import { Lightbulb, RefreshCw, Plus, BookOpen } from 'lucide-react'
import { generateContentIdeas } from '../lib/openai'
import { useContentStore } from '../stores/contentStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import toast from 'react-hot-toast'

export default function Ideation() {
  const [keywords, setKeywords] = useState('')
  const [ideas, setIdeas] = useState([])
  const [loading, setLoading] = useState(false)
  const { addContentItem } = useContentStore()

  const handleGenerateIdeas = async () => {
    if (!keywords.trim()) {
      toast.error('Please enter some keywords first')
      return
    }

    setLoading(true)
    try {
      const generatedIdeas = await generateContentIdeas(keywords, 5)
      setIdeas(generatedIdeas)
      toast.success('Ideas generated successfully!')
    } catch (error) {
      toast.error('Failed to generate ideas. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveIdea = async (idea) => {
    try {
      await addContentItem({
        title: idea.title,
        body: idea.description,
        type: 'idea',
      })
      toast.success('Idea saved to drafts!')
    } catch (error) {
      toast.error('Failed to save idea')
    }
  }

  const exampleKeywords = [
    'productivity tips',
    'social media marketing',
    'healthy recipes',
    'remote work',
    'personal finance',
    'mindfulness',
  ]

  return (
    <div className="p-6">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-yellow-100 rounded-lg flex items-center justify-center">
              <Lightbulb className="w-6 h-6 text-yellow-600" />
            </div>
            <h1 className="text-3xl font-semibold text-text-primary">AI Content Ideation</h1>
          </div>
          <p className="text-text-secondary">
            Generate fresh content ideas and catchy headlines based on your keywords.
            Let AI spark your creativity and overcome creative blocks.
          </p>
        </div>

        {/* Input Section */}
        <Card className="p-6 mb-8">
          <div className="space-y-4">
            <Input
              label="Keywords or Topics"
              placeholder="Enter keywords separated by commas (e.g., productivity, time management, workflow)"
              value={keywords}
              onChange={(e) => setKeywords(e.target.value)}
              className="text-base"
            />

            <div className="flex flex-wrap gap-2">
              <span className="text-sm text-text-secondary">Quick examples:</span>
              {exampleKeywords.map((keyword) => (
                <button
                  key={keyword}
                  onClick={() => setKeywords(keyword)}
                  className="px-3 py-1 bg-gray-100 text-text-secondary text-sm rounded-full hover:bg-gray-200 transition-colors"
                >
                  {keyword}
                </button>
              ))}
            </div>

            <Button
              onClick={handleGenerateIdeas}
              loading={loading}
              disabled={!keywords.trim()}
              className="w-full sm:w-auto"
            >
              <RefreshCw className="w-4 h-4 mr-2" />
              Generate Ideas
            </Button>
          </div>
        </Card>

        {/* Ideas Grid */}
        {ideas.length > 0 && (
          <div className="space-y-6">
            <h2 className="text-xl font-semibold text-text-primary">
              Generated Ideas ({ideas.length})
            </h2>

            <div className="grid gap-6">
              {ideas.map((idea, index) => (
                <Card key={index} className="p-6 hover:shadow-modal transition-shadow">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex-1">
                      <h3 className="font-semibold text-text-primary mb-2 text-lg">
                        {idea.title}
                      </h3>
                      <p className="text-text-secondary mb-3">
                        {idea.description}
                      </p>
                      <div className="flex items-center gap-4">
                        <span className="inline-flex items-center gap-1 px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                          <BookOpen className="w-3 h-3" />
                          {idea.platform}
                        </span>
                      </div>
                    </div>
                    
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleSaveIdea(idea)}
                      className="ml-4"
                    >
                      <Plus className="w-4 h-4 mr-1" />
                      Save
                    </Button>
                  </div>
                </Card>
              ))}
            </div>

            <div className="text-center">
              <Button
                variant="outline"
                onClick={handleGenerateIdeas}
                loading={loading}
                disabled={!keywords.trim()}
              >
                <RefreshCw className="w-4 h-4 mr-2" />
                Generate More Ideas
              </Button>
            </div>
          </div>
        )}

        {/* Empty State */}
        {ideas.length === 0 && !loading && (
          <Card className="p-12 text-center">
            <div className="w-16 h-16 bg-yellow-100 rounded-xl flex items-center justify-center mx-auto mb-6">
              <Lightbulb className="w-8 h-8 text-yellow-600" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">
              Ready to spark some ideas?
            </h3>
            <p className="text-text-secondary mb-6 max-w-md mx-auto">
              Enter your keywords or topics above and let our AI generate fresh, 
              engaging content ideas tailored to your audience.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button variant="outline">
                View Example Ideas
              </Button>
              <Button>
                Learn More About AI Ideation
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}