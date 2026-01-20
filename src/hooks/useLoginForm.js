'use client';

import { useMemo, useState } from 'react';
import { useRouter, useSearchParams } from 'next/navigation';
import { DEMO_USER, ROUTES } from '@/utils/constants';
import { setAuthCookie } from '@/utils/auth';

const validate = (form) => {
  const errors = {};
  if (!form.email) errors.email = 'Email bắt buộc';
  else if (!/\S+@\S+\.\S+/.test(form.email)) errors.email = 'Email không hợp lệ';
  if (!form.password) errors.password = 'Mật khẩu bắt buộc';
  else if (form.password.length < 6) errors.password = 'Tối thiểu 6 ký tự';
  return errors;
};

export function useLoginForm() {
  const router = useRouter();
  const params = useSearchParams();
  const redirectTo = useMemo(() => params?.get('redirect') || ROUTES.HOME, [params]);

  const [form, setForm] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [submitError, setSubmitError] = useState(null);
  const [loading, setLoading] = useState(false);

  const onChange = (e) => {
    const { name, value } = e.target;
    setForm((p) => ({ ...p, [name]: value }));
    setErrors((p) => ({ ...p, [name]: undefined }));
    setSubmitError(null);
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    const nextErrors = validate(form);
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length) return;

    setLoading(true);
    await new Promise((r) => setTimeout(r, 400));

    const ok =
      form.email.trim().toLowerCase() === DEMO_USER.email &&
      form.password === DEMO_USER.password;

    if (!ok) {
      setSubmitError('Sai email hoặc mật khẩu (demo@travel.com / travel123)');
      setLoading(false);
      return;
    }

    setAuthCookie('demo');
    router.push(redirectTo);
  };

  return { form, errors, submitError, loading, onChange, onSubmit };
}

