import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import Index from '../index.js';
import axios from 'axios';
import Select from 'react-select';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextFieldComponent from '../basicComponents/textFieldComponent.js';
import SelectComponent from '../choiceComponents/selectComponent.js';
import ButtonGroupComponent from '../choiceComponents/buttonGroupComponent.js';
import CheckboxComponent from '../choiceComponents/checkboxComponent.js';
import RadioButtonComponent from '../choiceComponents/radioButtonComponent.js';
import TrueFalseComponent from '../choiceComponents/trueFalseComponent.js';
// import TextFieldComponent from '../../groupComponents/basicComponents/textComponent.js';
import TextAreaComponent from '../basicComponents/textAreaComponent.js';
import NumberComponent from '../basicComponents/numberComponent.js';
import RangeComponent from '../basicComponents/rangeComponent.js';
import EmailComponent from '../basicComponents/emailComponent.js';
import UrlComponent from '../basicComponents/urlComponent.js';
import PasswordComponent from '../basicComponents/passwordComponent.js';
import ImageComponent from '../contentComponents/imageComponent.js';
import GalleryComponent from '../contentComponents/galleryComponent.js';
import FileComponent from '../contentComponents/fileComponent.js';
import WysiwygComponent from '../contentComponents/wysiwygComponent.js';
import OembedComponent from '../contentComponents/oEmbedComponent.js';
import LinkComponent from '../relationalComponents/linkComponent.js';
import PostObjectComponent from '../relationalComponents/postObjectComponent.js';
import RelationshipComponent from '../relationalComponents/relationshipComponent.js';
import TaxonomyComponent from '../relationalComponents/taxonomyComponent.js';
import UserComponent from '../relationalComponents/userComponent.js';
//import SelectComponent from '../../groupComponents/optionComponents/selectCompoent.js';
//import CheckboxComponent from '../../groupComponents/optionComponents/checkBoxComponent.js';
//import RadioButtonComponent from '../../groupComponents/optionComponents/radioButtonComponent.js';
//import ButtonGroupComponent from '../../groupComponents/optionComponents/buttonGroupComponent.js';
//import TrueFalseComponent from '../../groupComponents/optionComponents/trueFalseComponent.js';
//import LinkComponent from '../../groupComponents/relationshipComponents/linkComponent.js';
//import PostObjectComponent from '../../groupComponents/relationshipComponents/postObjectComponent.js';
//import PageLinkComponent from '../relationalComponents/pageLinkComponent.js';
//import RelationshipComponent from '../../groupComponents/relationshipComponents/relationshipComponent.js';
//import TaxonomyComponent from '../../groupComponents/relationshipComponents/taxonomyComponent.js';
//import UserComponent from '../../groupComponents/relationshipComponents/userComponent.js';
import GoogleMapComponent from '../jqueryComponents/googleMapComponent.js';
//import DatePickerComponent from '../jqueryComponents/datePickerComponent.js';
import DateTimePickerComponent from '../jqueryComponents/dateTimePickerComponent.js';
//import TimePickerComponent from '../jqueryComponents/timePickerComponent.js';
import ColorPickerComponent from '../jqueryComponents/colorPickerComponent.js';
import MessageComponent from '../layoutComponents/messageComponent.js';
import RepeaterComponent from '../layoutComponents/repeaterComponent.js';
//import AccordionComponent from '../layoutComponents/accordionComponent.js';
//import TabComponent from '../layoutComponents/tabComponent.js';
import GroupUnderGroupComponent from '../layoutComponents/groupComponent.js';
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


