import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import Select from 'react-select';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextFieldComponent from '../basicComponents/textFieldComponent.js';
import TextAreaComponent from '../basicComponents/textAreaComponent.js';
import NumberComponent from '../basicComponents/numberComponent.js';
import RangeComponent from '../advancedComponents/rangeComponent.js';
import EmailComponent from '../basicComponents/emailComponent.js';
import UrlComponent from '../relationshipComponents/urlComponent.js';
import PasswordComponent from '../advancedComponents/passwordComponent.js';
import ImageComponent from '../basicComponents/imageComponent.js';
import GalleryComponent from '../basicComponents/galleryComponent.js';
import FileComponent from '../advancedComponents/fileComponent.js';
import WysiwygComponent from '../basicComponents/wysiwygComponent.js';
import OembedComponent from '../advancedComponents/oEmbedComponent.js';
import SelectComponent from '../optionComponents/selectCompoent.js';
import CheckboxComponent from '../optionComponents/checkBoxComponent.js';
import RadioButtonComponent from '../optionComponents/radioButtonComponent.js';
import ButtonGroupComponent from '../optionComponents/buttonGroupComponent.js';
import TrueFalseComponent from '../optionComponents/trueFalseComponent.js';
import LinkComponent from '../relationshipComponents/linkComponent.js';
import PostObjectComponent from '../relationshipComponents/postObjectComponent.js';
//import PageLinkComponent from '../relationalComponents/pageLinkComponent.js';
import RelationshipComponent from '../relationshipComponents/relationshipComponent.js';
import TaxonomyComponent from '../relationshipComponents/taxonomyComponent.js';
import UserComponent from '../relationshipComponents/userComponent.js';
//import GoogleMapComponent from '../jqueryComponents/googleMapComponent.js';
//import DatePickerComponent from '../jqueryComponents/datePickerComponent.js';
import DateTimePickerComponent from '../advancedComponents/dataTimePickerComponent.js';
//import TimePickerComponent from '../jqueryComponents/timePickerComponent.js';
import ColorPickerComponent from '../advancedComponents/colorPicker.js';
import MessageComponent from '../layoutComponents/messageComponent.js';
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
    fontSize: `15px`,
    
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
    fontSize: `15px`,
    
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


export default class RepeaterUnderRepeaterComponent extends Component {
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
            subRepeaterElements: [],
            items: getItems(0),
            selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image","Gallery"]),
            options : [
                {
                    label : "Basic",
                    options : [
                        { label: "textfield", value: "textfield" },
                        { label: "TextArea", value: "TextArea" },
                        { label: "Wysiwyg", value: "Wysiwyg" },
                        { label: "Number", value: "Number" },
                        { label: "Email", value: "Email" },
                        { label: "Image", value: "Image" },
                        { label: "Gallery", value: "Gallery" },
                    ]
                },
                {
                    label : "Advanced",
                    options : [
                        { label: "File", value: "File" },
                        { label: "oEmbed", value: "oEmbed" },
                        { label: "Color Picker", value: "Color Picker" },
                        { label: "DateTime Picker", value: "DateTime Picker" },
                        { label: "Range", value: "Range" },
                        { label: "Password", value: "Password" },   
                    ]
                },
                {
                    label : "Options",
                    options : [
                        { label: "Select", value: "Select" },
                        { label: "Checkbox", value: "Checkbox" },
                        { label: "Button Group", value: "Button Group" },
                        { label: "Radio Button", value: "Radio Button" },
                        { label: "True/False", value: "True/False" },
                    ]
                },
                {
                    label : "Relationship",
                    options : [
                        { label: "Link", value: "Link" },
                        { label: "Post Object", value: "Post Object" },
                        { label: "Url", value: "Url" },
                        { label: "Relationship", value: "Relationship" },
                        { label: "Taxonomy", value: "Taxonomy" },
                        { label: "User", value: "User" },
                    ]
                },
                {
                    label : "Layout",
                    options : [
                        { label: "Message", value: "Message" },
                        { label: "Group", value: "Group" },
                        { label: "Repeater", value: "Repeater" },
                    ]
                },
            ]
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

