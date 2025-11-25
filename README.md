# React Redux + JWT Mini Lab

Hands-on research exercise for COMP-3123 Week 11. The goal is to (1) explain the core building blocks of Redux, (2) show a JSON Web Token authentication exchange, and (3) provide enough documentation/screenshots that the project can be showcased in a GitHub repo.

## Research Highlights

### React Redux

- **State**: Redux keeps a single immutable tree. This project models auth state (`token`, `user`, `status`, `error`) so state transitions are easy to reason about.
- **Store**: `createStore` binds reducers and exposes `dispatch`, `getState`, and `subscribe`. The demo logs every transition from `store.subscribe`.
- **Reducer**: `authReducer.js` is a pure function `(state, action) => newState` that reacts to well-known `auth/*` action types.
- **Action**: Intent is described with plain objects (e.g., `{ type: 'auth/loginRequest', payload: credentials }`). The UI never mutates state directly.
- **Dispatch**: Components call `dispatch(action)` so Redux can route the action to reducers.
- **Subscribe**: Observers register via `store.subscribe`. Here it writes to the console so you can watch the state timeline in your browser devtools.

### JSON Web Token (JWT)

- JWTs are compact, URL-safe tokens composed of `header.payload.signature` where header + payload are Base64URL encoded JSON.
- The mock service (`fakeLogin`) mints a token with standard claims (`sub`, `iat`, `exp`) plus a feature flag. A valid password (`comp3123`) is required.
- `jwt-decode` parses the token client-side so we can display the payload without needing a live backend.
- Revoking a token is handled client-side by dispatching `logout`, which clears Redux state (mirroring how a real app would drop the token).

References consulted: Redux docs, React-Redux guide, jwt.io, Auth0 JWT handbook, OWASP cheat sheets.

## Application Walkthrough

| Concept (0 → 5) | Where to look | What to observe |
| --- | --- | --- |
| 0. **State** | `src/features/auth/authReducer.js` | Shape of the auth slice and defaults |
| 1. **Store** | `src/store.js` | Store creation + `subscribe` logging |
| 2. **Reducer** | `authReducer.js` | Pure switch statement handling actions |
| 3. **Action** | `src/features/auth/authActions.js` | Action creators for request/success/error/logout |
| 4. **Dispatch** | `src/components/AuthDemo.js` | UI dispatches request → awaits fake API → dispatches success/failure |
| 5. **Subscribe** | `src/store.js` | Console output after each state change |

UI components:

- `AuthDemo` – Login form that dispatches Redux actions, shows token text, and displays decoded payload.
- `ReduxConcepts` – Quick cheat sheet that ties each requirement (0–5) to an actual file/function in the codebase.

## Running the Demo (JavaScript only)

```bash
npm install
npm start
```

Open `http://localhost:3000`, keep the browser console open, and try these scenarios:

1. Submit the default credentials (`student / comp3123`) to mint a JWT.
2. Inspect Redux logs in the console to see state transitions.
3. Change the username to `admin` to get a different `role` claim.
4. Enter a wrong password to trigger the `LOGIN_FAILURE` path.
5. Hit **Logout** to dispatch the `LOGOUT` action and clear the token.

## Folder Structure

- `src/components/AuthDemo.js` – React UI that demonstrates dispatch, JWT decode, and logout.
- `src/components/ReduxConcepts.js` – Requirement explainer card.
- `src/features/auth/authActions.js` – Plain action creators.
- `src/features/auth/authReducer.js` – Redux reducer with immutable updates.
- `src/features/auth/authService.js` – Mock async login that builds Base64URL tokens.
- `src/store.js` – Store + subscription hook.

## Screenshots & GitHub Submission

1. Run `npm start` and grab at least two screenshots (one successful login, one failing login).  
2. Save them in `docs/screenshots/` (PNG or JPG).  
3. Commit everything and push to a GitHub repo, e.g.

```bash
git init
git remote add origin https://github.com/<username>/redux-jwt-mini-lab.git
git add .
git commit -m "feat: add redux + jwt demo"
git push -u origin main
```

4. Add the GitHub URL plus screenshot references to your course submission portal / LMS entry.

## Next Steps

- Swap out the fake service for a real API or Firebase auth.
- Securely persist tokens (HTTP-only cookies or secure storage) and refresh expired tokens.
- Add Redux middleware (Thunk/Toolkit) to streamline async flows once requirements expand.
