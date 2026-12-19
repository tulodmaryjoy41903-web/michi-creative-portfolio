import { useState } from 'react';
import { initialCategories } from './pages/dashboard/sections/categoryData';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/public/Navbar';
import Home from './pages/home/Home';
import './App.css';
import Gallery from './pages/gallery/Gallery';
import About from './pages/about/About';
import Journey from './pages/journey/Journey';
import Dashboard from './pages/dashboard/Dashboard';

function Placeholder({ title }) {
  return (
    <main style={{ padding: '100px 20px', textAlign: 'center' }}>
      <h1>{title}</h1>
      <p style={{ marginTop: '12px', color: '#89818F' }}>
        Something creative is coming soon!
      </p>
    </main>
  );
}

function App() {
const [categories, setCategories] = useState(initialCategories);
const [creations, setCreations] = useState([]);
  return (
<BrowserRouter>
  <Routes>
<Route
  path="/dashboard"
  element={
    <Dashboard
      categories={categories}
      setCategories={setCategories}
      creations={creations}
      setCreations={setCreations}
    />
  }
/>

    <Route
      path="*"
      element={
        <>
          <Navbar />
          <Routes>
<Route
  path="/"
  element={
    <Home
      featuredWorks={[...creations]
        .filter(
          (work) =>
            work.status === 'published' && !work.isVideo
        )
        .reverse()
        .slice(0, 5)}
    />
  }
/>
<Route
  path="/gallery"
  element={
    <Gallery
      categories={categories}
      creations={creations}
    />
  }
/>
            <Route path="/about" element={<About />} />
            <Route path="/journey" element={<Journey />} />
          </Routes>
        </>
      }
    />
  </Routes>
</BrowserRouter>
  );
}

export default App;
