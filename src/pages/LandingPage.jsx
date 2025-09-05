import { Link } from 'react-router-dom'
import { Zap, Lightbulb, PenTool, Calendar, ArrowRight, Check } from 'lucide-react'
import Button from '../components/ui/Button'

const features = [
  {
    icon: Lightbulb,
    title: 'AI Content Ideation',
    description: 'Generate fresh content ideas and catchy headlines based on your keywords and topics.',
  },
  {
    icon: PenTool,
    title: 'AI Content Drafting',
    description: 'Create initial drafts for social media posts, articles, and email snippets instantly.',
  },
  {
    icon: Calendar,
    title: 'Smart Scheduling',
    description: 'Schedule posts across platforms at optimal times for maximum engagement.',
  },
]

const pricing = [
  {
    name: 'Free',
    price: '$0',
    description: 'Perfect for getting started',
    features: [
      '5 AI generations per month',
      'Basic scheduling',
      '1 social platform',
      'Community support',
    ],
  },
  {
    name: 'Pro',
    price: '$19',
    description: 'For serious content creators',
    features: [
      'Unlimited AI generations',
      'Advanced scheduling',
      'All social platforms',
      'Analytics & insights',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Teams',
    price: '$49',
    description: 'For growing teams',
    features: [
      'Everything in Pro',
      'Team collaboration',
      'Brand management',
      'Advanced analytics',
      'Custom integrations',
    ],
  },
]

export default function LandingPage() {
  return (
    <div className="min-h-screen bg-bg">
      {/* Navigation */}
      <nav className="container py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center">
              <Zap className="w-5 h-5 text-white" />
            </div>
            <span className="text-xl font-semibold text-text-primary">ContentSpark</span>
          </div>
          
          <div className="flex items-center gap-4">
            <Link to="/auth" className="text-text-secondary hover:text-text-primary transition-colors">
              Sign In
            </Link>
            <Button as={Link} to="/auth">
              Get Started
            </Button>
          </div>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="container py-20 text-center">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-5xl font-bold leading-tight text-text-primary mb-6">
            Ignite your content creation with{' '}
            <span className="text-accent">AI-powered</span> ideation
          </h1>
          <p className="text-xl text-text-secondary mb-8 leading-relaxed">
            Generate fresh content ideas, draft compelling posts, and schedule them for maximum engagement. 
            Transform your content strategy with the power of AI.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" as={Link} to="/auth">
              Start Creating <ArrowRight className="w-5 h-5 ml-2" />
            </Button>
            <Button variant="outline" size="lg">
              Watch Demo
            </Button>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold text-text-primary mb-4">
            Everything you need to create amazing content
          </h2>
          <p className="text-text-secondary max-w-2xl mx-auto">
            From ideation to publication, ContentSpark provides all the tools you need 
            to streamline your content creation workflow.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {features.map((feature) => {
            const Icon = feature.icon
            return (
              <div key={feature.title} className="text-center">
                <div className="w-16 h-16 bg-primary/10 rounded-xl flex items-center justify-center mx-auto mb-6">
                  <Icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="text-xl font-semibold text-text-primary mb-3">
                  {feature.title}
                </h3>
                <p className="text-text-secondary">
                  {feature.description}
                </p>
              </div>
            )
          })}
        </div>
      </section>

      {/* Pricing Section */}
      <section className="container py-20">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-semibold text-text-primary mb-4">
            Simple, transparent pricing
          </h2>
          <p className="text-text-secondary">
            Choose the plan that fits your content creation needs
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-8 max-w-4xl mx-auto">
          {pricing.map((plan) => (
            <div
              key={plan.name}
              className={`relative bg-surface rounded-xl p-8 shadow-card ${
                plan.popular ? 'ring-2 ring-primary' : ''
              }`}
            >
              {plan.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="bg-primary text-white px-3 py-1 rounded-full text-sm font-medium">
                    Most Popular
                  </span>
                </div>
              )}

              <div className="text-center mb-8">
                <h3 className="text-xl font-semibold text-text-primary mb-2">
                  {plan.name}
                </h3>
                <div className="mb-2">
                  <span className="text-4xl font-bold text-text-primary">{plan.price}</span>
                  {plan.price !== '$0' && <span className="text-text-secondary">/month</span>}
                </div>
                <p className="text-text-secondary">{plan.description}</p>
              </div>

              <ul className="space-y-3 mb-8">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex items-center gap-3">
                    <Check className="w-4 h-4 text-primary" />
                    <span className="text-text-secondary">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                variant={plan.popular ? 'primary' : 'outline'}
                className="w-full"
                as={Link}
                to="/auth"
              >
                Get Started
              </Button>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="container py-12 border-t border-gray-200">
        <div className="text-center text-text-secondary">
          <p>&copy; 2024 ContentSpark. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}