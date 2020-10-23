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
import TextComponent from './postTypeComponents/basicComponents/textComponent.js';
import TextAreaComponent from './postTypeComponents/basicComponents/textareaComponent.js';
import NumberComponent from './postTypeComponents/basicComponents/numberComponent.js';
import RangeComponent from './postTypeComponents/basicComponents/rangeComponent.js';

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


    if((document.getElementById('wp-ultimate-custom-fields-datepicker') !== null) && document.getElementById('wp-ultimate-custom-fields-datepicker').getAttribute('id') === "wp-ultimate-custom-fields-datepicker") {      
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

    if((document.getElementById('wp-ultimate-custom-fields-text') !== null) && document.getElementById('wp-ultimate-custom-fields-text').getAttribute('id') === "wp-ultimate-custom-fields-text") {      
        ReactDOM.render(
            <div className='text-container'>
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
                    <TextComponent 
                    textFieldName={document.getElementById('wp-ultimate-custom-fields-text').getAttribute('data-name')}
                    textFieldLabel={document.getElementById('wp-ultimate-custom-fields-text').getAttribute('data-label')}
                    textFieldValue={document.getElementById('wp-ultimate-custom-fields-text').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-text') 
        )     
    }
    
    if((document.getElementById('wp-ultimate-custom-fields-textarea') !== null) && document.getElementById('wp-ultimate-custom-fields-textarea').getAttribute('id') === "wp-ultimate-custom-fields-textarea") {      
        ReactDOM.render(
            <div className='textarea-container'>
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
                    <TextAreaComponent 
                    textareaFieldName={document.getElementById('wp-ultimate-custom-fields-textarea').getAttribute('data-name')}
                    textareaFieldLabel={document.getElementById('wp-ultimate-custom-fields-textarea').getAttribute('data-label')}
                    textareaFieldValue={document.getElementById('wp-ultimate-custom-fields-textarea').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-textarea') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-number') !== null) && document.getElementById('wp-ultimate-custom-fields-number').getAttribute('id') === "wp-ultimate-custom-fields-number") {      
        ReactDOM.render(
            <div className='number-container'>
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
                    <NumberComponent 
                    numberFieldName={document.getElementById('wp-ultimate-custom-fields-number').getAttribute('data-name')}
                    numberFieldLabel={document.getElementById('wp-ultimate-custom-fields-number').getAttribute('data-label')}
                    numberFieldValue={document.getElementById('wp-ultimate-custom-fields-number').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-number') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-range') !== null) && document.getElementById('wp-ultimate-custom-fields-range').getAttribute('id') === "wp-ultimate-custom-fields-range") {      
        ReactDOM.render(
            <div className='range-container'>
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
                    <RangeComponent 
                    rangeFieldName={document.getElementById('wp-ultimate-custom-fields-range').getAttribute('data-name')}
                    rangeFieldLabel={document.getElementById('wp-ultimate-custom-fields-range').getAttribute('data-label')}
                    rangeFieldValue={document.getElementById('wp-ultimate-custom-fields-range').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-range') 
        )     
    }
});

