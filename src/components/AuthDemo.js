import React, { useMemo, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { jwtDecode } from 'jwt-decode';
import {
  loginFailure,
  loginRequest,
  loginSuccess,
  logout,
} from '../features/auth/authActions';
import { fakeLogin } from '../features/auth/authService';

const DEFAULT_FORM = { username: 'student', password: 'comp3123' };

const pretty = (payload) =>
  JSON.stringify(payload, null, 2)
    .replace('{', '{\n ')
    .replace('}', '\n}');

const AuthDemo = () => {
  const dispatch = useDispatch();
  const authState = useSelector((state) => state);
  const [formState, setFormState] = useState(DEFAULT_FORM);

  const decodedToken = useMemo(() => {
    if (!authState.token) {
      return null;
    }

    try {
      return jwtDecode(authState.token);
    } catch (error) {
      console.warn('Unable to decode token', error);
      return null;
    }
  }, [authState.token]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    dispatch(loginRequest(formState));

    try {
      const result = await fakeLogin(formState);
      dispatch(loginSuccess(result));
    } catch (error) {
      dispatch(loginFailure(error.message));
    }
  };

  const handleLogout = () => {
    dispatch(logout());
    setFormState(DEFAULT_FORM);
  };

  return (
    <section className="card">
      <header>
        <h2>JWT-enabled Auth Flow</h2>
        <p className="muted">
          Fill the form, dispatch Redux actions, and observe the token.
        </p>
      </header>

      <form className="auth-form" onSubmit={handleSubmit}>
        <label>
          Username
          <input
            type="text"
            name="username"
            value={formState.username}
            onChange={handleChange}
            autoComplete="off"
          />
        </label>

        <label>
          Password
          <input
            type="password"
            name="password"
            value={formState.password}
            onChange={handleChange}
            autoComplete="off"
          />
          <span className="hint">Use comp3123 to get a token</span>
        </label>

        <div className="button-group">
          <button type="submit" className="primary">
            Dispatch login
          </button>
          <button
            type="button"
            className="ghost"
            onClick={handleLogout}
            disabled={!authState.token}
          >
            Logout
          </button>
        </div>
      </form>

      <section className="meta-grid">
        <div>
          <p className="meta-label">Status</p>
          <p>{authState.status}</p>
        </div>
        <div>
          <p className="meta-label">Active user</p>
          <p>{authState.user ? authState.user.username : 'Anonymous'}</p>
        </div>
        <div>
          <p className="meta-label">Redux error</p>
          <p>{authState.error || '—'}</p>
        </div>
      </section>

      <article className="token-panel">
        <p className="meta-label">Token</p>
        <code className="token">
          {authState.token || 'Dispatch a login action to mint a JWT'}
        </code>
      </article>

      <article className="token-panel">
        <p className="meta-label">Decoded payload</p>
        <pre className="payload">
          {decodedToken ? pretty(decodedToken) : '// waiting for a token'}
        </pre>
      </article>
    </section>
  );
};

export default AuthDemo;

