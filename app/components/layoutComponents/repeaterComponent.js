import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextFieldComponent from '../../repeaterComponents/basicComponents/textComponent.js';
import TextAreaComponent from '../../repeaterComponents/basicComponents/textAreaComponent.js';
import NumberComponent from '../../repeaterComponents/basicComponents/numberComponent.js';
import RangeComponent from '../../repeaterComponents/advancedComponents/rangeComponent.js';
import EmailComponent from '../../repeaterComponents/basicComponents/emailComponent.js';
import UrlComponent from '../../repeaterComponents/relationshipComponents/urlComponent.js';
import PasswordComponent from '../../repeaterComponents/advancedComponents/passwordComponent.js';
import ImageComponent from '../../repeaterComponents/basicComponents/imageComponent.js';
import GalleryComponent from '../../repeaterComponents/basicComponents/galleryComponent.js';
import FileComponent from '../../repeaterComponents/advancedComponents/fileComponent.js';
import WysiwygComponent from '../../repeaterComponents/basicComponents/wysiwygComponent.js';
import OembedComponent from '../../repeaterComponents/advancedComponents/oEmbedComponent.js';
import SelectComponent from '../../repeaterComponents/optionComponents/selectCompoent.js';
import CheckboxComponent from '../../repeaterComponents/optionComponents/checkBoxComponent.js';
import RadioButtonComponent from '../../repeaterComponents/optionComponents/radioButtonComponent.js';
import ButtonGroupComponent from '../../repeaterComponents/optionComponents/buttonGroupComponent.js';
import TrueFalseComponent from '../../repeaterComponents/optionComponents/trueFalseComponent.js';
import LinkComponent from '../../repeaterComponents/relationshipComponents/linkComponent.js';
import PostObjectComponent from '../../repeaterComponents/relationshipComponents/postObjectComponent.js';
//import PageLinkComponent from '../relationalComponents/pageLinkComponent.js';
import RelationshipComponent from '../../repeaterComponents/relationshipComponents/relationshipComponent.js';
import TaxonomyComponent from '../../repeaterComponents/relationshipComponents/taxonomyComponent.js';
import UserComponent from '../../repeaterComponents/relationshipComponents/userComponent.js';
//import GoogleMapComponent from '../jqueryComponents/googleMapComponent.js';
//import DatePickerComponent from '../jqueryComponents/datePickerComponent.js';
import DateTimePickerComponent from '../../repeaterComponents/advancedComponents/dataTimePickerComponent.js';
//import TimePickerComponent from '../jqueryComponents/timePickerComponent.js';
import ColorPickerComponent from '../../repeaterComponents/advancedComponents/colorPicker.js';
import MessageComponent from '../../repeaterComponents/layoutComponents/messageComponent';
//import RepeaterComponent from '../../repeaterComponents/layoutComponents/repeaterComponent.js';
//import AccordionComponent from '../layoutComponents/accordionComponent.js';
//import TabComponent from '../layoutComponents/tabComponent.js';
// import GroupComponent from './layoutComponents/groupComponent.js';
// import LocationIndex from '../location/locationIndex.js';
// import SettingsIndex from '../settings/settingsIndex.js';

const getItems = (count, offset = 0) =>
    Array.from({ length: count.length }, (v, k) => k).map(k => ({
        id: `item-${k + offset}`,
        content: count[k]
    }));

// a little function to help us with reordering the result
const reorder = (list, startIndex, endIndex) => {
    const result = Array.from(list);
    const [removed] = result.splice(startIndex, 1);
    result.splice(endIndex, 0, removed);

    return result;
};

/**
 * Moves an item from one list to another list.
 */
const move = (source, destination, droppableSource, droppableDestination) => {
    console.log("Source", source);
    console.log("Destination", destination);
    console.log("Droppable Source", droppableSource);
    console.log("Droppable Destination", droppableDestination);
    const sourceClone = Array.from(source);
    const destClone = Array.from(destination);
    const [removed] = sourceClone.splice(droppableSource.index, 1);
    // const [removed] = sourceClone;
    destClone.splice(droppableDestination.index, 0, removed);

    const result = {};
    result[droppableSource.droppableId] = sourceClone;
    result[droppableDestination.droppableId] = destClone;

    return result;
};

