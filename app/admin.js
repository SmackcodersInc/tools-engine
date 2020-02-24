if (!global._babelPolyfill && !window._babelPolyfill) {
    require('babel-polyfill');
}

import React from 'react';
import ReactDOM from 'react-dom';
import AppProvider from './provider';
import Index from './components/index';
import LocationIndex from './location/locationIndex';
import SettingsIndex from './settings/settingsIndex';
import PublishIndex from './publish/publishIndex';
import { ToastContainer } from 'react-toastify';

document.addEventListener('DOMContentLoaded', function() {
    ReactDOM.render(
        <div className='leads-builder-app-container'>
            <ToastContainer
                position='top-right'
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnVisibilityChange
                draggable
                pauseOnHover
            />

            <AppProvider>
                <Index />
            </AppProvider>

            
        </div>,

        document.getElementById('wp-ultimate-field-display')
    );

    ReactDOM.render(
        <div className='leads-builder-app-container'>
            <ToastContainer
                position='top-right'
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnVisibilityChange
                draggable
                pauseOnHover
            />

            <AppProvider>
                <LocationIndex />
            </AppProvider>
        </div>,

        document.getElementById('wp-ultimate-location-display')
    );

    ReactDOM.render(
        <div className='leads-builder-app-container'>
            <ToastContainer
                position='top-right'
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnVisibilityChange
                draggable
                pauseOnHover
            />

            <AppProvider>
                <SettingsIndex />
            </AppProvider>
        </div>,

        document.getElementById('wp-ultimate-setting-display')
    )
    ReactDOM.render(
        <div className='leads-builder-app-container'>
            <ToastContainer
                position='top-right'
                autoClose={4000}
                hideProgressBar
                newestOnTop
                closeOnClick
                rtl={false}
                pauseOnVisibilityChange
                draggable
                pauseOnHover
            />

            <AppProvider>
                <SettingsIndex />
            </AppProvider>
        </div>,

        document.getElementById('publishing-action')
    )

   
       



});

