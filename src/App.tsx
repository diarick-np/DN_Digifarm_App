import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import LoginPage from './pages/registers/Login';
import SignUpPage from './pages/registers/Signup';
import './App.css'
import Layout from './components/_layout';

function App() {
  return (
    <>
      <Router>
            <Routes>
                <Route>
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/signup" element={<SignUpPage />} />
                </Route>
                <Route element={<Layout />}>
                    <Route path="/" element={<LoginPage />} />
                </Route>
            </Routes>
      </Router>
    </>
  )
}

export default App