export default class GroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showGroupComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSubField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
            showBasicFields: true,
            showAdvancedFields: false,
            showChoiceFields: false,
            showRelationalFields: false,
            showJqueryFields: false,
            showLayoutFields: false,
            subGroupElements: [],
            items: getItems(0),
            selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image","Gallery"]),
            options : [
                {
                    label : "Basic",
                    options : [
                        { label: "Textfield", value: "textfield" },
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
                        { label: "Google Map", value: "Google Map" },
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

    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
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
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                formData.set('field_type','group');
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
            if(destination.droppableId === 'groupdroppable'){
                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] = reorder(
                    // this.getList(source.droppableId),
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"],
                    source.index,
                    destination.index
                );
                // this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                // this.context.setDisplayGroupComponents(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"]);
                this.context.setDisplayComponents(this.context.displayComponents);
                // let state = { items };
    
                // if (source.droppableId === 'droppable2') {
                //     state = { items: items };
                // }
                // this.setState(state);
            }       
        } else {
            if(destination.droppableId === 'groupdroppable') {
                // const result = move(
                //     this.getList(source.droppableId),
                //     this.getList(destination.droppableId),
                //     source,
                //     destination
                // );
                if(this.context.displayGroupComponents.length == 0) {

                    if(result.draggableId === "Text") {
                        this.context.displayGroupComponents.push({"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents);          
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayGroupComponents.push({"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayGroupComponents.push({"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);  
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayGroupComponents.push({"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayGroupComponents.push({"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayGroupComponents.push({"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);  
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayGroupComponents.push({"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayGroupComponents.push({"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayGroupComponents.push({"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "File") {
                        this.context.displayGroupComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayGroupComponents.push({"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayGroupComponents.push({"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayGroupComponents.push({"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayGroupComponents.push({"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayGroupComponents.push({"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayGroupComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayGroupComponents.push({"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayGroupComponents.push({"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayGroupComponents.push({"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayGroupComponents.push({"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayGroupComponents.push({"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayGroupComponents.push({"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "User") {
                        this.context.displayGroupComponents.push({"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayGroupComponents.push({"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayGroupComponents.push({"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "DateTime Picker") {
                        this.context.displayGroupComponents.push({"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayGroupComponents.push({"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayGroupComponents.push({"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayGroupComponents.push({"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayGroupComponents.push({"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayGroupComponents.push({"field_name": "tab", "field_index": `tab-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayGroupComponents.push({"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayGroupComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                }

                else {

                    if(result.draggableId === "Text") {
                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(destination.index, 0, {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents);           
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(destination.index, 0, {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);  
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Group Components", this.context.displayGroupComponents); 
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);  
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "File") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "User") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "DateTime Picker") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayGroupComponents.splice(destination.index, 0, {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                        console.log("Context Display Group Components", this.context.displayGroupComponents);
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayGroupComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                        console.log("Context Display Components", this.context.displayGroupComponents); 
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
            (this.props.groupGroupIndex === undefined && this.props.groupRepeaterIndex === undefined)
            ?
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <b><label className="nopadding" for="group"><i className="fa fa-users float-left ml-3 mr-3" aria-hidden="true"></i> Group: {(this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] : ""}</label></b><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"   
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.deleteCustomFields(this.context.displayComponents[this.props.groupFieldIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex].groupName);
                                                this.context.displayComponents.splice(this.props.groupFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showGroupComponentFields) ? 
                                                this.setState({showGroupComponentFields: false}) : 
                                                this.setState({showGroupComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    { !(this.context.displayComponents[this.props.groupFieldIndex]["fromModal"]) 
                    ? 
                    <i className="fa fa-clone px-2" 
                    style={{cursor: "pointer"}}
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.groupFieldIndex, 0, {"field_name": "group"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                            console.log('group',this.context.displayComponents);
                                        }
                            }
                    ></i>
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="group" 
                    name="group" 
                    style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGroupComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="grouplabel" 
                                name="grouplabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"]} 
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="groupname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="groupname" 
                                placeholder="Field Name"
                                name="groupname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouprequired">Mandatory</label>
                            <input 
                                className="form-control mt-1" 
                                type="checkbox" 
                                id="grouprequired" 
                                name="grouprequired"
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="groupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="groupinstructions" 
                                    name="groupinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                        </div> 
                        <div className="form-group col-md-12  pl-0">
                            { (this.context.displayComponents[this.props.groupFieldIndex]["fromModal"] === true) 
                            ? 
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Google Map") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>
                            :
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] === "Google Map") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>}
                            <br></br>
                            
                                { (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined) && 
                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ? 
                                                     
                                        <DragDropContext onDragEnd={this.onDragEnd}>
                                            <div className="col-md-12 nopadding d-flex">
                                                <div className="col-md-12 nopadding">
                                                    <Droppable droppableId="groupdroppable">
                                                        {(provided, snapshot) => (
                                                            <div
                                                                className="col-md-12 w-100 h-100"
                                                                ref={provided.innerRef}
                                                                style={getListStyle1(snapshot.isDraggingOver)}>
                                                                   
                                                                    {this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].map((subGroupElement, index) => {
                                                                    return(
                                                                    <Draggable
                                                                        key={subGroupElement.field_index}
                                                                        draggableId={subGroupElement.field_index}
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
                                                                                {(subGroupElement.field_name === "textfield") ? <TextFieldComponent groupTextFieldIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "textarea") ? <TextAreaComponent groupTextAreaIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "number") ? <NumberComponent groupNumberIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "range") ? <RangeComponent groupRangeIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "email") ? <EmailComponent groupEmailIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "url") ? <UrlComponent groupUrlIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "password") ? <PasswordComponent groupPasswordIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "image") ? <ImageComponent groupImageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "gallery") ? <GalleryComponent groupGalleryIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "file") ? <FileComponent groupFileIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "wysiwyg") ? <WysiwygComponent groupWysiwygIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "oEmbed") ? <OembedComponent groupoEmbedIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "select") ? <SelectComponent groupSelectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "checkbox") ? <CheckboxComponent groupCheckboxIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "radiobutton") ? <RadioButtonComponent groupRadioButtonIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "buttongroup") ? <ButtonGroupComponent groupButtonGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "truefalse") ? <TrueFalseComponent groupTrueFalseIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "link") ? <LinkComponent groupLinkIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "postobject") ? <PostObjectComponent groupPostObjectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "relationship") ? <RelationshipComponent groupRelationshipIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "taxonomy") ? <TaxonomyComponent groupTaxonomyIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "user") ? <UserComponent groupUserIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "googlemap") ? <GoogleMapComponent groupgoogleMapIndex={index} groupFieldIndex={this.props.groupFieldIndex}  pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "datetimepicker") ? <DateTimePickerComponent groupDateTimePickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "colorpicker") ? <ColorPickerComponent groupColorPickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "message") ? <MessageComponent groupMessageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "accordion") ? <AccordionComponent accordionIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "tab") ? <TabComponent tabIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "repeater") ? <RepeaterComponent groupRepeaterIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "group") ? <GroupUnderGroupComponent groupGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :  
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
                    
                </div>
                               
                : "" } 
            </div>
            : 
            (this.props.groupGroupIndex != undefined)
            ?
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <b><label className="nopadding" for="group"><i className="fa fa-users float-left ml-3 mr-3" aria-hidden="true"></i> Group: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupLabel"] : ""}</label></b><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"   
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.deleteCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex].groupName);
                                                this.context.displayComponents.splice(this.props.groupFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showGroupComponentFields) ? 
                                                this.setState({showGroupComponentFields: false}) : 
                                                this.setState({showGroupComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    { !(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["fromModal"]) 
                    ? 
                    <i className="fa fa-clone px-2" 
                    style={{cursor: "pointer"}}
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.groupFieldIndex, 0, {"field_name": "group"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                    ></i>
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="group" 
                    name="group" 
                    style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGroupComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="grouplabel" 
                                name="grouplabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupLabel"]} 
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="groupname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="groupname" 
                                placeholder="Field Name"
                                name="groupname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouprequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="grouprequired" 
                                name="grouprequired"
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="groupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="groupinstructions" 
                                    name="groupinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                        </div> 
                        <div className="form-group col-md-12  pl-0">
                            { (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["fromModal"] === true) 
                            ? 
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>
                            :
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] === "Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"][i] = {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>}
                            <br></br>
                            
                                { (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"] !== undefined) && 
                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].length > 0) ? 
                                                     
                                        <DragDropContext onDragEnd={this.onDragEnd}>
                                            <div className="col-md-12 nopadding d-flex">
                                                <div className="col-md-12 nopadding">
                                                    <Droppable droppableId="groupdroppable">
                                                        {(provided, snapshot) => (
                                                            <div
                                                                className="col-md-12 w-100 h-100"
                                                                ref={provided.innerRef}
                                                                style={getListStyle1(snapshot.isDraggingOver)}>
                                                                   
                                                                    {this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupGroupIndex]["groupSubGroups"].map((subGroupElement, index) => {
                                                                    return(
                                                                    <Draggable
                                                                        key={subGroupElement.field_index}
                                                                        draggableId={subGroupElement.field_index}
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
                                                                                {(subGroupElement.field_name === "textfield") ? <TextFieldComponent groupTextFieldIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "textarea") ? <TextAreaComponent groupTextAreaIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "number") ? <NumberComponent groupNumberIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "range") ? <RangeComponent groupRangeIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "email") ? <EmailComponent groupEmailIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "url") ? <UrlComponent groupUrlIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "password") ? <PasswordComponent groupPasswordIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "image") ? <ImageComponent groupImageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "gallery") ? <GalleryComponent groupGalleryIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "file") ? <FileComponent groupFileIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "wysiwyg") ? <WysiwygComponent groupWysiwygIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "oEmbed") ? <OembedComponent groupoEmbedIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "select") ? <SelectComponent groupSelectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "checkbox") ? <CheckboxComponent groupCheckboxIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "radiobutton") ? <RadioButtonComponent groupRadioButtonIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "buttongroup") ? <ButtonGroupComponent groupButtonGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "truefalse") ? <TrueFalseComponent groupTrueFalseIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "link") ? <LinkComponent groupLinkIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "postobject") ? <PostObjectComponent groupPostObjectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "relationship") ? <RelationshipComponent groupRelationshipIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "taxonomy") ? <TaxonomyComponent groupTaxonomyIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "user") ? <UserComponent groupUserIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "googlemap") ? <GoogleMapComponent groupgoogleMapIndex={index} groupFieldIndex={this.props.groupFieldIndex}  pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "datetimepicker") ? <DateTimePickerComponent groupDateTimePickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "colorpicker") ? <ColorPickerComponent groupColorPickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "message") ? <MessageComponent groupMessageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "accordion") ? <AccordionComponent accordionIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "tab") ? <TabComponent tabIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "repeater") ? <RepeaterComponent groupRepeaterIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "group") ? <GroupUnderGroupComponent groupGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :  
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
                    
                </div>
                               
                : "" } 
            </div>
            : 
            (this.props.groupRepeaterIndex != undefined)
            ?
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <b><label className="nopadding" for="group"><i className="fa fa-users float-left ml-3 mr-3" aria-hidden="true"></i> Group: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupLabel"] : ""}</label></b><br></br>
                </div>
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"   
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.deleteCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex].groupName);
                                                this.context.displayComponents.splice(this.props.groupFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                            if(this.state.showCloseField) { 
                                                this.setState({showCloseField: false}); 
                                            } 
                                            else { 
                                                this.setState({showCloseField: true}); 
                                            } 
                                            (this.state.showGroupComponentFields) ? 
                                                this.setState({showGroupComponentFields: false}) : 
                                                this.setState({showGroupComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    { !(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["fromModal"]) 
                    ? 
                    <i className="fa fa-clone px-2" 
                    style={{cursor: "pointer"}}
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.groupFieldIndex, 0, {"field_name": "group"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                    ></i>
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="group" 
                    name="group" 
                    style={{display: (this.state.showGroupComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showGroupComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-3 pt-3">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouplabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="grouplabel" 
                                name="grouplabel"
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupLabel"]} 
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="groupname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="groupname" 
                                placeholder="Field Name"
                                name="groupname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto group_label" for="grouprequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="grouprequired" 
                                name="grouprequired"
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="groupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="groupinstructions" 
                                    name="groupinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div> 
                        </div> 
                        <div className="form-group col-md-12  pl-0">
                            { (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["fromModal"] === true) 
                            ? 
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": true}
                                                    }
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>
                            :
                            <div className="form-group col-md-12 d-flex pl-3 ">
                                <label for="groupsubgroup" className="col-md-4 text-left ml-3 my-auto">Sub Group</label>
                                <div className="col-md-8 nopadding">
                                    <Select
                                        className="text-align-left select"
                                        isClearable={true}
                                        options={this.state.options}
                                        onChange={(value) => {
                                            if (value != null){
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"] == undefined)  {
                                                    this.state.subGroupElements.push(value.value);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"] = this.state.subGroupElements;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                else {
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].push(value.value)
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                                for(var i = 0; i < this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].length; i++) {
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "textfield") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "TextArea") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Number") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Wysiwyg") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Select") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Button Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Radio Button") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Checkbox") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "True/False") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                     
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Image") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Gallery") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "File") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Email") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "oEmbed") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Color Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "DateTime Picker") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }   
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Range") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Password") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }                                                      
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Link") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Post Object") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Url") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Relationship") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Taxonomy") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "User") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }  
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Message") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Repeater") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    }
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] === "Group") {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"][i] = {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false}
                                                    } 
                                                }
                                            }
                                        }}
                                    >
                                    </Select>
                                </div>
                            </div>}
                            <br></br>
                            
                                { (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"] !== undefined) && 
                                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].length > 0) ? 
                                                     
                                        <DragDropContext onDragEnd={this.onDragEnd}>
                                            <div className="col-md-12 nopadding d-flex">
                                                <div className="col-md-12 nopadding">
                                                    <Droppable droppableId="groupdroppable">
                                                        {(provided, snapshot) => (
                                                            <div
                                                                className="col-md-12 w-100 h-100"
                                                                ref={provided.innerRef}
                                                                style={getListStyle1(snapshot.isDraggingOver)}>
                                                                   
                                                                    {this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupRepeaterIndex]["groupSubGroups"].map((subGroupElement, index) => {
                                                                    return(
                                                                    <Draggable
                                                                        key={subGroupElement.field_index}
                                                                        draggableId={subGroupElement.field_index}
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
                                                                                {(subGroupElement.field_name === "textfield") ? <TextFieldComponent groupTextFieldIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "textarea") ? <TextAreaComponent groupTextAreaIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "number") ? <NumberComponent groupNumberIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "range") ? <RangeComponent groupRangeIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "email") ? <EmailComponent groupEmailIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "url") ? <UrlComponent groupUrlIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "password") ? <PasswordComponent groupPasswordIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> : 
                                                                                (subGroupElement.field_name === "image") ? <ImageComponent groupImageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "gallery") ? <GalleryComponent groupGalleryIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType} /> :
                                                                                (subGroupElement.field_name === "file") ? <FileComponent groupFileIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "wysiwyg") ? <WysiwygComponent groupWysiwygIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "oEmbed") ? <OembedComponent groupoEmbedIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "select") ? <SelectComponent groupSelectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "checkbox") ? <CheckboxComponent groupCheckboxIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "radiobutton") ? <RadioButtonComponent groupRadioButtonIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "buttongroup") ? <ButtonGroupComponent groupButtonGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "truefalse") ? <TrueFalseComponent groupTrueFalseIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "link") ? <LinkComponent groupLinkIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "postobject") ? <PostObjectComponent groupPostObjectIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "relationship") ? <RelationshipComponent groupRelationshipIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "taxonomy") ? <TaxonomyComponent groupTaxonomyIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "user") ? <UserComponent groupUserIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "googlemap") ? <GoogleMapComponent groupgoogleMapIndex={index} groupFieldIndex={this.props.groupFieldIndex}  pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "datetimepicker") ? <DateTimePickerComponent groupDateTimePickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "colorpicker") ? <ColorPickerComponent groupColorPickerIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "message") ? <MessageComponent groupMessageIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "accordion") ? <AccordionComponent accordionIndex={index} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "tab") ? <TabComponent tabIndex={index} pageType={this.props.pageType}/> : 
                                                                                (subGroupElement.field_name === "repeater") ? <RepeaterComponent groupRepeaterIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :
                                                                                (subGroupElement.field_name === "group") ? <GroupUnderGroupComponent groupGroupIndex={index} groupFieldIndex={this.props.groupFieldIndex} pageType={this.props.pageType}/> :  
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
                    
                </div>
                               
                : "" } 
            </div>
            : ""
        );
    }
}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>
                                
                                    <input 
                                        type="radio" 
                                        className="mx-auto my-auto"
                                        id="grouplayoutblock" 
                                        value="grouplayoutblock"
                                        checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"]} 
                                        onClick={(event) => { 
                                                            if(event.target.checked){
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = event.target.checked; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = false; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = false; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    />
                                <label className="mx-auto my-auto" for="grouplayoutblock">Block</label>
                                
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="grouplayouttable" 
                                    value="grouplayouttable"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"]}
                                    onClick={(event) => { 
                                                        if(event.target.checked) { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="grouplayouttable">Table</label>
                            
                                <input 
                                    type="radio" 
                                    className="mx-auto my-auto"
                                    id="grouplayoutrow" 
                                    value="grouplayoutrow"
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"]} 
                                    onClick={(event) => { 
                                                        if(event.target.checked){
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonLayoutRow"] = event.target.checked; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupBlock"] = false; 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["radiobuttonGroupTable"] = false; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                                <label className="mx-auto my-auto" for="grouplayoutrow">Row</label>
                                </div> */}
                                
                                
                            
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label for="groupsubfields">Sub Fields</label><br></br>
                                <button 
                                    onClick={(event) => {
                                                        this.setState({showSubField: true})
                                                    }
                                            }
                                >   Add Field
                                </button>
                                {(this.state.showSubField) ? <Index /> : ""}
                            </div> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="groupconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="groupconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="groupconditionallogic" 
                                        name="groupconditionallogic" 
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupConditionalLogic"] = event.target.checked;  
                                                            console.log("Display Components", this.context.displayComponents);
                                                            if(event.target.checked) { 
                                                                this.setState({toggleDisplay: "yes"}); 
                                                            } 
                                                            else {
                                                                this.setState({toggleDisplay: "no"}); 
                                                            }
                                                        }
                                                }
                                    />
                                    <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                                    </label>
                                </div>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0"> 
                                <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
                                <div className="col-md-8 d-flex">
                                    <div className="ml-2">
                                        <label className="border mb-0">width</label>
                                        <input 
                                            className="form-control" 
                                            type="number" 
                                            id="groupwrapperattributeswidth" 
                                            name="groupwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">class</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="groupwrapperattributesclass" 
                                            name="groupwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"] = event.target.value;
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">id</label>
                                        <input 
                                            className="form-control" 
                                            type="text" 
                                            id="groupwrapperattributesid" 
                                            name="groupwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"] =event.target.value; 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributes"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesWidth"]},
                                                                    {"class": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesClass"]},
                                                                    {"id": this.context.displayComponents[this.props.groupFieldIndex]["groupWrapperAttributesId"]}
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showGroupComponentFields) ? 
                                                        this.setState({showGroupComponentFields: false}) : 
                                                        this.setState({showGroupComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button> */}
                       

                        {/* <DragDropContext onDragEnd={this.onDragEnd}>
                                    <div className="col-md-12 nopadding">
                                        <ul className="nav nav-pills mt-2">
                                            <li class="nav-item ml-2">
                                                <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image", "Gallery"]) }); }}>Basic</a>
                                            </li>
                                            <li class="nav-item">
                                                <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["File", "oEmbed", "Color Picker", "DateTime Picker", "Range", "Password"]) }); }}>Advanced</a>
                                            </li>
                                            <li class="nav-item">
                                                <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"]) }); }} >Options</a>
                                            </li>
                                            <li class="nav-item">
                                                <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"]) }); }}>Relationship</a>
                                            </li>
                                            <li class="nav-item">
                                                <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message"]) }); }}>Layout</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-12 nopadding d-flex">
                                        <div className="col-md-3 nopadding">
                                            <Droppable droppableId="groupdroppable1">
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
                                                                        {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left mt-1 mr-3" aria-hidden="true"></i> :""}
                                                                        {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left mr-2 mt-1" aria-hidden="true"></i> :""}
                                                                        {(item.content === "User") ? <i className="fa fa-user-circle float-left mr-2 mt-1" aria-hidden="true"></i> :""} 
                                                                        {(item.content === "Google Map") ? <svg className="float-left mr-2" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                        {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 mr-2" aria-hidden="true"></i> :""}
                                                                        {(item.content === "DateTime Picker") ? <i className="fa fa-clock-o float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                        {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left mt-1 mr-2" aria-hidden="true"></i> :""} 
                                                                        {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                        {(item.content === "Message") ? <i className="fa fa-commenting float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                        {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left mr-2 p-1" aria-hidden="true"></i> :""}
                                                                        {(item.content === "Tab") ? <i className="fa fa-window-restore float-left mr-2 mt-1" aria-hidden="true"></i> :""} 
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
                                            <Droppable droppableId="groupdroppable">
                                                {(provided, snapshot) => (
                                                    <div
                                                        className="col-md-12 w-100 h-100"
                                                        ref={provided.innerRef}
                                                        style={getListStyle1(snapshot.isDraggingOver)}>
                                                        {this.context.displayGroupComponents.map((component, index) => (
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
                                </DragDropContext> */}
                          