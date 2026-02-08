
import React from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Login } from './pages/Login';
import { ThemeSelection } from './pages/ThemeSelection';
import { Quiz } from './pages/Quiz';
import { Leaderboard } from './pages/Leaderboard';
import { Admin } from './pages/Admin';
import { Store } from './services/store';

const PrivateRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = Store.getCurrentUser();
  return user ? <>{children}</> : <Navigate to="/login" />;
};

const AdminRoute: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const user = Store.getCurrentUser();
  return user?.role === 'admin' ? <>{children}</> : <Navigate to="/" />;
};

const App: React.FC = () => {
  return (
    <Router>
      <Layout>
        <Routes>
          <Route path="/login" element={<Login />} />
          
          <Route path="/" element={
            <PrivateRoute>
              <ThemeSelection />
            </PrivateRoute>
          } />
          
          <Route path="/themes" element={
            <PrivateRoute>
              <ThemeSelection />
            </PrivateRoute>
          } />

          <Route path="/quiz/:themeName" element={
            <PrivateRoute>
              <Quiz />
            </PrivateRoute>
          } />

          <Route path="/leaderboard" element={
            <PrivateRoute>
              <Leaderboard />
            </PrivateRoute>
          } />

          <Route path="/admin" element={
            <AdminRoute>
              <Admin />
            </AdminRoute>
          } />

          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
