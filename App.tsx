import { useEffect } from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAppSelector } from './store';

// Pages
import SplashScreen from './pages/SplashScreen';
import LoginPage from './pages/auth/LoginPage';
import RegisterPage from './pages/auth/RegisterPage';
import HomePage from './pages/home/HomePage';
import DiscoverPage from './pages/discover/DiscoverPage';
import VenueDetailPage from './pages/venue/VenueDetailPage';
import BookingPage from './pages/booking/BookingPage';
import PaymentPage from './pages/payment/PaymentPage';
import TicketPage from './pages/ticket/TicketPage';
import BookingsPage from './pages/bookings/BookingsPage';
import ProfilePage from './pages/profile/ProfilePage';

// Components
import PrivateRoute from './components/PrivateRoute';
import BottomNav from './components/BottomNav';
import { initializeWebSocket } from './services/socket';

function App() {
  const { isAuthenticated, token } = useAppSelector((state) => state.auth);

  useEffect(() => {
    // Initialize WebSocket connection when authenticated
    if (isAuthenticated && token) {
      initializeWebSocket(token);
    }
  }, [isAuthenticated, token]);

  return (
    <div className="app min-h-screen bg-gray-50">
      <Toaster position="top-center" />
      
      <Routes>
        {/* Public routes */}
        <Route path="/splash" element={<SplashScreen />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected routes */}
        <Route
          path="/home"
          element={
            <PrivateRoute>
              <HomePage />
            </PrivateRoute>
          }
        />
        <Route
          path="/discover"
          element={
            <PrivateRoute>
              <DiscoverPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/venue/:id"
          element={
            <PrivateRoute>
              <VenueDetailPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/booking/:venueId"
          element={
            <PrivateRoute>
              <BookingPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/payment/:bookingId"
          element={
            <PrivateRoute>
              <PaymentPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/ticket/:ticketId"
          element={
            <PrivateRoute>
              <TicketPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/bookings"
          element={
            <PrivateRoute>
              <BookingsPage />
            </PrivateRoute>
          }
        />
        <Route
          path="/profile"
          element={
            <PrivateRoute>
              <ProfilePage />
            </PrivateRoute>
          }
        />

        {/* Redirect root to splash or home based on auth */}
        <Route
          path="/"
          element={
            isAuthenticated ? <Navigate to="/home" replace /> : <Navigate to="/splash" replace />
          }
        />

        {/* 404 - Catch all */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      {/* Bottom navigation (only show when authenticated and not on auth pages) */}
      {isAuthenticated && <BottomNav />}
    </div>
  );
}

export default App;
