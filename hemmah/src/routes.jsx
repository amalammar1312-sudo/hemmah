import HomePage from './pages/HomePage.jsx';
import CafeteriaPage from './pages/CafeteriaPage.jsx';
import ContactPage from './pages/ContactPage.jsx';
import ComingSoonPage from './pages/ComingSoonPage.jsx';
import LoginPage from './pages/LoginPage.jsx';
import SignupPage from './pages/SignupPage.jsx';
import FieldBooking from './pages/roua/FieldBooking.jsx';
import AchievementsMatches from './pages/roua/AchievementsMatches.jsx';
import AboutUs from './pages/roua/AboutUs.jsx';
import Register from './pages/zena/Register.jsx';
import Memberships from './pages/zena/Memberships.jsx';
import Store from './pages/zena/Store.jsx';

/**
 * سجل الصفحات. `hidden: true` تعني أن الصفحة موجودة لكن لا تظهر في القائمة العلوية والفوتر.
 * `protected: true` تعني أن الصفحة تتطلب تسجيل الدخول.
 * الصفحات التي ما زالت قيد التطوير تستخدم ComingSoonPage.
 */
export const routes = [
  { path: '/', label: 'الرئيسية', element: <HomePage /> },
  { path: '/register', label: 'التسجيل', element: <Register /> },
  { path: '/fields', label: 'حجز الملاعب', element: <FieldBooking />, protected: true },
  { path: '/achievements', label: 'الإنجازات والمباريات', element: <AchievementsMatches /> },
  { path: '/cafeteria', label: 'الكافتيريا', element: <CafeteriaPage /> },
  { path: '/about', label: 'من نحن', element: <AboutUs /> },
  { path: '/contact', label: 'تواصل معنا', element: <ContactPage /> },
  { path: '/pricing', label: 'العضويات والأسعار', element: <Memberships /> },
  { path: '/store', label: 'المتجر الرياضي', element: <Store /> },
  { path: '/tournaments', label: 'المسابقات والبطولات', element: <ComingSoonPage />, hidden: true },
  { path: '/login', label: 'تسجيل الدخول', element: <LoginPage />, hidden: true },
  { path: '/signup', label: 'إنشاء حساب', element: <SignupPage />, hidden: true },
  { path: '/matches', label: 'جدول المباريات', element: <ComingSoonPage />, hidden: true },
];

export const navLinks = routes.filter((r) => !r.hidden).map(({ path, label }) => ({ to: path, label }));
