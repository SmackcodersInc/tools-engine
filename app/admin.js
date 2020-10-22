if (!global._babelPolyfill && !window._babelPolyfill) {
    require('babel-polyfill');
}

import React from 'react';
import ReactDOM from 'react-dom';
import AppProvider from './provider'
// import AppProviderFields from './providerFields';
// import AppProviderLocation from './providerLocation';
// import AppProviderSettings from './providerSettings';
import Index from './components/index';
import LocationIndex from './location/locationIndex';
import SettingsIndex from './settings/settingsIndex';
import PublishIndex from './publish/publishIndex';
import { ToastContainer } from 'react-toastify';
import DatePickerComponent  from './postTypeComponents/jqueryComponents/datePickerComponent.js'

document.addEventListener('DOMContentLoaded', function() {
//     ReactDOM.render(
//         <div className='leads-builder-app-container'>
//             <ToastContainer
//                 position='top-right'
//                 autoClose={4000}
//                 hideProgressBar
//                 newestOnTop
//                 closeOnClick
//                 rtl={false}
//                 pauseOnVisibilityChange
//                 draggable
//                 pauseOnHover
//             />

//             <AppProviderFields>
//                 <AppProviderLocation>
//                     <AppProviderSettings>
//                         <Index />
//                     </AppProviderSettings>
//                 </AppProviderLocation>
//             </AppProviderFields>

            
//         </div>,

//         document.getElementById('wp-ultimate-field-display')
//     );

//     ReactDOM.render(
//         <div className='leads-builder-app-container'>
//             <ToastContainer
//                 position='top-right'
//                 autoClose={4000}
//                 hideProgressBar
//                 newestOnTop
//                 closeOnClick
//                 rtl={false}
//                 pauseOnVisibilityChange
//                 draggable
//                 pauseOnHover
//             />
            
//             <AppProviderFields>
//                 <AppProviderLocation>
//                     <AppProviderSettings>
//                         <LocationIndex />
//                     </AppProviderSettings>
//                 </AppProviderLocation>
//             </AppProviderFields>

//         </div>,

//         document.getElementById('wp-ultimate-location-display')
//     );

//     ReactDOM.render(
//         <div className='leads-builder-app-container'>
//             <ToastContainer
//                 position='top-right'
//                 autoClose={4000}
//                 hideProgressBar
//                 newestOnTop
//                 closeOnClick
//                 rtl={false}
//                 pauseOnVisibilityChange
//                 draggable
//                 pauseOnHover
//             />  
                      
//             <AppProviderFields>
//                 <AppProviderLocation>
//                     <AppProviderSettings>
//                         <SettingsIndex />
//                     </AppProviderSettings>
//                 </AppProviderLocation>
//             </AppProviderFields>
                    
//         </div>,

//         document.getElementById('wp-ultimate-setting-display')
//     )
    
    if((document.getElementById('root') !== null) && (document.getElementById('root').getAttribute("id") === "root"))  {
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
                        <LocationIndex />
                        <SettingsIndex />
                        {/* <PublishIndex /> */}
                    </AppProvider>
                            
                </div>,

                document.getElementById('root')            
        );
    }


    else if((document.getElementById('wp-ultimate-custom-fields-datepicker') !== null) && document.getElementById('wp-ultimate-custom-fields-datepicker').getAttribute('id') === "wp-ultimate-custom-fields-datepicker") {      
        ReactDOM.render(
            <div className='date-picker-container'>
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
                    <DatePickerComponent />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-datepicker') 
        )     
    }
    
});

