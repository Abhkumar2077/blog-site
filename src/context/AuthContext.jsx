import { createContext, useContext, useState, useEffect } from 'react'

const AuthContext = createContext()

export const useAuth = () => {
  const context = useContext(AuthContext)
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider')
  }
  return context
}

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const savedUser = localStorage.getItem('blogUser')
    if (savedUser) {
      setUser(JSON.parse(savedUser))
    }
    setLoading(false)
  }, [])

  const login = (email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email === 'admin@blog.com' && password === 'password') {
          const userData = {
            id: 1,
            name: 'Admin User',
            email: email,
            role: 'admin'
          }
          setUser(userData)
          localStorage.setItem('blogUser', JSON.stringify(userData))
          resolve(userData)
        } else if (email === 'john@blog.com' && password === 'password') {
          const userData = {
            id: 2,
            name: 'John Doe',
            email: email,
            role: 'user'
          }
          setUser(userData)
          localStorage.setItem('blogUser', JSON.stringify(userData))
          resolve(userData)
        } else if (email === 'jane@blog.com' && password === 'password') {
          const userData = {
            id: 3,
            name: 'Jane Smith',
            email: email,
            role: 'user'
          }
          setUser(userData)
          localStorage.setItem('blogUser', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('Invalid email or password'))
        }
      }, 1000)
    })
  }

  const register = (name, email, password) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        if (email && password && name) {
          const userData = {
            id: Date.now(),
            name: name,
            email: email,
            role: 'user'
          }
          setUser(userData)
          localStorage.setItem('blogUser', JSON.stringify(userData))
          resolve(userData)
        } else {
          reject(new Error('Please fill all fields'))
        }
      }, 1000)
    })
  }

  const logout = () => {
    setUser(null)
    localStorage.removeItem('blogUser')
  }

  const value = {
    user,
    login,
    register,
    logout,
    loading,
    isAuthenticated: !!user
  }

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  )
}