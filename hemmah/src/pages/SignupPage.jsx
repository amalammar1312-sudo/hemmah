import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import useForm from '../hooks/useForm.js';
import useAuth from '../hooks/useAuth.js';
import AuthField from '../components/auth/AuthField.jsx';

const validate = (v) => {
  const e = {};
  if (!v.name.trim()) e.name = 'الاسم مطلوب';
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (v.password.length < 6) e.password = 'كلمة المرور 6 أحرف على الأقل';
  if (v.confirm !== v.password) e.confirm = 'كلمتا المرور غير متطابقتين';
  return e;
};

export default function SignupPage() {
  const { user, signup } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';

  const { values, errors, status, submitError, handleChange, handleSubmit } = useForm({
    initialValues: { name: '', email: '', password: '', confirm: '' },
    validate,
    onSubmit: async (v) => {
      await signup(v);
      navigate(from, { replace: true });
    },
  });

  if (user) return <Navigate to={from} replace />;

  return (
    <section className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-6 text-center text-3xl font-extrabold">إنشاء حساب</h1>
      <form onSubmit={handleSubmit} noValidate className="card space-y-4 p-5">
        <AuthField label="الاسم الكامل" name="name" autoComplete="name" value={values.name} onChange={handleChange} error={errors.name} />
        <AuthField label="البريد الإلكتروني" dir="ltr" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <AuthField label="كلمة المرور" dir="ltr" type="password" name="password" autoComplete="new-password" value={values.password} onChange={handleChange} error={errors.password} />
        <AuthField label="تأكيد كلمة المرور" dir="ltr" type="password" name="confirm" autoComplete="new-password" value={values.confirm} onChange={handleChange} error={errors.confirm} />
        <button className="btn-primary w-full" disabled={status === 'sending'}>{status === 'sending' ? 'جاري الإنشاء...' : 'إنشاء الحساب'}</button>
        {status === 'error' && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
        <p className="text-center text-sm text-slate-500">عندك حساب؟ <Link to="/login" state={{ from }} className="font-bold text-brand">سجّل الدخول</Link></p>
      </form>
    </section>
  );
}
