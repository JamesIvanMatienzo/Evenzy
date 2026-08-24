import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { EventProvider } from './context/EventContext';
import DiscoveryPage from './pages/DiscoveryPage';
import EventDetailPage from './pages/EventDetailPage';
import CreateEventPage from './pages/CreateEventPage';
import HostDashboardPage from './pages/HostDashboardPage';
import ProfilePage from './pages/ProfilePage';
import ToastNotification from './components/ToastNotification';

function App() {
  return (
    <BrowserRouter>
      <EventProvider>
        <Routes>
          <Route path="/" element={<DiscoveryPage />} />
          <Route path="/discover" element={<DiscoveryPage />} />
          <Route path="/event/:id" element={<EventDetailPage />} />
          <Route path="/create-event" element={<CreateEventPage />} />
          <Route path="/host" element={<HostDashboardPage />} />
          <Route path="/organizer" element={<HostDashboardPage />} />
          <Route path="/profile" element={<ProfilePage />} />
          <Route path="/my-tickets" element={<ProfilePage />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
        <ToastNotification />
      </EventProvider>
    </BrowserRouter>
  );
}

export default App;
