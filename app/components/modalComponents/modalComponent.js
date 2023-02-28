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
import CloneComponent from '../layoutComponents/cloneComponent.js';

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
    fontWeight:500,
});

export default class ModalComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                firstData: [],
                groupId: this.props.groupId,
                groupName: this.props.groupName,
                groupPostName: this.props.groupPostName,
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
                        this.context.displayComponents.push({"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayComponents.push({"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayComponents.push({"field_name": "number", "field_index": `number-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayComponents.push({"field_name": "range", "field_index": `range-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayComponents.push({"field_name": "email", "field_index": `email-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayComponents.push({"field_name": "url", "field_index": `url-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayComponents.push({"field_name": "password", "field_index": `password-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayComponents.push({"field_name": "image", "field_index": `image-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayComponents.push({"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "File") {
                        this.context.displayComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    // if(result.draggableId === "Wysiwyg Editor") {
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayComponents.push({"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayComponents.push({"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayComponents.push({"field_name": "select", "field_index": `select-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayComponents.push({"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayComponents.push({"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayComponents.push({"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayComponents.push({"field_name": "link", "field_index": `link-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayComponents.push({"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayComponents.push({"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayComponents.push({"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayComponents.push({"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "User") {
                        this.context.displayComponents.push({"field_name": "user", "field_index": `user-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents);  
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayComponents.push({"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayComponents.push({"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "DateTime Picker") {
                        this.context.displayComponents.push({"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayComponents.push({"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayComponents.push({"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayComponents.push({"field_name": "message", "field_index": `message-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayComponents.push({"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayComponents.push({"field_name": "tab", "field_index": `tab-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayComponents.push({"field_name": "group", "field_index": `group-${this.makeid(5)}`,"fromModal" : true, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"fromModal" : true, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "clone") {
                        this.context.displayComponents.push({"field_name": "clone", "field_index": `clone-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                }

                else {

                    if(result.draggableId === "Text") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "TextArea") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Number") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "number", "field_index": `number-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Range") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "range", "field_index": `range-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Email") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "email", "field_index": `email-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false});
                        this.context.setDisplayComponents(this.context.displayComponents);  
                    }
                    if(result.draggableId === "Url") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "url", "field_index": `url-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents); 
                    }
                    if(result.draggableId === "Password") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `password-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Image") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "image", "field_index": `image-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Gallery") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "File") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "file", "field_index": `file-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    // if(result.draggableId === "Wysiwyg Editor") {
                    if(result.draggableId === "Wysiwyg") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "oEmbed") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Select") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "select", "field_index": `select-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Checkbox") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Radio Button") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Button Group") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "True/False") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Link") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "link", "field_index": `link-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Post Object") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Page Link") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Relationship") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Taxonomy") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "User") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "user", "field_index": `user-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Google Map") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Date Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Date Time Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Time Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Color Picker") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Message") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "message", "field_index": `message-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Accordion") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Tab") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Group") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "group", "field_index": `group-${this.makeid(5)}`,"fromModal" : true, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Repeater") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`,"fromModal" : true, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                    if(result.draggableId === "Clone") {
                        this.context.displayComponents.splice(destination.index, 0, {"field_name": "clone", "field_index": `clone-${this.makeid(5)}`, "cloneIndex": 0,"flagclone": false });
                        this.context.setDisplayComponents(this.context.displayComponents);
                    }
                }
      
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
        var formData = new FormData();
        formData.set('action', 'smack_group_add_fields');
        formData.set('group_id', groupID);
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });

            if(response.status === 200) {
                this.context.setFieldGroupFields(response.data.fields);
                this.context.addNewFieldGroupName = this.state.groupName;
                this.context.addNewFieldGroupPostName = this.state.groupPostName;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);
                this.context.setAddNewFieldGroupPostName(this.context.addNewFieldGroupPostName);
                if(this.context.displayComponents.length  == 0) {
                    for(var i=0; i<response.data.fields.length; i++) {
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["textConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["textWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["textAreaNewLines"] = {"label": response.data.fields[i].textAreaNewLines['label'], "value": response.data.fields[i].textAreaNewLines['value']};
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["textAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["textareaWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["numberMinimumValue"] = response.data.fields[i].minimum_value; 
                            this.context.displayComponents[i]["numberMaximumValue"] = response.data.fields[i].maximum_value;
                            this.context.displayComponents[i]["numberStepSize"] = response.data.fields[i].step_size;                    
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["numberConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["numberWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["rangeMinimumValue"] = response.data.fields[i].minimum_value; 
                            this.context.displayComponents[i]["rangeMaximumValue"] = response.data.fields[i].maximum_value;
                            this.context.displayComponents[i]["rangeStepSize"] = response.data.fields[i].step_size; 
                            this.context.displayComponents[i]["rangePrepend"] = response.data.fields[i].prepend;
                            this.context.displayComponents[i]["rangeAppend"] = response.data.fields[i].append;            
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["rangeConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["rangeWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["emailcondition_text"] = response.data.fields[i].condition_text;
                            this.context.displayComponents[i]["emailcondition_field"] = response.data.fields[i].condition_field;
                            this.context.displayComponents[i]["emailcondition_condition"] = response.data.fields[i].condition_condition;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["emailConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["emailWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["urlConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["urlWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["passwwordConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["passwordWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["imageLibrary"] = response.data.fields[i].library;                        
                            // this.context.displayComponents[i]["imageMinimum"] = response.data.fields[i].minimum;
                            // this.context.displayComponents[i]["imageMaximum"] = response.data.fields[i].maximum;
                            this.context.displayComponents[i]["imageFileType"] = response.data.fields[i].allowed_file_types;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["imageConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
    
                            // this.context.displayComponents[i]["galleryLibrary"] = response.data.fields[i].library;                        
                            // this.context.displayComponents[i]["galleryMinimum"] = response.data.fields[i].minimum;
                            // this.context.displayComponents[i]["galleryMaximum"] = response.data.fields[i].maximum;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                             this.context.displayComponents[i]["fileLibrary"] = response.data.fields[i].library;                        
                             this.context.displayComponents[i]["fileMinimumSize"] = response.data.fields[i].fileminimumSize;
                             this.context.displayComponents[i]["fileMaximumSize"] = response.data.fields[i].filemaximumSize;
                             this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["imageConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["oembedConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
                            // this.setState({isPageRefresh: true});
                            // document.getElementById("oEmbed").click();
                        }
                        if(response.data.fields[i].type === "wysiwyg") {
                            this.context.displayComponents.push({"ID": response.data.fields[i]["ID"]});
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;

                            // this.context.displayComponents[i]["wysiwygToolbar"] = response.data.fields[i].toolbar;
                            // this.context.displayComponents[i]["wysiwygTabs"] = response.data.fields[i].tabs;         
                            // this.context.displayComponents[i]["wysiwygDelayInitialization"] = response.data.fields[i].delay_intialization;
                            // this.context.displayComponents[i]["wysiwygConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["selectAllowNull"] = response.data.fields[i].allow_null;
                            this.context.displayComponents[i]["selectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                            // this.context.displayComponents[i]["selectStylisedUI"] = response.data.fields[i].stylish_ui;
                            this.context.displayComponents[i]["selectReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["selectConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["selectWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            
                            this.context.displayComponents[i]["checkboxAllowCustom"] = response.data.fields[i].allow_custom; 
                            this.context.displayComponents[i]["checkboxToggle"] = response.data.fields[i].toggle;
                            this.context.displayComponents[i]["checkboxReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["checkboxConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["checkboxWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            
                            this.context.displayComponents[i]["radiobuttonAllownull"] = response.data.fields[i].allow_null; 
                            this.context.displayComponents[i]["radiobuttonOther"] = response.data.fields[i].other;
                            this.context.displayComponents[i]["radiobuttonReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["radiobuttonConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["radiobuttonWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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

                            this.context.displayComponents[i]["buttonGroupAllowNull"] = response.data.fields[i].allow_null; 
                            this.context.displayComponents[i]["buttonGroupLayout"] = response.data.fields[i].layout; 
                            this.context.displayComponents[i]["buttonGroupVertical"] = response.data.fields[i].layout[0].vertical;
                            this.context.displayComponents[i]["buttonGroupHorizontal"] = response.data.fields[i].layout[1].horizontal;
                            this.context.displayComponents[i]["buttonGroupReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["buttonGroupConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["buttonGroupWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            
                            // this.context.displayComponents[i]["trueFalseStylisedUi"] = response.data.fields[i].stylised_ui;
                            // this.context.displayComponents[i]["trueFalseConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["trueFalseWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            
                            // this.context.displayComponents[i]["linkConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["linkWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            
                            this.context.displayComponents[i]["postObjectAllowNull"] = response.data.fields[i].allow_null; 
                            this.context.displayComponents[i]["postObjectSelectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["postObjectConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["postObjectAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["pageLinkAllowArchives"] = response.data.fields[i].allow_archives_urls;
                            // this.context.displayComponents[i]["pageLinkConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["pageLinkareaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            
                            // this.context.displayComponents[i]["relationshipFilters"] = response.data.fields[i].filters;
                            // this.context.displayComponents[i]["relationshipElements"] = response.data.fields[i].elements; 
                            // this.context.displayComponents[i]["relationshipConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["relationshipAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            
                            this.context.displayComponents[i]["taxonomyAppearance"] = response.data.fields[i].appearance;
                            this.context.displayComponents[i]["taxonomyCreateTerms"] = response.data.fields[i].create_terms; 
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["taxonomySaveTerms"] = response.data.fields[i].save_terms;
                            // this.context.displayComponents[i]["taxonomyLoadTerms"] = response.data.fields[i].load_terms;
                            // this.context.displayComponents[i]["taxonomyConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
    
                            this.context.displayComponents[i]["userAllowNull"] = response.data.fields[i].allow_null;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            //this.context.displayComponents[i]["userSelectMultipleValues"] = response.data.fields[i].select_multiple_values;
                            // this.context.displayComponents[i]["userAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["userAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["googleMapConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["googleMapWrapperAttiributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["datePickerWeekStartsOn"] = response.data.fields[i].week_starts_on;
                            // this.context.displayComponents[i]["datePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["datePickerWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["dateTimePickerWeekStartsOn"] = response.data.fields[i].week_starts_on;
                            // this.context.displayComponents[i]["dateTimePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["timePickerConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["timePickerWrapperAttiributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["colorPickerConditional"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["colorPickerWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            // this.context.displayComponents[i]["messageAreaConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["messageAreaWrapperAttributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            //this.context.displayComponents[i]["tabConditionalLogic"] = response.data.fields[i].conditional_logic;
                            this.context.setDisplayComponents(this.context.displayComponents);
                            // this.setState({isPageRefresh: true});
                            // document.getElementById("tab").click();
                        }
                        if(response.data.fields[i].type === "clone") {
                            this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                            this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                            this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                            this.context.displayComponents[i]["cloneLabel"] = response.data.fields[i].label;
                            this.context.displayComponents[i]["cloneName"] = response.data.fields[i].name;
                            this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                            this.context.displayComponents[i]["field_name"] =response.data.fields[i].type;
                            this.context.displayComponents[i]["cloneRequired"] = response.data.fields[i].required; 
                            this.context.displayComponents[i]["cloneInstructions"] = response.data.fields[i].instructions; 
                            // this.context.displayComponents[i]["cloneAppend"] = response.data.fields[i].append; 
                            // this.context.displayComponents[i]["clonePrepend"] = response.data.fields[i].prepend;
                            this.context.displayComponents[i]["cloneDisplay"] = response.data.fields[i].display;
                            this.context.displayComponents[i]["cloneFields"] = response.data.fields[i].fields; 
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone;
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex;
                            //this.context.displayComponents[i]["tabConditionalLogic"] = response.data.fields[i].conditional_logic;
                            this.context.setDisplayComponents(this.context.displayComponents);
                            // this.setState({isPageRefresh: true});
                            // document.getElementById("tab").click();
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
        var formData = new FormData();
        formData.set('action', 'ultimate_group_field');
        formData.set('field_group_name', this.state.groupName);
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        
        for(var i=0; i<this.context.displayComponents.length; i++) {
            if(this.context.displayComponents[i].field_name === "textfield") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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

                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"textAreaNewLines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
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
                        {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                        {"minimum_value": (typeof this.context.displayComponents[i].numberMinimumValue !== "undefined") ? this.context.displayComponents[i].numberMinimumValue : "" },
                        {"maximum_value": (typeof this.context.displayComponents[i].numberMaximumValue !== "undefined") ? this.context.displayComponents[i].numberMaximumValue : "" },
                        {"step_size": (typeof this.context.displayComponents[i].numberStepSize !== "undefined") ? this.context.displayComponents[i].numberStepSize : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].rangeLabel !== "undefined") ? this.context.displayComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].rangeName !== "undefined") ? this.context.displayComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayComponents[i].rangeInstructions !== "undefined") ? this.context.displayComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].rangeRequired !== "undefined") ? this.context.displayComponents[i].rangeRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i].rangeDefaultValue : "" },
                    {"minimum_value": (typeof this.context.displayComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i].rangeMinimumValue : "" },
                    {"maximum_value": (typeof this.context.displayComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i].rangeMaximumValue : "" },
                    {"step_size": (typeof this.context.displayComponents[i].rangeStepSize !== "undefined") ? this.context.displayComponents[i].rangeStepSize : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"condition_text": (typeof this.context.displayComponents[i].emailcondition_text !== "undefined") ? this.context.displayComponents[i].emailcondition_text : "" },
                    {"condition_field": (typeof this.context.displayComponents[i].emailcondition_field !== "undefined") ? this.context.displayComponents[i].emailcondition_field : "" },
                    {"condition_condition": (typeof this.context.displayComponents[i].emailcondition_condition !== "undefined") ? this.context.displayComponents[i].emailcondition_condition : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].imageLabel !== "undefined") ? this.context.displayComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].imageName !== "undefined") ? this.context.displayComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayComponents[i].imageInstructions !== "undefined") ? this.context.displayComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].imageRequired !== "undefined") ? this.context.displayComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].imageReturnFormat !== "undefined") ? this.context.displayComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].imagePreviewSize !== "undefined") ? this.context.displayComponents[i].imagePreviewSize : ""},
                    {"library": (typeof this.context.displayComponents[i].imageLibrary !== "undefined") ? this.context.displayComponents[i].imageLibrary : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["fileLabel"] !== "undefined") ? this.context.displayComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["fileName"] !== "undefined") ? this.context.displayComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["fileRequired"] !== "undefined") ? this.context.displayComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i].fileReturnFormat : "" },
                    {"library": (typeof this.context.displayComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i].fileLibrary : "" },
                    {"minimum": (typeof this.context.displayComponents[i]["fileMinimumSize"] !== "undefined") ? this.context.displayComponents[i].fileMinimumSize : "" },
                    {"maximum": (typeof this.context.displayComponents[i]["fileMaximumSize"] !== "undefined") ? this.context.displayComponents[i].fileMaximumSize : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].checkboxLabel !== "undefined") ? this.context.displayComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].checkboxName !== "undefined") ? this.context.displayComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayComponents[i].checkboxInstructions !== "undefined") ? this.context.displayComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].checkboxRequired !== "undefined") ? this.context.displayComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_custom": (typeof this.context.displayComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].checkboxLayout !== "undefined") ? this.context.displayComponents[i].checkboxLayout : "" },
                    {"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    {"return_format": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    {"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    {"return_format": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].buttonGroupName !== "undefined") ? this.context.displayComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i].buttonGroupDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i].buttonGroupLayout : "" },
                    {"return_format": (typeof this.context.displayComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnFormat : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].postObjectLabel !== "undefined") ? this.context.displayComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].postObjectName !== "undefined") ? this.context.displayComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayComponents[i].postObjectInstructions !== "undefined") ? this.context.displayComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].postObjectRequired !== "undefined") ? this.context.displayComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].postObjectFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i].postObjectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].postObjectSelectMultipleValues : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    {"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
                    {"create_terms": (typeof this.context.displayComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i].taxonomyCreateTerms : "" },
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
                        {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].userLabel !== "undefined") ? this.context.displayComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].userName !== "undefined") ? this.context.displayComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayComponents[i].userInstructions !== "undefined") ? this.context.displayComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].userRequired !== "undefined") ? this.context.displayComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayComponents[i].userAreaNewLines !== "undefined") ? this.context.displayComponents[i].userAreaNewLines : "" },
                        {"allow_null": (typeof this.context.displayComponents[i].userAllowNull !== "undefined") ? this.context.displayComponents[i].userAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].userSelectMultipleValues : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                this.setState({showModal: false});
                window.location.reload();
            }
            else {
                alert(response.data.message);
            }
                
        }
        catch(e) {
            console.log("Exception", e);
        }    
    }

    async addNewGroup() {
        var formData = new FormData();
        formData.set('action', 'smack_add_groups');
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            if(response.status === 200 && response.data.success) {
                window.open(response.data.url,"_self");
            }
        }
        catch(e) {
            console.log("Exception", e)
        }
    }

    

    render() {
        
        return(
            
            <div className='form-group'>
                <button 
                    type="button" 
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ this.getGroupCustomFields(this.state.groupId); } }
                >
                    Add Field
                </button>
                
                <button 
                    type="button" 
                    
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
                        <div className="d-flex justify-content-between mb-2">
                            <h2 className="float-left model_box_heading">{this.state.groupName}</h2>
                            <i className="fa fa-times float-right  p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                        </div>
                        
                        <div className="">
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
                                                    <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False","Google Map"])}); }} >Options</a>
                                                </li>
                                                <li class="nav-item">
                                                    <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"])}); }}>Relationship</a>
                                                </li>
                                                <li class="nav-item">
                                                    {/* <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion", "Tab", "Group"])}); }}>Layout</a> */}
                                                    <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Group", "Repeater","Clone"])}); }}>Layout</a>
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
                                                                            {(item.content === "Text") ? <svg className="float-left ml-3 mr-3 fa_icon_deign_1" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="#fff" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                {(item.content === "TextArea") ? <i className="fa fa-bars float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Range") ? <i className="fa fa-tasks float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Email") ? <i className="fa fa-envelope float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Url") ? <i className="fa fa-globe float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Image") ? <i className="fa fa-picture-o float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "File") ? <i className="fa fa-file float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Select") ? <i className="fa fa-check float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left ml-3 mt-1 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left ml-3 mt-1 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Button Group") ? <i className="fa fa-square-o float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "True/False") ? <i className="fa fa-check-circle float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Link") ? <svg className="float-left ml-3 mr-3 fa_icon_deign_1" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                {(item.content === "Post Object") ? <i className="fa fa-modx float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Page Link") ? <i className="fa fa-link float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left ml-3 mt-1 mr-3 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "User") ? <i className="fa fa-user-circle float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Google Map") ? <svg className="float-left ml-3 mr-3 fa_icon_deign_1" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Date Time Picker") ? <i className="fa fa-clock-o float-left mt-1 ml-3 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left ml-3 mt-1 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Message") ? <i className="fa fa-commenting float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Tab") ? <i className="fa fa-window-restore float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""}
                                                                {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Repeater") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Gallery") ? <i className="fa fa-camera float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""} 
                                                                {(item.content === "Clone") ? <i className="fa fa-clone float-left ml-3 mr-4 mt-1 fa_icon_deign_1" aria-hidden="true"></i> :""} 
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
                                                                    {(component.field_name === "textfield") ? <TextFieldComponent textFieldIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "textarea") ? <TextAreaComponent textAreaIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "number") ? <NumberComponent numberIndex={index} pageType="Modal" /> : 
                                                                    (component.field_name === "range") ? <RangeComponent rangeIndex={index} pageType="Modal" /> :
                                                                    (component.field_name === "email") ? <EmailComponent emailIndex={index} pageType="Modal" /> :
                                                                    (component.field_name === "url") ? <UrlComponent urlIndex={index} pageType="Modal" /> :
                                                                    (component.field_name === "password") ? <PasswordComponent passwordIndex={index} pageType="Modal" /> : 
                                                                    (component.field_name === "image") ? <ImageComponent imageIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "gallery") ? <GalleryComponent galleryIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "file") ? <FileComponent fileIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "wysiwyg") ? <WysiwygComponent wysiwygIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "oEmbed") ? <OembedComponent oEmbedIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "select") ? <SelectComponent selectIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "checkbox") ? <CheckboxComponent checkboxIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "radiobutton") ? <RadioButtonComponent radioButtonIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "buttongroup") ? <ButtonGroupComponent buttonGroupIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "truefalse") ? <TrueFalseComponent trueFalseIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "link") ? <LinkComponent linkIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "postobject") ? <PostObjectComponent postObjectIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "relationship") ? <RelationshipComponent relationshipIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "taxonomy") ? <TaxonomyComponent taxonomyIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "user") ? <UserComponent userIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "googlemap") ? <GoogleMapComponent googleMapIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "datetimepicker") ? <DateTimePickerComponent dateTimePickerIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "colorpicker") ? <ColorPickerComponent colorPickerIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "message") ? <MessageComponent messageIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "accordion") ? <AccordionComponent accordionIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "tab") ? <TabComponent tabIndex={index} pageType="Modal"/> : 
                                                                    (component.field_name === "group") ? <GroupComponent groupFieldIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "repeater") ? <RepeaterComponent repeaterFieldIndex={index} pageType="Modal"/> :
                                                                    (component.field_name === "clone") ? <CloneComponent cloneFieldIndex={index} pageType="Modal"/> : "" }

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
                            <button type="button" class="smack-btn smack-btn-primary btn-sm float-right  " onClick={(event)=>{ this.publishModalCustomFields(); }}>Update &nbsp;	</button>                                                     
                        </div>                            
                    </Modal>

                 : ""
                }

            </div>
        )
    }
}