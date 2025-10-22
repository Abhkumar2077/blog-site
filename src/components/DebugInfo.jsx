import { useAuth } from '../context/AuthContext'

const DebugInfo = () => {
  const { user } = useAuth()
  
  return (
    <div style={{ 
      position: 'fixed', 
      top: '10px', 
      right: '10px', 
      background: 'rgba(0,0,0,0.8)', 
      color: 'white', 
      padding: '10px', 
      borderRadius: '5px',
      fontSize: '12px',
      zIndex: 10000
    }}>
      <div><strong>Debug Info:</strong></div>
      <div>User: {user ? user.name : 'Not logged in'}</div>
      <div>Email: {user?.email}</div>
      <div>Role: {user?.role}</div>
    </div>
  )
}

export default DebugInfo