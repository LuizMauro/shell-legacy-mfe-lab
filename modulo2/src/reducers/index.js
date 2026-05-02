import { combineReducers } from 'redux';

const initialState = { saldo: 42850 };

const saldoReducer = (state = initialState, action) => {
  switch (action.type) {
    case 'RESET':
      return initialState;
    default:
      return state;
  }
};

export default combineReducers({
  saldo: saldoReducer,
});
