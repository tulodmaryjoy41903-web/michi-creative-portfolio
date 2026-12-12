
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Navbar from './components/public/Navbar';
import Home from './pages/home/Home';
import './App.css';
import Gallery from './pages/gallery/Gallery';
import About from './pages/about/About';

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
  return (
    <BrowserRouter>
      <Navbar />

      <Routes>
        <Route path="/" element={<Home />} />
<Route path="/gallery" element={<Gallery />} />
<Route path="/about" element={<About />} />
        <Route path="/journey" element={<Placeholder title="My Journey" />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