const grid = 8;

// const getItemStyle = (isDragging, draggableStyle) => ({
//     // some basic styles to make the items look a bit nicer
//     userSelect: 'none',
//     padding: grid * 2,
//     margin: `0 0 ${grid}px 0`,

//     // change background colour if dragging
//     background: isDragging ? '#ffffff' : '#ffffff',

//     // styles we need to apply on draggables
//     ...draggableStyle
// });

const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: 'none',
    padding: `8px`,
    margin: `0 0 ${grid}px 0`,
    fontSize: `13px`,
    
    // change background colour if dragging
    background: isDragging ? '#00a699' : '#cce2e0',

    // styles we need to apply on draggables
    ...draggableStyle
});

const getItemStyle1 = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: 'none',
    padding: `7px`,
    margin: `0 0 ${grid}px 0`,
    fontSize: `13px`,
    
    // change background colour if dragging
    background: isDragging ? '#00a699' : '#cce2e0',

    // styles we need to apply on draggables
    ...draggableStyle
});

const getListStyle = isDraggingOver => ({
    background: isDraggingOver ? 'lightblue' : 'white',
    padding: grid,
    width: 130,
    
});

const getListStyle1 = isDraggingOver => ({
    background: isDraggingOver ? 'lightblue' : 'ghostwhite',
    // background: isDraggingOver ? 'lightblue' : 'ghostwhite',
    padding: grid,
    //width: 175,
    
});


