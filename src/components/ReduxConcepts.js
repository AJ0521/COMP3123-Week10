import React from 'react';

const concepts = [
  {
    id: 0,
    title: 'State',
    detail:
      'The authentication state (user, token, status, error) lives in a single immutable tree managed by Redux.',
  },
  {
    id: 1,
    title: 'Store',
    detail:
      'The store defined in src/store.js wires the reducer and exposes getState(), dispatch(), and subscribe().',
  },
  {
    id: 2,
    title: 'Reducer',
    detail:
      'authReducer.js is a pure function that reacts to auth/* actions and returns the next version of the state.',
  },
  {
    id: 3,
    title: 'Action',
    detail:
      'authActions.js exports plain JavaScript objects (loginRequest, loginSuccess, etc.) that describe “what happened”.',
  },
  {
    id: 4,
    title: 'Dispatch',
    detail:
      'The AuthDemo component calls dispatch(action) to forward intents to Redux — for example when the login button is clicked.',
  },
  {
    id: 5,
    title: 'Subscribe',
    detail:
      'store.subscribe logs every transition to the dev console so you can watch the state timeline in real time.',
  },
];

const ReduxConcepts = () => (
  <section className="card concepts">
    <header>
      <h2>Redux Core Concepts (0 ➜ 5)</h2>
      <p className="muted">
        Each step is linked to a file in this project so you can inspect the
        implementation quickly.
      </p>
    </header>

    <ol>
      {concepts.map((item) => (
        <li key={item.id}>
          <div className="concept-tag">{item.id}</div>
          <div>
            <p className="concept-title">{item.title}</p>
            <p className="muted">{item.detail}</p>
          </div>
        </li>
      ))}
    </ol>
  </section>
);

export default ReduxConcepts;


