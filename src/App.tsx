import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { Layout } from './components/Layout';
import { AboutPage } from './pages/AboutPage';
import { AcademyPage } from './pages/AcademyPage';
import { AdminPage } from './pages/AdminPage';
import { BlogPage } from './pages/BlogPage';
import { BookingPage } from './pages/BookingPage';
import { CalculatorsPage } from './pages/CalculatorsPage';
import { ContactPage } from './pages/ContactPage';
import { CustomerPortalPage } from './pages/CustomerPortalPage';
import { FaqPoliciesPage } from './pages/FaqPoliciesPage';
import { HomePage } from './pages/HomePage';
import { MediaPage } from './pages/MediaPage';
import { PalmistryPage } from './pages/PalmistryPage';
import { ServicesPage } from './pages/ServicesPage';
import { WhyChooseUsPage } from './pages/WhyChooseUsPage';

export function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/services" element={<ServicesPage />} />
          <Route path="/why-choose-us" element={<WhyChooseUsPage />} />
          <Route path="/calculators" element={<CalculatorsPage />} />
          <Route path="/palmistry" element={<PalmistryPage />} />
          <Route path="/academy" element={<AcademyPage />} />
          <Route path="/portal" element={<CustomerPortalPage />} />
          <Route path="/faq" element={<FaqPoliciesPage />} />
          <Route path="/blog" element={<BlogPage />} />
          <Route path="/media" element={<MediaPage />} />
          <Route path="/enquiry" element={<BookingPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/admin" element={<AdminPage />} />
          <Route path="*" element={<HomePage />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
