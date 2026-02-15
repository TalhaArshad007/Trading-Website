import React from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Navbar from './Components/Navbar';
import Home from './Pages/Home';
import Courses from './Pages/Courses';
import Preview from './Pages/Preview';
import About from './Pages/About'; // assume About page bhi hai
import Footer from './Components/Footer';
import Contact from './Pages/Contact';
import Login from './Pages/Login';
import Signup from './Pages/Signup';

// Footer ko show/hide karne ke liye wrapper component
const Layout = ({ children }) => {
  const location = useLocation();
  
  // Ye array me woh paths daal do jahan Footer show karna hai
  const showFooter = ['/', '/about'];

  return (
    <>
      {children}
      {showFooter.includes(location.pathname) && <Footer />}
    </>
  );
};

const App = () => {
  return (
    <BrowserRouter>
      <Navbar />
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/login" element={<Login />} />
          <Route path="/signup" element={<Signup />} />
          <Route path="/preview/:id" element={<Preview />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  );
}

export default App;
