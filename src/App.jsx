import { BrowserRouter, Routes, Route } from "react-router-dom"
import { BookingProvider } from "./context/BookingContext"
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import Home from "./pages/Home"
import Destinations from "./pages/Destinations"
import DestinationDetail from "./pages/DestinationDetail"
import Packages from "./pages/Packages"
import PackageDetail from "./pages/PackageDetail"
import Hotels from "./pages/Hotels"
import HotelDetail from "./pages/HotelDetail"
import TripPlanner from "./pages/TripPlanner"
import Booking from "./pages/Booking"
import Confirmation from "./pages/Confirmation"
import NotFound from "./pages/NotFound"

export default function App() {
  return (
    <BookingProvider>
      <BrowserRouter>
        <div className="flex min-h-screen flex-col">
          <Navbar />
          <main className="flex-1">
            <Routes>
              <Route path="/" element={<Home />} />
              <Route path="/destinations" element={<Destinations />} />
              <Route path="/destinations/:id" element={<DestinationDetail />} />
              <Route path="/packages" element={<Packages />} />
              <Route path="/packages/:id" element={<PackageDetail />} />
              <Route path="/hotels" element={<Hotels />} />
              <Route path="/hotels/:id" element={<HotelDetail />} />
              <Route path="/trip-planner" element={<TripPlanner />} />
              <Route path="/booking" element={<Booking />} />
              <Route path="/confirmation" element={<Confirmation />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </BrowserRouter>
    </BookingProvider>
  )
}
