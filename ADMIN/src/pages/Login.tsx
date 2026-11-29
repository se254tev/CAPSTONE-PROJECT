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
      localStorage.setItem('mifugocare_access_token', response.data.accessToken);
      navigate('/');
    } catch (error) {
      setError('root', { message: 'Unable to sign in. Check your credentials or backend status.' });
    }
  }

  return (
    <div className="login-page">
      <form className="login-card" onSubmit={handleSubmit(onSubmit)}>
        <div className="login-brand">M</div>
        <h1>Welcome back</h1>
        <p>Sign in to MifugoCare Administration</p>
        <label>Email address
          <input type="email" {...register('email', { required: 'Email is required' })} />
          {errors.email && <small>{errors.email.message}</small>}
        </label>
        <label>Password
          <input type="password" {...register('password', { required: 'Password is required' })} />
          {errors.password && <small>{errors.password.message}</small>}
        </label>
        {errors.root && <div className="form-error">{errors.root.message}</div>}
        <button className="primary-button" disabled={isSubmitting}>
          {isSubmitting ? 'Signing in...' : 'Sign in'}
        </button>
      </form>
    </div>
  );
}
