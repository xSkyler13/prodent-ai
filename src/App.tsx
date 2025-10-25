
import { Routes, Route, Navigate } from 'react-router-dom';
import './App.css'
import LoginPage from './features/Auth/pages/LoginPage';
import DashboardView from './features/Dashboard/Pages/DashboardView';

function App(): React.ReactElement {


  return (
    <Routes>
      <Route path='/login' element={<LoginPage />} />
      <Route path='/' element={<Navigate to="/login" replace />} />
      <Route path='*' element={<Navigate to="/login" replace />} />
      <Route path='/Dashboard' element={<DashboardView />} />
    </Routes>
  );
}

export default App
