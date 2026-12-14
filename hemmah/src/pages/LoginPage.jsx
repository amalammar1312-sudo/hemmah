import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom';
import useForm from '../hooks/useForm.js';
import useAuth from '../hooks/useAuth.js';
import AuthField from '../components/auth/AuthField.jsx';

const validate = (v) => {
  const e = {};
  if (!/^\S+@\S+\.\S+$/.test(v.email)) e.email = 'البريد الإلكتروني غير صحيح';
  if (!v.password) e.password = 'كلمة المرور مطلوبة';
  return e;
};

export default function LoginPage() {
  const { user, login } = useAuth();
  const navigate = useNavigate();
  const from = useLocation().state?.from || '/';

  const { values, errors, status, submitError, handleChange, handleSubmit } = useForm({
    initialValues: { email: '', password: '' },
    validate,
    onSubmit: async (v) => {
      await login(v);
      navigate(from, { replace: true });
    },
  });

  if (user) return <Navigate to={from} replace />;

  return (
    <section className="mx-auto max-w-md px-4 py-14">
      <h1 className="mb-6 text-center text-3xl font-extrabold">تسجيل الدخول</h1>
      <form onSubmit={handleSubmit} noValidate className="card space-y-4 p-5">
        {from !== '/' && <p className="rounded bg-brand-soft p-2 text-xs text-navy-800">سجّل الدخول لمتابعة هذه الصفحة.</p>}
        <AuthField label="البريد الإلكتروني" dir="ltr" type="email" name="email" autoComplete="email" value={values.email} onChange={handleChange} error={errors.email} />
        <AuthField label="كلمة المرور" dir="ltr" type="password" name="password" autoComplete="current-password" value={values.password} onChange={handleChange} error={errors.password} />
        <button className="btn-primary w-full" disabled={status === 'sending'}>{status === 'sending' ? 'جاري الدخول...' : 'دخول'}</button>
        {status === 'error' && <p role="alert" className="text-sm text-red-600">{submitError}</p>}
        <p className="text-center text-sm text-slate-500">ما عندك حساب؟ <Link to="/signup" state={{ from }} className="font-bold text-brand">أنشئ حساباً</Link></p>
      </form>
    </section>
  );
}
