import { createStore } from 'redux';
import { authReducer } from './features/auth/authReducer';

const store = createStore(authReducer);

store.subscribe(() => {
  console.info('Redux subscription →', store.getState());
});

export default store;

