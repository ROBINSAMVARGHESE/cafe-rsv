import { Routes, Route, useLocation } from "react-router-dom";
import GlobalStyles from "./Styles/GlobalStyles";

import Navbar from "./components/Navbar";
import Footer from "./components/Footer";

import Home from "./pages/Home";
import Menu from "./components/Menu";
import Order from "./pages/Order";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Blog from "./pages/Blog";
import Testimonials from "./pages/Testimonials";
import FAQ from "./pages/FAQ";
import Contact from "./components/Contact";
import Terms from "./pages/Terms";

import Login from "./pages/Login";
import Signup from "./pages/Signup";
import Profile from "./pages/Profile";
import ProtectedRoute from "./auth/ProtectedRoute";

// Wrapper for pages that need the container
const WithContainer = ({ children }) => (
  <div className="page-container">{children}</div>
);

function App() {
  return (
    <>
      <GlobalStyles />
      <Navbar />

      <Routes>
        {/* ✅ Full-bleed pages — no wrapper */}
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/signup" element={<Signup />} />
        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }
        />

        {/* ✅ Contained pages — wrapped in .page-container */}
        <Route path="/menu" element={<WithContainer><Menu /></WithContainer>} />
        <Route path="/order" element={<WithContainer><Order /></WithContainer>} />
        <Route path="/checkout" element={<WithContainer><Checkout /></WithContainer>} />
        <Route path="/about" element={<WithContainer><About /></WithContainer>} />
        <Route path="/blog" element={<WithContainer><Blog /></WithContainer>} />
        <Route path="/testimonials" element={<WithContainer><Testimonials /></WithContainer>} />
        <Route path="/faq" element={<WithContainer><FAQ /></WithContainer>} />
        <Route path="/contact" element={<WithContainer><Contact /></WithContainer>} />
        <Route path="/terms" element={<WithContainer><Terms /></WithContainer>} />
      </Routes>

      <Footer />
    </>
  );
}

export default App;