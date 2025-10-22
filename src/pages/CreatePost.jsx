import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { addPost } from '../data/blogData'
import './CreatePost.css'

const CreatePost = () => {
  const navigate = useNavigate()
  const [formData, setFormData] = useState({
    title: '',
    excerpt: '',
    content: '',
    category: 'Web Development',
    author: ''
  })
  const [errors, setErrors] = useState({})
  const [isSubmitting, setIsSubmitting] = useState(false)

  const categories = [
    'Web Development',
    'React',
    'JavaScript',
    'CSS',
    'HTML',
    'Programming',
    'Technology',
    'Design',
    'Business',
    'Personal'
  ]

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData(prev => ({
      ...prev,
      [name]: value
    }))
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }))
    }
  }

  const validateForm = () => {
    const newErrors = {}

    if (!formData.title.trim()) {
      newErrors.title = 'Title is required'
    } else if (formData.title.length < 5) {
      newErrors.title = 'Title must be at least 5 characters'
    }

    if (!formData.excerpt.trim()) {
      newErrors.excerpt = 'Excerpt is required'
    } else if (formData.excerpt.length < 10) {
      newErrors.excerpt = 'Excerpt must be at least 10 characters'
    }

    if (!formData.content.trim()) {
      newErrors.content = 'Content is required'
    } else if (formData.content.length < 50) {
      newErrors.content = 'Content must be at least 50 characters'
    }

    if (!formData.author.trim()) {
      newErrors.author = 'Author name is required'
    }

    return newErrors
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    const newErrors = validateForm()
    
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors)
      return
    }

    setIsSubmitting(true)

    try {
      await new Promise(resolve => setTimeout(resolve, 1000))
      
      const newPost = addPost(formData)
      
      setFormData({
        title: '',
        excerpt: '',
        content: '',
        category: 'Web Development',
        author: ''
      })
      setErrors({})
      
      navigate(`/post/${newPost.id}`)
    } catch (error) {
      console.error('Error creating post:', error)
      setErrors({ submit: 'Failed to create post. Please try again.' })
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleCancel = () => {
    if (window.confirm('Are you sure you want to cancel? Your changes will be lost.')) {
      navigate('/')
    }
  }

  return (
    <div className="create-post">
      <div className="container">
        <div className="create-post-header">
          <h1>Create New Post</h1>
          <p>Share your knowledge and experiences with the community</p>
        </div>

        <form onSubmit={handleSubmit} className="create-post-form">
          {errors.submit && (
            <div className="error-message submit-error">
              {errors.submit}
            </div>
          )}

          <div className="form-group">
            <label htmlFor="title">Post Title *</label>
            <input
              type="text"
              id="title"
              name="title"
              value={formData.title}
              onChange={handleChange}
              placeholder="Enter a compelling title for your post"
              className={errors.title ? 'error' : ''}
            />
            {errors.title && <span className="error-text">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="author">Your Name *</label>
            <input
              type="text"
              id="author"
              name="author"
              value={formData.author}
              onChange={handleChange}
              placeholder="Enter your name"
              className={errors.author ? 'error' : ''}
            />
            {errors.author && <span className="error-text">{errors.author}</span>}
          </div>

          <div className="form-row">
            <div className="form-group">
              <label htmlFor="category">Category</label>
              <select
                id="category"
                name="category"
                value={formData.category}
                onChange={handleChange}
              >
                {categories.map(cat => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="readTime">Estimated Read Time</label>
              <select
                id="readTime"
                name="readTime"
                value={formData.readTime}
                onChange={handleChange}
              >
                <option value="2 min read">2 min read</option>
                <option value="5 min read">5 min read</option>
                <option value="8 min read">8 min read</option>
                <option value="10 min read">10 min read</option>
                <option value="15 min read">15 min read</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="excerpt">Short Excerpt *</label>
            <textarea
              id="excerpt"
              name="excerpt"
              value={formData.excerpt}
              onChange={handleChange}
              placeholder="Write a brief summary of your post (this will be shown in the post preview)"
              rows="3"
              className={errors.excerpt ? 'error' : ''}
            />
            {errors.excerpt && <span className="error-text">{errors.excerpt}</span>}
            <div className="character-count">
              {formData.excerpt.length}/200 characters
            </div>
          </div>

          <div className="form-group">
            <label htmlFor="content">Post Content *</label>
            <textarea
              id="content"
              name="content"
              value={formData.content}
              onChange={handleChange}
              placeholder="Write your post content here. You can use markdown-style formatting with # for headers, ## for subheaders, and regular text for paragraphs."
              rows="12"
              className={errors.content ? 'error' : ''}
            />
            {errors.content && <span className="error-text">{errors.content}</span>}
            <div className="character-count">
              {formData.content.length} characters
            </div>
          </div>

          <div className="form-actions">
            <button
              type="button"
              onClick={handleCancel}
              className="btn btn-secondary"
              disabled={isSubmitting}
            >
              Cancel
            </button>
            <button
              type="submit"
              className="btn btn-primary"
              disabled={isSubmitting}
            >
              {isSubmitting ? 'Publishing...' : 'Publish Post'}
            </button>
          </div>

          <div className="form-help">
            <h4>Writing Tips:</h4>
            <ul>
              <li>Use # for main headings</li>
              <li>Use ## for subheadings</li>
              <li>Keep paragraphs short and focused</li>
              <li>Add code examples when relevant</li>
              <li>Proofread before publishing</li>
            </ul>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreatePost