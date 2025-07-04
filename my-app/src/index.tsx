import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';
import reportWebVitals from './reportWebVitals';


document
  .querySelectorAll<HTMLElement>('div[id^="tools-engine-add-group-fields"]')
  .forEach((el) => {
    const widgetRoot = ReactDOM.createRoot(el);
    widgetRoot.render(
      <div className="text-container">
        <p>hari inside</p>
      </div>
    );
  });


const appRootEl = document.getElementById('root');
if (appRootEl) {
  const root = ReactDOM.createRoot(appRootEl);
  root.render(
    <React.StrictMode>
      <App />
    </React.StrictMode>
  );
}

/**
 * 3 – Optional performance reporting.
 */
reportWebVitals();
