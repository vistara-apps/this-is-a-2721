import { useState, useEffect } from 'react'
import { Calendar, Clock, Plus, Send } from 'lucide-react'
import Calendar from 'react-calendar'
import { format, addDays, isToday, isFuture } from 'date-fns'
import { useContentStore } from '../stores/contentStore'
import Button from '../components/ui/Button'
import Card from '../components/ui/Card'
import Modal from '../components/ui/Modal'
import Input from '../components/ui/Input'
import toast from 'react-hot-toast'

const platforms = [
  { id: 'twitter', name: 'Twitter', color: 'bg-blue-500' },
  { id: 'linkedin', name: 'LinkedIn', color: 'bg-blue-700' },
  { id: 'instagram', name: 'Instagram', color: 'bg-pink-500' },
  { id: 'facebook', name: 'Facebook', color: 'bg-blue-600' },
]

const timeSlots = [
  '09:00', '10:00', '11:00', '12:00', '13:00', '14:00', 
  '15:00', '16:00', '17:00', '18:00', '19:00', '20:00'
]

export default function Scheduler() {
  const [selectedDate, setSelectedDate] = useState(new Date())
  const [showScheduleModal, setShowScheduleModal] = useState(false)
  const [selectedContent, setSelectedContent] = useState(null)
  const [scheduleForm, setScheduleForm] = useState({
    platform: '',
    time: '',
    note: ''
  })

  const { contentItems, scheduledPosts, fetchContentItems, fetchScheduledPosts, schedulePost } = useContentStore()

  useEffect(() => {
    fetchContentItems()
    fetchScheduledPosts()
  }, [fetchContentItems, fetchScheduledPosts])

  const getPostsForDate = (date) => {
    return scheduledPosts.filter(post => {
      const postDate = new Date(post.scheduled_time)
      return postDate.toDateString() === date.toDateString()
    })
  }

  const handleSchedulePost = async () => {
    if (!selectedContent || !scheduleForm.platform || !scheduleForm.time) {
      toast.error('Please fill in all required fields')
      return
    }

    try {
      const scheduledTime = new Date(selectedDate)
      const [hours, minutes] = scheduleForm.time.split(':')
      scheduledTime.setHours(parseInt(hours), parseInt(minutes), 0, 0)

      await schedulePost({
        content_item_id: selectedContent.content_item_id,
        platform: scheduleForm.platform,
        scheduled_time: scheduledTime.toISOString(),
        status: 'scheduled',
        note: scheduleForm.note
      })

      toast.success('Post scheduled successfully!')
      setShowScheduleModal(false)
      setScheduleForm({ platform: '', time: '', note: '' })
      setSelectedContent(null)
      fetchScheduledPosts()
    } catch (error) {
      toast.error('Failed to schedule post')
    }
  }

  const openScheduleModal = (content) => {
    setSelectedContent(content)
    setShowScheduleModal(true)
  }

  return (
    <div className="p-6">
      <div className="container max-w-6xl">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 bg-green-100 rounded-lg flex items-center justify-center">
              <Calendar className="w-6 h-6 text-green-600" />
            </div>
            <h1 className="text-3xl font-semibold text-text-primary">Content Scheduler</h1>
          </div>
          <p className="text-text-secondary">
            Schedule your content across multiple platforms for optimal engagement.
          </p>
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Calendar */}
          <div className="lg:col-span-2">
            <Card className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-semibold text-text-primary">Calendar</h2>
                <div className="flex gap-2">
                  {platforms.map(platform => (
                    <div key={platform.id} className="flex items-center gap-2">
                      <div className={`w-3 h-3 rounded-full ${platform.color}`}></div>
                      <span className="text-sm text-text-secondary">{platform.name}</span>
                    </div>
                  ))}
                </div>
              </div>

              <Calendar
                onChange={setSelectedDate}
                value={selectedDate}
                minDate={new Date()}
                tileContent={({ date }) => {
                  const posts = getPostsForDate(date)
                  if (posts.length === 0) return null
                  
                  return (
                    <div className="flex flex-wrap gap-1 mt-1">
                      {posts.slice(0, 2).map((post, index) => {
                        const platform = platforms.find(p => p.id === post.platform)
                        return (
                          <div
                            key={index}
                            className={`w-2 h-2 rounded-full ${platform?.color || 'bg-gray-400'}`}
                          />
                        )
                      })}
                      {posts.length > 2 && (
                        <div className="w-2 h-2 rounded-full bg-gray-400" />
                      )}
                    </div>
                  )
                }}
                className="w-full"
              />
            </Card>

            {/* Scheduled Posts for Selected Date */}
            <Card className="p-6 mt-6">
              <h3 className="font-semibold text-text-primary mb-4">
                Scheduled for {format(selectedDate, 'MMMM d, yyyy')}
              </h3>

              {getPostsForDate(selectedDate).length > 0 ? (
                <div className="space-y-3">
                  {getPostsForDate(selectedDate).map((post) => {
                    const platform = platforms.find(p => p.id === post.platform)
                    const time = new Date(post.scheduled_time)
                    
                    return (
                      <div key={post.scheduled_post_id} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg">
                        <div className={`w-4 h-4 rounded-full ${platform?.color || 'bg-gray-400'}`} />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-medium text-text-primary text-sm">
                              {platform?.name || post.platform}
                            </span>
                            <span className="text-text-secondary text-sm">
                              {format(time, 'h:mm a')}
                            </span>
                          </div>
                          <p className="text-text-secondary text-sm">
                            {post.content_items?.title || 'Untitled'}
                          </p>
                        </div>
                        <Button variant="ghost" size="sm">
                          Edit
                        </Button>
                      </div>
                    )
                  })}
                </div>
              ) : (
                <div className="text-center py-8">
                  <Clock className="w-8 h-8 text-text-secondary mx-auto mb-3" />
                  <p className="text-text-secondary">No posts scheduled for this date</p>
                </div>
              )}
            </Card>
          </div>

          {/* Content Library */}
          <div>
            <Card className="p-6">
              <div className="flex items-center justify-between mb-4">
                <h2 className="text-lg font-semibold text-text-primary">Content Library</h2>
                <Button variant="outline" size="sm" onClick={() => window.open('/app/drafting', '_blank')}>
                  <Plus className="w-4 h-4" />
                </Button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {contentItems.map((item) => (
                  <div key={item.content_item_id} className="p-3 border border-gray-200 rounded-lg">
                    <h3 className="font-medium text-text-primary text-sm mb-1">
                      {item.title || 'Untitled'}
                    </h3>
                    <p className="text-text-secondary text-xs mb-3 line-clamp-2">
                      {item.body?.substring(0, 100)}...
                    </p>
                    <Button
                      variant="outline"
                      size="sm"
                      className="w-full"
                      onClick={() => openScheduleModal(item)}
                    >
                      <Send className="w-3 h-3 mr-2" />
                      Schedule
                    </Button>
                  </div>
                ))}

                {contentItems.length === 0 && (
                  <div className="text-center py-8">
                    <p className="text-text-secondary text-sm">
                      No content available. Create some content first.
                    </p>
                  </div>
                )}
              </div>
            </Card>

            {/* Quick Stats */}
            <Card className="p-6 mt-6">
              <h3 className="font-semibold text-text-primary mb-4">This Week</h3>
              <div className="space-y-3">
                <div className="flex justify-between">
                  <span className="text-text-secondary text-sm">Total Scheduled</span>
                  <span className="font-medium text-text-primary">
                    {scheduledPosts.filter(post => post.status === 'scheduled').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary text-sm">Published</span>
                  <span className="font-medium text-text-primary">
                    {scheduledPosts.filter(post => post.status === 'published').length}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary text-sm">Draft Content</span>
                  <span className="font-medium text-text-primary">{contentItems.length}</span>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Schedule Modal */}
        <Modal
          isOpen={showScheduleModal}
          onClose={() => setShowScheduleModal(false)}
          title="Schedule Post"
        >
          <div className="space-y-4">
            {selectedContent && (
              <div className="p-3 bg-gray-50 rounded-lg">
                <h3 className="font-medium text-text-primary mb-1">
                  {selectedContent.title}
                </h3>
                <p className="text-text-secondary text-sm">
                  {selectedContent.body?.substring(0, 150)}...
                </p>
              </div>
            )}

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Platform
              </label>
              <select
                value={scheduleForm.platform}
                onChange={(e) => setScheduleForm(prev => ({ ...prev, platform: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select platform</option>
                {platforms.map(platform => (
                  <option key={platform.id} value={platform.id}>
                    {platform.name}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Time
              </label>
              <select
                value={scheduleForm.time}
                onChange={(e) => setScheduleForm(prev => ({ ...prev, time: e.target.value }))}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-surface text-text-primary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
              >
                <option value="">Select time</option>
                {timeSlots.map(time => (
                  <option key={time} value={time}>
                    {time}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Date
              </label>
              <p className="text-text-secondary text-sm">
                {format(selectedDate, 'MMMM d, yyyy')}
              </p>
            </div>

            <Input
              label="Note (Optional)"
              placeholder="Add a note for this scheduled post"
              value={scheduleForm.note}
              onChange={(e) => setScheduleForm(prev => ({ ...prev, note: e.target.value }))}
            />

            <div className="flex gap-3 pt-4">
              <Button
                variant="outline"
                onClick={() => setShowScheduleModal(false)}
                className="flex-1"
              >
                Cancel
              </Button>
              <Button
                onClick={handleSchedulePost}
                className="flex-1"
              >
                Schedule Post
              </Button>
            </div>
          </div>
        </Modal>
      </div>
    </div>
  )
}