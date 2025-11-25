import {
  LOGIN_FAILURE,
  LOGIN_REQUEST,
  LOGIN_SUCCESS,
  LOGOUT,
} from './authActions';

const initialState = {
  status: 'idle',
  user: null,
  token: '',
  error: null,
};

export function authReducer(state = initialState, action) {
  switch (action.type) {
    case LOGIN_REQUEST:
      return {
        ...state,
        status: 'loading',
        error: null,
      };
    case LOGIN_SUCCESS:
      return {
        ...state,
        status: 'authenticated',
        token: action.payload.token,
        user: action.payload.user,
        error: null,
      };
    case LOGIN_FAILURE:
      return {
        ...state,
        status: 'error',
        error: action.payload,
        token: '',
        user: null,
      };
    case LOGOUT:
      return {
        ...initialState,
        status: 'idle',
      };
    default:
      return state;
  }
}

export { initialState };


