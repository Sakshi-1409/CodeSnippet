import { BrowserRouter as Router, Routes, Route, Navigate, Outlet } from 'react-router-dom';
import { ToastContainer } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { useContext } from 'react';
import { AuthContext } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import Sidebar from './components/Sidebar';
import Footer from './components/Footer';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import Dashboard from './pages/Dashboard';
import CreateSnippet from './pages/CreateSnippet';
import SnippetDetail from './pages/SnippetDetail';
import SavedSnippets from './pages/SavedSnippets';

import Welcome from './pages/Welcome';

// Layouts
const PublicLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
};

const DashboardLayout = () => {
  const { user } = useContext(AuthContext);
  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return (
    <div className="min-h-screen flex bg-slate-50 dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <Sidebar />
      <main className="flex-grow pt-16 lg:pl-64 transition-all duration-300">
        <div className="min-h-[calc(100vh-64px)]">
          <Outlet />
        </div>
      </main>
    </div>
  );
};

// Simple layout without footer for auth/detail pages
const CleanLayout = () => {
  return (
    <div className="min-h-screen flex flex-col bg-background dark:bg-slate-950 transition-colors duration-300">
      <Navbar />
      <main className="flex-grow pt-16">
        <Outlet />
      </main>
    </div>
  );
};

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes with Footer */}
        <Route element={<PublicLayout />}>
          <Route path="/" element={<Home />} />
        </Route>

        {/* Clean Layout (No Footer, No Sidebar) */}
        <Route element={<CleanLayout />}>
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/welcome" element={<Welcome />} />
          <Route path="/snippet/:id" element={<SnippetDetail />} />
        </Route>

        {/* Dashboard Routes with Sidebar */}
        <Route element={<DashboardLayout />}>
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/create" element={<CreateSnippet />} />
          <Route path="/saved" element={<SavedSnippets />} />
        </Route>
      </Routes>
      <ToastContainer position="bottom-right" theme="colored" />
    </Router>
  );
}

export default App;
