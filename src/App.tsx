import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './registers/Login';
import SignUpPage from './registers/Signup';
import './App.css'

function App() {
  return (
    <>
      <Router>
          <Routes>
              <Route path="/" element={<LoginPage />} />
              <Route path="/signup" element={<SignUpPage />} />
          </Routes>
      </Router>
    </>
  )
}

export default App
