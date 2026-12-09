import { useState } from 'react'
import AdminDashboard from './pages/AdminDashboard/AdminDashboard'
import RecruiterDashboard from './pages/RecruiterDashboard/RecruiterDashboard'
import './App.css'

function App() {
  // Seletor de prévia das telas. Não representa autenticação ou permissões.
  const [role, setRole] = useState('admin')
  return role === 'admin'
    ? <AdminDashboard onRoleChange={setRole} />
    : <RecruiterDashboard onRoleChange={setRole} /> 
    
}

export default App;