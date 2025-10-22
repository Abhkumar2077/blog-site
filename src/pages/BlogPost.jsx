import { useParams, Link } from 'react-router-dom'
import { useState, useEffect } from 'react'
import { getPostById, addComment } from '../data/blogData'
import './BlogPost.css'

const BlogPost = () => {
  const { id } = useParams()
  const [post, setPost] = useState(null)
  const [loading, setLoading] = useState(true)
  const [commentText, setCommentText] = useState('')
  const [commentAuthor, setCommentAuthor] = useState('')
  const [submittingComment, setSubmittingComment] = useState(false)

  useEffect(() => {
    const fetchPost = () => {
      const foundPost = getPostById(id)
      setPost(foundPost)
      setLoading(false)
    }
    
    fetchPost()
  }, [id])

  const handleSubmitComment = async (e) => {
    e.preventDefault()
    if (!commentText.trim() || !commentAuthor.trim()) return

    setSubmittingComment(true)
    
    try {
      const newComment = addComment(id, {
        author: commentAuthor,
        content: commentText
      })
      
      if (newComment) {
        setPost(prevPost => ({
          ...prevPost,
          comments: [...prevPost.comments, newComment]
        }))
        setCommentText('')
        setCommentAuthor('')
      }
    } catch (error) {
      console.error('Error adding comment:', error)
    } finally {
      setSubmittingComment(false)
    }
  }

  const formatContent = (content) => {
    return content.split('\n').map((paragraph, index) => {
      if (paragraph.startsWith('# ')) {
        return <h1 key={index} className="content-heading">{paragraph.substring(2)}</h1>
      } else if (paragraph.startsWith('## ')) {
        return <h2 key={index} className="content-subheading">{paragraph.substring(3)}</h2>
      } else if (paragraph.startsWith('### ')) {
        return <h3 key={index} className="content-subsubheading">{paragraph.substring(4)}</h3>
      } else if (paragraph.startsWith('```')) {
        return (
          <pre key={index} className="code-block">
            <code>{paragraph.replace('```', '').replace('```', '')}</code>
          </pre>
        )
      } else if (paragraph.trim() === '') {
        return <br key={index} />
      } else {
        return <p key={index} className="content-paragraph">{paragraph}</p>
      }
    })
  }

  if (loading) return <div className="loading">Loading post...</div>
  if (!post) return <div className="error">Post not found</div>

  return (
    <div className="blog-post">
      <div className="container">
        <Link to="/" className="back-link">← Back to all posts</Link>
        
        <article className="post-article">
          <header className="post-header">
            <h1>{post.title}</h1>
            <div className="post-meta">
              <span className="author">By {post.author}</span>
              <span className="date">{post.date}</span>
              <span className="read-time">{post.readTime}</span>
              <span className="category-tag">{post.category}</span>
            </div>
          </header>
          
          <div className="post-content">
            {formatContent(post.content)}
          </div>
        </article>

        <section className="comments-section">
          <h2>Comments ({post.comments.length})</h2>
          
          {post.comments.length === 0 ? (
            <p className="no-comments">No comments yet. Be the first to comment!</p>
          ) : (
            <div className="comments-list">
              {post.comments.map(comment => (
                <div key={comment.id} className="comment">
                  <div className="comment-header">
                    <strong className="comment-author">{comment.author}</strong>
                    <span className="comment-date">{comment.date}</span>
                  </div>
                  <p className="comment-content">{comment.content}</p>
                </div>
              ))}
            </div>
          )}

          <form onSubmit={handleSubmitComment} className="comment-form">
            <h3>Add a Comment</h3>
            <div className="form-group">
              <input
                type="text"
                placeholder="Your Name"
                value={commentAuthor}
                onChange={(e) => setCommentAuthor(e.target.value)}
                required
              />
            </div>
            <div className="form-group">
              <textarea
                placeholder="Your Comment"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                rows="4"
                required
              ></textarea>
            </div>
            <button 
              type="submit" 
              className="btn btn-primary"
              disabled={submittingComment}
            >
              {submittingComment ? 'Posting...' : 'Post Comment'}
            </button>
          </form>
        </section>
      </div>
    </div>
  )
}

export default BlogPost