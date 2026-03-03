// src/App.jsx
import React, { useState } from 'react';
import { Provider } from 'react-redux';
import { store } from './app/store';
import Header from './components/Header.jsx';
import Footer from './components/Footer.jsx';
import Home from './pages/Home.jsx';
import MyAppointments from './pages/MyAppointments.jsx';
import './App.css';

function App() {
  const [activeTab, setActiveTab] = useState('masters');

  return (
    <Provider store={store}>
      <div className="app">
        <Header 
          activeTab={activeTab}
          onTabChange={setActiveTab}
          showSubhead={activeTab === 'masters'}
        />
        {activeTab === 'masters' ? <Home /> : <MyAppointments />}
        <Footer />
      </div>
    </Provider>
  );
}

export default App;