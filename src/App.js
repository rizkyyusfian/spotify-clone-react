import React from 'react';
import { BrowserRouter as Router, Route, Switch } from 'react-router-dom';
import Layout from './components/layout/Layout.js';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import './App.css';
import LocalPlaylist from './components/music/LocalPlaylist';


function App() {
  if (process.env.REACT_APP_LOCAL_PLAYLIST === 'true' || window.location.port === '3101') {
    return <LocalPlaylist />;
  }

  return (
    <div className="App">
      <Router>
        <Layout>
          <Switch>

            <Route exact path="/search" component={SearchPage} />
            <Route exact path="/callback" component={HomePage} />
            <Route exact path="/" component={HomePage} />
          </Switch>
        </Layout>
      </Router>
    </div>
  );
}

export default App;