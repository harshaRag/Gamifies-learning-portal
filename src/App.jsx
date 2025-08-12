import React, { useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { seedData } from './state/storage';
import NavBar from './components/NavBar';
import Footer from './components/Footer';
import Home from './routes/Home';
import Courses from './routes/Courses';
import CourseDetail from './routes/CourseDetail';
import Challenge from './routes/Challenge';
import Leaderboard from './routes/Leaderboard';
import Profile from './routes/Profile';
import About from './routes/About';

function App() {
  useEffect(() => {
    // Seed data on first load
    seedData();
  }, []);

  return (
    <Router>
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <NavBar />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/courses" element={<Courses />} />
            <Route path="/courses/:id" element={<CourseDetail />} />
            <Route path="/challenge/:courseId" element={<Challenge />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/profile" element={<Profile />} />
            <Route path="/about" element={<About />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
