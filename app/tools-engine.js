if (!global._babelPolyfill && !window._babelPolyfill) {
    require('babel-polyfill');
}

import React from 'react';
import ReactDOM from 'react-dom';
import AppProvider from './provider'
import Index from './components/index';
//import LocationIndex from './location/locationIndex';
//import SettingsIndex from './settings/settingsIndex';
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
import FileComponent  from './postTypeComponents/contentComponents/fileComponent.js'
import OembedComponent  from './postTypeComponents/contentComponents/oembedComponent.js'
import GalleryComponent  from './postTypeComponents/contentComponents/galleryComponent.js'
import MessageComponent  from './postTypeComponents/layoutComponents/messageComponent.js'
import ModalComponent  from './components/modalComponents/modalComponent.js'
import GroupComponent  from './postTypeComponents/layoutComponents/groupComponent.js'
import RepeaterComponent  from './postTypeComponents/layoutComponents/repeaterComponent.js'
import CloneComponent  from './postTypeComponents/layoutComponents/cloneComponent.js'
import GoogleMapComponent from './postTypeComponents/jqueryComponents/googleMapComponent.js'


document.addEventListener('DOMContentLoaded', function() {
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
                        {/* <LocationIndex /> */}
                        {/* <SettingsIndex /> */}
                    </AppProvider>
                            
                </div>,

                document.getElementById('root')            
        );
    }

    var divTagNames = document.getElementsByTagName("div");
    for(var i=0; i<divTagNames.length; i++) {
        if(divTagNames[i].id.includes("tools-engine-add-group-fields")) {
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
                            groupPostName={document.getElementById(divTagNames[i].id).getAttribute('data-postname')}
                            groupName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-textfield")) {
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
                        textFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-textarea")) {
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
                        textareaFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-number")) {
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
                        numberFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-range")) {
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
                        rangeFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )   
        }

        if(divTagNames[i].id.includes("tools-engine-email")) {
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
                        emailFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-url")) {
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
                        urlFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                       
                </div>,
                
                document.getElementById(divTagNames[i].id) 
            )     
            
        }
        
        if(divTagNames[i].id.includes("tools-engine-password")) {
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
                        passwordFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-postobject")) {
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
                        postobjectFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')} 
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-pagelink")) {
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

        if(divTagNames[i].id.includes("tools-engine-user")) {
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
                        userFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')} 
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-taxonomy")) {
            ReactDOM.render(
                <div className='taxonomy-container'>
                    <ToastContainer
                        // position='top-right'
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
                        taxonomyFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')} 
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )   
        }

        if(divTagNames[i].id.includes("tools-engine-link")) {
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

        if(divTagNames[i].id.includes("tools-engine-select")) {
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
                        selectFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-relationship")) {
            ReactDOM.render(
                <div className='relationship-container'>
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
                        relationalPostValue={document.getElementById(divTagNames[i].id).getAttribute('post-value')}
                        relationalTaxoValue={document.getElementById(divTagNames[i].id).getAttribute('taxo-value')}
                        relationalFilterValue={document.getElementById(divTagNames[i].id).getAttribute('filter-values')}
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

        if(divTagNames[i].id.includes("tools-engine-checkbox")) {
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
                        checkboxFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-radiobutton")) {
            ReactDOM.render(
                <div className='radiobutton-container'>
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
                            radioButtonFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-truefalse")) {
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
                        trueFalseFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-buttongroup")) {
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
                        buttonGroupFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-datepicker")) {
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
                            dateFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-datetimepicker")) {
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
                            dateTimeFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-timepicker")) {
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
                            timeFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-colorpicker")) {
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
                            colorFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-wysiwyg")) {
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
                            // wysiwygFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                            // wysiwygFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                            // wysiwygFieldValue={document.getElementById(divTagNames[i].id).getAttribute('data-value')}
                            // wysiwygFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                            // wysiwygFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                            wysiwygFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-message")) {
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
                        messageFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-group")) {
            ReactDOM.render(
                <div className='group-container'>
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
                        <GroupComponent 
                        field_required={document.getElementById(divTagNames[i].id).getAttribute('field_required')}
                        field_required_alert={document.getElementById(divTagNames[i].id).getAttribute('field_required_alert')}
                        groupFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        groupFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        groupFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        groupFieldFields={document.getElementById(divTagNames[i].id).getAttribute('data-subfields')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-repeater")) {
            ReactDOM.render(
                <div className='repeater-container'>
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
                        <RepeaterComponent 
                        repeatFieldRequired = {document.getElementById(divTagNames[i].id).getAttribute('field-required')}
                        repeatFieldRequiredAlert = {document.getElementById(divTagNames[i].id).getAttribute('field-required-alert')}
                        repeatFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        repeatFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        repeatFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        repeatFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        repeatFieldFields={document.getElementById(divTagNames[i].id).getAttribute('data-subfields')}
                        repeatRowArray={document.getElementById(divTagNames[i].id).getAttribute('data-rowArray')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }
        if(divTagNames[i].id.includes("tools-engine-clone")) {
            ReactDOM.render(
                <div className='clone-container'>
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
                        <CloneComponent 
                        cloneFieldLabel={document.getElementById(divTagNames[i].id).getAttribute('data-label')}
                        cloneFieldInstructions={document.getElementById(divTagNames[i].id).getAttribute('data-instructions')}
                        cloneFieldPageType={document.getElementById(divTagNames[i].id).getAttribute('data-page-type')}
                        cloneFieldFields={document.getElementById(divTagNames[i].id).getAttribute('data-subfields')}
                        cloneFieldName={document.getElementById(divTagNames[i].id).getAttribute('data-name')}
                        cloneFieldDisplay={document.getElementById(divTagNames[i].id).getAttribute('data-display')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-image")) {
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
                            imageFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-gallery-")) {
            ReactDOM.render(
                <div className='gallery-container'>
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
                        <GalleryComponent 
                            galleryFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-file")) {
            ReactDOM.render(
                <div className='file-container'>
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
                        <FileComponent 
                            fileFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-oEmbed")) {
            ReactDOM.render(
                <div className='oembed-container'>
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
                        <OembedComponent 
                            oembedFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }

        if(divTagNames[i].id.includes("tools-engine-googlemap")) {
            ReactDOM.render(
                <div className='googleMap-container'>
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
                        <GoogleMapComponent 
                            googleMapFieldParams={document.getElementById(divTagNames[i].id).getAttribute('data-params')}
                        />
                    </AppProvider>
                            
                </div>,
    
                document.getElementById(divTagNames[i].id) 
            )     
        }
    }
});