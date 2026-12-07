import React from 'react';
import { useSelector } from 'react-redux';
import { useRoutes } from 'react-router-dom';
import * as Sentry from '@sentry/react';
import routes from './routes/routes';
import { RootState } from './redux/store';
import './App.scss';

const useSentryRoutes = Sentry.wrapUseRoutesV6(useRoutes);

function App() {
  const isLoggedIn = useSelector((state: RootState) => state.user.isLoggedIn);
  const routing = useSentryRoutes(routes(isLoggedIn));

  return <div className="App">{routing}</div>;
}

export default App;
