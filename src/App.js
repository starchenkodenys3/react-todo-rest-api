import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { ReactQueryDevtools } from '@tanstack/react-query-devtools';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import HomePage from './pages/HomePage';
import TasksPage from './pages/TasksPage';
import TaskFormPage from './pages/TaskFormPage';
import AboutPage from './pages/AboutPage';
import './App.css';

const queryClient = new QueryClient({
    defaultOptions: {
    queries: {
      staleTime: 60_000,
    },
  },
})

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <Routes>
        <Route path='/' element={<MainLayout />}>
          <Route index element={ <HomePage />} />
          <Route path='tasks' element={<TasksPage />} />
          <Route path='tasks/new' element={<TaskFormPage />} />
          <Route path='tasks/:id/edit' element={<TaskFormPage />} />
          <Route path='about' element={<AboutPage />}/>
          <Route path='*' element={<Navigate to="/" replace />}  />
        </Route>   
      </Routes>
      <ReactQueryDevtools initialIsOpen={false} />
    </QueryClientProvider>
  );
}

export default App;
