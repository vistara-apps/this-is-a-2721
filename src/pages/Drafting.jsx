import { useState, useEffect } from 'react'
import { PenTool, Save, Send, Wand2, Copy, RefreshCw } from 'lucide-react'
import { generateContentDraft, repurposeContent } from '../lib/openai'
import { useContentStore } from '../stores/contentStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import toast from 'react-hot-toast'

const contentTypes = [
  { value: 'social_post', label: 'Social Media Post' },
  { value: 'blog_intro', label: 'Blog Introduction' },
  { value: 'email_subject', label: 'Email Subject Line' },
  { value: 'tweet_thread', label: 'Tweet Thread' },
  { value: 'linkedin_post', label: 'LinkedIn Post' },
  { value: 'instagram_caption', label: 'Instagram Caption' },
]

const repurposeFormats = [
  'Twitter thread',
  'LinkedIn post',
  'Instagram story',
  'Email newsletter',
  'Blog post intro',
  'YouTube description',
]

export default function Drafting() {
  const [prompt, setPrompt] = useState('')
  const [contentType, setContentType] = useState('social_post')
  const [generatedContent, setGeneratedContent] = useState('')
  const [title, setTitle] = useState('')
  const [loading, setLoading] = useState(false)
  const [showRepurpose, setShowRepurpose] = useState(false)
  const [repurposeLoading, setRepurposeLoading] = useState(false)
  const [repurposedContent, setRepurposedContent] = useState({})
  
  const { contentItems, addContentItem, updateContentItem, fetchContentItems } = useContentStore()

  useEffect(() => {
    fetchContentItems()
  }, [fetchContentItems])

  const handleGenerateDraft = async () => {
    if (!prompt.trim()) {
      toast.error('Please enter a prompt first')
      return
    }

    setLoading(true)
    try {
      const draft = await generateContentDraft(prompt, contentType)
      setGeneratedContent(draft)
      
      // Auto-generate title from prompt
      const words = prompt.split(' ').slice(0, 6).join(' ')
      setTitle(words.charAt(0).toUpperCase() + words.slice(1))
      
      toast.success('Draft generated successfully!')
    } catch (error) {
      toast.error('Failed to generate draft. Please try again.')
      console.error(error)
    } finally {
      setLoading(false)
    }
  }

  const handleSaveDraft = async () => {
    if (!generatedContent.trim()) {
      toast.error('No content to save')
      return
    }

    try {
      await addContentItem({
        title: title || 'Untitled Draft',
        body: generatedContent,
        type: contentType,
      })
      toast.success('Draft saved successfully!')
      
      // Reset form
      setPrompt('')
      setGeneratedContent('')
      setTitle('')
    } catch (error) {
      toast.error('Failed to save draft')
    }
  }

  const handleRepurpose = async (format) => {
    if (!generatedContent.trim()) {
      toast.error('No content to repurpose')
      return
    }

    setRepurposeLoading(true)
    try {
      const repurposed = await repurposeContent(generatedContent, format)
      setRepurposedContent(prev => ({ ...prev, [format]: repurposed }))
      toast.success(`Content repurposed for ${format}!`)
    } catch (error) {
      toast.error(`Failed to repurpose for ${format}`)
    } finally {
      setRepurposeLoading(false)
    }
  }

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text)
    toast.success('Copied to clipboard!')
  }

  const examplePrompts = [
    'Write a motivational post about overcoming Monday blues',
    'Create tips for productivity while working from home',
    'Share insights about the future of AI in content creation',
    'Write about the importance of work-life balance',
  ]

  return (
    <div className="p-6">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
              <PenTool className="w-6 h-6 text-blue-600" />
            </div>
            <h1 className="text-3xl font-semibold text-text-primary">AI Content Drafting</h1>
          </div>
          <p className="text-text-secondary">
            Generate initial drafts for your content using AI, then edit and refine them to match your voice.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-8">
          {/* Input Section */}
          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="font-semibold text-text-primary mb-4">Generate New Draft</h2>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-text-primary mb-2">
                    Content Type
                  </label>
                  <select
                    value={contentType}
                    onChange={(e) => setContentType(e.target.value)}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
                  >
                    {contentTypes.map((type) => (
                      <option key={type.value} value={type.value}>
                        {type.label}
                      </option>
                    ))}
                  </select>
                </div>

                <Input
                  label="Content Prompt"
                  variant="textarea"
                  placeholder="Describe what you want to write about..."
                  value={prompt}
                  onChange={(e) => setPrompt(e.target.value)}
                />

                <div className="space-y-2">
                  <span className="text-sm text-text-secondary">Quick prompts:</span>
                  <div className="grid gap-2">
                    {examplePrompts.map((example, index) => (
                      <button
                        key={index}
                        onClick={() => setPrompt(example)}
                        className="text-left px-3 py-2 bg-gray-50 text-text-secondary text-sm rounded-lg hover:bg-gray-100 transition-colors"
                      >
                        {example}
                      </button>
                    ))}
                  </div>
                </div>

                <Button
                  onClick={handleGenerateDraft}
                  loading={loading}
                  disabled={!prompt.trim()}
                  className="w-full"
                >
                  <Wand2 className="w-4 h-4 mr-2" />
                  Generate Draft
                </Button>
              </div>
            </Card>

            {/* Recent Drafts */}
            <Card className="p-6">
              <h2 className="font-semibold text-text-primary mb-4">Recent Drafts</h2>
              <div className="space-y-3">
                {contentItems.slice(0, 5).map((item) => (
                  <div
                    key={item.content_item_id}
                    className="p-3 bg-gray-50 rounded-lg cursor-pointer hover:bg-gray-100 transition-colors"
                    onClick={() => {
                      setGeneratedContent(item.body)
                      setTitle(item.title)
                    }}
                  >
                    <h3 className="font-medium text-text-primary text-sm">
                      {item.title}
                    </h3>
                    <p className="text-text-secondary text-xs mt-1">
                      {new Date(item.created_at).toLocaleDateString()} • {item.type}
                    </p>
                  </div>
                ))}
              </div>
            </Card>
          </div>

          {/* Output Section */}
          <div className="space-y-6">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-semibold text-text-primary">Generated Content</h2>
                {generatedContent && (
                  <div className="flex gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => copyToClipboard(generatedContent)}
                    >
                      <Copy className="w-4 h-4" />
                    </Button>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => setShowRepurpose(true)}
                    >
                      <RefreshCw className="w-4 h-4" />
                    </Button>
                  </div>
                )}
              </div>

              {generatedContent ? (
                <div className="space-y-4">
                  <Input
                    label="Title"
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    placeholder="Enter a title for your content"
                  />

                  <Input
                    label="Content"
                    variant="textarea"
                    value={generatedContent}
                    onChange={(e) => setGeneratedContent(e.target.value)}
                    className="min-h-[200px]"
                  />

                  <div className="flex gap-3">
                    <Button onClick={handleSaveDraft} className="flex-1">
                      <Save className="w-4 h-4 mr-2" />
                      Save Draft
                    </Button>
                    <Button variant="outline" className="flex-1">
                      <Send className="w-4 h-4 mr-2" />
                      Schedule
                    </Button>
                  </div>
                </div>
              ) : (
                <div className="text-center py-12">
                  <PenTool className="w-12 h-12 text-text-secondary mx-auto mb-4" />
                  <h3 className="font-medium text-text-primary mb-2">
                    No content generated yet
                  </h3>
                  <p className="text-text-secondary text-sm">
                    Enter a prompt and generate your first AI draft.
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>

        {/* Repurpose Modal */}
        <Modal
          isOpen={showRepurpose}
          onClose={() => setShowRepurpose(false)}
          title="Repurpose Content"
          size="lg"
        >
          <div className="space-y-6">
            <p className="text-text-secondary">
              Transform your content into different formats for various platforms.
            </p>

            <div className="grid gap-4">
              {repurposeFormats.map((format) => (
                <div key={format} className="border border-gray-200 rounded-lg p-4">
                  <div className="flex items-center justify-between mb-3">
                    <h3 className="font-medium text-text-primary">{format}</h3>
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleRepurpose(format)}
                      loading={repurposeLoading}
                    >
                      Generate
                    </Button>
                  </div>

                  {repurposedContent[format] && (
                    <div className="bg-gray-50 rounded-lg p-3">
                      <p className="text-text-secondary text-sm whitespace-pre-wrap">
                        {repurposedContent[format]}
                      </p>
                      <Button
                        variant="ghost"
                        size="sm"
                        className="mt-2"
                        onClick={() => copyToClipboard(repurposedContent[format])}
                      >
                        <Copy className="w-4 h-4 mr-1" />
                        Copy
                      </Button>
                    </div>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}