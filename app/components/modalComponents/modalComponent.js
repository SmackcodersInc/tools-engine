import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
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
import RepeaterComponent from '../layoutComponents/repeaterComponent.js';

const customStyles = {
    content : {
        top  : '10%',
        left : '15%',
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
                firstData: [],
                groupData: [],
                repeaterData: [],
                groupId: this.props.groupId,
                groupName: this.props.groupName,
                showModal: false,
                showBasicFields: true,
                showAdvancedFields: false,
                showChoiceFields: false,
                showRelationalFields: false,
                showJqueryFields: false,
                showLayoutFields: false,
                // selected: getItems(["Text", "TextArea", "Number", "Range", "Url", "Password","Email"]),
                selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image", "Gallery"]),
            }

            this.handleOpenModal = this.handleOpenModal.bind(this);
            this.handleCloseModal = this.handleCloseModal.bind(this);
    }

    componentDidMount() {
        console.log("Group ID", this.state.groupId);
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
                    // if(result.draggableId === "Wysiwyg Editor") {
                    if(result.draggableId === "Wysiwyg") {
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
                    if(result.draggableId === "DateTime Picker") {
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
                    if(result.draggableId === "Repeater") {
                        this.context.displayComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`});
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
                    // if(result.draggableId === "Wysiwyg Editor") {
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}` });
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Context Display Components", this.context.displayComponents);
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}` });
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
                    if(result.draggableId === "Repeater") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}` });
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

    async getGroupCustomFields(groupID) {
        console.log("GroupID", groupID)
        var formData = new FormData();
        formData.set('action', 'smack_group_add_fields');
        formData.set('group_id', groupID);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });

            if(response.status === 200) {
                console.log("Ajax Response", response.data);
                this.context.setFieldGroupFields(response.data.fields);
                this.context.addNewFieldGroupName = this.state.groupName;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);

                for(var i=0; i<response.data.fields.length; i++) {
                    console.log('data type', response.data.fields[i].type);
                    if(response.data.fields[i].type === "textfield") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["textLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["textName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["textInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["textRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["textDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["textPlaceholderText"] = response.data.fields[i].placeholder;
                        this.context.displayComponents[i]["textPrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["textAppend"] = response.data.fields[i].append;
                        this.context.displayComponents[i]["textCharacterLimit"] = response.data.fields[i].maxlength;
                        // this.context.displayComponents[i]["textConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["textWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("textfield").click();
                    }
                    if(response.data.fields[i].type === "textarea") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["textAreaLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["textAreaName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["textAreaInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["textAreaRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["textAreaDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["textAreaPlaceholderText"] = response.data.fields[i].placeholder;
                        this.context.displayComponents[i]["textAreaPrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["textAreaAppend"] = response.data.fields[i].append;
                        this.context.displayComponents[i]["textAreaCharacterLimit"] = response.data.fields[i].character_limit;                        
                        this.context.displayComponents[i]["textAreaRows"] = response.data.fields[i].rows;
                        // this.context.displayComponents[i]["textAreaNewLines"] = {"label": response.data.fields[i].newlines, "value": response.data.fields[i].newlines};
                        // this.context.displayComponents[i]["textAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["textareaWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("textarea").click();
                    }
                    if(response.data.fields[i].type === "number") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["numberLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["numberName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["numberInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["numberRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["numberDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["numberPlaceholderText"] = response.data.fields[i].placeholder;
                        this.context.displayComponents[i]["numberPrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["numberAppend"] = response.data.fields[i].append;
                        // this.context.displayComponents[i]["numberMinimumValue"] = response.data.fields[i].minimum_value; 
                        // this.context.displayComponents[i]["numberMaximumValue"] = response.data.fields[i].maximum_value;
                        // this.context.displayComponents[i]["numberStepSize"] = response.data.fields[i].step_size;                    
                        // this.context.displayComponents[i]["numberConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["numberWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("number").click();
                    }
                    if(response.data.fields[i].type === "range") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["rangeLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["rangeName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["rangeInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["rangeRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["rangeDefaultValue"] = response.data.fields[i].default_value;
                        // this.context.displayComponents[i]["rangeMinimumValue"] = response.data.fields[i].minimum_value; 
                        // this.context.displayComponents[i]["rangeMaximumValue"] = response.data.fields[i].maximum_value;
                        // this.context.displayComponents[i]["rangeStepSize"] = response.data.fields[i].step_size; 
                        this.context.displayComponents[i]["rangePrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["rangeAppend"] = response.data.fields[i].append;            
                        // this.context.displayComponents[i]["rangeConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["rangeWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("range").click();
                    }
                    if(response.data.fields[i].type === "email") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["emailLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["emailName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["emailInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["emailRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["emailDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["emailPlaceholderText"] = response.data.fields[i].placeholder;
                        this.context.displayComponents[i]["emailPrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["emailAppend"] = response.data.fields[i].append;
                        // this.context.displayComponents[i]["emailConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["emailWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("email").click();
                    }
                    if(response.data.fields[i].type === "url") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["urlLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["urlName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["urlInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["urlRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["urlDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["urlPlaceholderText"] = response.data.fields[i].placeholder;
                        // this.context.displayComponents[i]["urlConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["urlWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("url").click();
                    }
                    if(response.data.fields[i].type === "password") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["passwordLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["passwordName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["passwordInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["passwordRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["passwordPlaceholderText"] = response.data.fields[i].placeholder;
                        this.context.displayComponents[i]["passwordPrepend"] = response.data.fields[i].prepend;
                        this.context.displayComponents[i]["passwordAppend"] = response.data.fields[i].append;                        
                        // this.context.displayComponents[i]["passwwordConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["passwordWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("password").click();
                    }
                    if(response.data.fields[i].type === "image") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["imageLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["imageName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["imageInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["imageRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["imageReturnFormat"] = response.data.fields[i].return_format;

                        this.context.displayComponents[i]["radiobuttonImageArray"] = response.data.fields[i].return_format[0].imageArray;
                        this.context.displayComponents[i]["radiobuttonImageUrl"] = response.data.fields[i].return_format[1].imageUrl;
                        this.context.displayComponents[i]["radiobuttonImageId"] = response.data.fields[i].return_format[2].imageId;
  
                        this.context.displayComponents[i]["imagePreviewSize"] = response.data.fields[i].preview_size;
                        // this.context.displayComponents[i]["imageLibrary"] = response.data.fields[i].library;                        
                        // this.context.displayComponents[i]["imageMinimum"] = response.data.fields[i].minimum;
                        // this.context.displayComponents[i]["imageMaximum"] = response.data.fields[i].maximum;
                        this.context.displayComponents[i]["imageFileType"] = response.data.fields[i].allowed_file_types;
                        // this.context.displayComponents[i]["imageConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("image").click();
                    }
                    if(response.data.fields[i].type === "gallery") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["galleryLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["galleryName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["galleryInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["galleryRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["galleryPreviewSize"] = response.data.fields[i].preview_size;
                        this.context.displayComponents[i]["galleryFileType"] = response.data.fields[i].allowed_file_types;
                        this.context.displayComponents[i]["galleryReturnFormat"] = response.data.fields[i].return_format;

                        this.context.displayComponents[i]["radiobuttonGalleryArray"] = response.data.fields[i].return_format[0].galleryArray;
                        this.context.displayComponents[i]["radiobuttonGalleryUrl"] = response.data.fields[i].return_format[1].galleryUrl;
                        this.context.displayComponents[i]["radiobuttonGalleryId"] = response.data.fields[i].return_format[2].galleryId;
  
                        // this.context.displayComponents[i]["galleryLibrary"] = response.data.fields[i].library;                        
                        // this.context.displayComponents[i]["galleryMinimum"] = response.data.fields[i].minimum;
                        // this.context.displayComponents[i]["galleryMaximum"] = response.data.fields[i].maximum;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("image").click();
                    }
                    if(response.data.fields[i].type === "file") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["fileLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["fileName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["fileInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["fileRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["fileFileType"] = response.data.fields[i].allowed_file_types;
                        this.context.displayComponents[i]["fileReturnFormat"] = response.data.fields[i].return_format;

                        this.context.displayComponents[i]["radiobuttonFileArray"] = response.data.fields[i].return_format[0].fileArray;
                        this.context.displayComponents[i]["radiobuttonFileUrl"] = response.data.fields[i].return_format[1].fileUrl;
                        this.context.displayComponents[i]["radiobuttonFileId"] = response.data.fields[i].return_format[2].fileId;
            
                        //this.context.displayComponents[i]["imagePreviewSize"] = response.data.fields[i].preview_size;
                        // this.context.displayComponents[i]["imageLibrary"] = response.data.fields[i].library;                        
                        // this.context.displayComponents[i]["imageMinimum"] = response.data.fields[i].minimum;
                        // this.context.displayComponents[i]["imageMaximum"] = response.data.fields[i].maximum;
                        // this.context.displayComponents[i]["imageConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("file").click();
                    }
                    if(response.data.fields[i].type === "oEmbed") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["oEmbedLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["oEmbedName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["oembedInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["oEmbedRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["embedSize"] = response.data.fields[i].embed_size;
                        // this.context.displayComponents[i]["oembedConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("oEmbed").click();
                    }
                    if(response.data.fields[i].type === "wysiwyg") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["wysiwygLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["wysiwygName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["wysiwygInstructions"] = response.data.fields[i].instructions;
                        this.context.displayComponents[i]["wysiwygRequired"] = response.data.fields[i].required;
                        this.context.displayComponents[i]["wysiwygDefaultValue"] = response.data.fields[i].default_value;               
                        this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].show_media_upload_buttons;

                        // this.context.displayComponents[i]["wysiwygToolbar"] = response.data.fields[i].toolbar;
                        // this.context.displayComponents[i]["wysiwygTabs"] = response.data.fields[i].tabs;         
                        // this.context.displayComponents[i]["wysiwygDelayInitialization"] = response.data.fields[i].delay_intialization;
                        // this.context.displayComponents[i]["wysiwygConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("wysiwyg").click();
                    }
                    if(response.data.fields[i].type === "select") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["selectLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["selectName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["selectRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["selectInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["selectChoices"] = response.data.fields[i].choices;
                        this.context.displayComponents[i]["selectDefaultValue"] = response.data.fields[i].default_value; 
                        
                        //this.context.displayComponents[i]["selectAllowNull"] = response.data.fields[i].allow_null;
                        //this.context.displayComponents[i]["selectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                        // this.context.displayComponents[i]["selectStylisedUI"] = response.data.fields[i].stylish_ui;
                        //this.context.displayComponents[i]["selectReturnFormat"] = response.data.fields[i].return_format;
                        // this.context.displayComponents[i]["selectConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["selectWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("select").click();
                    }
                    if(response.data.fields[i].type === "checkbox") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["checkboxLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["checkboxName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["checkboxRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["checkboxInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["checkboxChoices"] = response.data.fields[i].choices;
                        this.context.displayComponents[i]["checkboxDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["checkboxLayout"] = response.data.fields[i].layout;
                        
                         // this.context.displayComponents[i]["checkboxAllowCustom"] = response.data.fields[i].allow_custom; 
                        //this.context.displayComponents[i]["checkboxToggle"] = response.data.fields[i].toggle;
                        //this.context.displayComponents[i]["checkboxReturnFormat"] = response.data.fields[i].return_value;
                        // this.context.displayComponents[i]["checkboxConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["checkboxWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("checkbox").click();
                    }
                    if(response.data.fields[i].type === "radiobutton") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["radiobuttonLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["radiobuttonName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["radiobuttonRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["radiobuttonInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["radiobuttonChoices"] = response.data.fields[i].choices;
                        this.context.displayComponents[i]["radiobuttonDefault"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["radiobuttonLayout"] = response.data.fields[i].layout; 

                        this.context.displayComponents[i]["radiobuttonVertical"] = response.data.fields[i].layout[0].vertical;
                        this.context.displayComponents[i]["radiobuttonHorizontal"] = response.data.fields[i].layout[1].horizontal;
                        
                        //this.context.displayComponents[i]["radiobuttonAllownull"] = response.data.fields[i].allow_null; 
                        // this.context.displayComponents[i]["radiobuttonOther"] = response.data.fields[i].other;
                        //this.context.displayComponents[i]["radiobuttonReturnFormat"] = response.data.fields[i].return_value;
                        // this.context.displayComponents[i]["radiobuttonConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["radiobuttonWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("radiobutton").click();
                    }
                    if(response.data.fields[i].type === "buttongroup") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["buttonGroupLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["buttonGroupName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["buttonGroupRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["buttonGroupInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["buttonGroupChoices"] = response.data.fields[i].choices;
                        this.context.displayComponents[i]["buttonGroupDefaultValue"] = response.data.fields[i].default_value;

                         //this.context.displayComponents[i]["buttonGroupAllowNull"] = response.data.fields[i].allow_null; 
                        //this.context.displayComponents[i]["buttonGroupLayout"] = response.data.fields[i].layout; 
                        //this.context.displayComponents[i]["buttonGroupReturnValue"] = response.data.fields[i].return_value;
                        // this.context.displayComponents[i]["buttonGroupConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["buttonGroupWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("buttongroup").click();
                    }
                    if(response.data.fields[i].type === "truefalse") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["trueFalseLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["trueFalseName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["trueFalseRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["trueFalseInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["trueFalseMessage"] = response.data.fields[i].message;
                        this.context.displayComponents[i]["trueFalseDefault"] = response.data.fields[i].default;
                         
                        // this.context.displayComponents[i]["trueFalseStylisedUi"] = response.data.fields[i].stylised_ui;
                        // this.context.displayComponents[i]["trueFalseConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["trueFalseWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("truefalse").click();
                    }
                    if(response.data.fields[i].type === "link") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["linkLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["linkName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["linkRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["linkInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["linkReturnValue"] = response.data.fields[i].return_value;

                        this.context.displayComponents[i]["linkLinkArray"] = response.data.fields[i].return_value[0].linkarray;
                        this.context.displayComponents[i]["linkLinkUrl"] = response.data.fields[i].return_value[1].linkurl;
                        
                        // this.context.displayComponents[i]["linkConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["linkWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("link").click();
                    }
                    if(response.data.fields[i].type === "postobject") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["postObjectLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["postObjectName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["postObjectRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["postObjectInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["postObjectFilterByPostType"] = response.data.fields[i].filter_by_post_type;
                        this.context.displayComponents[i]["postObjectFilterByTaxonomy"] = response.data.fields[i].filter_by_taxonomy;
                        this.context.displayComponents[i]["postObjectReturnFormat"] = response.data.fields[i].return_format;

                        this.context.displayComponents[i]["postObjectPostObject"] = response.data.fields[i].return_format[0].postobject;
                        this.context.displayComponents[i]["postObjectPostId"] = response.data.fields[i].return_format[1].postid;
                        
                        //this.context.displayComponents[i]["postObjectAllowNull"] = response.data.fields[i].allow_null; 
                         //this.context.displayComponents[i]["postObjectSelectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                        // this.context.displayComponents[i]["postObjectConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["postObjectAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("postobject").click();
                    }
                    if(response.data.fields[i].type === "pagelink") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["pageLinkLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["pageLinkName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["pageLinkRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["pageLinkInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["pageLinkFilterByPostType"] = response.data.fields[i].filter_by_post_type;
                        this.context.displayComponents[i]["pageLinkAllowNull"] = response.data.fields[i].allow_null; 
                        this.context.displayComponents[i]["pageLinkFilterByTaxonomy"] = response.data.fields[i].filter_by_taxonomy;
                        this.context.displayComponents[i]["pageLinkSelectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                        // this.context.displayComponents[i]["pageLinkAllowArchives"] = response.data.fields[i].allow_archives_urls;
                        // this.context.displayComponents[i]["pageLinkConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["pageLinkareaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("pagelink").click();
                    }
                    if(response.data.fields[i].type === "relationship") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["relationshipLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["relationshipName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["relationshipRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["relationshipInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["relationshipFilterByPostType"] = response.data.fields[i].filter_by_post_type;
                        this.context.displayComponents[i]["relationshipFilterByTaxonomy"] = response.data.fields[i].filter_by_taxonomy; 
                        this.context.displayComponents[i]["relationshipMinimumPosts"] = response.data.fields[i].minimum_posts;
                        this.context.displayComponents[i]["relationshipMaximumPosts"] = response.data.fields[i].maximum_posts;
                        this.context.displayComponents[i]["relationshipReturnFormat"] = response.data.fields[i].return_format;
                        
                        this.context.displayComponents[i]["relationshipPostObject"] = response.data.fields[i].return_format[0].postobject;
                        this.context.displayComponents[i]["relationshipPostId"] = response.data.fields[i].return_format[1].postid;
                        
                         // this.context.displayComponents[i]["relationshipFilters"] = response.data.fields[i].filters;
                        // this.context.displayComponents[i]["relationshipElements"] = response.data.fields[i].elements; 
                        // this.context.displayComponents[i]["relationshipConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["relationshipAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("relationship").click();
                    }
                    if(response.data.fields[i].type === "taxonomy") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["taxonomyLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["taxonomyName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["taxonomyRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["taxonomyInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["taxonomyTaxonomy"] = response.data.fields[i].taxonomy; 
                        this.context.displayComponents[i]["taxonomyObject"] = response.data.fields[i].return_value;
                        
                        this.context.displayComponents[i]["taxonomyTermObject"] = response.data.fields[i].return_value[0].termobject;
                        this.context.displayComponents[i]["taxonomyTermId"] = response.data.fields[i].return_value[1].termid;
                        
                        // this.context.displayComponents[i]["taxonomyAppearance"] = response.data.fields[i].appearance;
                        // this.context.displayComponents[i]["taxonomyCreateTerms"] = response.data.fields[i].create_terms; 
                        // this.context.displayComponents[i]["taxonomySaveTerms"] = response.data.fields[i].save_terms;
                        // this.context.displayComponents[i]["taxonomyLoadTerms"] = response.data.fields[i].load_terms;
                        // this.context.displayComponents[i]["taxonomyConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("taxonomy").click();
                    }
                    if(response.data.fields[i].type === "user") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["userLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["userName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["userRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["userInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["userAreaNewLines"] = response.data.fields[i].filter_by_role; 
                        this.context.displayComponents[i]["userRadioButtonReturnFormat"] = response.data.fields[i].return_format;
                        
                        this.context.displayComponents[i]["radiobuttonUserArray"] = response.data.fields[i].return_format[0].userarray;
                        this.context.displayComponents[i]["radiobuttonUserObject"] = response.data.fields[i].return_format[1].userobject;
                        this.context.displayComponents[i]["radiobuttonUserId"] = response.data.fields[i].return_format[2].userid;
  
                        //this.context.displayComponents[i]["userAllowNull"] = response.data.fields[i].allow_null;
                        //this.context.displayComponents[i]["userSelectMultipleValues"] = response.data.fields[i].select_multiple_values;
                        // this.context.displayComponents[i]["userAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["userAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("user").click();
                    }
                    if(response.data.fields[i].type === "googlemap") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["googleMapLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["googleMapName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["googleMapRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["googleMapInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["googleMapCenter"] = response.data.fields[i].center;
                        this.context.displayComponents[i]["googleMapZoom"] = response.data.fields[i].zoom;
                        this.context.displayComponents[i]["googleMapHeight"] = response.data.fields[i].height;
                        // this.context.displayComponents[i]["googleMapConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["googleMapWrapperAttiributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("googlemap").click();
                    }
                    if(response.data.fields[i].type === "datepicker") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["datePickerLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["datePickerName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["datePickerRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["datePickerInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["datePickerDateMonthYearDisplayFormat"] = response.data.fields[i].display_format;
                        this.context.displayComponents[i]["datePickerDateMonthYearReturnFormat"] = response.data.fields[i].return_format;
                        // this.context.displayComponents[i]["datePickerWeekStartsOn"] = response.data.fields[i].week_starts_on;
                        // this.context.displayComponents[i]["datePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["datePickerWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("datepicker").click();
                    }
                    if(response.data.fields[i].type === "datetimepicker") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["dateTimePickerLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["dateTimePickerName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["dateTimePickerRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["dateTimePickerInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["dateTimePickerDisplayType"] = response.data.fields[i].display_type; 

                        this.context.displayComponents[i]["dateTimeValueDate"] = response.data.fields[i].display_type[0].date; 
                        this.context.displayComponents[i]["dateTimeValueTime"] = response.data.fields[i].display_type[1].time; 
                        this.context.displayComponents[i]["dateTimeValueBoth"] = response.data.fields[i].display_type[2].both; 

                        this.context.displayComponents[i]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].display_format;
                        this.context.displayComponents[i]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].return_format;
                        // this.context.displayComponents[i]["dateTimePickerWeekStartsOn"] = response.data.fields[i].week_starts_on;
                        // this.context.displayComponents[i]["dateTimePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("datetimepicker").click();
                    }
                    if(response.data.fields[i].type === "timepicker") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["timePickerLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["timePickerName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["timePickerRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["timePickerInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["timePickerHourMinuteDisplayFormat"] = response.data.fields[i].display_format;
                        this.context.displayComponents[i]["timePickerHourMinuteReturnFormat"] = response.data.fields[i].return_format;
                        // this.context.displayComponents[i]["timePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["timePickerWrapperAttiributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("timepicker").click();
                    }
                    if(response.data.fields[i].type === "colorpicker") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["colorPickerLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["colorPickerName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["colorPickerRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["colorPickerInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["colorPickerDefaultValue"] = response.data.fields[i].default_value; 
                        // this.context.displayComponents[i]["colorPickerConditional"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["colorPickerWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("colorpicker").click();
                    }
                    if(response.data.fields[i].type === "message") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["messageLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["messageName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["messageRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["messageNewLines"] = response.data.fields[i].new_lines; 
                        this.context.displayComponents[i]["messageArea"] = response.data.fields[i].message;
                        this.context.displayComponents[i]["messageAreaEscapeHtml"] = response.data.fields[i].escape_html;
                        // this.context.displayComponents[i]["messageAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                        // this.context.displayComponents[i]["messageAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("message").click();
                    }
                    if(response.data.fields[i].type === "accordion") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["accordionLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["accordionName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["accordionRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["accordionInstructions"] = response.data.fields[i].instructions; 
                        this.context.displayComponents[i]["accordionOpen"] = response.data.fields[i].open;
                        this.context.displayComponents[i]["accordionMultiExpand"] = response.data.fields[i].multi_expand;
                        //this.context.displayComponents[i]["accordionConditionalLogic"] = response.data.fields[i].conditional_logic;
                        this.context.displayComponents[i]["accordionEndPoint"] = response.data.fields[i].endpoint;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("accordion").click();
                    }
                    if(response.data.fields[i].type === "tab") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["tabLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["tabName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                        this.context.displayComponents[i]["tabRequired"] = response.data.fields[i].required; 
                        this.context.displayComponents[i]["tabPlacement"] = response.data.fields[i].placement; 
                        this.context.displayComponents[i]["tabEndPoint"] = response.data.fields[i].endpoint;
                        //this.context.displayComponents[i]["tabConditionalLogic"] = response.data.fields[i].conditional_logic;
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("tab").click();
                    }
                    if(response.data.fields[i].type === "group") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["groupLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["groupName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["groupRequired"] = response.data.fields[i].required; 
                        this.context.setDisplayComponents(this.context.displayComponents);
                        if(response.data.fields[i].sub_fields.length > 0) {
                            for(var j=0; j<response.data.fields[i].sub_fields.length; j++) {
                                if(response.data.fields[i].sub_fields[j].type === "textfield") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["textLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["textName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["textInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["textRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["textDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["textPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayGroupComponents[j]["textPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["textAppend"] = response.data.fields[i].sub_fields[j].append;
                                    this.context.displayGroupComponents[j]["textCharacterLimit"] = response.data.fields[i].sub_fields[j].maxlength;
                                    // this.context.displayGroupComponents[j]["textConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["textWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Settings Display components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("textfield").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "textarea") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["textAreaLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["textAreaName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["textAreaInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["textAreaRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["textAreaDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["textAreaPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayGroupComponents[j]["textAreaPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["textAreaAppend"] = response.data.fields[i].sub_fields[j].append;
                                    this.context.displayGroupComponents[j]["textAreaCharacterLimit"] = response.data.fields[i].sub_fields[j].character_limit;                        
                                    this.context.displayGroupComponents[j]["textAreaRows"] = response.data.fields[i].sub_fields[j].rows;
                                    // this.context.displayGroupComponents[j]["textAreaNewLines"] = {"label": response.data.fields[i].sub_fields[j].newlines, "value": response.data.fields[i].sub_fields[j].newlines};
                                    // this.context.displayGroupComponents[j]["textAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["textareaWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("textarea").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "number") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["numberLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["numberName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["numberInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["numberRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["numberDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["numberPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayGroupComponents[j]["numberPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["numberAppend"] = response.data.fields[i].sub_fields[j].append;
                                    // this.context.displayGroupComponents[j]["numberMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                    // this.context.displayGroupComponents[j]["numberMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                    // this.context.displayGroupComponents[j]["numberStepSize"] = response.data.fields[i].sub_fields[j].step_size;                    
                                    // this.context.displayGroupComponents[j]["numberConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["numberWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("number").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "range") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["rangeLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["rangeName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["rangeInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["rangeRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["rangeDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    // this.context.displayGroupComponents[j]["rangeMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                    // this.context.displayGroupComponents[j]["rangeMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                    // this.context.displayGroupComponents[j]["rangeStepSize"] = response.data.fields[i].sub_fields[j].step_size; 
                                    this.context.displayGroupComponents[j]["rangePrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["rangeAppend"] = response.data.fields[i].sub_fields[j].append;            
                                    // this.context.displayGroupComponents[j]["rangeConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["rangeWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("range").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "email") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["emailLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["emailName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["emailInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["emailRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["emailDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["emailPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayGroupComponents[j]["emailPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["emailAppend"] = response.data.fields[i].sub_fields[j].append;
                                    // this.context.displayGroupComponents[j]["emailConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["emailWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("email").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "url") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["urlLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["urlName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["urlInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["urlRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["urlDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["urlPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    // this.context.displayGroupComponents[j]["urlConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["urlWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("url").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "password") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["passwordLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["passwordName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["passwordInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["passwordRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["passwordPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayGroupComponents[j]["passwordPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayGroupComponents[j]["passwordAppend"] = response.data.fields[i].sub_fields[j].append;                        
                                    // this.context.displayGroupComponents[j]["passwwordConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["passwordWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("password").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "image") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["imageLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["imageName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["imageInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["imageRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["imagePreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;                     
                                    this.context.displayGroupComponents[j]["imageFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayGroupComponents[j]["imageReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["radiobuttonImageArray"] = response.data.fields[i].sub_fields[j].return_format[0].imageArray;
                                    this.context.displayGroupComponents[j]["radiobuttonImageUrl"] = response.data.fields[i].sub_fields[j].return_format[1].imageUrl;
                                    this.context.displayGroupComponents[j]["radiobuttonImageId"] = response.data.fields[i].sub_fields[j].return_format[2].imageId;
            
                                    // this.context.displayGroupComponents[j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                    // this.context.displayGroupComponents[j]["imageMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                    // this.context.displayGroupComponents[j]["imageMaximum"] = response.data.fields[i].sub_fields[j].maximum;
                                    // this.context.displayGroupComponents[j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("image").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "gallery") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["galleryLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["galleryName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["galleryInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["galleryRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["galleryPreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;
                                    this.context.displayGroupComponents[j]["galleryFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayGroupComponents[j]["galleryReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["radiobuttonGalleryArray"] = response.data.fields[i].sub_fields[j].return_format[0].galleryArray;
                                    this.context.displayGroupComponents[j]["radiobuttonGalleryUrl"] = response.data.fields[i].sub_fields[j].return_format[1].galleryUrl;
                                    this.context.displayGroupComponents[j]["radiobuttonGalleryId"] = response.data.fields[i].sub_fields[j].return_format[2].galleryId;
            
                                    // this.context.displayGroupComponents[j]["galleryLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                    // this.context.displayGroupComponents[j]["galleryMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                    // this.context.displayGroupComponents[j]["galleryMaximum"] = response.data.fields[i].sub_fields[j].maximum;                     
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("image").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "file") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["fileLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["fileName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["fileInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["fileRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["fileFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayGroupComponents[j]["fileReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["radiobuttonFileArray"] = response.data.fields[i].sub_fields[j].return_format[0].fileArray;
                                    this.context.displayGroupComponents[j]["radiobuttonFileUrl"] = response.data.fields[i].sub_fields[j].return_format[1].fileUrl;
                                    this.context.displayGroupComponents[j]["radiobuttonFileId"] = response.data.fields[i].sub_fields[j].return_format[2].fileId;
            
                                    // this.context.displayGroupComponents[j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("file").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "oEmbed") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["oEmbedLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["oEmbedName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["oembedInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["oEmbedRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["embedSize"] = response.data.fields[i].sub_fields[j].embed_size;
                                    // this.context.displayGroupComponents[j]["oembedConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("oEmbed").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "wysiwyg") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["wysiwygLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["wysiwygName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["wysiwygInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayGroupComponents[j]["wysiwygRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayGroupComponents[j]["wysiwygDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;                   
                                    this.context.displayGroupComponents[j]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].sub_fields[j].show_media_upload_buttons;
        
                                    // this.context.displayGroupComponents[j]["wysiwygToolbar"] = response.data.fields[i].sub_fields[j].toolbar;
                                    // this.context.displayGroupComponents[j]["wysiwygTabs"] = response.data.fields[i].sub_fields[j].tabs;     
                                    // this.context.displayGroupComponents[j]["wysiwygDelayInitialization"] = response.data.fields[i].sub_fields[j].delay_intialization;
                                    // this.context.displayGroupComponents[j]["wysiwygConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("wysiwyg").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "select") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["selectLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["selectName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["selectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["selectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["selectChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayGroupComponents[j]["selectDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                    //this.context.displayGroupComponents[j]["selectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                    //this.context.displayGroupComponents[j]["selectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayGroupComponents[j]["selectStylisedUI"] = response.data.fields[i].sub_fields[j].stylish_ui;
                                    //this.context.displayGroupComponents[j]["selectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayGroupComponents[j]["selectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["selectWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("select").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "checkbox") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["checkboxLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["checkboxName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["checkboxRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["checkboxInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["checkboxChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayGroupComponents[j]["checkboxDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["checkboxLayout"] = response.data.fields[i].sub_fields[j].layout; 
        
                                    this.context.displayGroupComponents[j]["checkboxVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                    this.context.displayGroupComponents[j]["checkboxHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                    
                                    // this.context.displayGroupComponents[j]["checkboxAllowCustom"] = response.data.fields[i].sub_fields[j].allow_custom; 
                                    //this.context.displayGroupComponents[j]["checkboxToggle"] = response.data.fields[i].sub_fields[j].toggle;
                                    //this.context.displayGroupComponents[j]["checkboxReturnFormat"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayGroupComponents[j]["checkboxConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["checkboxWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("checkbox").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "radiobutton") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["radiobuttonLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["radiobuttonName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["radiobuttonRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["radiobuttonInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["radiobuttonChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayGroupComponents[j]["radiobuttonDefault"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayGroupComponents[j]["radiobuttonLayout"] = response.data.fields[i].sub_fields[j].layout; 
        
                                    this.context.displayGroupComponents[j]["radiobuttonVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                    this.context.displayGroupComponents[j]["radiobuttonHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                    
                                    //this.context.displayGroupComponents[j]["radiobuttonAllownull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    // this.context.displayGroupComponents[j]["radiobuttonOther"] = response.data.fields[i].sub_fields[j].other;
                                    //this.context.displayGroupComponents[j]["radiobuttonReturnFormat"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayGroupComponents[j]["radiobuttonConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["radiobuttonWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("radiobutton").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "buttongroup") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["buttonGroupLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["buttonGroupName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["buttonGroupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["buttonGroupInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["buttonGroupChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayGroupComponents[j]["buttonGroupDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
        
                                    //this.context.displayGroupComponents[j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    //this.context.displayGroupComponents[j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; 
                                    //this.context.displayGroupComponents[j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayGroupComponents[j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("buttongroup").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "truefalse") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["trueFalseLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["trueFalseName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["trueFalseRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["trueFalseInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["trueFalseMessage"] = response.data.fields[i].sub_fields[j].message;
                                    this.context.displayGroupComponents[j]["trueFalseDefault"] = response.data.fields[i].sub_fields[j].default; 
                                    // this.context.displayGroupComponents[j]["trueFalseStylisedUi"] = response.data.fields[i].sub_fields[j].stylised_ui;
                                    // this.context.displayGroupComponents[j]["trueFalseConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["trueFalseWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("truefalse").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "link") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["linkLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["linkName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["linkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["linkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["linkReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
        
                                    this.context.displayGroupComponents[j]["linkLinkArray"] = response.data.fields[i].sub_fields[j].return_value[0].linkarray;
                                    this.context.displayGroupComponents[j]["linkLinkUrl"] = response.data.fields[i].sub_fields[j].return_value[1].linkurl;
                                    
                                    // this.context.displayGroupComponents[j]["linkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["linkWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("link").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "postobject") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["postObjectLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["postObjectName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["postObjectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["postObjectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["postObjectFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayGroupComponents[j]["postObjectFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                    this.context.displayGroupComponents[j]["postObjectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["postObjectPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                    this.context.displayGroupComponents[j]["postObjectPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                    
                                    //this.context.displayGroupComponents[j]["postObjectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    //this.context.displayGroupComponents[j]["postObjectSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayGroupComponents[j]["postObjectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["postObjectAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("postobject").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "pagelink") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["pageLinkLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["pageLinkName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["pageLinkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["pageLinkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["pageLinkFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayGroupComponents[j]["pageLinkAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    this.context.displayGroupComponents[j]["pageLinkFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                    this.context.displayGroupComponents[j]["pageLinkSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayGroupComponents[j]["pageLinkAllowArchives"] = response.data.fields[i].sub_fields[j].allow_archives_urls;
                                    // this.context.displayGroupComponents[j]["pageLinkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["pageLinkareaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("pagelink").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "relationship") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["relationshipLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["relationshipName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["relationshipRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["relationshipInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["relationshipFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayGroupComponents[j]["relationshipFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy; 
                                    this.context.displayGroupComponents[j]["relationshipMinimumPosts"] = response.data.fields[i].sub_fields[j].minimum_posts;
                                    this.context.displayGroupComponents[j]["relationshipMaximumPosts"] = response.data.fields[i].sub_fields[j].maximum_posts;
                                    this.context.displayGroupComponents[j]["relationshipReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["relationshipPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                    this.context.displayGroupComponents[j]["relationshipPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                    
                                    // this.context.displayGroupComponents[j]["relationshipFilters"] = response.data.fields[i].sub_fields[j].filters;
                                    // this.context.displayGroupComponents[j]["relationshipElements"] = response.data.fields[i].sub_fields[j].elements; 
                                    // this.context.displayGroupComponents[j]["relationshipConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["relationshipAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("relationship").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "taxonomy") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["taxonomyLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["taxonomyName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["taxonomyRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["taxonomyInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["taxonomyTaxonomy"] = response.data.fields[i].sub_fields[j].taxonomy; 
                                    this.context.displayGroupComponents[j]["taxonomyObject"] = response.data.fields[i].sub_fields[j].return_value;
        
                                    this.context.displayGroupComponents[j]["taxonomyTermObject"] = response.data.fields[i].sub_fields[j].return_value[0].termobject;
                                    this.context.displayGroupComponents[j]["taxonomyTermId"] = response.data.fields[i].sub_fields[j].return_value[1].termid;
                                    
                                    //  this.context.displayGroupComponents[j]["taxonomyAppearance"] = response.data.fields[i].sub_fields[j].appearance;
                                    // this.context.displayGroupComponents[j]["taxonomyCreateTerms"] = response.data.fields[i].sub_fields[j].create_terms; 
                                    // this.context.displayGroupComponents[j]["taxonomySaveTerms"] = response.data.fields[i].sub_fields[j].save_terms;
                                    // this.context.displayGroupComponents[j]["taxonomyLoadTerms"] = response.data.fields[i].sub_fields[j].load_terms;
                                    // this.context.displayGroupComponents[j]["taxonomyConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("taxonomy").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "user") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["userLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["userName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["userRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["userInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["userAreaNewLines"] = response.data.fields[i].sub_fields[j].filter_by_role; 
                                    this.context.displayGroupComponents[j]["userRadioButtonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
        
                                    this.context.displayGroupComponents[j]["radiobuttonUserArray"] = response.data.fields[i].sub_fields[j].return_format[0].userarray;
                                    this.context.displayGroupComponents[j]["radiobuttonUserObject"] = response.data.fields[i].sub_fields[j].return_format[1].userobject;
                                    this.context.displayGroupComponents[j]["radiobuttonUserId"] = response.data.fields[i].sub_fields[j].return_format[2].userid;
            
                                    //this.context.displayGroupComponents[j]["userAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                    //this.context.displayGroupComponents[j]["userSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values;
                                    // this.context.displayGroupComponents[j]["userAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["userAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("user").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "googlemap") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["googleMapLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["googleMapName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["googleMapRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["googleMapInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["googleMapCenter"] = response.data.fields[i].sub_fields[j].center;
                                    this.context.displayGroupComponents[j]["googleMapZoom"] = response.data.fields[i].sub_fields[j].zoom;
                                    this.context.displayGroupComponents[j]["googleMapHeight"] = response.data.fields[i].sub_fields[j].height;
                                    // this.context.displayGroupComponents[j]["googleMapConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["googleMapWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("googlemap").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "datepicker") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["datePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["datePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["datePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["datePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["datePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayGroupComponents[j]["datePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayGroupComponents[j]["datePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                    // this.context.displayGroupComponents[j]["datePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["datePickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("datepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "datetimepicker") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["dateTimePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["dateTimePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["dateTimePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["dateTimePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["dateTimePickerDisplayType"] = response.data.fields[i].sub_fields[j].display_type; 
                                    
                                    this.context.setDatePicker(response.data.fields[i].sub_fields[j].display_type[0].date);
                                    this.context.setTimePicker(response.data.fields[i].sub_fields[j].display_type[1].time);
                                    this.context.setDateTimePicker(response.data.fields[i].sub_fields[j].display_type[2].both);
        
                                    this.context.displayGroupComponents[j]["dateTimeValueDate"] = response.data.fields[i].sub_fields[j].display_type[0].date; 
                                    this.context.displayGroupComponents[j]["dateTimeValueTime"] = response.data.fields[i].sub_fields[j].display_type[1].time; 
                                    this.context.displayGroupComponents[j]["dateTimeValueBoth"] = response.data.fields[i].sub_fields[j].display_type[2].both; 
        
                                    this.context.displayGroupComponents[j]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayGroupComponents[j]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayGroupComponents[j]["dateTimePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                    // this.context.displayGroupComponents[j]["dateTimePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("datetimepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "timepicker") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["timePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["timePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["timePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["timePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["timePickerHourMinuteDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayGroupComponents[j]["timePickerHourMinuteReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayGroupComponents[j]["timePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["timePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("timepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "colorpicker") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["colorPickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["colorPickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["colorPickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["colorPickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["colorPickerDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                    // this.context.displayGroupComponents[j]["colorPickerConditional"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["colorPickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("colorpicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "message") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["messageLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["messageName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["messageRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["messageNewLines"] = response.data.fields[i].sub_fields[j].new_lines; 
                                    this.context.displayGroupComponents[j]["messageArea"] = response.data.fields[i].sub_fields[j].message;
                                    this.context.displayGroupComponents[j]["messageAreaEscapeHtml"] = response.data.fields[i].sub_fields[j].escape_html;
                                    // this.context.displayGroupComponents[j]["messageAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayGroupComponents[j]["messageAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("message").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "accordion") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["accordionLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["accordionName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["accordionRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["accordionInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayGroupComponents[j]["accordionOpen"] = response.data.fields[i].sub_fields[j].open;
                                    this.context.displayGroupComponents[j]["accordionMultiExpand"] = response.data.fields[i].sub_fields[j].multi_expand;
                                    //this.context.displayGroupComponents[j]["accordionConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    this.context.displayGroupComponents[j]["accordionEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("accordion").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "tab") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["tabLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["tabName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["tabRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayGroupComponents[j]["tabPlacement"] = response.data.fields[i].sub_fields[j].placement; 
                                    this.context.displayGroupComponents[j]["tabEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                    //this.context.displayGroupComponents[j]["tabConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("tab").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "group") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["groupLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["groupName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["groupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    if(response.data.fields[i].sub_fields[j].sub_fields[j].length > 0) {
        
                                    }
                                    console.log("Inside Display Group components", this.context.displayGroupComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("tab").click();
                                }
                                if(response.data.fields[i].type === "repeater") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["repeaterLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["repeaterName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["repeaterRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                }
                            }
                        }
                    }
                    if(response.data.fields[i].type === "repeater") {
                        this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                        this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                        this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                        this.context.displayComponents[i]["repeaterLabel"] = response.data.fields[i].label;
                        this.context.displayComponents[i]["repeaterName"] = response.data.fields[i].name;
                        this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                        this.context.displayComponents[i]["repeaterRequired"] = response.data.fields[i].required; 
                        this.context.setDisplayComponents(this.context.displayComponents);
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("tab").click();
                        if(response.data.fields[i].sub_fields.length > 0) {
                            for(var j=0; j<response.data.fields[i].sub_fields.length; j++) {
                                if(response.data.fields[i].sub_fields[j].type === "textfield") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["textLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["textName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["textInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["textRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["textDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["textPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayRepeaterComponents[j]["textPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["textAppend"] = response.data.fields[i].sub_fields[j].append;
                                    this.context.displayRepeaterComponents[j]["textCharacterLimit"] = response.data.fields[i].sub_fields[j].maxlength;
                                    // this.context.displayRepeaterComponents[j]["textConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["textWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Settings Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("textfield").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "textarea") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["textAreaLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["textAreaName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["textAreaInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["textAreaRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["textAreaDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["textAreaPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayRepeaterComponents[j]["textAreaPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["textAreaAppend"] = response.data.fields[i].sub_fields[j].append;
                                    this.context.displayRepeaterComponents[j]["textAreaCharacterLimit"] = response.data.fields[i].sub_fields[j].character_limit;                        
                                    this.context.displayRepeaterComponents[j]["textAreaRows"] = response.data.fields[i].sub_fields[j].rows;
                                    // this.context.displayRepeaterComponents[j]["textAreaNewLines"] = {"label": response.data.fields[i].sub_fields[j].newlines, "value": response.data.fields[i].sub_fields[j].newlines};
                                    // this.context.displayRepeaterComponents[j]["textAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["textareaWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("textarea").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "number") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["numberLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["numberName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["numberInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["numberRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["numberDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["numberPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayRepeaterComponents[j]["numberPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["numberAppend"] = response.data.fields[i].sub_fields[j].append;
                                    // this.context.displayRepeaterComponents[j]["numberMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                    // this.context.displayRepeaterComponents[j]["numberMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                    // this.context.displayRepeaterComponents[j]["numberStepSize"] = response.data.fields[i].sub_fields[j].step_size;                    
                                    // this.context.displayRepeaterComponents[j]["numberConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["numberWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("number").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "range") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["rangeLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["rangeName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["rangeInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["rangeRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["rangeDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    // this.context.displayRepeaterComponents[j]["rangeMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                    // this.context.displayRepeaterComponents[j]["rangeMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                    // this.context.displayRepeaterComponents[j]["rangeStepSize"] = response.data.fields[i].sub_fields[j].step_size; 
                                    this.context.displayRepeaterComponents[j]["rangePrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["rangeAppend"] = response.data.fields[i].sub_fields[j].append;            
                                    // this.context.displayRepeaterComponents[j]["rangeConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["rangeWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("range").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "email") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["emailLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["emailName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["emailInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["emailRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["emailDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["emailPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayRepeaterComponents[j]["emailPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["emailAppend"] = response.data.fields[i].sub_fields[j].append;
                                    // this.context.displayRepeaterComponents[j]["emailConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["emailWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("email").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "url") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["urlLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["urlName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["urlInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["urlRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["urlDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["urlPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    // this.context.displayRepeaterComponents[j]["urlConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["urlWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("url").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "password") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["passwordLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["passwordName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["passwordInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["passwordRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["passwordPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                    this.context.displayRepeaterComponents[j]["passwordPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                    this.context.displayRepeaterComponents[j]["passwordAppend"] = response.data.fields[i].sub_fields[j].append;                        
                                    // this.context.displayRepeaterComponents[j]["passwwordConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["passwordWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("password").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "image") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["imageLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["imageName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["imageInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["imageRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["imagePreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;                     
                                    this.context.displayRepeaterComponents[j]["imageFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayRepeaterComponents[j]["imageReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["radiobuttonImageArray"] = response.data.fields[i].sub_fields[j].return_format[0].imageArray;
                                    this.context.displayRepeaterComponents[j]["radiobuttonImageUrl"] = response.data.fields[i].sub_fields[j].return_format[1].imageUrl;
                                    this.context.displayRepeaterComponents[j]["radiobuttonImageId"] = response.data.fields[i].sub_fields[j].return_format[2].imageId;
                        
                                    // this.context.displayRepeaterComponents[j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                    // this.context.displayRepeaterComponents[j]["imageMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                    // this.context.displayRepeaterComponents[j]["imageMaximum"] = response.data.fields[i].sub_fields[j].maximum;
                                    // this.context.displayRepeaterComponents[j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("image").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "gallery") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["galleryLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["galleryName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["galleryInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["galleryRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["galleryPreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;
                                    this.context.displayRepeaterComponents[j]["galleryFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayRepeaterComponents[j]["galleryReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["radiobuttonGalleryArray"] = response.data.fields[i].sub_fields[j].return_format[0].galleryArray;
                                    this.context.displayRepeaterComponents[j]["radiobuttonGalleryUrl"] = response.data.fields[i].sub_fields[j].return_format[1].galleryUrl;
                                    this.context.displayRepeaterComponents[j]["radiobuttonGalleryId"] = response.data.fields[i].sub_fields[j].return_format[2].galleryId;
                        
                                    // this.context.displayRepeaterComponents[j]["galleryLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                    // this.context.displayRepeaterComponents[j]["galleryMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                    // this.context.displayRepeaterComponents[j]["galleryMaximum"] = response.data.fields[i].sub_fields[j].maximum;                     
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("image").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "file") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["fileLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["fileName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["fileInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["fileRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["fileFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                    this.context.displayRepeaterComponents[j]["fileReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["radiobuttonFileArray"] = response.data.fields[i].sub_fields[j].return_format[0].fileArray;
                                    this.context.displayRepeaterComponents[j]["radiobuttonFileUrl"] = response.data.fields[i].sub_fields[j].return_format[1].fileUrl;
                                    this.context.displayRepeaterComponents[j]["radiobuttonFileId"] = response.data.fields[i].sub_fields[j].return_format[2].fileId;
                        
                                    // this.context.displayRepeaterComponents[j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("file").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "oEmbed") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["oEmbedLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["oEmbedName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["oembedInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["oEmbedRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["embedSize"] = response.data.fields[i].sub_fields[j].embed_size;
                                    // this.context.displayRepeaterComponents[j]["oembedConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("oEmbed").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "wysiwyg") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["wysiwygLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["wysiwygName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["wysiwygInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                    this.context.displayRepeaterComponents[j]["wysiwygRequired"] = response.data.fields[i].sub_fields[j].required;
                                    this.context.displayRepeaterComponents[j]["wysiwygDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;                   
                                    this.context.displayRepeaterComponents[j]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].sub_fields[j].show_media_upload_buttons;
                        
                                    // this.context.displayRepeaterComponents[j]["wysiwygToolbar"] = response.data.fields[i].sub_fields[j].toolbar;
                                    // this.context.displayRepeaterComponents[j]["wysiwygTabs"] = response.data.fields[i].sub_fields[j].tabs;     
                                    // this.context.displayRepeaterComponents[j]["wysiwygDelayInitialization"] = response.data.fields[i].sub_fields[j].delay_intialization;
                                    // this.context.displayRepeaterComponents[j]["wysiwygConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("wysiwyg").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "select") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["selectLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["selectName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["selectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["selectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["selectChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayRepeaterComponents[j]["selectDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                    //this.context.displayRepeaterComponents[j]["selectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                    //this.context.displayRepeaterComponents[j]["selectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayRepeaterComponents[j]["selectStylisedUI"] = response.data.fields[i].sub_fields[j].stylish_ui;
                                    //this.context.displayRepeaterComponents[j]["selectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayRepeaterComponents[j]["selectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["selectWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("select").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "checkbox") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["checkboxLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["checkboxName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["checkboxRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["checkboxInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["checkboxChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayRepeaterComponents[j]["checkboxDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["checkboxLayout"] = response.data.fields[i].sub_fields[j].layout; 
                        
                                    this.context.displayRepeaterComponents[j]["checkboxVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                    this.context.displayRepeaterComponents[j]["checkboxHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                    
                                    // this.context.displayRepeaterComponents[j]["checkboxAllowCustom"] = response.data.fields[i].sub_fields[j].allow_custom; 
                                    //this.context.displayRepeaterComponents[j]["checkboxToggle"] = response.data.fields[i].sub_fields[j].toggle;
                                    //this.context.displayRepeaterComponents[j]["checkboxReturnFormat"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayRepeaterComponents[j]["checkboxConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["checkboxWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("checkbox").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "radiobutton") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["radiobuttonLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["radiobuttonName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["radiobuttonRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["radiobuttonInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["radiobuttonChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayRepeaterComponents[j]["radiobuttonDefault"] = response.data.fields[i].sub_fields[j].default_value;
                                    this.context.displayRepeaterComponents[j]["radiobuttonLayout"] = response.data.fields[i].sub_fields[j].layout; 
                        
                                    this.context.displayRepeaterComponents[j]["radiobuttonVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                    this.context.displayRepeaterComponents[j]["radiobuttonHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                    
                                    //this.context.displayRepeaterComponents[j]["radiobuttonAllownull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    // this.context.displayRepeaterComponents[j]["radiobuttonOther"] = response.data.fields[i].sub_fields[j].other;
                                    //this.context.displayRepeaterComponents[j]["radiobuttonReturnFormat"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayRepeaterComponents[j]["radiobuttonConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["radiobuttonWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("radiobutton").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "buttongroup") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["buttonGroupLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["buttonGroupName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["buttonGroupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["buttonGroupInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["buttonGroupChoices"] = response.data.fields[i].sub_fields[j].choices;
                                    this.context.displayRepeaterComponents[j]["buttonGroupDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                        
                                    //this.context.displayRepeaterComponents[j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    //this.context.displayRepeaterComponents[j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; 
                                    //this.context.displayRepeaterComponents[j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
                                    // this.context.displayRepeaterComponents[j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("buttongroup").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "truefalse") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["trueFalseLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["trueFalseName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["trueFalseRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["trueFalseInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["trueFalseMessage"] = response.data.fields[i].sub_fields[j].message;
                                    this.context.displayRepeaterComponents[j]["trueFalseDefault"] = response.data.fields[i].sub_fields[j].default; 
                                    // this.context.displayRepeaterComponents[j]["trueFalseStylisedUi"] = response.data.fields[i].sub_fields[j].stylised_ui;
                                    // this.context.displayRepeaterComponents[j]["trueFalseConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["trueFalseWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("truefalse").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "link") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["linkLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["linkName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["linkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["linkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["linkReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
                        
                                    this.context.displayRepeaterComponents[j]["linkLinkArray"] = response.data.fields[i].sub_fields[j].return_value[0].linkarray;
                                    this.context.displayRepeaterComponents[j]["linkLinkUrl"] = response.data.fields[i].sub_fields[j].return_value[1].linkurl;
                                    
                                    // this.context.displayRepeaterComponents[j]["linkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["linkWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("link").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "postobject") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["postObjectLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["postObjectName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["postObjectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["postObjectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["postObjectFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayRepeaterComponents[j]["postObjectFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                    this.context.displayRepeaterComponents[j]["postObjectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["postObjectPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                    this.context.displayRepeaterComponents[j]["postObjectPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                    
                                    //this.context.displayRepeaterComponents[j]["postObjectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    //this.context.displayRepeaterComponents[j]["postObjectSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayRepeaterComponents[j]["postObjectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["postObjectAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("postobject").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "pagelink") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["pageLinkLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["pageLinkName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["pageLinkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["pageLinkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["pageLinkFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayRepeaterComponents[j]["pageLinkAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                    this.context.displayRepeaterComponents[j]["pageLinkFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                    this.context.displayRepeaterComponents[j]["pageLinkSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                    // this.context.displayRepeaterComponents[j]["pageLinkAllowArchives"] = response.data.fields[i].sub_fields[j].allow_archives_urls;
                                    // this.context.displayRepeaterComponents[j]["pageLinkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["pageLinkareaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("pagelink").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "relationship") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["relationshipLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["relationshipName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["relationshipRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["relationshipInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["relationshipFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                    this.context.displayRepeaterComponents[j]["relationshipFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy; 
                                    this.context.displayRepeaterComponents[j]["relationshipMinimumPosts"] = response.data.fields[i].sub_fields[j].minimum_posts;
                                    this.context.displayRepeaterComponents[j]["relationshipMaximumPosts"] = response.data.fields[i].sub_fields[j].maximum_posts;
                                    this.context.displayRepeaterComponents[j]["relationshipReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["relationshipPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                    this.context.displayRepeaterComponents[j]["relationshipPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                    
                                    // this.context.displayRepeaterComponents[j]["relationshipFilters"] = response.data.fields[i].sub_fields[j].filters;
                                    // this.context.displayRepeaterComponents[j]["relationshipElements"] = response.data.fields[i].sub_fields[j].elements; 
                                    // this.context.displayRepeaterComponents[j]["relationshipConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["relationshipAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("relationship").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "taxonomy") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["taxonomyLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["taxonomyName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["taxonomyRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["taxonomyInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["taxonomyTaxonomy"] = response.data.fields[i].sub_fields[j].taxonomy; 
                                    this.context.displayRepeaterComponents[j]["taxonomyObject"] = response.data.fields[i].sub_fields[j].return_value;
                        
                                    this.context.displayRepeaterComponents[j]["taxonomyTermObject"] = response.data.fields[i].sub_fields[j].return_value[0].termobject;
                                    this.context.displayRepeaterComponents[j]["taxonomyTermId"] = response.data.fields[i].sub_fields[j].return_value[1].termid;
                                    
                                    //  this.context.displayRepeaterComponents[j]["taxonomyAppearance"] = response.data.fields[i].sub_fields[j].appearance;
                                    // this.context.displayRepeaterComponents[j]["taxonomyCreateTerms"] = response.data.fields[i].sub_fields[j].create_terms; 
                                    // this.context.displayRepeaterComponents[j]["taxonomySaveTerms"] = response.data.fields[i].sub_fields[j].save_terms;
                                    // this.context.displayRepeaterComponents[j]["taxonomyLoadTerms"] = response.data.fields[i].sub_fields[j].load_terms;
                                    // this.context.displayRepeaterComponents[j]["taxonomyConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("taxonomy").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "user") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["userLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["userName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["userRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["userInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["userAreaNewLines"] = response.data.fields[i].sub_fields[j].filter_by_role; 
                                    this.context.displayRepeaterComponents[j]["userRadioButtonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                        
                                    this.context.displayRepeaterComponents[j]["radiobuttonUserArray"] = response.data.fields[i].sub_fields[j].return_format[0].userarray;
                                    this.context.displayRepeaterComponents[j]["radiobuttonUserObject"] = response.data.fields[i].sub_fields[j].return_format[1].userobject;
                                    this.context.displayRepeaterComponents[j]["radiobuttonUserId"] = response.data.fields[i].sub_fields[j].return_format[2].userid;
                        
                                    //this.context.displayRepeaterComponents[j]["userAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                    //this.context.displayRepeaterComponents[j]["userSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values;
                                    // this.context.displayRepeaterComponents[j]["userAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["userAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("user").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "googlemap") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["googleMapLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["googleMapName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["googleMapRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["googleMapInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["googleMapCenter"] = response.data.fields[i].sub_fields[j].center;
                                    this.context.displayRepeaterComponents[j]["googleMapZoom"] = response.data.fields[i].sub_fields[j].zoom;
                                    this.context.displayRepeaterComponents[j]["googleMapHeight"] = response.data.fields[i].sub_fields[j].height;
                                    // this.context.displayRepeaterComponents[j]["googleMapConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["googleMapWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("googlemap").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "datepicker") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["datePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["datePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["datePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["datePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["datePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayRepeaterComponents[j]["datePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayRepeaterComponents[j]["datePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                    // this.context.displayRepeaterComponents[j]["datePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["datePickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("datepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "datetimepicker") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["dateTimePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["dateTimePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["dateTimePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["dateTimePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["dateTimePickerDisplayType"] = response.data.fields[i].sub_fields[j].display_type; 
                                    
                                    this.context.setDatePicker(response.data.fields[i].sub_fields[j].display_type[0].date);
                                    this.context.setTimePicker(response.data.fields[i].sub_fields[j].display_type[1].time);
                                    this.context.setDateTimePicker(response.data.fields[i].sub_fields[j].display_type[2].both);
                        
                                    this.context.displayRepeaterComponents[j]["dateTimeValueDate"] = response.data.fields[i].sub_fields[j].display_type[0].date; 
                                    this.context.displayRepeaterComponents[j]["dateTimeValueTime"] = response.data.fields[i].sub_fields[j].display_type[1].time; 
                                    this.context.displayRepeaterComponents[j]["dateTimeValueBoth"] = response.data.fields[i].sub_fields[j].display_type[2].both; 
                        
                                    this.context.displayRepeaterComponents[j]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayRepeaterComponents[j]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayRepeaterComponents[j]["dateTimePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                    // this.context.displayRepeaterComponents[j]["dateTimePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("datetimepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "timepicker") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["timePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["timePickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["timePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["timePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["timePickerHourMinuteDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                    this.context.displayRepeaterComponents[j]["timePickerHourMinuteReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                    // this.context.displayRepeaterComponents[j]["timePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["timePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("timepicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "colorpicker") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["colorPickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["colorPickerName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["colorPickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["colorPickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["colorPickerDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                    // this.context.displayRepeaterComponents[j]["colorPickerConditional"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["colorPickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("colorpicker").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "message") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["messageLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["messageName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["messageRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["messageNewLines"] = response.data.fields[i].sub_fields[j].new_lines; 
                                    this.context.displayRepeaterComponents[j]["messageArea"] = response.data.fields[i].sub_fields[j].message;
                                    this.context.displayRepeaterComponents[j]["messageAreaEscapeHtml"] = response.data.fields[i].sub_fields[j].escape_html;
                                    // this.context.displayRepeaterComponents[j]["messageAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    // this.context.displayRepeaterComponents[j]["messageAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("message").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "accordion") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["accordionLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["accordionName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["accordionRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["accordionInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                    this.context.displayRepeaterComponents[j]["accordionOpen"] = response.data.fields[i].sub_fields[j].open;
                                    this.context.displayRepeaterComponents[j]["accordionMultiExpand"] = response.data.fields[i].sub_fields[j].multi_expand;
                                    //this.context.displayRepeaterComponents[j]["accordionConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    this.context.displayRepeaterComponents[j]["accordionEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("accordion").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "tab") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["tabLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["tabName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["tabRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.displayRepeaterComponents[j]["tabPlacement"] = response.data.fields[i].sub_fields[j].placement; 
                                    this.context.displayRepeaterComponents[j]["tabEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                    //this.context.displayRepeaterComponents[j]["tabConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("tab").click();
                                }
                                if(response.data.fields[i].sub_fields[j].type === "group") {
                                    this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayRepeaterComponents[j]["groupLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayRepeaterComponents[j]["groupName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayRepeaterComponents[j]["groupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                    if(response.data.fields[i].sub_fields[j].sub_fields[j].length > 0) {
                        
                                    }
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("tab").click();
                                } 
                            }
                        }
                    }                   
                }
                this.setState({showModal: true});
            }
        }
        catch(e) {
            console.log("Exception",e)
        }
    }

    async publishModalCustomFields() {
        console.log("Group Name", this.state.groupName);
        var formData = new FormData();
        formData.set('action', 'ultimate_group_field');
        formData.set('field_group_name', this.state.groupName);

        for(var i=0; i<this.context.displayGroupComponents.length; i++) {
            
            if(this.context.displayGroupComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayGroupComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].textLabel !== "undefined") ? this.context.displayGroupComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].textName !== "undefined") ? this.context.displayGroupComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].textInstructions !== "undefined") ? this.context.displayGroupComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].textRequired !== "undefined") ? this.context.displayGroupComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].textDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].textPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].textPrepend !== "undefined") ? this.context.displayGroupComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].textAppend !== "undefined") ? this.context.displayGroupComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayGroupComponents[i].textCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayGroupComponents[i].textConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayGroupComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].textWrapperAttributes : ""}
                ] 
        
                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].textAreaLabel !== "undefined") ? this.context.displayGroupComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].textAreaName !== "undefined") ? this.context.displayGroupComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].textAreaInstructions !== "undefined") ? this.context.displayGroupComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].textAreaRequired !== "undefined") ? this.context.displayGroupComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayGroupComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayGroupComponents[i].textAreaRows !== "undefined") ? this.context.displayGroupComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayGroupComponents[i].textAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayGroupComponents[i].numberLabel !== "undefined") ? this.context.displayGroupComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayGroupComponents[i].numberName !== "undefined") ? this.context.displayGroupComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayGroupComponents[i].numberInstructions !== "undefined") ? this.context.displayGroupComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayGroupComponents[i].numberRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayGroupComponents[i].numberDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayGroupComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayGroupComponents[i].numberPrepend !== "undefined") ? this.context.displayGroupComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayGroupComponents[i].numberAppend !== "undefined") ? this.context.displayGroupComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayGroupComponents[i].numberMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayGroupComponents[i].numberMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayGroupComponents[i].numberStepSize !== "undefined") ? this.context.displayGroupComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayGroupComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.groupData[i] = obj;        
            }            
            if(this.context.displayGroupComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].rangeLabel !== "undefined") ? this.context.displayGroupComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].rangeName !== "undefined") ? this.context.displayGroupComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayGroupComponents[i].rangeInstructions !== "undefined") ? this.context.displayGroupComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].rangeRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayGroupComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayGroupComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayGroupComponents[i].rangeStepSize !== "undefined") ? this.context.displayGroupComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].rangePrepend !== "undefined") ? this.context.displayGroupComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].rangeAppend !== "undefined") ? this.context.displayGroupComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
            if(this.context.displayGroupComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].emailLabel !== "undefined") ? this.context.displayGroupComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].emailName !== "undefined") ? this.context.displayGroupComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].emailInstructions !== "undefined") ? this.context.displayGroupComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].emailRequired !== "undefined") ? this.context.displayGroupComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].emailDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].emailPrepend !== "undefined") ? this.context.displayGroupComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].emailAppend !== "undefined") ? this.context.displayGroupComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].urlLabel !== "undefined") ? this.context.displayGroupComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].urlName !== "undefined") ? this.context.displayGroupComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].urlInstructions !== "undefined") ? this.context.displayGroupComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].urlRequired !== "undefined") ? this.context.displayGroupComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].urlDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].passwordLabel !== "undefined") ? this.context.displayGroupComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].passwordName !== "undefined") ? this.context.displayGroupComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].passwordInstructions !== "undefined") ? this.context.displayGroupComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].passwordRequired !== "undefined") ? this.context.displayGroupComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].passwordPrepend !== "undefined") ? this.context.displayGroupComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].passwordAppend !== "undefined") ? this.context.displayGroupComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i].imageLabel !== "undefined") ? this.context.displayGroupComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].imageName !== "undefined") ? this.context.displayGroupComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].imageInstructions !== "undefined") ? this.context.displayGroupComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].imageRequired !== "undefined") ? this.context.displayGroupComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].imageReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayGroupComponents[i].imagePreviewSize !== "undefined") ? this.context.displayGroupComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayGroupComponents[i].imageLibrary !== "undefined") ? this.context.displayGroupComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i].imageMinimum !== "undefined") ? this.context.displayGroupComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i].imageMaximum !== "undefined") ? this.context.displayGroupComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i].imageFileType !== "undefined") ? this.context.displayGroupComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayGroupComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i].galleryLabel !== "undefined") ? this.context.displayGroupComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].galleryName !== "undefined") ? this.context.displayGroupComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].galleryInstructions !== "undefined") ? this.context.displayGroupComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].galleryRequired !== "undefined") ? this.context.displayGroupComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayGroupComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayGroupComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayGroupComponents[i].galleryLibrary !== "undefined") ? this.context.displayGroupComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i].galleryMinimum !== "undefined") ? this.context.displayGroupComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i].galleryMaximum !== "undefined") ? this.context.displayGroupComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i].galleryFileType !== "undefined") ? this.context.displayGroupComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i]["fileLabel"] !== "undefined") ? this.context.displayGroupComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i]["fileName"] !== "undefined") ? this.context.displayGroupComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayGroupComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i]["fileRequired"] !== "undefined") ? this.context.displayGroupComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayGroupComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayGroupComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayGroupComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i]["fileFileType"] !== "undefined") ? this.context.displayGroupComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
            if(this.context.displayGroupComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].oEmbedLabel !== "undefined") ? this.context.displayGroupComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].oEmbedName !== "undefined") ? this.context.displayGroupComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].oembedInstructions !== "undefined") ? this.context.displayGroupComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].oEmbedRequired !== "undefined") ? this.context.displayGroupComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayGroupComponents[i].embedSize !== "undefined") ? this.context.displayGroupComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayGroupComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayGroupComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayGroupComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayGroupComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayGroupComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
        
            if(this.context.displayGroupComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].selectLabel !== "undefined") ? this.context.displayGroupComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].selectName !== "undefined") ? this.context.displayGroupComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].selectInstructions !== "undefined") ? this.context.displayGroupComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].selectRequired !== "undefined") ? this.context.displayGroupComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].selectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].selectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayGroupComponents[i].selectStylisedUI !== "undefined") ? this.context.displayGroupComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayGroupComponents[i].selectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].checkboxLabel !== "undefined") ? this.context.displayGroupComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].checkboxName !== "undefined") ? this.context.displayGroupComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].checkboxInstructions !== "undefined") ? this.context.displayGroupComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].checkboxRequired !== "undefined") ? this.context.displayGroupComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayGroupComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayGroupComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayGroupComponents[i].checkboxLayout !== "undefined") ? this.context.displayGroupComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayGroupComponents[i].checkboxToggle !== "undefined") ? this.context.displayGroupComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].radiobuttonName !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayGroupComponents[i].radiobuttonOther !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayGroupComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].buttonGroupName !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayGroupComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].trueFalseLabel !== "undefined") ? this.context.displayGroupComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].trueFalseName !== "undefined") ? this.context.displayGroupComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayGroupComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].trueFalseRequired !== "undefined") ? this.context.displayGroupComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayGroupComponents[i].trueFalseMessage !== "undefined") ? this.context.displayGroupComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayGroupComponents[i].trueFalseDefault !== "undefined") ? this.context.displayGroupComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayGroupComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayGroupComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].linkLabel !== "undefined") ? this.context.displayGroupComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].linkName !== "undefined") ? this.context.displayGroupComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].linkInstructions !== "undefined") ? this.context.displayGroupComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].linkRequired !== "undefined") ? this.context.displayGroupComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayGroupComponents[i].linkReturnValue !== "undefined") ? this.context.displayGroupComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].postObjectLabel !== "undefined") ? this.context.displayGroupComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].postObjectName !== "undefined") ? this.context.displayGroupComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].postObjectInstructions !== "undefined") ? this.context.displayGroupComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].postObjectRequired !== "undefined") ? this.context.displayGroupComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].pageLinkLabel !== "undefined") ? this.context.displayGroupComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].pageLinkName !== "undefined") ? this.context.displayGroupComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayGroupComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].pageLinkRequired !== "undefined") ? this.context.displayGroupComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayGroupComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayGroupComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayGroupComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].relationshipLabel !== "undefined") ? this.context.displayGroupComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].relationshipName !== "undefined") ? this.context.displayGroupComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].relationshipInstructions !== "undefined") ? this.context.displayGroupComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].relationshipRequired !== "undefined") ? this.context.displayGroupComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayGroupComponents[i].relationshipFilters !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayGroupComponents[i].relationshipElements !== "undefined") ? this.context.displayGroupComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayGroupComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayGroupComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].taxonomyLabel !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].taxonomyName !== "undefined") ? this.context.displayGroupComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayGroupComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayGroupComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].taxonomyRequired !== "undefined") ? this.context.displayGroupComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayGroupComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayGroupComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayGroupComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayGroupComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayGroupComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayGroupComponents[i].taxonomyObject !== "undefined") ? this.context.displayGroupComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayGroupComponents[i].userLabel !== "undefined") ? this.context.displayGroupComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayGroupComponents[i].userName !== "undefined") ? this.context.displayGroupComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayGroupComponents[i].userInstructions !== "undefined") ? this.context.displayGroupComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayGroupComponents[i].userRequired !== "undefined") ? this.context.displayGroupComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayGroupComponents[i].userAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayGroupComponents[i].userAllowNull !== "undefined") ? this.context.displayGroupComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayGroupComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayGroupComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayGroupComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.groupData[i] = obj;
                }
            if(this.context.displayGroupComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].googleMapLabel !== "undefined") ? this.context.displayGroupComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].googleMapName !== "undefined") ? this.context.displayGroupComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].googleMapInstructions !== "undefined") ? this.context.displayGroupComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].googleMapRequired !== "undefined") ? this.context.displayGroupComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayGroupComponents[i].googleMapCenter !== "undefined") ? this.context.displayGroupComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayGroupComponents[i].googleMapZoom !== "undefined") ? this.context.displayGroupComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayGroupComponents[i].googleMapHeight !== "undefined") ? this.context.displayGroupComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].datePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].datePickerName !== "undefined") ? this.context.displayGroupComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].datePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].datePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayGroupComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].dateTimePickerName !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayGroupComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }  
            if(this.context.displayGroupComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].timePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].timePickerName !== "undefined") ? this.context.displayGroupComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].timePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].timePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].colorPickerLabel !== "undefined") ? this.context.displayGroupComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].colorPickerName !== "undefined") ? this.context.displayGroupComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].colorPickerRequired !== "undefined") ? this.context.displayGroupComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].colorPickerConditional !== "undefined") ? this.context.displayGroupComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].messageLabel !== "undefined") ? this.context.displayGroupComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayGroupComponents[i].messageName !== "undefined") ? this.context.displayGroupComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayGroupComponents[i].messageRequired !== "undefined") ? this.context.displayGroupComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayGroupComponents[i].messageArea !== "undefined") ? this.context.displayGroupComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayGroupComponents[i].messageNewLines !== "undefined") ? this.context.displayGroupComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayGroupComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayGroupComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].accordionLabel !== "undefined") ? this.context.displayGroupComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].accordionName !== "undefined") ? this.context.displayGroupComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayGroupComponents[i].accordionRequired !== "undefined") ? this.context.displayGroupComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayGroupComponents[i].accordionInstructions !== "undefined") ? this.context.displayGroupComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayGroupComponents[i].accordionOpen !== "undefined") ? this.context.displayGroupComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayGroupComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayGroupComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayGroupComponents[i].accordionEndPoint !== "undefined") ? this.context.displayGroupComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            
            if(this.context.displayGroupComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].tabLabel !== "undefined") ? this.context.displayGroupComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].tabName !== "undefined") ? this.context.displayGroupComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayGroupComponents[i].tabRequired !== "undefined") ? this.context.displayGroupComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayGroupComponents[i].tabPlacement !== "undefined") ? this.context.displayGroupComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayGroupComponents[i].tabEndPoint !== "undefined") ? this.context.displayGroupComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        
            if(this.context.displayGroupComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].groupLabel !== "undefined") ? this.context.displayGroupComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].groupName !== "undefined") ? this.context.displayGroupComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayGroupComponents[i].groupRequired !== "undefined") ? this.context.displayGroupComponents[i].groupRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        
            if(this.context.displayGroupComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].repeaterLabel !== "undefined") ? this.context.displayGroupComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].repeaterName !== "undefined") ? this.context.displayGroupComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayGroupComponents[i].repeaterRequired !== "undefined") ? this.context.displayGroupComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        }


        for(var i=0; i<this.context.displayRepeaterComponents.length; i++) {
            
            if(this.context.displayRepeaterComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayRepeaterComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].textLabel !== "undefined") ? this.context.displayRepeaterComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].textName !== "undefined") ? this.context.displayRepeaterComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].textInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].textRequired !== "undefined") ? this.context.displayRepeaterComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].textDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].textPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].textPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].textAppend !== "undefined") ? this.context.displayRepeaterComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayRepeaterComponents[i].textCharacterLimit !== "undefined") ? this.context.displayRepeaterComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayRepeaterComponents[i].textConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayRepeaterComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].textWrapperAttributes : ""}
                ] 
        
                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].textAreaLabel !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].textAreaName !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].textAreaInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].textAreaRequired !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayRepeaterComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayRepeaterComponents[i].textAreaRows !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayRepeaterComponents[i].textAreaNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayRepeaterComponents[i].numberLabel !== "undefined") ? this.context.displayRepeaterComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayRepeaterComponents[i].numberName !== "undefined") ? this.context.displayRepeaterComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayRepeaterComponents[i].numberInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayRepeaterComponents[i].numberRequired !== "undefined") ? this.context.displayRepeaterComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayRepeaterComponents[i].numberDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayRepeaterComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayRepeaterComponents[i].numberPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayRepeaterComponents[i].numberAppend !== "undefined") ? this.context.displayRepeaterComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayRepeaterComponents[i].numberMinimumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayRepeaterComponents[i].numberMaximumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayRepeaterComponents[i].numberStepSize !== "undefined") ? this.context.displayRepeaterComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayRepeaterComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;        
            }            
            if(this.context.displayRepeaterComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].rangeLabel !== "undefined") ? this.context.displayRepeaterComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].rangeName !== "undefined") ? this.context.displayRepeaterComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].rangeInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].rangeRequired !== "undefined") ? this.context.displayRepeaterComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayRepeaterComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayRepeaterComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayRepeaterComponents[i].rangeStepSize !== "undefined") ? this.context.displayRepeaterComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].rangePrepend !== "undefined") ? this.context.displayRepeaterComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].rangeAppend !== "undefined") ? this.context.displayRepeaterComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].emailLabel !== "undefined") ? this.context.displayRepeaterComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].emailName !== "undefined") ? this.context.displayRepeaterComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].emailInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].emailRequired !== "undefined") ? this.context.displayRepeaterComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].emailDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].emailPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].emailAppend !== "undefined") ? this.context.displayRepeaterComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].urlLabel !== "undefined") ? this.context.displayRepeaterComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].urlName !== "undefined") ? this.context.displayRepeaterComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].urlInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].urlRequired !== "undefined") ? this.context.displayRepeaterComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].urlDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].passwordLabel !== "undefined") ? this.context.displayRepeaterComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].passwordName !== "undefined") ? this.context.displayRepeaterComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].passwordInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].passwordRequired !== "undefined") ? this.context.displayRepeaterComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].passwordPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].passwordAppend !== "undefined") ? this.context.displayRepeaterComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i].imageLabel !== "undefined") ? this.context.displayRepeaterComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].imageName !== "undefined") ? this.context.displayRepeaterComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].imageInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].imageRequired !== "undefined") ? this.context.displayRepeaterComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].imageReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayRepeaterComponents[i].imagePreviewSize !== "undefined") ? this.context.displayRepeaterComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayRepeaterComponents[i].imageLibrary !== "undefined") ? this.context.displayRepeaterComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i].imageMinimum !== "undefined") ? this.context.displayRepeaterComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i].imageMaximum !== "undefined") ? this.context.displayRepeaterComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i].imageFileType !== "undefined") ? this.context.displayRepeaterComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayRepeaterComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i].galleryLabel !== "undefined") ? this.context.displayRepeaterComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].galleryName !== "undefined") ? this.context.displayRepeaterComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].galleryInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].galleryRequired !== "undefined") ? this.context.displayRepeaterComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayRepeaterComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayRepeaterComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayRepeaterComponents[i].galleryLibrary !== "undefined") ? this.context.displayRepeaterComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i].galleryMinimum !== "undefined") ? this.context.displayRepeaterComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i].galleryMaximum !== "undefined") ? this.context.displayRepeaterComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i].galleryFileType !== "undefined") ? this.context.displayRepeaterComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i]["fileLabel"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i]["fileName"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i]["fileRequired"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayRepeaterComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i]["fileFileType"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
            if(this.context.displayRepeaterComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].oEmbedLabel !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].oEmbedName !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].oembedInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].oEmbedRequired !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayRepeaterComponents[i].embedSize !== "undefined") ? this.context.displayRepeaterComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayRepeaterComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayRepeaterComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayRepeaterComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayRepeaterComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].selectLabel !== "undefined") ? this.context.displayRepeaterComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].selectName !== "undefined") ? this.context.displayRepeaterComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].selectInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].selectRequired !== "undefined") ? this.context.displayRepeaterComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].selectChoices !== "undefined") ? this.context.displayRepeaterComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].selectChoices !== "undefined") ? this.context.displayRepeaterComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayRepeaterComponents[i].selectDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].selectDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].selectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].selectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayRepeaterComponents[i].selectStylisedUI !== "undefined") ? this.context.displayRepeaterComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayRepeaterComponents[i].selectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].checkboxLabel !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].checkboxName !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].checkboxInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].checkboxRequired !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].checkboxChoices !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].checkboxChoices !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayRepeaterComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].checkboxLayout !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayRepeaterComponents[i].checkboxToggle !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].radiobuttonName !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayRepeaterComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayRepeaterComponents[i].radiobuttonOther !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].buttonGroupName !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayRepeaterComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].trueFalseLabel !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].trueFalseName !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].trueFalseRequired !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayRepeaterComponents[i].trueFalseMessage !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayRepeaterComponents[i].trueFalseDefault !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayRepeaterComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].linkLabel !== "undefined") ? this.context.displayRepeaterComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].linkName !== "undefined") ? this.context.displayRepeaterComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].linkInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].linkRequired !== "undefined") ? this.context.displayRepeaterComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayRepeaterComponents[i].linkReturnValue !== "undefined") ? this.context.displayRepeaterComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].postObjectLabel !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].postObjectName !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].postObjectInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].postObjectRequired !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].pageLinkLabel !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].pageLinkName !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].pageLinkRequired !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayRepeaterComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].relationshipLabel !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].relationshipName !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].relationshipInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].relationshipRequired !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayRepeaterComponents[i].relationshipFilters !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayRepeaterComponents[i].relationshipElements !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayRepeaterComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayRepeaterComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayRepeaterComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].taxonomyLabel !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].taxonomyName !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].taxonomyRequired !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayRepeaterComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayRepeaterComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayRepeaterComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayRepeaterComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayRepeaterComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayRepeaterComponents[i].taxonomyObject !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayRepeaterComponents[i].userLabel !== "undefined") ? this.context.displayRepeaterComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayRepeaterComponents[i].userName !== "undefined") ? this.context.displayRepeaterComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayRepeaterComponents[i].userInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayRepeaterComponents[i].userRequired !== "undefined") ? this.context.displayRepeaterComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayRepeaterComponents[i].userAreaNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayRepeaterComponents[i].userAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayRepeaterComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;
                }
            if(this.context.displayRepeaterComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].googleMapLabel !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].googleMapName !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].googleMapInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].googleMapRequired !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayRepeaterComponents[i].googleMapCenter !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayRepeaterComponents[i].googleMapZoom !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayRepeaterComponents[i].googleMapHeight !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].datePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].datePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].datePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].datePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayRepeaterComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].dateTimePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayRepeaterComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayRepeaterComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }  
            if(this.context.displayRepeaterComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].timePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].timePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].timePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].timePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].colorPickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].colorPickerName !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].colorPickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].colorPickerConditional !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].messageLabel !== "undefined") ? this.context.displayRepeaterComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayRepeaterComponents[i].messageName !== "undefined") ? this.context.displayRepeaterComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayRepeaterComponents[i].messageRequired !== "undefined") ? this.context.displayRepeaterComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayRepeaterComponents[i].messageArea !== "undefined") ? this.context.displayRepeaterComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayRepeaterComponents[i].messageNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayRepeaterComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].accordionLabel !== "undefined") ? this.context.displayRepeaterComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].accordionName !== "undefined") ? this.context.displayRepeaterComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].accordionRequired !== "undefined") ? this.context.displayRepeaterComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].accordionInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayRepeaterComponents[i].accordionOpen !== "undefined") ? this.context.displayRepeaterComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayRepeaterComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayRepeaterComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayRepeaterComponents[i].accordionEndPoint !== "undefined") ? this.context.displayRepeaterComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            
            if(this.context.displayRepeaterComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].tabLabel !== "undefined") ? this.context.displayRepeaterComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].tabName !== "undefined") ? this.context.displayRepeaterComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].tabRequired !== "undefined") ? this.context.displayRepeaterComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayRepeaterComponents[i].tabPlacement !== "undefined") ? this.context.displayRepeaterComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayRepeaterComponents[i].tabEndPoint !== "undefined") ? this.context.displayRepeaterComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].groupLabel !== "undefined") ? this.context.displayRepeaterComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].groupName !== "undefined") ? this.context.displayRepeaterComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].groupRequired !== "undefined") ? this.context.displayRepeaterComponents[i].groupRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].repeaterLabel !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].repeaterName !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].repeaterRequired !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        }

        for(var i=0; i<this.context.displayComponents.length; i++) {
            if(this.context.displayComponents[i].field_name === "textfield") {
                console.log("Display Components during publish", this.context.displayComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textLabel !== "undefined") ? this.context.displayComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textName !== "undefined") ? this.context.displayComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayComponents[i].textInstructions !== "undefined") ? this.context.displayComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textRequired !== "undefined") ? this.context.displayComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textDefaultValue !== "undefined") ? this.context.displayComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textPlaceholderText !== "undefined") ? this.context.displayComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].textPrepend !== "undefined") ? this.context.displayComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].textAppend !== "undefined") ? this.context.displayComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayComponents[i].textCharacterLimit !== "undefined") ? this.context.displayComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayComponents[i].textConditionalLogic !== "undefined") ? this.context.displayComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayComponents[i].textWrapperAttributes : ""}
                ] 

                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textAreaLabel !== "undefined") ? this.context.displayComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textAreaName !== "undefined") ? this.context.displayComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayComponents[i].textAreaInstructions !== "undefined") ? this.context.displayComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textAreaRequired !== "undefined") ? this.context.displayComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayComponents[i].textAreaRows !== "undefined") ? this.context.displayComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].numberLabel !== "undefined") ? this.context.displayComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].numberName !== "undefined") ? this.context.displayComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayComponents[i].numberInstructions !== "undefined") ? this.context.displayComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].numberRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i].numberDefaultValue !== "undefined") ? this.context.displayComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i].numberPrepend !== "undefined") ? this.context.displayComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i].numberAppend !== "undefined") ? this.context.displayComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayComponents[i].numberMinimumValue !== "undefined") ? this.context.displayComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayComponents[i].numberMaximumValue !== "undefined") ? this.context.displayComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayComponents[i].numberStepSize !== "undefined") ? this.context.displayComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;        
            }            
            if(this.context.displayComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].rangeLabel !== "undefined") ? this.context.displayComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].rangeName !== "undefined") ? this.context.displayComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayComponents[i].rangeInstructions !== "undefined") ? this.context.displayComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].rangeRequired !== "undefined") ? this.context.displayComponents[i].rangeRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayComponents[i].rangeStepSize !== "undefined") ? this.context.displayComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayComponents[i].rangePrepend !== "undefined") ? this.context.displayComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].rangeAppend !== "undefined") ? this.context.displayComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].emailLabel !== "undefined") ? this.context.displayComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].emailName !== "undefined") ? this.context.displayComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayComponents[i].emailInstructions !== "undefined") ? this.context.displayComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].emailRequired !== "undefined") ? this.context.displayComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].emailDefaultValue !== "undefined") ? this.context.displayComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].emailPrepend !== "undefined") ? this.context.displayComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].emailAppend !== "undefined") ? this.context.displayComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].urlLabel !== "undefined") ? this.context.displayComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].urlName !== "undefined") ? this.context.displayComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayComponents[i].urlInstructions !== "undefined") ? this.context.displayComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].urlRequired !== "undefined") ? this.context.displayComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].urlDefaultValue !== "undefined") ? this.context.displayComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].passwordLabel !== "undefined") ? this.context.displayComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].passwordName !== "undefined") ? this.context.displayComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayComponents[i].passwordInstructions !== "undefined") ? this.context.displayComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].passwordRequired !== "undefined") ? this.context.displayComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].passwordPrepend !== "undefined") ? this.context.displayComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].passwordAppend !== "undefined") ? this.context.displayComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].imageLabel !== "undefined") ? this.context.displayComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].imageName !== "undefined") ? this.context.displayComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayComponents[i].imageInstructions !== "undefined") ? this.context.displayComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].imageRequired !== "undefined") ? this.context.displayComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].imageReturnFormat !== "undefined") ? this.context.displayComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].imagePreviewSize !== "undefined") ? this.context.displayComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].imageLibrary !== "undefined") ? this.context.displayComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].imageMinimum !== "undefined") ? this.context.displayComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].imageMaximum !== "undefined") ? this.context.displayComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].imageFileType !== "undefined") ? this.context.displayComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].galleryLabel !== "undefined") ? this.context.displayComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].galleryName !== "undefined") ? this.context.displayComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayComponents[i].galleryInstructions !== "undefined") ? this.context.displayComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].galleryRequired !== "undefined") ? this.context.displayComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].galleryLibrary !== "undefined") ? this.context.displayComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].galleryMinimum !== "undefined") ? this.context.displayComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].galleryMaximum !== "undefined") ? this.context.displayComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].galleryFileType !== "undefined") ? this.context.displayComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["fileLabel"] !== "undefined") ? this.context.displayComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["fileName"] !== "undefined") ? this.context.displayComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["fileRequired"] !== "undefined") ? this.context.displayComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i]["fileFileType"] !== "undefined") ? this.context.displayComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].oEmbedLabel !== "undefined") ? this.context.displayComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].oEmbedName !== "undefined") ? this.context.displayComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayComponents[i].oembedInstructions !== "undefined") ? this.context.displayComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].oEmbedRequired !== "undefined") ? this.context.displayComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayComponents[i].embedSize !== "undefined") ? this.context.displayComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
        
            if(this.context.displayComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].selectLabel !== "undefined") ? this.context.displayComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].selectName !== "undefined") ? this.context.displayComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayComponents[i].selectInstructions !== "undefined") ? this.context.displayComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].selectRequired !== "undefined") ? this.context.displayComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].selectAllowNull !== "undefined") ? this.context.displayComponents[i].selectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].selectMultipleValues !== "undefined") ? this.context.displayComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayComponents[i].selectStylisedUI !== "undefined") ? this.context.displayComponents[i].selectStylisedUI : "" },
                    {"return_format": (typeof this.context.displayComponents[i].selectReturnFormat !== "undefined") ? this.context.displayComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].checkboxLabel !== "undefined") ? this.context.displayComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].checkboxName !== "undefined") ? this.context.displayComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayComponents[i].checkboxInstructions !== "undefined") ? this.context.displayComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].checkboxRequired !== "undefined") ? this.context.displayComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].checkboxLayout !== "undefined") ? this.context.displayComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].buttonGroupName !== "undefined") ? this.context.displayComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].trueFalseLabel !== "undefined") ? this.context.displayComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].trueFalseName !== "undefined") ? this.context.displayComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].trueFalseRequired !== "undefined") ? this.context.displayComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].trueFalseMessage !== "undefined") ? this.context.displayComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayComponents[i].trueFalseDefault !== "undefined") ? this.context.displayComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].linkLabel !== "undefined") ? this.context.displayComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].linkName !== "undefined") ? this.context.displayComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayComponents[i].linkInstructions !== "undefined") ? this.context.displayComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].linkRequired !== "undefined") ? this.context.displayComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayComponents[i].linkReturnValue !== "undefined") ? this.context.displayComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].postObjectLabel !== "undefined") ? this.context.displayComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].postObjectName !== "undefined") ? this.context.displayComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayComponents[i].postObjectInstructions !== "undefined") ? this.context.displayComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].postObjectRequired !== "undefined") ? this.context.displayComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].pageLinkLabel !== "undefined") ? this.context.displayComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].pageLinkName !== "undefined") ? this.context.displayComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].pageLinkRequired !== "undefined") ? this.context.displayComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].relationshipLabel !== "undefined") ? this.context.displayComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].relationshipName !== "undefined") ? this.context.displayComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayComponents[i].relationshipInstructions !== "undefined") ? this.context.displayComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].relationshipRequired !== "undefined") ? this.context.displayComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayComponents[i].relationshipFilters !== "undefined") ? this.context.displayComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayComponents[i].relationshipElements !== "undefined") ? this.context.displayComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayComponents[i].taxonomyObject !== "undefined") ? this.context.displayComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].userLabel !== "undefined") ? this.context.displayComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].userName !== "undefined") ? this.context.displayComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayComponents[i].userInstructions !== "undefined") ? this.context.displayComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].userRequired !== "undefined") ? this.context.displayComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayComponents[i].userAreaNewLines !== "undefined") ? this.context.displayComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayComponents[i].userAllowNull !== "undefined") ? this.context.displayComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;
                }
            if(this.context.displayComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].googleMapLabel !== "undefined") ? this.context.displayComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].googleMapName !== "undefined") ? this.context.displayComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayComponents[i].googleMapInstructions !== "undefined") ? this.context.displayComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].googleMapRequired !== "undefined") ? this.context.displayComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayComponents[i].googleMapCenter !== "undefined") ? this.context.displayComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayComponents[i].googleMapZoom !== "undefined") ? this.context.displayComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayComponents[i].googleMapHeight !== "undefined") ? this.context.displayComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].datePickerLabel !== "undefined") ? this.context.displayComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].datePickerName !== "undefined") ? this.context.displayComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].datePickerInstructions !== "undefined") ? this.context.displayComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].datePickerRequired !== "undefined") ? this.context.displayComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].dateTimePickerName !== "undefined") ? this.context.displayComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }  
            if(this.context.displayComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].timePickerLabel !== "undefined") ? this.context.displayComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].timePickerName !== "undefined") ? this.context.displayComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].timePickerInstructions !== "undefined") ? this.context.displayComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].timePickerRequired !== "undefined") ? this.context.displayComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].colorPickerLabel !== "undefined") ? this.context.displayComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].colorPickerName !== "undefined") ? this.context.displayComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].colorPickerRequired !== "undefined") ? this.context.displayComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].colorPickerConditional !== "undefined") ? this.context.displayComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].messageLabel !== "undefined") ? this.context.displayComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayComponents[i].messageName !== "undefined") ? this.context.displayComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayComponents[i].messageRequired !== "undefined") ? this.context.displayComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].messageArea !== "undefined") ? this.context.displayComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayComponents[i].messageNewLines !== "undefined") ? this.context.displayComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].accordionLabel !== "undefined") ? this.context.displayComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].accordionName !== "undefined") ? this.context.displayComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayComponents[i].accordionRequired !== "undefined") ? this.context.displayComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayComponents[i].accordionInstructions !== "undefined") ? this.context.displayComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayComponents[i].accordionOpen !== "undefined") ? this.context.displayComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayComponents[i].accordionEndPoint !== "undefined") ? this.context.displayComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            
            if(this.context.displayComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].tabLabel !== "undefined") ? this.context.displayComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].tabName !== "undefined") ? this.context.displayComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayComponents[i].tabRequired !== "undefined") ? this.context.displayComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayComponents[i].tabPlacement !== "undefined") ? this.context.displayComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayComponents[i].tabEndPoint !== "undefined") ? this.context.displayComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].groupLabel !== "undefined") ? this.context.displayComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].groupName !== "undefined") ? this.context.displayComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayComponents[i].groupRequired !== "undefined") ? this.context.displayComponents[i].groupRequired : ""},
                    {"sub_fields": (this.context.displayGroupComponents.length > 0) ? this.state.groupData : ""}
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].repeaterLabel !== "undefined") ? this.context.displayComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].repeaterName !== "undefined") ? this.context.displayComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayComponents[i].repeaterRequired !== "undefined") ? this.context.displayComponents[i].repeaterRequired : ""},
                    {"sub_fields": (this.context.displayRepeaterComponents.length > 0) ? this.state.repeaterData : ""}
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
        }
      
       
        formData.set('ultimate_smack_fields', JSON.stringify(this.state.firstData));

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200 && response.data.success) {
                console.log("Response of Modal Publish", response);
                this.setState({showModal: false});
                window.location.reload();
            }
        }
        catch(e) {
            console.log("Exception", e);
        }    
    }

    async addNewGroup() {
        var formData = new FormData();
        formData.set('action', 'smack_add_groups');
        
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            console.log("Add New Group Response", response);
            if(response.status === 200 && response.data.success) {
                window.open(response.data.url,"_self");
            }
        }
        catch(e) {
            console.log("Exception", e)
        }
    }

    

    render() {
        {console.log("Inside modal Field")}
        
        return(
            
            <div className='form-group'>
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ this.getGroupCustomFields(this.state.groupId); } }
                >
                    Add Field
                </button>
                
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ this.addNewGroup(); } } 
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
                        <div className="d-flex justify-content-between">
                            <h2 className="float-left">{this.state.groupName}</h2>
                            <i className="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                        </div>
                        <div className="container">
                            <div className="row">
                                <DragDropContext onDragEnd={this.onDragEnd}>
                                    <div className="col-md-6 d-flex">
                                        <div className="col-md-4">
                                            <ul className="nav nav-pills flex-column mt-1">
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image", "Gallery"]) }); }}>Basic</a>
                                                </li>
                                                <li class="nav-item">
                                                    {/* <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker", "Date Time Picker", "Range", "Password"])}); }}>Advanced</a> */}
                                                    <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["File", "oEmbed", "Color Picker", "Date Time Picker", "Range", "Password"])}); }}>Advanced</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"])}); }} >Options</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"])}); }}>Relationship</a>
                                                </li>
                                                <li class="nav-item">
                                                    {/* <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion", "Tab", "Group"])}); }}>Layout</a> */}
                                                    <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Group", "Repeater"])}); }}>Layout</a>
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
                                                                            {(item.content === "Text") ? <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                {(item.content === "TextArea") ? <i className="fa fa-bars float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Range") ? <i className="fa fa-tasks float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Email") ? <i className="fa fa-envelope float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Url") ? <i className="fa fa-globe float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Image") ? <i className="fa fa-picture-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "File") ? <i className="fa fa-file float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Select") ? <i className="fa fa-check float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Button Group") ? <i className="fa fa-square-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "True/False") ? <i className="fa fa-check-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Link") ? <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                {(item.content === "Post Object") ? <i className="fa fa-modx float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Page Link") ? <i className="fa fa-link float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left ml-3 mt-1 mr-3" aria-hidden="true"></i> :""}
                                                                {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "User") ? <i className="fa fa-user-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Google Map") ? <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Date Time Picker") ? <i className="fa fa-clock-o float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Message") ? <i className="fa fa-commenting float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                {(item.content === "Tab") ? <i className="fa fa-window-restore float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Repeater") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Gallery") ? <i className="fa fa-camera float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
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
                                                                    (component.field_name === "gallery") ? <GalleryComponent galleryIndex={index}/> : 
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
                                                                    (component.field_name === "group") ? <GroupComponent groupFieldIndex={index}/> :
                                                                    (component.field_name === "tab") ? <TabComponent tabIndex={index}/> :
                                                                    (component.field_name === "repeater") ? <RepeaterComponent repeaterFieldIndex={index}/> : "" }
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
                            {/* <button type="button" class="smack-btn smack-btn-primary btn-sm float-right mr-3" onClick={(event)=>{ this.publishModalCustomFields(); }}>{(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}</button>                                                      */}
                            <button type="button" class="smack-btn smack-btn-primary btn-sm float-right mr-3" onClick={(event)=>{ this.publishModalCustomFields(); }}>Update</button>                                                     
                        </div>                            
                    </Modal>

                 : ""
                }

            </div>
        )
    }
}