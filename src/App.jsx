import { Navigate, Route, Routes } from 'react-router-dom';
import Layout from './components/layout/Layout';
import AboutPage from './pages/AboutPage';
import AcademicHospitalPage from './pages/AcademicHospitalPage';
import AdmissionPage from './pages/AdmissionPage';
import AntiRaggingPage from './pages/AntiRaggingPage';
import ClinicalPage from './pages/ClinicalPage';
import CoCurricularPage from './pages/CoCurricularPage';
import ContactPage from './pages/ContactPage';
import CoursesPage from './pages/CoursesPage';
import CurricularPage from './pages/CurricularPage';
import DetailInstitutionPage from './pages/DetailInstitutionPage';
import EventsPage from './pages/EventsPage';
import FacilitiesPage from './pages/FacilitiesPage';
import GalleryPage from './pages/GalleryPage';
import HomePage from './pages/HomePage';
import HostelPage from './pages/HostelPage';
import MessagePage from './pages/MessagePage';
import NewsPage from './pages/NewsPage';
import ObjectivesPage from './pages/ObjectivesPage';
import RecognitionPage from './pages/RecognitionPage';
import VisionMissionPage from './pages/VisionMissionPage';

/**
 * Route paths keep the old site's page names (about.asp → /about, chairman_msg.asp → /chairman_msg ...)
 * so old links and search results can be redirected one-to-one (see public/web.config / .htaccess).
 */
export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<HomePage />} />
        <Route path="about" element={<AboutPage />} />
        <Route path="detail_institution" element={<DetailInstitutionPage />} />
        <Route path="vision-mission" element={<VisionMissionPage />} />
        <Route path="objective" element={<ObjectivesPage />} />
        <Route path="chancellor" element={<MessagePage slug="chancellor" />} />
        <Route path="chairman_msg" element={<MessagePage slug="chairman_msg" />} />
        <Route path="principal_msg" element={<MessagePage slug="principal_msg" />} />
        <Route path="facilities" element={<FacilitiesPage />} />
        <Route path="curricular" element={<CurricularPage />} />
        <Route path="clinical" element={<ClinicalPage />} />
        <Route path="co-curricular" element={<CoCurricularPage />} />
        <Route path="hostel" element={<HostelPage />} />
        <Route path="academic_hospital_facilities" element={<AcademicHospitalPage />} />
        <Route path="admission" element={<AdmissionPage />} />
        <Route path="courses" element={<CoursesPage />} />
        <Route path="events" element={<EventsPage />} />
        <Route path="news" element={<NewsPage />} />
        <Route path="gallery" element={<GalleryPage />} />
        <Route path="contact" element={<ContactPage />} />
        <Route path="recognition" element={<RecognitionPage />} />
        <Route path="antiragging" element={<AntiRaggingPage />} />
        {/* Unknown URLs fall back to the home page, as in the original */}
        <Route path="*" element={<Navigate to="/" replace />} />
      </Route>
    </Routes>
  );
}
