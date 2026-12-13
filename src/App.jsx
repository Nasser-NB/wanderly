import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Destinations from './pages/Destinations'
import Home from './pages/Home'
import Packages from './pages/Packages'
import PackageDetails from './pages/PackageDetails'
import PackageCheckout from './pages/PackageCheckout'
import CustomItinerary from './pages/CustomItinerary'

function AppRoutes() {
  const { pathname } = useLocation()
  useEffect(() => { window.scrollTo({ top: 0, behavior: 'instant' }) }, [pathname])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/packages/:id" element={<PackageDetails />} />
      <Route path="/checkout/:id" element={<PackageCheckout />} />
      <Route path="/itinerary-summary" element={<CustomItinerary />} />
      {/* Add your team's actual pages here when they are ready. */}
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