    async deleteCustomSubFields(repeaterFieldIndex, parentRepeaterName, deletedFieldIndex, fieldName){
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.field_index === repeaterFieldIndex) {
                    fields.sub_fields.map((repeaterField) => {
                        if(repeaterField.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })                    
                }
            }
        )
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName)
            formData.set('group_name', parentRepeaterName);
            formData.set('field_name', fieldName);
            formData.set('type', 'repeater');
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
                        this.context.displayRepeaterComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `password-${this.makeid(5)}` });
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
                    <label className="nopadding" for="repeaterfield"> <i class="fa fa-repeat float-left ml-3 mr-3" aria-hidden="true"></i> <b>Repeater : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterLabel"] : "" }</b></label><br></br>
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
                                            this.deleteCustomSubFields(this.context.displayComponents[this.props.repeaterFieldIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex].repeaterName, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex].repeaterName);
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);                                    
                                        }
                                }
                    ></i>
                   
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterRepeaterIndex, 0, {"field_name": "repeater"}); 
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
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterLabel"]  }
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterLabel"] = event.target.value; 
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
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterName"] }
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {                                                          
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterName"] = event.target.value; 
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
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span>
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
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                        </div>
                    </div>
                    <div className="form-group col-md-12  pl-0">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="repeatersubgroup" className="col-md-4 text-left ml-3 my-auto"><b>Sub Fields</b></label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] == undefined)  {
                                                this.state.subRepeaterElements.push(value.value);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] = this.state.subRepeaterElements;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                console.log("Display Components", this.context.displayComponents);
                                            }
                                            else {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].push(value.value)
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                console.log("Display Components", this.context.displayComponents);
                                            }
                                            for(var i = 0; i < this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length; i++) {
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "textfield") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`}
                                                }
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "TextArea") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`}
                                                }
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Number") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`}
                                                }
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Wysiwyg") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Select") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Button Group") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Radio Button") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Checkbox") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "True/False") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`}
                                                }                                     
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Image") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Gallery") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "File") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Email") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "oEmbed") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Color Picker") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`}
                                                }
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "DateTime Picker") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`}
                                                }   
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Range") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Password") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`}
                                                }                                                      
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Link") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`}
                                                }
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Post Object") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Url") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Relationship") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Taxonomy") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`}
                                                } 
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "User") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`}
                                                }  
                                                if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] === "Message") {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`}
                                                }  
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>
                            <br></br>
                            
                                { (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"] !== undefined) && 
                                    (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].length > 0) ?                                                     
                                        <DragDropContext onDragEnd={this.onDragEnd}>
                                            <div className="col-md-12 nopadding d-flex">
                                                <div className="col-md-12 nopadding">
                                                    <Droppable droppableId="repeaterdroppable">
                                                        {(provided, snapshot) => (
                                                            <div
                                                                className="col-md-12 w-100 h-100"
                                                                ref={provided.innerRef}
                                                                style={getListStyle1(snapshot.isDraggingOver)}>
                                                                   
                                                                    {this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterRepeaterIndex]["repeaterSubFields"].map((subRepeaterElement, index) => {
                                                                    return(
                                                                    <Draggable
                                                                        key={subRepeaterElement.field_index}
                                                                        draggableId={subRepeaterElement.field_index}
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
                                                                                {(subRepeaterElement.field_name === "textfield") ? <TextFieldComponent repeaterRepeaterTextFieldIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "textarea") ? <TextAreaComponent repeaterRepeaterTextAreaIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "number") ? <NumberComponent repeaterRepeaterNumberIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "range") ? <RangeComponent repeaterRepeaterRangeIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> :
                                                                                (subRepeaterElement.field_name === "email") ? <EmailComponent repeaterRepeaterEmailIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> :
                                                                                (subRepeaterElement.field_name === "url") ? <UrlComponent repeaterRepeaterUrlIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> :
                                                                                (subRepeaterElement.field_name === "password") ? <PasswordComponent repeaterRepeaterPasswordIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "image") ? <ImageComponent repeaterRepeaterImageIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "gallery") ? <GalleryComponent repeaterRepeaterGalleryIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> :
                                                                                (subRepeaterElement.field_name === "file") ? <FileComponent repeaterRepeaterFileIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "wysiwyg") ? <WysiwygComponent repeaterRepeaterWysiwygIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "oEmbed") ? <OembedComponent repeaterRepeateroEmbedIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "select") ? <SelectComponent repeaterRepeaterSelectIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "checkbox") ? <CheckboxComponent repeaterRepeaterCheckboxIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "radiobutton") ? <RadioButtonComponent repeaterRepeaterRadioButtonIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "buttongroup") ? <ButtonGroupComponent repeaterRepeaterButtonGroupIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "truefalse") ? <TrueFalseComponent repeaterRepeaterTrueFalseIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> :
                                                                                (subRepeaterElement.field_name === "link") ? <LinkComponent repeaterRepeaterLinkIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "postobject") ? <PostObjectComponent repeaterRepeaterPostObjectIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index}/> : 
                                                                                (subRepeaterElement.field_name === "relationship") ? <RelationshipComponent repeaterRepeaterRelationshipIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "taxonomy") ? <TaxonomyComponent repeaterRepeaterTaxonomyIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "user") ? <UserComponent repeaterRepeaterUserIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex} /> : 
                                                                                (subRepeaterElement.field_name === "googlemap") ? <GoogleMapComponent googleMapIndex={index}/> :
                                                                                (subRepeaterElement.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index}/> : 
                                                                                (subRepeaterElement.field_name === "datetimepicker") ? <DateTimePickerComponent repeaterRepeaterDateTimePickerIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> :
                                                                                (subRepeaterElement.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index}/> :
                                                                                (subRepeaterElement.field_name === "colorpicker") ? <ColorPickerComponent repeaterRepeaterColorPickerIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "message") ? <MessageComponent repeaterRepeaterMessageIndex={index} repeaterFieldIndex={this.props.repeaterFieldIndex} repeaterRepeaterIndex={this.props.repeaterRepeaterIndex}/> : 
                                                                                (subRepeaterElement.field_name === "accordion") ? <AccordionComponent accordionIndex={index}/> :
                                                                                (subRepeaterElement.field_name === "tab") ? <TabComponent tabIndex={index}/> : 
                                                                                (subRepeaterElement.field_name === "repeater") ? <RepeaterComponent repeaterFieldIndex={index}/> : 
                                                                                "" }

                                                                            </div>
                                                                        )}
                                                                    </Draggable>
                                                                    
                                                                    ) } ) } 
                                                                {provided.placeholder}
                                                            </div>
                                                        )}
                                                    </Droppable> 
                                                </div>
                                            </div>                                           
                                        </DragDropContext> 
                                : "" }                
                            <br></br>
                        </div>           
                        
                    </div>        
                               
                : "" } 
            </div>
        );
    }
}