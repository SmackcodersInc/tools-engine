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
import MessageComponent  from './postTypeComponents/layoutComponents/messageComponent.js'
import ModalComponent  from './components/modalComponents/modalComponent.js'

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

    console.log("Divs", document.getElementsByTagName("div"));
    var divTagNames = document.getElementsByTagName("div");
    for(var i=0; i<divTagNames.length; i++) {
        console.log("Div Tag Names", divTagNames[i].id.includes("wp-ultimate-custom-fields-"));
    
        // if(tagId.includes("wp-ultimate-custom-fields-")) {
        //     console.log("Div Tag Names Starts with WP Ultimate Custom Fields", divTagNames[i])
        // }

        if(divTagNames[i].id.includes("wp-ultimate-custom-group-fields")) {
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
                        <ModalComponent 
                            groupId={document.getElementById(divTagNames[i].id).getAttribute('data-id')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-text")) {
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
                        textFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        textFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        textFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        textFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        textFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        textFieldPrepend={document.getElementById(divTagNames[i].id).getAttribute('data-prepend')}
                        textFieldAppend={document.getElementById(divTagNames[i].id).getAttribute('data-append')}
                        textFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        textFieldRequired={document.getElementById(divTagNames[i].id).getAttribute('data-required')}
                        textFieldRequiredAlert={document.getElementById(divTagNames[i].id).getAttribute('data-required-alert')}
                        textFieldLimit={document.getElementById(divTagNames[i].id).getAttribute('data-limit')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-textarea")) {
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
                        textareaFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        textareaFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        textareaFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        textareaFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        textareaFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        textareaFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        textareaFieldLimit={document.getElementById(divTagNames[i].id).getAttribute('data-limit')}
                        textareaFieldRows={document.getElementById(divTagNames[i].id).getAttribute('data-rows')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-number")) {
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
                        numberFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        numberFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        numberFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        numberFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        numberFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        numberFieldPrepend={document.getElementById(divTagNames[i].id).getAttribute('data-prepend')}
                        numberFieldAppend={document.getElementById(divTagNames[i].id).getAttribute('data-append')}
                        numberFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-range")) {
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
                        rangeFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        rangeFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        rangeFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        rangeFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        rangeFieldPrepend={document.getElementById(divTagNames[i].id).getAttribute('data-prepend')}
                        rangeFieldAppend={document.getElementById(divTagNames[i].id).getAttribute('data-append')}
                        rangeFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )   
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-email")) {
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
                        emailFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        emailFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        emailFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        emailFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        emailFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        emailFieldPrepend={document.getElementById(divTagNames[i].id).getAttribute('data-prepend')}
                        emailFieldAppend={document.getElementById(divTagNames[i].id).getAttribute('data-append')}
                        emailFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-url")) {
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
                        urlFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        urlFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        urlFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        urlFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        urlFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        urlFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-password")) {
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
                        passwordFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        passwordFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        passwordFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        passwordFieldPlaceholder={document.getElementById(divTagNames[i].id).getAttribute('data-placeholder')}
                        passwordFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        passwordFieldPrepend={document.getElementById(divTagNames[i].id).getAttribute('data-prepend')}
                        passwordFieldAppend={document.getElementById(divTagNames[i].id).getAttribute('data-append')}
                        passwordFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-postobject")) {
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
                        postobjectFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        postobjectFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        postobjectFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        postobjectFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        postobjectFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        postobjectFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-pagelink")) {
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
                        pagelinkFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        pagelinkFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        pagelinkFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        pagelinkFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        pageLinkFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        pageLinkFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-user")) {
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
                        userFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        userFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        userFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        userFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        userFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        userFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-taxonomy")) {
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
                        taxonomyFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        taxonomyFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        taxonomyFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        taxonomyFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        taxonomyFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        taxonomyFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )   
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-link")) {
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
                        linkFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        linkFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        linkFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        linkFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        linkFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        linkFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-select")) {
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
                        selectFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        selectFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        selectFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        selectFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        selectFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        selectFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-relational")) {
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
                        relationalFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        relationalFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        relationalFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        relationalFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        relationalFieldTaxos={document.getElementById(divTagNames[i].id).getAttribute('data-taxos')}
                        relationalFieldFilters={document.getElementById(divTagNames[i].id).getAttribute('data-filters')}
                        relationalFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        relationalFieldMaximumPosts={document.getElementById(divTagNames[i].id).getAttribute('data-maximum')}
                        //relationalFieldMinimumPosts={document.getElementById(divTagNames[i].id).getAttribute('data-minimum')}
                        relationalFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-checkbox")) {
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
                        checkboxFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        checkboxFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        checkboxFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        checkboxFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        checkboxFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        checkboxFieldLayout={document.getElementById(divTagNames[i].id).getAttribute('data-layout')}
                        checkboxFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-radiobutton")) {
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
                        radioButtonFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        radioButtonFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        radioButtonFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        radioButtonFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        radioButtonFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        radioButtonFieldLayout={document.getElementById(divTagNames[i].id).getAttribute('data-layout')}
                        radioButtonFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-truefalse")) {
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
                        trueFalseFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        trueFalseFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        trueFalseFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        trueFalseFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        trueFalseFieldMessage={document.getElementById(divTagNames[i].id).getAttribute('data-message')}
                        trueFalseFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-buttongroup")) {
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
                        buttonGroupFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        buttonGroupFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        buttonGroupFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        buttonGroupFieldOptions={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        buttonGroupFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        buttonGroupFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-datepicker")) {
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
                            dateFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            dateFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            dateFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            dateFieldDisplayFormat={document.getElementById(divTagNames[i].id).getAttribute('data-display-format')}
                            dateFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            dateFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-datetimepicker")) {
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
                            dateTimeFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            dateTimeFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            dateTimeFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            dateTimeFieldDisplayDate={document.getElementById(divTagNames[i].id).getAttribute('data-display-format-date')}
                            dateTimeFieldDisplayTime={document.getElementById(divTagNames[i].id).getAttribute('data-display-format-time')}
                            dateTimeFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            dateTimeFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-timepicker")) {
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
                            timeFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            timeFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            timeFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            timeFieldDisplayFormat={document.getElementById(divTagNames[i].id).getAttribute('data-display-format')}
                            timeFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            timeFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-colorpicker")) {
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
                            colorFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            colorFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            colorFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            colorFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            colorFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-wysiwyg")) {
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
                            wysiwygFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            wysiwygFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            wysiwygFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            wysiwygFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            wysiwygFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-message")) {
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
                        <MessageComponent 
                        messageFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        messageFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        messageFieldEscapeHtml={document.getElementById(divTagNames[i].id).getAttribute('data-escapehtml')}
                        messageFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("wp-ultimate-custom-fields-image")) {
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
                            imageFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            imageFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            imageFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

    }
});