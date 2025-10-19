import React from 'react';
import { Routes, Route } from 'react-router-dom';
import { useAuthStore } from './store';
import Navbar from './components/Layout/Navbar';
import Sidebar from './components/Layout/Sidebar';
import Dashboard from './pages/Dashboard';
import Students from './pages/Students';
import { Faculty, Courses, Subjects, Departments, Attendance, Examinations, Hostel, Library, Finance, Payroll, Notifications } from './pages';
import Login from './pages/Login';
import RoleSelection from './components/Auth/RoleSelection';
import { AppContainer, MainContent } from './styles/AppStyles';

function App() {
  const { user, isAuthenticated } = useAuthStore();

  if (!isAuthenticated) {
    return <Login />;
  }

  if (!user?.role) {
    return <RoleSelection />;
  }

  return (
    <AppContainer>
      <Navbar />
      <Sidebar />
      <MainContent>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/students" element={<Students />} />
          <Route path="/faculty" element={<Faculty />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/subjects" element={<Subjects />} />
          <Route path="/departments" element={<Departments />} />
          <Route path="/attendance" element={<Attendance />} />
          <Route path="/examinations" element={<Examinations />} />
          <Route path="/hostel" element={<Hostel />} />
          <Route path="/library" element={<Library />} />
          <Route path="/finance" element={<Finance />} />
          <Route path="/payroll" element={<Payroll />} />
          <Route path="/notifications" element={<Notifications />} />
        </Routes>
      </MainContent>
    </AppContainer>
  );
}

export default App;
