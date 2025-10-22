import { useState, useEffect, useMemo } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import BlogCard from '../components/BlogCard'
import SearchBar from '../components/SearchBar'
import CategoryFilter from '../components/CategoryFilter'
import { getPosts, getCategories, deletePost } from '../data/blogData'
import './Home.css'

const Home = () => {
  const [posts, setPosts] = useState([])
  const [loading, setLoading] = useState(true)
  const [searchQuery, setSearchQuery] = useState('')
  const [activeCategory, setActiveCategory] = useState('')
  const navigate = useNavigate()

  useEffect(() => {
    const fetchPosts = () => {
      const allPosts = getPosts()
      setPosts(allPosts)
      setLoading(false)
    }
    
    fetchPosts()
  }, [])

  const filteredPosts = useMemo(() => {
    return posts.filter(post => {
      const matchesSearch = searchQuery === '' || 
        post.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.excerpt.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.content.toLowerCase().includes(searchQuery.toLowerCase()) ||
        post.author.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = activeCategory === '' || post.category === activeCategory
      
      return matchesSearch && matchesCategory
    })
  }, [posts, searchQuery, activeCategory])

  const categories = getCategories()

  const handleSearch = (query) => {
    setSearchQuery(query)
  }

  const handleCategoryChange = (category) => {
    setActiveCategory(category)
  }

  const handleEditPost = (post) => {
    navigate(`/edit/${post.id}`)
  }

  const handleDeletePost = (postId) => {
    const deleted = deletePost(postId)
    if (deleted) {
      setPosts(prev => prev.filter(post => post.id !== postId))
    }
  }

  return (
    <div className="home">
      <div className="container">
        <div className="hero-section">
          <h1>Welcome to BlogSite</h1>
          <p>Share your stories, ideas, and knowledge with the world</p>
          <Link to="/create" className="btn hero-btn">Start Writing</Link>
        </div>
        
        <section className="featured-posts">
          <h2>Latest Articles</h2>
          
          <SearchBar onSearch={handleSearch} placeholder="Search posts by title, content, or author..." />
          
          <CategoryFilter 
            categories={categories}
            activeCategory={activeCategory}
            onCategoryChange={handleCategoryChange}
          />
          
          <div className="results-info">
            <p>
              Showing {filteredPosts.length} of {posts.length} posts
              {searchQuery && ` for "${searchQuery}"`}
              {activeCategory && ` in ${activeCategory}`}
            </p>
          </div>

          {loading ? (
            <div className="loading">Loading posts...</div>
          ) : filteredPosts.length === 0 ? (
            <div className="no-posts">
              <h3>No posts found</h3>
              <p>Try adjusting your search or filter criteria</p>
              <Link to="/create" className="btn">Write Your First Post</Link>
            </div>
          ) : (
            <div className="posts-grid">
              {filteredPosts.map(post => (
                <BlogCard 
                  key={post.id} 
                  post={post}
                  onEdit={handleEditPost}
                  onDelete={handleDeletePost}
                />
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default Home