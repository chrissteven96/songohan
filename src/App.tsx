
import './App.css'
import { BrowserRouter as Router, Routes, Route  } from 'react-router-dom'
import HomePage from './pages/home/homePage'
import InvitationPage from './pages/invitation/invitationPage'

function App() {

  return (
    <Router>
      <div>
        <main style={{ flex: 1 }}>
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/invitation" element={<InvitationPage />} />
          </Routes>
        </main>

      </div>
    </Router>
  )
}

export default App
