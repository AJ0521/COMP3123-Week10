const encode = (payload) =>
  window
    .btoa(JSON.stringify(payload))
    .replace(/=/g, '')
    .replace(/\+/g, '-')
    .replace(/\//g, '_');

const delay = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function fakeLogin({ username, password }) {
  await delay(700);

  if (!username || !password) {
    throw new Error('Username and password are required');
  }

  if (password !== 'comp3123') {
    throw new Error('Credentials rejected by the mock API');
  }

  const issuedAt = Math.floor(Date.now() / 1000);
  const payload = {
    sub: username,
    role: username === 'admin' ? 'instructor' : 'student',
    iat: issuedAt,
    exp: issuedAt + 60 * 60,
    featureFlag: true,
  };

  const header = {
    alg: 'HS256',
    typ: 'JWT',
  };

  const token = `${encode(header)}.${encode(payload)}.${encode({
    kid: 'local-dev-demo',
  })}`;

  return {
    token,
    user: {
      username,
      role: payload.role,
    },
  };
}


