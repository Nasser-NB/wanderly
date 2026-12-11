import { BrowserRouter, Navigate, Route, Routes } from 'react-router'
import Destinations from './pages/Destinations'
import Home from './pages/Home'
import Packages from './pages/Packages'

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/destinations" element={<Destinations />} />
        <Route path="/packages" element={<Packages />} />
        {/* Add your team's actual pages here when they are ready. */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  )
}
