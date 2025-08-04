import React from 'react';
import './App.css';
import PageBuilder from './components/PageBuilder';

function App() {
  return (
    <div className="App">
      <header className="app-header">
        <h1>Mini Storefront Page Builder</h1>
        <div className="app-subtitle">Design your store homepage with drag and drop simplicity</div>
      </header>
      <main className="app-main">
        <PageBuilder />
      </main>
      <footer className="app-footer">
        <div className="footer-content">
          <p>© {new Date().getFullYear()} Mini Storefront Builder</p>
        </div>
      </footer>
    </div>
  );
}

export default App;