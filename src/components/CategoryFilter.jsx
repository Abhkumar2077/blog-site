import './CategoryFilter.css'

const CategoryFilter = ({ categories, activeCategory, onCategoryChange }) => {
  return (
    <div className="category-filter">
      <h3>Filter by Category</h3>
      <div className="category-buttons">
        <button
          className={`category-btn ${!activeCategory ? 'active' : ''}`}
          onClick={() => onCategoryChange('')}
        >
          All Posts
        </button>
        {categories.map(category => (
          <button
            key={category}
            className={`category-btn ${activeCategory === category ? 'active' : ''}`}
            onClick={() => onCategoryChange(category)}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  )
}

export default CategoryFilter