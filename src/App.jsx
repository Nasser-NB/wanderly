import BuildYourTrip from './pages/BuildYourTrip'
import Favorites from './pages/Favorites'
import About from './pages/About'
import { useEffect } from 'react'
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router'
import Destinations from './pages/Destinations'
import Home from './pages/Home'
import Packages from './pages/Packages'
import PackageDetails from './pages/PackageDetails'
import PackageCheckout from './pages/PackageCheckout'
import CustomItinerary from './pages/CustomItinerary'
import DestinationDetails from './pages/DestinationDetails'
import BookingConfirmation from './pages/BookingConfirmation'
import ContactUs from './pages/ContactUs'

function AppRoutes() {
  const { pathname, hash, key } = useLocation()
  const anchorKey = hash ? key : null
  useEffect(() => {
    if (hash) {
      document.getElementById(hash.slice(1))?.scrollIntoView()
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [pathname, hash, anchorKey])

  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/destinations" element={<Destinations />} />
      <Route path="/destinations/:id" element={<DestinationDetails />} />
      <Route path="/packages" element={<Packages />} />
      <Route path="/packages/:id" element={<PackageDetails />} />
      <Route path="/checkout/:id" element={<PackageCheckout />} />
      <Route path="/itinerary-summary" element={<CustomItinerary />} />
      <Route path="/booking-confirmation/:id" element={<BookingConfirmation />} />
      <Route path="/contact" element={<ContactUs />} />
      <Route path="/build-your-trip" element={<BuildYourTrip />} />
      <Route path="/favorites" element={<Favorites />} />
      <Route path="/about" element={<About />} />
      <Route path="/faq" element={<Navigate to="/contact#faq" replace />} />
      <Route path="*" element={<Navigate to="/" replace />} />
    </Routes>
  )
}

export default function App() {
  return <BrowserRouter><AppRoutes /></BrowserRouter>
}
