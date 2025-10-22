import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import './PostActions.css'

const PostActions = ({ post, onEdit, onDelete }) => {
  const [showMenu, setShowMenu] = useState(false)
  const navigate = useNavigate()

  const handleEdit = () => {
    setShowMenu(false)
    if (onEdit) {
      onEdit(post)
    } else {
      navigate(`/edit/${post.id}`)
    }
  }

  const handleDelete = () => {
    setShowMenu(false)
    if (window.confirm('Are you sure you want to delete this post? This action cannot be undone.')) {
      if (onDelete) {
        onDelete(post.id)
      }
    }
  }

  return (
    <div className="post-actions">
      <button 
        className="actions-toggle"
        onClick={() => setShowMenu(!showMenu)}
        aria-label="Post actions"
      >
        ⋮
      </button>
      
      {showMenu && (
        <div className="actions-menu">
          <button onClick={handleEdit} className="action-btn edit-btn">
            Edit Post
          </button>
          <button onClick={handleDelete} className="action-btn delete-btn">
            Delete Post
          </button>
        </div>
      )}
      
      {showMenu && (
        <div 
          className="actions-overlay"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  )
}

export default PostActions