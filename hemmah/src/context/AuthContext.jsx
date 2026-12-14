import { createContext, useCallback, useEffect, useMemo, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  onAuthStateChanged,
  signInWithEmailAndPassword,
  signOut,
  updateProfile,
} from 'firebase/auth';
import { auth } from '../services/firebase.js';

export const AuthContext = createContext(null);

const ERRORS = {
  'auth/invalid-credential': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/invalid-email': 'البريد الإلكتروني غير صحيح',
  'auth/user-not-found': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/wrong-password': 'البريد الإلكتروني أو كلمة المرور غير صحيحة',
  'auth/email-already-in-use': 'هذا البريد مسجل مسبقاً',
  'auth/weak-password': 'كلمة المرور ضعيفة (6 أحرف على الأقل)',
  'auth/too-many-requests': 'محاولات كثيرة، جرّب لاحقاً',
  'auth/network-request-failed': 'تعذر الاتصال بالشبكة',
};

// نحول أخطاء Firebase إلى رسائل عربية تظهر في النماذج
const wrap = async (action) => {
  if (!auth) throw new Error('Firebase غير مضبوط، راجع ملف .env');
  try {
    return await action();
  } catch (err) {
    throw new Error(ERRORS[err.code] || 'حدث خطأ غير متوقع، جرّب مرة ثانية');
  }
};

const toUser = (u) => (u ? { id: u.uid, name: u.displayName || u.email, email: u.email } : null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(Boolean(auth));

  useEffect(() => {
    if (!auth) return undefined;
    return onAuthStateChanged(auth, (u) => {
      setUser(toUser(u));
      setLoading(false);
    });
  }, []);

  const login = useCallback(
    ({ email, password }) => wrap(() => signInWithEmailAndPassword(auth, email.trim(), password)),
    []
  );

  const signup = useCallback(
    ({ name, email, password }) =>
      wrap(async () => {
        const { user: created } = await createUserWithEmailAndPassword(auth, email.trim(), password);
        await updateProfile(created, { displayName: name.trim() });
        setUser(toUser(auth.currentUser));
      }),
    []
  );

  const logout = useCallback(() => wrap(() => signOut(auth)), []);

  const value = useMemo(() => ({ user, loading, login, signup, logout }), [user, loading, login, signup, logout]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}