export default class RepeaterComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRepeaterComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
            showBasicFields: true,
            showAdvancedFields: false,
            showChoiceFields: false,
            showRelationalFields: false,
            showJqueryFields: false,
            showLayoutFields: false,
            items: getItems(0),
            selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image","Gallery"]),
        }
    }

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === deletedFieldIndex) {
                    this.state.deletedCustomFieldStatus = true;
                    this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                }
            }
        )
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_field');
            formData.set('group_name', this.context.addNewFieldGroupName);
            formData.set('field_name', fieldName);
            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                console.log("Delete Field Response", response);
            }        
            catch(e) {
                console.log("Exception", e);
            }
        }

    }
    onDragEnd = result => {
        const { source, destination, draggableId } = result;
        console.log("Result", result);
        console.log("Source Droppable Id", source.droppableId);
        console.log("Destination Droppable Id", destination.droppableId);

                  

        // dropped outside the list
        if (!destination) {
            return;
        }

        if ((source.droppableId === destination.droppableId) && (JSON.stringify(source) != JSON.stringify(destination))) {
            if(destination.droppableId === 'repeaterdroppable'){
                this.context.displayRepeaterComponents = reorder(
                    // this.getList(source.droppableId),
                    this.context.displayRepeaterComponents,
                    source.index,
                    destination.index
                );
                this.context.setDisplayRepeaterComponents( this.context.displayRepeaterComponents);
                
                // let state = { items };
    
                // if (source.droppableId === 'droppable2') {
                //     state = { items: items };
                // }
                // this.setState(state);
            }       
        } else {
            if(destination.droppableId === 'repeaterdroppable') {
                // const result = move(
                //     this.getList(source.droppableId),
                //     this.getList(destination.droppableId),
                //     source,
                //     destination
                // );

                if(this.context.displayRepeaterComponents.length == 0) {

                    if(result.draggableId === "Text") {
                        this.context.displayRepeaterComponents.push({"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);          
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayRepeaterComponents.push({"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayRepeaterComponents.push({"field_name": "number", "field_index": `number-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);  
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayRepeaterComponents.push({"field_name": "range", "field_index": `range-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayRepeaterComponents.push({"field_name": "email", "field_index": `email-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayRepeaterComponents.push({"field_name": "url", "field_index": `url-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);  
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayRepeaterComponents.push({"field_name": "password", "field_index": `password-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayRepeaterComponents.push({"field_name": "image", "field_index": `image-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayRepeaterComponents.push({"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "File") {
                        this.context.displayRepeaterComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayRepeaterComponents.push({"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayRepeaterComponents.push({"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayRepeaterComponents.push({"field_name": "select", "field_index": `select-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayRepeaterComponents.push({"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayRepeaterComponents.push({"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayRepeaterComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayRepeaterComponents.push({"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayRepeaterComponents.push({"field_name": "link", "field_index": `link-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayRepeaterComponents.push({"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayRepeaterComponents.push({"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayRepeaterComponents.push({"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayRepeaterComponents.push({"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "User") {
                        this.context.displayRepeaterComponents.push({"field_name": "user", "field_index": `user-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayRepeaterComponents.push({"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayRepeaterComponents.push({"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "DateTime Picker") {
                        this.context.displayRepeaterComponents.push({"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayRepeaterComponents.push({"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayRepeaterComponents.push({"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayRepeaterComponents.push({"field_name": "message", "field_index": `message-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayRepeaterComponents.push({"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayRepeaterComponents.push({"field_name": "tab", "field_index": `tab-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayRepeaterComponents.push({"field_name": "group", "field_index": `group-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayRepeaterComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                }

                else {

                    if(result.draggableId === "Text") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);           
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "number", "field_index": `number-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "range", "field_index": `range-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "email", "field_index": `email-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);  
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "url", "field_index": `url-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `url-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);  
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "image", "field_index": `image-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "File") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "file", "field_index": `file-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "select", "field_index": `select-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "link", "field_index": `link-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "User") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "user", "field_index": `user-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "DateTime Picker") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "message", "field_index": `message-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "group", "field_index": `group-${this.makeid(5)}` });
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents);
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayRepeaterComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`});
                        this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents); 
                        console.log("Context Display Repeater Components", this.context.displayRepeaterComponents); 
                    }
                    
                }
                console.log("Selected", this.state.selected, draggableId);
                    
                    
                    this.setState({
                        items: result.droppable,
                        // selected: result.droppable2
                        selected: this.state.selected,
                        // selected1: this.state.selected1
                    });

                }

                }            
        };

    render() {
        return(            
            <div className="row border rounded mx-auto my-auto nopadding" id="repeater">            
                <div className="col-md-10 float-left nopadding"
                        style={{cursor: "pointer"}}
                        onClick={(event)=>{ 
                            if(this.state.showSmartView) {
                                this.setState({showSmartView: false});
                                this.setState({showAdvancedView: false});
                            }
                            else {
                                this.setState({showSmartView: true});                                
                            }
                        }
                    }
                >        
                    <label className="nopadding" for="repeaterfield"> <i class="fa fa-repeat float-left ml-3 mr-3" aria-hidden="true"></i> <b>Repeater : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] : "" }</b></label><br></br>
                </div>
                
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                    <i class="fa fa-caret-down px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.setState({showSmartView: true});
                                            }
                                }
                    ></i> :
                    (this.state.showSmartView) ?
                    <i class="fa fa-caret-up px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.setState({showSmartView: false, showAdvancedView: false});
                                            }
                                }
                    ></i>
                    : "" }
            
                    <i className="fa fa-times-circle px-2" 
                        style={{cursor: "pointer"}} 
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.deleteCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex].repeaterName);
                                            this.context.displayComponents.splice(this.props.repeaterFieldIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);                                    
                                        }
                                }
                    ></i>
                   
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.repeaterFieldIndex, 0, {"field_name": "repeater"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div> 
                               
                <br></br>
                
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="repeaterfieldlabel"><b>Field Label</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="repeaterfieldlabel" 
                                name="repeaterlabel"
                                placeholder="Field Label"
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"]  }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="repeaterfieldname"><b>Field Name</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="repeaterfieldname" 
                                name="repeatername"
                                placeholder="Field Name"                           
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] }
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {                                                          
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="repeaterrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="repeaterrequired" 
                                name="repeaterrequired" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>------------------Advanced </span>
                            {(!this.state.showAdvancedView) ?
                                <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                            : (this.state.showAdvancedView) ?
                                <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                            : ""}
                        <span>--------------------</span>
                    </div> 
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="repeaterinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="repeaterinstructions" 
                                    name="repeaterinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                        </div>
                    </div>
                    <div className="row nopadding">
                        <h2>Repeater</h2>
                        <DragDropContext onDragEnd={this.onDragEnd}>
                            <div className="col-md-12 nopadding">
                                <ul className="nav nav-pills mt-2">
                                    <li class="nav-item ml-2">
                                        <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image", "Gallery"]) }); }}>Basic</a>
                                    </li>
                                    <li class="nav-item">
                                        {/* <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker"]), selected1: getItems(["DateTime Picker", "Range", "Password"]) }); }}>Advanced</a> */}
                                        <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["File", "oEmbed", "Color Picker", "DateTime Picker", "Range", "Password"]) }); }}>Advanced</a>
                                    </li>
                                    <li class="nav-item">
                                        <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"]) }); }} >Options</a>
                                    </li>
                                    <li class="nav-item">
                                        <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"]) }); }}>Relationship</a>
                                    </li>
                                    <li class="nav-item">
                                        {/* <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion"]), selected1: getItems(["Group", "Tab"]) }); }}>Layout</a> */}
                                        <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message"]) }); }}>Layout</a>
                                    </li>
                                </ul>
                            </div>
                            <div className="col-md-12 nopadding d-flex">
                                <div className="col-md-3 nopadding">
                                    <Droppable droppableId="repeaterdroppable1">
                                        {(provided, snapshot) => (
                                            <div                                                        
                                                ref={provided.innerRef}
                                                style={getListStyle(snapshot.isDraggingOver)}>
                                                {this.state.selected.map((item, index) => (
                                                    <Draggable
                                                        key={item.content}
                                                        draggableId={item.content}
                                                        index={index}>
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                style={getItemStyle(
                                                                    snapshot.isDragging,
                                                                    provided.draggableProps.style
                                                                )}>
                                                                {(item.content === "Text") ? <svg className="float-left mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                {(item.content === "TextArea") ? <i className="fa fa-bars float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Range") ? <i className="fa fa-tasks float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Email") ? <i className="fa fa-envelope float-left mr-2 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Url") ? <i className="fa fa-globe float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Image") ? <i className="fa fa-picture-o float-left mr-2 mt-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "File") ? <i className="fa fa-file float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Select") ? <i className="fa fa-check float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Button Group") ? <i className="fa fa-square-o float-left mr-2 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "True/False") ? <i className="fa fa-check-circle float-left mr-2 mt-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Link") ? <svg className="float-left mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                {(item.content === "Post Object") ? <i className="fa fa-modx float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Page Link") ? <i className="fa fa-link float-left mr-2 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left mt-1 mr-2" aria-hidden="true"></i> :""}
                                                                {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "User") ? <i className="fa fa-user-circle float-left mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Google Map") ? <svg className="float-left mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 mr-2" aria-hidden="true"></i> :""}
                                                                {(item.content === "DateTime Picker") ? <i className="fa fa-clock-o float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left mt-1 mr-2" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Message") ? <i className="fa fa-commenting float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Tab") ? <i className="fa fa-window-restore float-left mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                {/* {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}  */}
                                                                {(item.content === "Repeater") ? <i className="fa fa-repeat float-left mr-2 p-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Gallery") ? <i className="fa fa-camera float-left mr-2 mt-1" aria-hidden="true"></i> :""}  
                                                                {item.content}
                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            
                                <div className="col-md-9 pr-0">
                                    <Droppable droppableId="repeaterdroppable">
                                        {(provided, snapshot) => (
                                            <div
                                                className="col-md-12 w-100 h-100"
                                                ref={provided.innerRef}
                                                style={getListStyle1(snapshot.isDraggingOver)}>
                                                {this.context.displayRepeaterComponents.map((component, index) => (
                                                    <Draggable
                                                        key={component.field_index}
                                                        draggableId={component.field_index}
                                                        index={index}>
                                                        {(provided, snapshot) => (
                                                            <div
                                                                ref={provided.innerRef}
                                                                {...provided.draggableProps}
                                                                {...provided.dragHandleProps}
                                                                style={getItemStyle1(
                                                                    snapshot.isDragging,
                                                                    provided.draggableProps.style
                                                                )}>
                                                                {(component.field_name === "textfield") ? <TextFieldComponent textFieldIndex={index}/> : 
                                                                (component.field_name === "textarea") ? <TextAreaComponent textAreaIndex={index}/> : 
                                                                (component.field_name === "number") ? <NumberComponent numberIndex={index} /> : 
                                                                (component.field_name === "range") ? <RangeComponent rangeIndex={index} /> :
                                                                (component.field_name === "email") ? <EmailComponent emailIndex={index} /> :
                                                                (component.field_name === "url") ? <UrlComponent urlIndex={index} /> :
                                                                (component.field_name === "password") ? <PasswordComponent passwordIndex={index} /> : 
                                                                (component.field_name === "image") ? <ImageComponent imageIndex={index}/> : 
                                                                (component.field_name === "gallery") ? <GalleryComponent galleryIndex={index} /> :
                                                                (component.field_name === "file") ? <FileComponent fileIndex={index}/> : 
                                                                (component.field_name === "wysiwyg") ? <WysiwygComponent wysiwygIndex={index}/> : 
                                                                (component.field_name === "oEmbed") ? <OembedComponent oEmbedIndex={index}/> : 
                                                                (component.field_name === "select") ? <SelectComponent selectIndex={index}/> : 
                                                                (component.field_name === "checkbox") ? <CheckboxComponent checkboxIndex={index}/> : 
                                                                (component.field_name === "radiobutton") ? <RadioButtonComponent radioButtonIndex={index}/> : 
                                                                (component.field_name === "buttongroup") ? <ButtonGroupComponent buttonGroupIndex={index}/> : 
                                                                (component.field_name === "truefalse") ? <TrueFalseComponent trueFalseIndex={index}/> :
                                                                (component.field_name === "link") ? <LinkComponent linkIndex={index}/> : 
                                                                (component.field_name === "postobject") ? <PostObjectComponent postObjectIndex={index}/> : 
                                                                (component.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index}/> : 
                                                                (component.field_name === "relationship") ? <RelationshipComponent relationshipIndex={index}/> : 
                                                                (component.field_name === "taxonomy") ? <TaxonomyComponent taxonomyIndex={index}/> : 
                                                                (component.field_name === "user") ? <UserComponent userIndex={index}/> : 
                                                                (component.field_name === "googlemap") ? <GoogleMapComponent googleMapIndex={index}/> :
                                                                (component.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index}/> : 
                                                                (component.field_name === "datetimepicker") ? <DateTimePickerComponent dateTimePickerIndex={index}/> :
                                                                (component.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index}/> :
                                                                (component.field_name === "colorpicker") ? <ColorPickerComponent colorPickerIndex={index}/> : 
                                                                (component.field_name === "message") ? <MessageComponent messageIndex={index}/> : 
                                                                (component.field_name === "accordion") ? <AccordionComponent accordionIndex={index}/> :
                                                                (component.field_name === "tab") ? <TabComponent tabIndex={index}/> : 
                                                                (component.field_name === "repeater") ? <RepeaterComponent repeaterFieldIndex={index}/> : 
                                                                //(component.field_name === "group") ? <GroupComponent groupFieldIndex={index}/> : 
                                                                "" }

                                                            </div>
                                                        )}
                                                    </Draggable>
                                                ))}
                                                {provided.placeholder}
                                            </div>
                                        )}
                                    </Droppable>
                                </div>
                            </div>
                        </DragDropContext>
                    </div>        
                </div>
                : "" }                
            </div>
        );
    }
}