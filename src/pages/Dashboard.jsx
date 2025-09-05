import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { Plus, TrendingUp, Calendar, PenTool, Lightbulb } from 'lucide-react'
import { useContentStore } from '../stores/contentStore'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'

export default function Dashboard() {
  const { user, subscriptionTier } = useAuthStore()
  const { contentItems, scheduledPosts, fetchContentItems, fetchScheduledPosts } = useContentStore()
  const [stats, setStats] = useState({
    totalContent: 0,
    scheduledPosts: 0,
    thisWeekPosts: 0,
  })

  useEffect(() => {
    fetchContentItems()
    fetchScheduledPosts()
  }, [fetchContentItems, fetchScheduledPosts])

  useEffect(() => {
    const now = new Date()
    const weekAgo = new Date(now.getTime() - 7 * 24 * 60 * 60 * 1000)
    
    setStats({
      totalContent: contentItems.length,
      scheduledPosts: scheduledPosts.filter(post => post.status === 'scheduled').length,
      thisWeekPosts: contentItems.filter(item => new Date(item.created_at) > weekAgo).length,
    })
  }, [contentItems, scheduledPosts])

  const quickActions = [
    {
      title: 'Generate Ideas',
      description: 'Get fresh content ideas with AI',
      icon: Lightbulb,
      href: '/app/ideation',
      color: 'bg-yellow-100 text-yellow-700',
    },
    {
      title: 'Create Draft',
      description: 'Start writing your next post',
      icon: PenTool,
      href: '/app/drafting',
      color: 'bg-blue-100 text-blue-700',
    },
    {
      title: 'Schedule Content',
      description: 'Plan your posting schedule',
      icon: Calendar,
      href: '/app/scheduler',
      color: 'bg-green-100 text-green-700',
    },
  ]

  return (
    <div className="p-6">
      <div className="container">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-semibold text-text-primary mb-2">
            Welcome back, {user?.email?.split('@')[0]}! 👋
          </h1>
          <p className="text-text-secondary">
            Ready to create some amazing content today?
          </p>
        </div>

        {/* Stats */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Total Content</p>
                <p className="text-2xl font-semibold text-text-primary">{stats.totalContent}</p>
              </div>
              <div className="w-12 h-12 bg-primary/10 rounded-lg flex items-center justify-center">
                <PenTool className="w-6 h-6 text-primary" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">Scheduled Posts</p>
                <p className="text-2xl font-semibold text-text-primary">{stats.scheduledPosts}</p>
              </div>
              <div className="w-12 h-12 bg-accent/10 rounded-lg flex items-center justify-center">
                <Calendar className="w-6 h-6 text-accent" />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-text-secondary text-sm font-medium">This Week</p>
                <p className="text-2xl font-semibold text-text-primary">{stats.thisWeekPosts}</p>
              </div>
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center">
                <TrendingUp className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </Card>
        </div>

        {/* Quick Actions */}
        <div className="mb-8">
          <h2 className="text-xl font-semibold text-text-primary mb-4">Quick Actions</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {quickActions.map((action) => {
              const Icon = action.icon
              return (
                <Card key={action.title} className="p-6 hover:shadow-modal transition-shadow cursor-pointer">
                  <Link to={action.href} className="block">
                    <div className={`w-12 h-12 ${action.color} rounded-lg flex items-center justify-center mb-4`}>
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="font-semibold text-text-primary mb-2">{action.title}</h3>
                    <p className="text-text-secondary text-sm">{action.description}</p>
                  </Link>
                </Card>
              )
            })}
          </div>
        </div>

        {/* Recent Content */}
        <div className="mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-semibold text-text-primary">Recent Content</h2>
            <Button variant="outline" size="sm" as={Link} to="/app/drafting">
              <Plus className="w-4 h-4 mr-2" />
              New Content
            </Button>
          </div>

          {contentItems.length > 0 ? (
            <div className="grid gap-4">
              {contentItems.slice(0, 3).map((item) => (
                <Card key={item.content_item_id} className="p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-medium text-text-primary mb-1">
                        {item.title || 'Untitled'}
                      </h3>
                      <p className="text-text-secondary text-sm mb-2 line-clamp-2">
                        {item.body?.substring(0, 150)}...
                      </p>
                      <div className="flex items-center gap-4 text-xs text-text-secondary">
                        <span className="capitalize">{item.type}</span>
                        <span>{new Date(item.created_at).toLocaleDateString()}</span>
                      </div>
                    </div>
                    <Button variant="ghost" size="sm">
                      Edit
                    </Button>
                  </div>
                </Card>
              ))}
            </div>
          ) : (
            <Card className="p-8 text-center">
              <PenTool className="w-12 h-12 text-text-secondary mx-auto mb-4" />
              <h3 className="font-medium text-text-primary mb-2">No content yet</h3>
              <p className="text-text-secondary mb-4">
                Start creating your first piece of content to see it here.
              </p>
              <Button as={Link} to="/app/ideation">
                Generate Ideas
              </Button>
            </Card>
          )}
        </div>

        {/* Subscription Upgrade */}
        {subscriptionTier === 'free' && (
          <Card className="p-6 bg-gradient-to-r from-primary/5 to-accent/5 border-primary/20">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="font-semibold text-text-primary mb-2">
                  Unlock unlimited AI generations
                </h3>
                <p className="text-text-secondary text-sm">
                  Upgrade to Pro for unlimited content creation and advanced features.
                </p>
              </div>
              <Button variant="primary">
                Upgrade Now
              </Button>
            </div>
          </Card>
        )}
      </div>
    </div>
  )
}