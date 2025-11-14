import { useState, useEffect, useContext } from 'react'
import { useNavigate } from 'react-router-dom'
import { Discussion } from './../types/index'
import { discussionService } from '@services/discussions'
import { AuthContext } from './../contexts/AuthContext'
import DiscussionTree from '@components/DiscussionTree/DiscussionTree'
import './DiscussionsPage.css'

export default function DiscussionsPage() {
  const navigate = useNavigate()
  const auth = useContext(AuthContext)
  const [discussions, setDiscussions] = useState<Discussion[]>([])
  const [loading, setLoading] = useState(true)
  const [showNewDiscussion, setShowNewDiscussion] = useState(false)
  const [newStartingNumber, setNewStartingNumber] = useState('')

  useEffect(() => {
    fetchDiscussions()
  }, [])

  const fetchDiscussions = async () => {
    try {
      const { discussions } = await discussionService.getAllDiscussions()
      setDiscussions(discussions)
    } catch (error) {
      console.error('Failed to fetch discussions:', error)
    } finally {
      setLoading(false)
    }
  }

  const handleCreateDiscussion = async () => {
    if (!auth?.isAuthenticated) {
      navigate('/login')
      return
    }

    if (!newStartingNumber || isNaN(Number(newStartingNumber))) {
      alert('Please enter a valid number')
      return
    }

    try {
      const { discussion } = await discussionService.createDiscussion(
        Number(newStartingNumber)
      )
      setDiscussions([discussion, ...discussions])
      setNewStartingNumber('')
      setShowNewDiscussion(false)
    } catch (error) {
      alert('Failed to create discussion')
    }
  }

  if (loading) {
    return <div className="page">Loading discussions...</div>
  }

  return (
    <div className="page discussions-page">
      <header className="page-header">
        <h1>Number Discussions</h1>
        <div className="header-actions">
          {auth?.isAuthenticated ? (
            <>
              <span className="user-greeting">Welcome, {auth.user?.username}</span>
              <button
                className="btn btn-secondary"
                onClick={() => auth.logout()}
              >
                Logout
              </button>
            </>
          ) : (
            <>
              <button
                className="btn btn-primary"
                onClick={() => navigate('/login')}
              >
                Login
              </button>
              <button
                className="btn btn-secondary"
                onClick={() => navigate('/register')}
              >
                Register
              </button>
            </>
          )}
        </div>
      </header>

      {auth?.isAuthenticated && (
        <div className="create-discussion-section">
          {!showNewDiscussion ? (
            <button
              className="btn btn-primary"
              onClick={() => setShowNewDiscussion(true)}
            >
              + Start New Discussion
            </button>
          ) : (
            <div className="new-discussion-form">
              <input
                type="number"
                placeholder="Enter starting number"
                value={newStartingNumber}
                onChange={(e) => setNewStartingNumber(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleCreateDiscussion()}
              />
              <div className="form-actions">
                <button className="btn btn-primary" onClick={handleCreateDiscussion}>
                  Create
                </button>
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setShowNewDiscussion(false)
                    setNewStartingNumber('')
                  }}
                >
                  Cancel
                </button>
              </div>
            </div>
          )}
        </div>
      )}

      <div className="discussions-list">
        {discussions.length === 0 ? (
          <p className="no-discussions">No discussions yet. Be the first to start one!</p>
        ) : (
          discussions.map((discussion) => (
            <DiscussionTree
              key={discussion._id}
              discussion={discussion}
              onAddOperation={(opId) => {
                // Handle add operation
                console.log('Add operation:', opId)
              }}
              isUserOwner={auth?.user?.id === discussion.userId}
            />
          ))
        )}
      </div>
    </div>
  )
}