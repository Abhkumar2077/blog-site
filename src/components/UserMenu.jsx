import { useState } from 'react'
import { useAuth } from '../context/AuthContext'
import { useTheme } from '../context/ThemeContext'
import './UserMenu.css'

const UserMenu = () => {
  const [showMenu, setShowMenu] = useState(false)
  const { user, logout } = useAuth()
  const { isDark, toggleTheme } = useTheme()

  const handleLogout = () => {
    logout()
    setShowMenu(false)
  }

  return (
    <div className="user-menu">
      <button 
        className="user-toggle"
        onClick={() => setShowMenu(!showMenu)}
        aria-label="User menu"
      >
        <span className="user-avatar">
          {user.name ? user.name.charAt(0).toUpperCase() : 'U'}
        </span>
      </button>
      
      {showMenu && (
        <div className="user-dropdown">
          <div className="user-info">
            <strong>{user.name}</strong>
            <span>{user.email}</span>
          </div>
          
          <div className="dropdown-divider"></div>
          
          <button 
            className="dropdown-item theme-toggle"
            onClick={toggleTheme}
          >
            <span className="theme-icon">
              {isDark ? '☀️' : '🌙'}
            </span>
            {isDark ? 'Light Mode' : 'Dark Mode'}
          </button>
          
          <div className="dropdown-divider"></div>
          
          <button 
            className="dropdown-item logout-btn"
            onClick={handleLogout}
          >
            Sign Out
          </button>
        </div>
      )}
      
      {showMenu && (
        <div 
          className="dropdown-overlay"
          onClick={() => setShowMenu(false)}
        />
      )}
    </div>
  )
}

export default UserMenu