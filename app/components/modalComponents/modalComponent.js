import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import Modal from 'react-modal';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextFieldComponent from '../basicComponents/textFieldComponent';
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
import SelectComponent from '../choiceComponents/selectComponent.js';
import CheckboxComponent from '../choiceComponents/checkboxComponent.js';
import RadioButtonComponent from '../choiceComponents/radioButtonComponent.js';
import ButtonGroupComponent from '../choiceComponents/buttonGroupComponent.js';
import TrueFalseComponent from '../choiceComponents/trueFalseComponent.js';
import LinkComponent from '../relationalComponents/linkComponent.js';
import PostObjectComponent from '../relationalComponents/postObjectComponent.js';
import PageLinkComponent from '../relationalComponents/pageLinkComponent.js';
import RelationshipComponent from '../relationalComponents/relationshipComponent.js';
import TaxonomyComponent from '../relationalComponents/taxonomyComponent.js';
import UserComponent from '../relationalComponents/userComponent.js';
import GoogleMapComponent from '../jqueryComponents/googleMapComponent.js';
import DatePickerComponent from '../jqueryComponents/datePickerComponent.js';
import DateTimePickerComponent from '../jqueryComponents/dateTimePickerComponent.js';
import TimePickerComponent from '../jqueryComponents/timePickerComponent.js';
import ColorPickerComponent from '../jqueryComponents/colorPickerComponent.js';
import MessageComponent from '../layoutComponents/messageComponent.js';
import AccordionComponent from '../layoutComponents/accordionComponent.js';
import TabComponent from '../layoutComponents/tabComponent.js';
import GroupComponent from '../layoutComponents/groupComponent.js';

const customStyles = {
    content : {
        top  : '10%',
        left : '10%',
        width : '75%',
    }
  };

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

const getListStyle = isDraggingOver => ({
    background: isDraggingOver ? 'lightblue' : 'white',
    padding: grid,
    width: 250,

});

