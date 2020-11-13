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
import TextComponent from './postTypeComponents/basicComponents/textComponent.js';
import TextAreaComponent from './postTypeComponents/basicComponents/textareaComponent.js';
import NumberComponent from './postTypeComponents/basicComponents/numberComponent.js';
import RangeComponent from './postTypeComponents/basicComponents/rangeComponent.js';
import EmailComponent from './postTypeComponents/basicComponents/emailComponent.js';
import UrlComponent from './postTypeComponents/basicComponents/urlComponent.js';
import PasswordComponent from './postTypeComponents/basicComponents/passwordComponent.js';
import PostObjectComponent from './postTypeComponents/relationalComponents/postObjectComponent.js';
import PageLinkComponent from './postTypeComponents/relationalComponents/pageLinkComponent.js';
import UserComponent from './postTypeComponents/relationalComponents/userComponent.js';
import TaxonomyComponent from './postTypeComponents/relationalComponents/taxonomyComponent.js';
import LinkComponent from './postTypeComponents/relationalComponents/linkComponent.js';
import RelationalComponent from './postTypeComponents/relationalComponents/relationalComponent.js';
import SelectComponent from './postTypeComponents/choiceComponents/selectComponent.js';
import CheckboxComponent from './postTypeComponents/choiceComponents/checkboxComponent.js';
import RadioButtonComponent from './postTypeComponents/choiceComponents/radioButtonComponent.js';
import TrueFalseComponent from './postTypeComponents/choiceComponents/trueFalseComponent.js';
import ButtonGroupComponent from './postTypeComponents/choiceComponents/buttonGroupComponent.js';
import DatePickerComponent  from './postTypeComponents/jqueryComponents/datePickerComponent.js'
import DateTimePickerComponent  from './postTypeComponents/jqueryComponents/dateTimePickerComponent.js'
import TimePickerComponent  from './postTypeComponents/jqueryComponents/timePickerComponent.js'
import ColorPickerComponent  from './postTypeComponents/jqueryComponents/colorPickerComponent.js'
import WysiwygComponent  from './postTypeComponents/contentComponents/wysiwygComponent.js'
import ImageComponent  from './postTypeComponents/contentComponents/imageComponent.js'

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

    if((document.getElementById('wp-ultimate-custom-fields-email') !== null) && document.getElementById('wp-ultimate-custom-fields-email').getAttribute('id') === "wp-ultimate-custom-fields-email") {      
        ReactDOM.render(
            <div className='email-container'>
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
                    <EmailComponent 
                    emailFieldName={document.getElementById('wp-ultimate-custom-fields-email').getAttribute('data-name')}
                    emailFieldLabel={document.getElementById('wp-ultimate-custom-fields-email').getAttribute('data-label')}
                    emailFieldValue={document.getElementById('wp-ultimate-custom-fields-email').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-email') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-url') !== null) && document.getElementById('wp-ultimate-custom-fields-url').getAttribute('id') === "wp-ultimate-custom-fields-url") {      
        ReactDOM.render(
            <div className='url-container'>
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
                    <UrlComponent 
                    urlFieldName={document.getElementById('wp-ultimate-custom-fields-url').getAttribute('data-name')}
                    urlFieldLabel={document.getElementById('wp-ultimate-custom-fields-url').getAttribute('data-label')}
                    urlFieldValue={document.getElementById('wp-ultimate-custom-fields-url').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-url') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-password') !== null) && document.getElementById('wp-ultimate-custom-fields-password').getAttribute('id') === "wp-ultimate-custom-fields-password") {      
        ReactDOM.render(
            <div className='password-container'>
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
                    <PasswordComponent 
                    passwordFieldName={document.getElementById('wp-ultimate-custom-fields-password').getAttribute('data-name')}
                    passwordFieldLabel={document.getElementById('wp-ultimate-custom-fields-password').getAttribute('data-label')}
                    passwordFieldValue={document.getElementById('wp-ultimate-custom-fields-password').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-password') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-postobject') !== null) && document.getElementById('wp-ultimate-custom-fields-postobject').getAttribute('id') === "wp-ultimate-custom-fields-postobject") {      
        ReactDOM.render(
            <div className='postobject-container'>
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
                    <PostObjectComponent 
                    postobjectFieldName={document.getElementById('wp-ultimate-custom-fields-postobject').getAttribute('data-name')}
                    postobjectFieldLabel={document.getElementById('wp-ultimate-custom-fields-postobject').getAttribute('data-label')}
                    postobjectFieldValue={document.getElementById('wp-ultimate-custom-fields-postobject').getAttribute('data-value')}
                    postobjectFieldOptions={document.getElementById('wp-ultimate-custom-fields-postobject').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-postobject') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-pagelink') !== null) && document.getElementById('wp-ultimate-custom-fields-pagelink').getAttribute('id') === "wp-ultimate-custom-fields-pagelink") {      
        ReactDOM.render(
            <div className='pagelink-container'>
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
                    <PageLinkComponent 
                    pagelinkFieldName={document.getElementById('wp-ultimate-custom-fields-pagelink').getAttribute('data-name')}
                    pagelinkFieldLabel={document.getElementById('wp-ultimate-custom-fields-pagelink').getAttribute('data-label')}
                    pagelinkFieldValue={document.getElementById('wp-ultimate-custom-fields-pagelink').getAttribute('data-value')}
                    pagelinkFieldOptions={document.getElementById('wp-ultimate-custom-fields-pagelink').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-pagelink') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-user') !== null) && document.getElementById('wp-ultimate-custom-fields-user').getAttribute('id') === "wp-ultimate-custom-fields-user") {      
        ReactDOM.render(
            <div className='user-container'>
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
                    <UserComponent 
                    userFieldName={document.getElementById('wp-ultimate-custom-fields-user').getAttribute('data-name')}
                    userFieldLabel={document.getElementById('wp-ultimate-custom-fields-user').getAttribute('data-label')}
                    userFieldValue={document.getElementById('wp-ultimate-custom-fields-user').getAttribute('data-value')}
                    userFieldOptions={document.getElementById('wp-ultimate-custom-fields-user').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-user') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-taxonomy') !== null) && document.getElementById('wp-ultimate-custom-fields-taxonomy').getAttribute('id') === "wp-ultimate-custom-fields-taxonomy") {      
        ReactDOM.render(
            <div className='taxonomy-container'>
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
                    <TaxonomyComponent 
                    taxonomyFieldName={document.getElementById('wp-ultimate-custom-fields-taxonomy').getAttribute('data-name')}
                    taxonomyFieldLabel={document.getElementById('wp-ultimate-custom-fields-taxonomy').getAttribute('data-label')}
                    taxonomyFieldValue={document.getElementById('wp-ultimate-custom-fields-taxonomy').getAttribute('data-value')}
                    taxonomyFieldOptions={document.getElementById('wp-ultimate-custom-fields-taxonomy').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-taxonomy') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-link') !== null) && document.getElementById('wp-ultimate-custom-fields-link').getAttribute('id') === "wp-ultimate-custom-fields-link") {      
        ReactDOM.render(
            <div className='link-container'>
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
                    <LinkComponent 
                    linkFieldName={document.getElementById('wp-ultimate-custom-fields-link').getAttribute('data-name')}
                    linkFieldLabel={document.getElementById('wp-ultimate-custom-fields-link').getAttribute('data-label')}
                    linkFieldValue={document.getElementById('wp-ultimate-custom-fields-link').getAttribute('data-value')}
                    linkFieldOptions={document.getElementById('wp-ultimate-custom-fields-link').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-link') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-select') !== null) && document.getElementById('wp-ultimate-custom-fields-select').getAttribute('id') === "wp-ultimate-custom-fields-select") {      
        ReactDOM.render(
            <div className='select-container'>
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
                    <SelectComponent 
                    selectFieldName={document.getElementById('wp-ultimate-custom-fields-select').getAttribute('data-name')}
                    selectFieldLabel={document.getElementById('wp-ultimate-custom-fields-select').getAttribute('data-label')}
                    selectFieldValue={document.getElementById('wp-ultimate-custom-fields-select').getAttribute('data-value')}
                    selectFieldOptions={document.getElementById('wp-ultimate-custom-fields-select').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-select') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-relational') !== null) && document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('id') === "wp-ultimate-custom-fields-relational") {      
        ReactDOM.render(
            <div className='relational-container'>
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
                    <RelationalComponent 
                    relationalFieldName={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-name')}
                    relationalFieldLabel={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-label')}
                    relationalFieldValue={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-value')}
                    relationalFieldOptions={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-params')}
                    relationalFieldTaxos={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-taxos')}
                    relationalFieldFilters={document.getElementById('wp-ultimate-custom-fields-relational').getAttribute('data-filters')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-relational') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-checkbox') !== null) && document.getElementById('wp-ultimate-custom-fields-checkbox').getAttribute('id') === "wp-ultimate-custom-fields-checkbox") {      
        ReactDOM.render(
            <div className='checkbox-container'>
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
                    <CheckboxComponent 
                    checkboxFieldName={document.getElementById('wp-ultimate-custom-fields-checkbox').getAttribute('data-name')}
                    checkboxFieldLabel={document.getElementById('wp-ultimate-custom-fields-checkbox').getAttribute('data-label')}
                    checkboxFieldValue={document.getElementById('wp-ultimate-custom-fields-checkbox').getAttribute('data-value')}
                    checkboxFieldOptions={document.getElementById('wp-ultimate-custom-fields-checkbox').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-checkbox') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-radiobutton') !== null) && document.getElementById('wp-ultimate-custom-fields-radiobutton').getAttribute('id') === "wp-ultimate-custom-fields-radiobutton") {      
        ReactDOM.render(
            <div className='checkbox-container'>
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
                    <RadioButtonComponent 
                    radioButtonFieldName={document.getElementById('wp-ultimate-custom-fields-radiobutton').getAttribute('data-name')}
                    radioButtonFieldLabel={document.getElementById('wp-ultimate-custom-fields-radiobutton').getAttribute('data-label')}
                    radioButtonFieldValue={document.getElementById('wp-ultimate-custom-fields-radiobutton').getAttribute('data-value')}
                    radioButtonFieldOptions={document.getElementById('wp-ultimate-custom-fields-radiobutton').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-radiobutton') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-truefalse') !== null) && document.getElementById('wp-ultimate-custom-fields-truefalse').getAttribute('id') === "wp-ultimate-custom-fields-truefalse") {      
        ReactDOM.render(
            <div className='truefalse-container'>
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
                    <TrueFalseComponent 
                    trueFalseFieldName={document.getElementById('wp-ultimate-custom-fields-truefalse').getAttribute('data-name')}
                    trueFalseFieldLabel={document.getElementById('wp-ultimate-custom-fields-truefalse').getAttribute('data-label')}
                    trueFalseFieldValue={document.getElementById('wp-ultimate-custom-fields-truefalse').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-truefalse') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-buttongroup') !== null) && document.getElementById('wp-ultimate-custom-fields-buttongroup').getAttribute('id') === "wp-ultimate-custom-fields-buttongroup") {      
        ReactDOM.render(
            <div className='buttongroup-container'>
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
                    <ButtonGroupComponent 
                    buttonGroupFieldName={document.getElementById('wp-ultimate-custom-fields-buttongroup').getAttribute('data-name')}
                    buttonGroupFieldLabel={document.getElementById('wp-ultimate-custom-fields-buttongroup').getAttribute('data-label')}
                    buttonGroupFieldValue={document.getElementById('wp-ultimate-custom-fields-buttongroup').getAttribute('data-value')}
                    buttonGroupFieldOptions={document.getElementById('wp-ultimate-custom-fields-buttongroup').getAttribute('data-params')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-buttongroup') 
        )     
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
                    <DatePickerComponent 
                        dateFieldName={document.getElementById('wp-ultimate-custom-fields-datepicker').getAttribute('data-name')}
                        dateFieldLabel={document.getElementById('wp-ultimate-custom-fields-datepicker').getAttribute('data-label')}
                        dateFieldValue={document.getElementById('wp-ultimate-custom-fields-datepicker').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-datepicker') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-datetimepicker') !== null) && document.getElementById('wp-ultimate-custom-fields-datetimepicker').getAttribute('id') === "wp-ultimate-custom-fields-datetimepicker") {      
        ReactDOM.render(
            <div className='datetime-picker-container'>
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
                    <DateTimePickerComponent 
                        dateTimeFieldName={document.getElementById('wp-ultimate-custom-fields-datetimepicker').getAttribute('data-name')}
                        dateTimeFieldLabel={document.getElementById('wp-ultimate-custom-fields-datetimepicker').getAttribute('data-label')}
                        dateTimeFieldValue={document.getElementById('wp-ultimate-custom-fields-datetimepicker').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-datetimepicker') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-timepicker') !== null) && document.getElementById('wp-ultimate-custom-fields-timepicker').getAttribute('id') === "wp-ultimate-custom-fields-timepicker") {      
        ReactDOM.render(
            <div className='time-picker-container'>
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
                    <TimePickerComponent 
                        timeFieldName={document.getElementById('wp-ultimate-custom-fields-timepicker').getAttribute('data-name')}
                        timeFieldLabel={document.getElementById('wp-ultimate-custom-fields-timepicker').getAttribute('data-label')}
                        timeFieldValue={document.getElementById('wp-ultimate-custom-fields-timepicker').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-timepicker') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-colorpicker') !== null) && document.getElementById('wp-ultimate-custom-fields-colorpicker').getAttribute('id') === "wp-ultimate-custom-fields-colorpicker") {      
        ReactDOM.render(
            <div className='color-picker-container'>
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
                    <ColorPickerComponent 
                        colorFieldName={document.getElementById('wp-ultimate-custom-fields-colorpicker').getAttribute('data-name')}
                        colorFieldLabel={document.getElementById('wp-ultimate-custom-fields-colorpicker').getAttribute('data-label')}
                        colorFieldValue={document.getElementById('wp-ultimate-custom-fields-colorpicker').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-colorpicker') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-wysiwyg') !== null) && document.getElementById('wp-ultimate-custom-fields-wysiwyg').getAttribute('id') === "wp-ultimate-custom-fields-wysiwyg") {      
        ReactDOM.render(
            <div className='wysiwyg-container'>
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
                    <WysiwygComponent 
                        wysiwygFieldName={document.getElementById('wp-ultimate-custom-fields-wysiwyg').getAttribute('data-name')}
                        wysiwygFieldLabel={document.getElementById('wp-ultimate-custom-fields-wysiwyg').getAttribute('data-label')}
                        wysiwygFieldValue={document.getElementById('wp-ultimate-custom-fields-wysiwyg').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-wysiwyg') 
        )     
    }

    if((document.getElementById('wp-ultimate-custom-fields-image') !== null) && document.getElementById('wp-ultimate-custom-fields-image').getAttribute('id') === "wp-ultimate-custom-fields-image") {      
        ReactDOM.render(
            <div className='image-container'>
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
                    <ImageComponent 
                        imageFieldName={document.getElementById('wp-ultimate-custom-fields-image').getAttribute('data-name')}
                        imageFieldLabel={document.getElementById('wp-ultimate-custom-fields-image').getAttribute('data-label')}
                        imageFieldValue={document.getElementById('wp-ultimate-custom-fields-image').getAttribute('data-value')}
                    />
                </AppProvider>
                        
            </div>,

            document.getElementById('wp-ultimate-custom-fields-image') 
        )     
    }
});