'use client';

import { Input } from '@/components/ui/Input';
import { Button } from '@/components/ui/Button';
import { useLoginForm } from '@/hooks/useLoginForm';

export default function LoginPage() {
  const { form, errors, submitError, loading, onChange, onSubmit } = useLoginForm();

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <div className="w-full max-w-md rounded-2xl border border-slate-800 bg-slate-900/70 p-8 shadow-2xl">
        <div className="mb-6 text-center">
          <p className="text-orange-400 text-sm font-semibold mb-1">TRAVEL LOGIN</p>
          <h1 className="text-2xl font-black text-white">Đăng nhập</h1>
          <p className="text-slate-400 text-sm mt-2">
            Demo: <strong>demo@travel.com</strong> / <strong>travel123</strong>
          </p>
        </div>
        <form className="space-y-4" onSubmit={onSubmit}>
          <Input
            label="Email"
            name="email"
            type="email"
            value={form.email}
            onChange={onChange}
            required
            error={errors.email}
            placeholder="you@example.com"
          />
          <Input
            label="Mật khẩu"
            name="password"
            type="password"
            value={form.password}
            onChange={onChange}
            required
            error={errors.password}
            placeholder="••••••••"
          />
          {submitError && (
            <div className="text-sm text-red-400 bg-red-950/40 border border-red-700/40 rounded-md px-3 py-2">
              {submitError}
            </div>
          )}
          <Button type="submit" variant="primary" fullWidth disabled={loading}>
            {loading ? 'Đang kiểm tra…' : 'Đăng nhập'}
          </Button>
        </form>
      </div>
    </div>
  );
}