export default class ModalComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                showModal: false,
                showBasicFields: true,
                showAdvancedFields: false,
                showChoiceFields: false,
                showRelationalFields: false,
                showJqueryFields: false,
                showLayoutFields: false,
                selected: getItems(["Text", "TextArea", "Number", "Range", "Url", "Password","Email"]),
            }

            this.handleOpenModal = this.handleOpenModal.bind(this);
            this.handleCloseModal = this.handleCloseModal.bind(this);
    }

    id2List = {
        droppable: 'items',
        droppable2: 'selected'
    };

    getList = id => this.state[this.id2List[id]];

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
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
            if(destination.droppableId === 'droppable'){
                this.context.displayComponents = reorder(
                    // this.getList(source.droppableId),
                    this.context.displayComponents,
                    source.index,
                    destination.index
                );
                this.context.setDisplayComponents( this.context.displayComponents);
                
                // let state = { items };
    
                // if (source.droppableId === 'droppable2') {
                //     state = { items: items };
                // }
                // this.setState(state);
            }       
        } else {
            if(destination.droppableId === 'droppable') {
                // const result = move(
                //     this.getList(source.droppableId),
                //     this.getList(destination.droppableId),
                //     source,
                //     destination
                // );

                if(this.context.displayComponents.length == 0) {

                    if(result.draggableId === "Text") {
                        this.context.displayComponents.push({"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents);          
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayComponents.push({"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayComponents.push({"field_name": "number", "field_index": `number-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);  
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayComponents.push({"field_name": "range", "field_index": `range-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayComponents.push({"field_name": "email", "field_index": `email-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayComponents.push({"field_name": "url", "field_index": `url-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);  
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayComponents.push({"field_name": "password", "field_index": `password-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayComponents.push({"field_name": "image", "field_index": `image-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayComponents.push({"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "File") {
                        this.context.displayComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Wysiwyg Editor") {
                        this.context.displayComponents.push({"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayComponents.push({"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayComponents.push({"field_name": "select", "field_index": `select-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayComponents.push({"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayComponents.push({"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayComponents.push({"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayComponents.push({"field_name": "link", "field_index": `link-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayComponents.push({"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayComponents.push({"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayComponents.push({"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayComponents.push({"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "User") {
                        this.context.displayComponents.push({"field_name": "user", "field_index": `user-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayComponents.push({"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayComponents.push({"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Date Time Picker") {
                        this.context.displayComponents.push({"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayComponents.push({"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayComponents.push({"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayComponents.push({"field_name": "message", "field_index": `message-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayComponents.push({"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayComponents.push({"field_name": "tab", "field_index": `tab-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayComponents.push({"field_name": "group", "field_index": `group-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                }

                else {

                    if(result.draggableId === "Text") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents);           
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "number", "field_index": `number-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "range", "field_index": `range-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "email", "field_index": `email-${this.makeid(5)}`});
                        this.context.setDisplayComponents(this.context.displayComponents);  
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "url", "field_index": `url-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                        console.log("Context Display Components", this.context.displayComponents); 
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `url-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);  
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "image", "field_index": `image-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "File") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "file", "field_index": `file-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Wysiwyg Editor") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "oembed", "field_index": `oembed-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "select", "field_index": `select-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "link", "field_index": `link-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "User") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "user", "field_index": `user-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Date Time Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "message", "field_index": `message-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "group", "field_index": `group-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    
                }
      
    
                console.log("Selected", this.state.selected, draggableId);
                
                
                this.setState({
                    items: result.droppable,
                    // selected: result.droppable2
                    selected: this.state.selected
                });

            }

            }
        
    };

    handleOpenModal () {
        this.setState({ showModal: true });
    }
      
    handleCloseModal () {
        this.setState({ showModal: false });
    }

    render() {
        {console.log("Inside modal Field")}
        
        return(
            
            <div className='form-group'>
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ 
                                        this.setState({ showModal: true}); 
                                    }
                            } 
                >
                    Add Field
                </button>
                
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ 
                                
                                    }
                            } 
                >
                    Add Group
                </button>
                
                <br></br>

                {(this.state.showModal) ? 
                    <Modal 
                        isOpen={this.state.showModal}
                        contentLabel="Minimal Modal Example"
                        style={customStyles}  
                    >
                        <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                        <div className="container">
                            <div className="row">
                                <DragDropContext onDragEnd={this.onDragEnd}>
                                    <div className="col-md-6 d-flex">
                                        <div className="col-md-4">
                                            <ul className="nav nav-pills flex-column">
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image"]) }); }}>Basic</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker", "Date Time Picker", "Range", "Password"])}); }}>Advanced</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"])}); }} >Options</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"])}); }}>Relationship</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion", "Tab", "Group"])}); }}>Layout</a>
                                                </li>
                                            </ul>
                                        </div>
                                        <div className="col-md-8">
                                            <Droppable droppableId="droppable2">
                                                {(provided, snapshot) => (
                                                    <div
                                                        className="w-100"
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
                                    
                                    </div>
                                    <div className="col-md-6 ">
                                        <Droppable droppableId="droppable">
                                            {(provided, snapshot) => (
                                                <div
                                                    className="col-md-12 w-100 h-100 overflow-scroll"
                                                    ref={provided.innerRef}
                                                    style={{overflowY: "scroll", height: "300px"}}
                                                    style={getListStyle(snapshot.isDraggingOver)}>
                                                    {this.context.displayComponents.map((component, index) => (
                                                        <Draggable
                                                            key={component.field_index}
                                                            draggableId={component.field_index}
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
                                                                    {(component.field_name === "textfield") ? <TextFieldComponent textFieldIndex={index}/> : 
                                                                    (component.field_name === "textarea") ? <TextAreaComponent textAreaIndex={index}/> : 
                                                                    (component.field_name === "number") ? <NumberComponent numberIndex={index} /> : 
                                                                    (component.field_name === "range") ? <RangeComponent rangeIndex={index} /> :
                                                                    (component.field_name === "email") ? <EmailComponent emailIndex={index} /> :
                                                                    (component.field_name === "url") ? <UrlComponent urlIndex={index} /> :
                                                                    (component.field_name === "password") ? <PasswordComponent passwordIndex={index} /> : 
                                                                    (component.field_name === "image") ? <ImageComponent imageIndex={index}/> : 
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
                                                                    (component.field_name === "group") ? <GroupComponent groupIndex={index}/> : "" }

                                                                </div>
                                                            )}
                                                        </Draggable>
                                                    ))}
                                                    {provided.placeholder}
                                                </div>
                                            )}
                                        </Droppable>
                                    </div>
                                </DragDropContext>
                            </div>                
                        </div>                                       
                    </Modal>

                 : ""
                }

            </div>
        )
    }
}