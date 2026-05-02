import React from 'react';
import { Route, Switch } from 'react-router-dom';
import { Provider } from 'react-redux';
import { applyMiddleware, createStore } from 'redux';
import thunkMiddleware from 'redux-thunk';

import rootReducer from '../reducers';
import SideBar from './SideBar';


const store = createStore(rootReducer, applyMiddleware(thunkMiddleware));

store.dispatch({ type: 'RESET' });

  const Teste = () => {
    return <h1>Modulo 2 legado </h1>
  }


const App = ({ moduleData }) => {
  return (
    <Provider store={store}>
      <div style={{ display: 'flex' }}>
        <div style={{ flex: 1, padding: '16px' }}>
          <Switch>
            <Route exact path="*" component={Teste} />
          </Switch>
        </div>
      </div>
    </Provider>
  );
};

export default App;
