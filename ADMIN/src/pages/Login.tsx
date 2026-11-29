import { useForm } from 'react-hook-form';
import { useNavigate } from 'react-router-dom';
import { api, isApiConfigured } from '../services/api';

type LoginFields = { email: string; password: string };

export function Login() {
  const navigate = useNavigate();
  const { register, handleSubmit, formState: { errors, isSubmitting }, setError } = useForm<LoginFields>();

  async function onSubmit(values: LoginFields) {
    if (!isApiConfigured()) {
      setError('root', { message: 'API base URL is not configured. Set VITE_API_BASE_URL.' });
      return;
    }
    try {
      const response = await api.post('/auth/login', values);
      const accessToken: unknown = response.data?.accessToken;
      if (typeof accessToken !== 'string' || accessToken.trim() === '') {
        setError('root', { message: 'The sign-in service returned an invalid response.' });
        return;
      }
      localStorage.setItem('mifugocare_access_token', accessToken);
      navigate('/');
    } catch {
      setError('root', { message: 'Unable to sign in. Check your credentials or backend status.' });
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit(onSubmit)} noValidate>
        <div className="login-brand">M</div>
        <h1>Welcome back</h1>
        <p>Sign in to MifugoCare Administration</p>
        <label htmlFor="email">Email address
          <input
            id="email"
            type="email"
            autoComplete="username"
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'email-error' : undefined}
            {...register('email', {
              required: 'Email is required',
              pattern: { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Enter a valid email address' },
            })}
          />
          {errors.email && <small id="email-error">{errors.email.message}</small>}
        </label>
        <label htmlFor="password">Password
          <input
            id="password"
            type="password"
            autoComplete="current-password"
            aria-invalid={Boolean(errors.password)}
            aria-describedby={errors.password ? 'password-error' : undefined}
            {...register('password', { required: 'Password is required' })}
          />
          {errors.password && <small id="password-error">{errors.password.message}</small>}
        </label>
        {errors.root && <div className="form-error" role="alert">{errors.root.message}</div>}
        <button type="submit" className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
