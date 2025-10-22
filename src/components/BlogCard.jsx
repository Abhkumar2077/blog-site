import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import PostActions from './PostActions'
import { canUserEditPost } from '../data/blogData'
import './BlogCard.css'

const BlogCard = ({ post, onEdit, onDelete }) => {
  const { user } = useAuth()
  const canEdit = canUserEditPost(post, user)

  return (
    <article className="blog-card">
      <div className="card-header">
        <div className="card-header-left">
          <span className="category">{post.category}</span>
          <span className="read-time">{post.readTime}</span>
        </div>
        {canEdit && (
          <PostActions 
            post={post} 
            onEdit={onEdit}
            onDelete={onDelete}
          />
        )}
      </div>
      <Link to={`/post/${post.id}`}>
        <h3>{post.title}</h3>
        <p className="excerpt">{post.excerpt}</p>
        <div className="meta">
          <span className="author">By {post.author}</span>
          <span className="date">{post.date}</span>
        </div>
      </Link>
    </article>
  )
}

export default BlogCard