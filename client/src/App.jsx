import { useState } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';
import { CompareProvider } from './context/CompareContext';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import EnquiryModal from './components/EnquiryModal';
import { CompareBar, WhatsAppFloat } from './components/FloatingWidgets';
import { ScrollProgressBar, BackToTopButton } from './components/ScrollEffects';

import HomePage from './pages/HomePage';
import PropertiesPage from './pages/PropertiesPage';
import ProjectDetailsPage from './pages/ProjectDetailsPage';
import ComparePage from './pages/ComparePage';
import LocationLandingPage from './pages/LocationLandingPage';
import BlogListPage from './pages/BlogListPage';
import BlogDetailPage from './pages/BlogDetailPage';
import AboutPage from './pages/AboutPage';
import ServicesPage from './pages/ServicesPage';
import ContactPage from './pages/ContactPage';
import { PrivacyPolicyPage, TermsPage } from './pages/LegalPages';
import LoginPage from './pages/LoginPage';
import AdminDashboardPage from './pages/AdminDashboardPage';

function AppShell() {
  const [enquiryState, setEnquiryState] = useState({
    isOpen: false,
    property: null,
    source: 'Request Callback'
  });

  const openEnquiry = (property = null, source = 'Request Callback') => {
    setEnquiryState({
      isOpen: true,
      property,
      source: property ? 'Project Enquiry' : source
    });
  };

  return (
    <div className="min-vh-100 d-flex flex-column bg-white">
      <ScrollProgressBar />
      <Navbar onOpenCallback={() => openEnquiry(null, 'Request Callback')} />

      <main className="flex-grow-1">
        <Routes>
          <Route path="/" element={<HomePage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/properties" element={<PropertiesPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/projects" element={<PropertiesPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/projects/:slug" element={<ProjectDetailsPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/properties/:slug" element={<ProjectDetailsPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/compare" element={<ComparePage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/locations/:slug" element={<LocationLandingPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/blog" element={<BlogListPage />} />
          <Route path="/blog/:slug" element={<BlogDetailPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/about" element={<AboutPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/services" element={<ServicesPage onEnquire={(p) => openEnquiry(p)} />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/privacy-policy" element={<PrivacyPolicyPage />} />
          <Route path="/terms-and-conditions" element={<TermsPage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/admin/*" element={<AdminDashboardPage />} />
          <Route
            path="*"
            element={
              <div className="container py-5 text-center">
                <h2 className="fw-bold text-brand-navy">Page Not Found</h2>
                <p className="text-muted small">The page you requested does not exist.</p>
                <a href="/" className="btn btn-brand-navy rounded-3 px-4 py-2">Back to Home</a>
              </div>
            }
          />
        </Routes>
      </main>

      <Footer />
      <CompareBar />
      <BackToTopButton />
      <WhatsAppFloat />

      <EnquiryModal
        isOpen={enquiryState.isOpen}
        onClose={() => setEnquiryState({ isOpen: false, property: null, source: 'Request Callback' })}
        property={enquiryState.property}
        source={enquiryState.source}
      />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <CompareProvider>
          <AppShell />
        </CompareProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}
