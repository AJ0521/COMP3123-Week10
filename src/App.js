import './App.css';
import AuthDemo from './components/AuthDemo';
import ReduxConcepts from './components/ReduxConcepts';

function App() {
  return (
    <main className="app-shell">
      <section className="hero">
        <p className="eyebrow">Self-directed research · COMP-3123</p>
        <h1>React Redux + JWT mini lab</h1>
        <p className="muted">
          This single-page app shows how Redux orchestrates authentication
          state, how JWTs are minted/decoded, and where every concept (state,
          store, reducer, action, dispatch, subscribe) lives in code.
        </p>
      </section>

      <section className="content-grid">
        <AuthDemo />
        <ReduxConcepts />
      </section>
    </main>
  );
}

export default App;
