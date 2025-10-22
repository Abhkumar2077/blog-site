import { useState } from 'react'
import { Link } from 'react-router-dom'
import { useAuth } from '../context/AuthContext'
import LoginForm from './LoginForm'
import UserMenu from './UserMenu'
import './Header.css'

const Header = () => {
  const { isAuthenticated } = useAuth()
  const [showLogin, setShowLogin] = useState(false)

  return (
    <>
      <header className="header">
        <div className="container">
          <div className="header-content">
            <h1 className="logo">
              <Link to="/">BlogSite</Link>
            </h1>
            <nav className="nav">
              <ul>
                <li><Link to="/">Home</Link></li>
                <li><Link to="/about">About</Link></li>
                <li><Link to="/create" className="create-btn">Write Post</Link></li>
                {isAuthenticated ? (
                  <li>
                    <UserMenu />
                  </li>
                ) : (
                  <li>
                    <button 
                      className="login-btn"
                      onClick={() => setShowLogin(true)}
                    >
                      Sign In
                    </button>
                  </li>
                )}
              </ul>
            </nav>
          </div>
        </div>
      </header>

      {showLogin && (
        <LoginForm onClose={() => setShowLogin(false)} />
      )}
    </>
  )
}

export default Header