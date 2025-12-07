// client/src/App.jsx
import React from 'react';
import { Routes, Route } from 'react-router-dom';
import Navbar from './components/layout/Navbar.jsx'; 
import Footer from './components/layout/Footer.jsx'; 
import ProtectedRoute from './components/layout/ProtectedRoute.jsx'; 
import HomePage from './pages/HomePage.jsx';
import QuizPage from './pages/QuizPage.jsx';
import SummaryPage from './pages/SummaryPage.jsx'; 
import ComparisonPage from './pages/ComparisonPage.jsx'; 
import BookmarksPage from './pages/BookmarksPage.jsx'; 
// NOTE: Make sure your index.jsx wraps the App in the AuthProvider and Router

function App() {
  return (
    <>
      <Navbar />
      <main style={{ flexGrow: 1, padding: '0 24px' }}>
        <Routes>
          {/* Public Routes */}
          <Route path="/" element={<HomePage />} />
          <Route path="/summary" element={<SummaryPage />} />
          
          {/* FIX: Comparison route now uses articleId */}
          <Route path="/compare/:articleId" element={<ComparisonPage />} /> 
          
          {/* Protected Routes */}
          <Route element={<ProtectedRoute />}>
            <Route path="/quiz" element={<QuizPage />} />
            <Route path="/bookmarks" element={<BookmarksPage />} />
          </Route>

          {/* Fallback Route */}
          <Route path="*" element={<div>404: Page Not Found</div>} />
        </Routes>
      </main>
      <Footer />
    </>
  );
}

export default App;