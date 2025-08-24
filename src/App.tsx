import React from 'react';
import { Provider } from 'react-redux';
import { store as weather } from './store/store';
import Weather from './components/Weather';

const App: React.FC = () => {
  return (
    <Provider store={weather}>
      <div className="app">
        <Weather />
      </div>
    </Provider>
  );
};

export default App;
