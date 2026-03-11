import { Routes, Route } from 'react-router-dom'
import Home from './pages/Home.jsx'
import Learn from './pages/Learn.jsx'

export default function App() {
  return (
    <Routes>
      <Route path="/"            element={<Home />} />
      <Route path="/learn"       element={<Learn />} />
      <Route path="/learn/:slug" element={<Learn />} />
    </Routes>
  )
}
