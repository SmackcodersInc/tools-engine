// index.tsx
import React from 'react';
import ReactDOM from 'react-dom/client';
import './index.css';
import App from './App';

import DynamicFieldRenderer from '../src/ DynamicFieldRenderer'

document.addEventListener('DOMContentLoaded', function () {
  const appRootEl = document.getElementById('root');
  if (appRootEl) {
    const root = ReactDOM.createRoot(appRootEl as HTMLElement);
    root.render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  }

  var divTagNames = document.getElementsByTagName("div");
  for (var i = 0; i < divTagNames.length; i++) {
    const currentDiv = divTagNames[i];

    // Check if the current div's ID starts with "tools-engine-"
    // and is not the main 'root' div if it happens to match (though unlikely with 'tools-engine-')
    if (currentDiv.id.startsWith("tools-engine-")) {
      const el = currentDiv;
      const dataParams = el.getAttribute('data-params');

      if (el && dataParams) {
        // Extract the field type from the ID
        // e.g., "number" from "tools-engine-number-123", or "textfield" from "tools-engine-textfield-abc"
        const fieldTypeMatch = currentDiv.id.match(/tools-engine-(.*?)(?:-\w+)?$/); // Matches alphanumeric after last hyphen
        const fieldType = fieldTypeMatch && fieldTypeMatch[1] ? fieldTypeMatch[1].toLowerCase() : 'unknown';

        const root = ReactDOM.createRoot(el as HTMLElement);
        root.render(
          <React.StrictMode>
            {/* The wrapper div for consistent styling or grouping */}
            <div className='dynamic-field-host-container'>
              <DynamicFieldRenderer
                fieldType={fieldType}
                fieldParamsJson={dataParams}
              />
            </div>
          </React.StrictMode>
        );
      }
    }
  }
});