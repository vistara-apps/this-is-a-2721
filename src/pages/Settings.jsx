import { useState } from 'react'
import { Settings as SettingsIcon, User, Bell, CreditCard, Key, Shield } from 'lucide-react'
import { useAuthStore } from '../stores/authStore'
import Button from '../components/ui/Button'
import Input from '../components/ui/Input'
import Card from '../components/ui/Card'
import toast from 'react-hot-toast'

export default function Settings() {
  const { user, subscriptionTier } = useAuthStore()
  const [activeTab, setActiveTab] = useState('profile')
  const [profileForm, setProfileForm] = useState({
    email: user?.email || '',
    name: '',
  })

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'subscription', label: 'Subscription', icon: CreditCard },
    { id: 'api', label: 'API Keys', icon: Key },
    { id: 'privacy', label: 'Privacy', icon: Shield },
  ]

  const handleProfileUpdate = async () => {
    toast.success('Profile updated successfully!')
  }

  return (
    <div className="p-6">
      <div className="container max-w-4xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center">
              <SettingsIcon className="w-6 h-6 text-gray-600" />
            </div>
            <h1 className="text-3xl font-semibold text-text-primary">Settings</h1>
          </div>
          <p className="text-text-secondary">
            Manage your account preferences and application settings.
          </p>
        </div>

        <div className="grid lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-4">
              <nav className="space-y-1">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:text-text-primary hover:bg-gray-50'
                      }`}
                    >
                      <Icon className="w-4 h-4" />
                      {tab.label}
                    </button>
                  )
                })}
              </nav>
            </Card>
          </div>

          {/* Content */}
          <div className="lg:col-span-3">
            {activeTab === 'profile' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-text-primary mb-6">Profile Information</h2>
                <div className="space-y-4">
                  <Input
                    label="Email"
                    type="email"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm(prev => ({ ...prev, email: e.target.value }))}
                    disabled
                  />
                  <Input
                    label="Full Name"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm(prev => ({ ...prev, name: e.target.value }))}
                    placeholder="Enter your full name"
                  />
                  <Button onClick={handleProfileUpdate}>
                    Save Changes
                  </Button>
                </div>
              </Card>
            )}

            {activeTab === 'notifications' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-text-primary mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <h3 className="font-medium text-text-primary">Email Notifications</h3>
                      <p className="text-text-secondary text-sm">Receive updates about your content and account</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                  <div className="flex items-center justify-between py-3 border-b border-gray-200">
                    <div>
                      <h3 className="font-medium text-text-primary">Push Notifications</h3>
                      <p className="text-text-secondary text-sm">Get notified when posts are published</p>
                    </div>
                    <input type="checkbox" className="toggle" />
                  </div>
                  <div className="flex items-center justify-between py-3">
                    <div>
                      <h3 className="font-medium text-text-primary">Marketing Emails</h3>
                      <p className="text-text-secondary text-sm">Tips, feature updates, and special offers</p>
                    </div>
                    <input type="checkbox" className="toggle" defaultChecked />
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'subscription' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-text-primary mb-6">Subscription</h2>
                <div className="space-y-6">
                  <div className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                    <div>
                      <h3 className="font-semibold text-text-primary capitalize">{subscriptionTier} Plan</h3>
                      <p className="text-text-secondary text-sm">
                        {subscriptionTier === 'free' 
                          ? 'Limited features with 5 AI generations per month'
                          : 'Unlimited AI generations and advanced features'
                        }
                      </p>
                    </div>
                    <Button variant={subscriptionTier === 'free' ? 'primary' : 'outline'}>
                      {subscriptionTier === 'free' ? 'Upgrade' : 'Manage'}
                    </Button>
                  </div>

                  {subscriptionTier !== 'free' && (
                    <div className="space-y-3">
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Next billing date</span>
                        <span className="text-text-primary">December 25, 2024</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-text-secondary">Amount</span>
                        <span className="text-text-primary">$19.00</span>
                      </div>
                    </div>
                  )}

                  {subscriptionTier === 'free' && (
                    <div className="border border-primary rounded-lg p-4">
                      <h3 className="font-semibold text-text-primary mb-2">Upgrade to Pro</h3>
                      <ul className="text-text-secondary text-sm space-y-1 mb-4">
                        <li>• Unlimited AI generations</li>
                        <li>• Advanced scheduling features</li>
                        <li>• All social platforms</li>
                        <li>• Priority support</li>
                      </ul>
                      <Button>Upgrade Now - $19/month</Button>
                    </div>
                  )}
                </div>
              </Card>
            )}

            {activeTab === 'api' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-text-primary mb-6">API Configuration</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-text-primary mb-3">OpenAI API Key</h3>
                    <p className="text-text-secondary text-sm mb-3">
                      Configure your OpenAI API key for content generation features.
                    </p>
                    <Input
                      type="password"
                      placeholder="sk-..."
                      className="font-mono"
                    />
                    <p className="text-text-secondary text-xs mt-2">
                      Your API key is stored securely and only used for generating content.
                    </p>
                  </div>

                  <div>
                    <h3 className="font-medium text-text-primary mb-3">Social Media Integrations</h3>
                    <div className="space-y-3">
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <span className="font-medium text-text-primary">Twitter</span>
                          <p className="text-text-secondary text-sm">Connect your Twitter account</p>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                      </div>
                      <div className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                        <div>
                          <span className="font-medium text-text-primary">LinkedIn</span>
                          <p className="text-text-secondary text-sm">Connect your LinkedIn account</p>
                        </div>
                        <Button variant="outline" size="sm">Connect</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            )}

            {activeTab === 'privacy' && (
              <Card className="p-6">
                <h2 className="text-lg font-semibold text-text-primary mb-6">Privacy & Security</h2>
                <div className="space-y-6">
                  <div>
                    <h3 className="font-medium text-text-primary mb-3">Data Export</h3>
                    <p className="text-text-secondary text-sm mb-3">
                      Download all your content and data in JSON format.
                    </p>
                    <Button variant="outline">Export Data</Button>
                  </div>

                  <div>
                    <h3 className="font-medium text-text-primary mb-3">Delete Account</h3>
                    <p className="text-text-secondary text-sm mb-3">
                      Permanently delete your account and all associated data. This action cannot be undone.
                    </p>
                    <Button variant="outline" className="text-red-600 border-red-300 hover:bg-red-50">
                      Delete Account
                    </Button>
                  </div>
                </div>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}