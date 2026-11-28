import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import TasksPage from './pages/TasksPage';
import AboutPage from './pages/AboutPage';
import './App.css';

function App() {
  return (
    <Routes>
      <Route path='/' elemant={<MainLayout />}>
        <Route index element={ <HomePage />} />
        <Route path='tasks' element={<TasksPage />} />
        <Route path='about' element={<AboutPage />}/>
        <Route path='*' element={<Navigate to="/" replace />}  />
      </Route>   
    </Routes>
  );
}

export default App;
