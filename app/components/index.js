import React, { Component, useContext, useEffect } from 'react';
import { AppContext } from '../context.js';
import { Accordion, AccordionItem, AccordionItemButton, AccordionItemHeading, AccordionItemPanel, } from 'react-accessible-accordion';
import 'react-accessible-accordion/dist/fancy-example.css';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import ReactDOM from 'react-dom';
// import { Draggable, Droppable } from 'react-drag-and-drop';
import axios from 'axios';
import TextFieldComponent from './basicComponents/textFieldComponent.js';
import TextAreaComponent from './basicComponents/textAreaComponent.js';
import NumberComponent from './basicComponents/numberComponent.js';
import RangeComponent from './basicComponents/rangeComponent.js';
import EmailComponent from './basicComponents/emailComponent.js';
import UrlComponent from './basicComponents/urlComponent.js';
import PasswordComponent from './basicComponents/passwordComponent.js';
import ImageComponent from './contentComponents/imageComponent.js';
import GalleryComponent from './contentComponents/galleryComponent.js';
import FileComponent from './contentComponents/fileComponent.js';
import WysiwygComponent from './contentComponents/wysiwygComponent.js';
import OembedComponent from './contentComponents/oEmbedComponent.js';
import SelectComponent from './choiceComponents/selectComponent.js';
import CheckboxComponent from './choiceComponents/checkboxComponent.js';
import RadioButtonComponent from './choiceComponents/radioButtonComponent.js';
import ButtonGroupComponent from './choiceComponents/buttonGroupComponent.js';
import TrueFalseComponent from './choiceComponents/trueFalseComponent.js';
import LinkComponent from './relationalComponents/linkComponent.js';
import PostObjectComponent from './relationalComponents/postObjectComponent.js';
import PageLinkComponent from './relationalComponents/pageLinkComponent.js';
import RelationshipComponent from './relationalComponents/relationshipComponent.js';
import TaxonomyComponent from './relationalComponents/taxonomyComponent.js';
import UserComponent from './relationalComponents/userComponent.js';
import GoogleMapComponent from './jqueryComponents/googleMapComponent.js';
import DatePickerComponent from './jqueryComponents/datePickerComponent.js';
import DateTimePickerComponent from './jqueryComponents/dateTimePickerComponent.js';
import TimePickerComponent from './jqueryComponents/timePickerComponent.js';
import ColorPickerComponent from './jqueryComponents/colorPickerComponent.js';
import MessageComponent from './layoutComponents/messageComponent.js';
import AccordionComponent from './layoutComponents/accordionComponent.js';
import TabComponent from './layoutComponents/tabComponent.js';
import GroupComponent from './layoutComponents/groupComponent.js';
import RepeaterComponent from './layoutComponents/repeaterComponent.js';
import LocationIndex from '../location/locationIndex.js';
import SettingsIndex from '../settings/settingsIndex.js';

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
    width: 175,
    
});

const getListStyle1 = isDraggingOver => ({
    background: isDraggingOver ? 'lightblue' : 'ghostwhite',
    padding: grid,
    border:"dashed",
    borderWidth:"1px",
    //width: 175,
    
});


export default class Index extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            displayFieldGroupStatus: false,
            showBasicFields: true,
            showAdvancedFields: false,
            showChoiceFields: false,
            showRelationalFields: false,
            showJqueryFields: false,
            showLayoutFields: false,
            showThemeCode: [],

            isPageRefresh: false,
            items: getItems(0),
            selected: getItems(["Text", "TextArea", "Wysiwyg", "Number"]),
            selected1: getItems(["Email", "Image","Gallery"])
        }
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
                        if(result.draggableId === "DateTime Picker") {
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
                        selected: this.state.selected,
                        selected1: this.state.selected1
                    });

                }

                }
            
        };
    
        // Normally you would want to split things out into separate components.
        // But in this example everything is just done in one place for simplicity
    
    componentDidMount() {
	    // if (!window.wpr_object.imagePath) {
		// 	if (!window.wpr_object){
		// 		window['wpr_object'] = { 'file' : defaultEnLang }
		// 		return;
		// 	}
		// //	window.wpr_object['file'] = defaultEnLang;
		// //	this.context.languageTranslation(window.wpr_object.file);
		// //	this.forceUpdate();
		// 	return
		// }
        console.log("Window WPR Object", window.wpr_object);
        this.getPostTypes();
        this.getUsers();
        this.getTaxonomies();
        var ref = window.location.href;        
        var page = this.parseQueryString("?", ref);
        console.log("Reference", page);
        if((page.post !== "") && (page.action === "edit")) {
            this.context.activeOptions.push({"label": "Delete", "value": "Delete"});
            this.context.setActiveOptions(this.context.activeOptions);
            this.sendPostIdAction(page.post, page.action);
        }
       
        var headingLine = document.getElementsByClassName("wp-heading-inline");
        console.log("Head Line", headingLine);
        // if(headingLine[0].getAttribute("style") == null || groupName[0].getAttribute("style") == "") {
        //     headingLine[0].setAttribute("style", "display: none;");
        // }
        // else {
        //     headingLine[0].style.display = "none";
        // }
        
        // var pageTitleAction = document.getElementsByClassName("page-title-action")   
        // if(pageTitleAction[0].getAttribute("style") == null || pageTitleAction[0].getAttribute("style") == "") {
        //     pageTitleAction[0].setAttribute("style", "display: none;");
        // }
        // else {
        //     pageTitleAction[0].style.display = "none";
        // }
        
        var groupName = document.getElementById("titlewrap");
        if(groupName.getAttribute("style") == null || groupName.getAttribute("style") == "") {
            groupName.setAttribute("style", "display: none;");
        }
        else {
            groupName.style.display = "none";
        }
        
        
        document.getElementById("postbox-container-1").style.display = "none";
        document.getElementById("postbox-container-2").style.width = "135%";
        // document.getElementById("titlewrap").style.display = "block";
        // if(page.post_type === "tools-engine") {
        //     document.getElementById("postbox-container-1").style.display = "none";
        //     document.getElementById("postbox-container-2").style.width = "135%";
        //     document.getElementById("titlewrap").style.visibility = "hidden";
        // }

        
    }

    async getPostTypes() {
        var formData = new FormData();        
        formData.set("action", "basicRulePosttype");
        formData.set("group_name", this.context.addNewFieldGroupName);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Post Types Response", response);
                this.context.setPostTypesFields(response.data);                
            }
        }        
        catch (e) {
            console.log(e)
        }
    }

    async getUsers() {
        var formData = new FormData();        
        formData.set("action", "basicRuleUser");
        formData.set("group_name", this.context.addNewFieldGroupName);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Users Response", response);
                this.context.setUsers(response.data);                
            }
        }        
        catch (e) {
            console.log(e)
        }
    }

    async getTaxonomies() {
        var formData = new FormData();        
        formData.set("action", "basicRuleTaxonomy");
        formData.set("group_name", this.context.addNewFieldGroupName);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Taxonomy Response", response);
                this.context.setTaxonomies(response.data);                
            }
        }        
        catch (e) {
            console.log(e)
        }
    }    
        
        
    parseQueryString(splitOne, query) {
        var keys = query.split(splitOne);
        var vars = keys[1].split("&");
        var query_string = {};
        for (var i = 0; i < vars.length; i++) {
          var pair = vars[i].split("=");
          var key = decodeURIComponent(pair[0]);
          var value = decodeURIComponent(pair[1]);
          // If first entry with this name
          if (typeof query_string[key] === "undefined") {
            query_string[key] = decodeURIComponent(value);
            // If second entry with this name
          } else if (typeof query_string[key] === "string") {
            var arr = [query_string[key], decodeURIComponent(value)];
            query_string[key] = arr;
            // If third or later entry with this name
          } else {
            query_string[key].push(decodeURIComponent(value));
          }
        }
        return query_string;
    }

    async sendPostIdAction(post, action) {
        console.log("Post ID", post);
        console.log("Action", action);
        var formData = new FormData();
        formData.set('action', 'sendIdAction');
        formData.set('post_id', post);
        formData.set('action_type', action);
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Ajax Response", response.data);
                (response.data.active) ? 
                    this.context.setActiveField({"label" : "Draft", "value": "Draft"}) :
                    this.context.setActiveField({"label" : "Delete", "value": "Delete"})
                this.context.setUrl(response.data.url);
                this.context.fieldGroupNameStatus = response.data.success;                
                this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                this.context.addNewFieldGroupName = response.data.post_title[0].post_title;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);
                this.context.themeCode = response.data.code;
                this.context.setThemeCode(this.context.themeCode);
                (Object.keys(response.data.code)).map((code, index) => {
                    this.state.showThemeCode.push(false);
                })
                this.setState({showThemeCode: this.state.showThemeCode});
                if(response.data.type_rule === "advanced") {
                    this.context.setShowBasicLocationComponent(false);
                    this.context.setShowAdvancedLocationComponent(true);
                    (Object.keys(response.data.location)).map((groups, groupIndex) => {
                        if(groupIndex == 1) {
                            let tempRulesObj = JSON.parse(JSON.stringify(this.context.rules)); 
                            this.context.locationRuleArray.push(tempRulesObj); 
                        }
                        response.data.location[groups].map((groupArray, groupArrayIndex) => {
                            (Object.keys(groupArray)).map((rules, rulesIndex) => {
                                console.log("Rules Index", rulesIndex);
                                    if(rulesIndex >= 1) {
                                        this.context.locationRuleArray[groupIndex].locationTableArray.push(0); 
                                        this.context.locationRuleArray[groupIndex].locationRuleOptions.push(this.context.locationRuleArray[groupIndex].locationRuleOptions[0]);
                                        this.context.locationRuleArray[groupIndex].equateOptions.push(this.context.locationRuleArray[groupIndex].equateOptions[0]); 
                                        this.context.locationRuleArray[groupIndex].typeOptions.push(this.context.locationRuleArray[groupIndex].typeOptions[0]); 
                                        this.context.locationRuleArray[groupIndex].locationRule.push(this.context.locationRuleArray[groupIndex].locationRule[0]); 
                                        this.context.locationRuleArray[groupIndex].equateRule.push(this.context.locationRuleArray[groupIndex].equateRule[0]); 
                                        this.context.locationRuleArray[groupIndex].typeRule.push(this.context.locationRuleArray[groupIndex].typeRule[0]); 
                                    }
                                    groupArray[rules].map((rule, ruleIndex) => {
                                        if(ruleIndex == 0) {
                                            this.getOptionsTypeRule(groupIndex, rulesIndex, rule.param);
                                            this.context.locationRuleArray[groupIndex].locationRule[rulesIndex] = {"label": rule.param, "value": rule.param}; 
                                        } 
                                        if(ruleIndex == 1) {
                                            this.context.locationRuleArray[groupIndex].equateRule[rulesIndex] = {"label": rule.operator, "value": rule.operator};
                                        }
                                        if(ruleIndex == 2) {
                                            this.context.locationRuleArray[groupIndex].typeRule[rulesIndex] = {"label": rule.value, "value": rule.value};    
                                        }
                                    })
                            })
                        })
                    })
                }

                if(response.data.type_rule === "basic") {
                    this.context.setShowBasicLocationComponent(true);
                    this.context.setShowAdvancedLocationComponent(false);
                    this.context.setPostTypesFields(response.data.location[0].postTypes);
                    this.context.setUsers(response.data.location[1].users);
                    this.context.setTaxonomies(response.data.location[2].taxonomies);
                }
                
                // this.context.setLocationRuleArray(this.context.locationRuleArray);
                this.context.setFieldGroupFields(response.data.fields);

                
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
                        this.context.displayComponents[i]["imagePreviewSize"] = response.data.fields[i].preview_size;                     
                        this.context.displayComponents[i]["imageFileType"] = response.data.fields[i].allowed_file_types;
                        this.context.displayComponents[i]["imageReturnFormat"] = response.data.fields[i].return_format;

                        this.context.displayComponents[i]["radiobuttonImageArray"] = response.data.fields[i].return_format[0].imageArray;
                        this.context.displayComponents[i]["radiobuttonImageUrl"] = response.data.fields[i].return_format[1].imageUrl;
                        this.context.displayComponents[i]["radiobuttonImageId"] = response.data.fields[i].return_format[2].imageId;
  
                        // this.context.displayComponents[i]["imageLibrary"] = response.data.fields[i].library;                        
                        // this.context.displayComponents[i]["imageMinimum"] = response.data.fields[i].minimum;
                        // this.context.displayComponents[i]["imageMaximum"] = response.data.fields[i].maximum;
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

                        this.context.displayComponents[i]["checkboxVertical"] = response.data.fields[i].layout[0].vertical;
                        this.context.displayComponents[i]["checkboxHorizontal"] = response.data.fields[i].layout[1].horizontal;
                        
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
                        
                        //  this.context.displayComponents[i]["taxonomyAppearance"] = response.data.fields[i].appearance;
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
                        
                        this.context.setDatePicker(response.data.fields[i].display_type[0].date);
                        this.context.setTimePicker(response.data.fields[i].display_type[1].time);
                        this.context.setDateTimePicker(response.data.fields[i].display_type[2].both);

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
                                if(response.data.fields[i].sub_fields[j].type === "repeater") {
                                    this.context.displayGroupComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                    this.context.displayGroupComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                    this.context.displayGroupComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                    this.context.displayGroupComponents[j]["repeaterLabel"] = response.data.fields[i].sub_fields[j].label;
                                    this.context.displayGroupComponents[j]["repeaterName"] = response.data.fields[i].sub_fields[j].name;
                                    this.context.displayGroupComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                    this.context.displayGroupComponents[j]["repeaterRequired"] = response.data.fields[i].sub_fields[j].required; 
                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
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
                                                console.log("Inside Settings Display components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                                console.log("Inside Display Group components", this.context.displayRepeaterComponents);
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
                                            if(response.data.fields[i].sub_fields[j].type === "repeater") {
                                                this.context.displayRepeaterComponents.push({"ID": response.data.fields[i].sub_fields[j].ID});
                                                this.context.displayRepeaterComponents[j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                                this.context.displayRepeaterComponents[j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                                this.context.displayRepeaterComponents[j]["repeaterLabel"] = response.data.fields[i].sub_fields[j].label;
                                                this.context.displayRepeaterComponents[j]["repeaterName"] = response.data.fields[i].sub_fields[j].name;
                                                this.context.displayRepeaterComponents[j]["type"] = response.data.fields[i].sub_fields[j].type;
                                                this.context.displayRepeaterComponents[j]["repeaterRequired"] = response.data.fields[i].sub_fields[j].required; 
                                                this.context.setDisplayRepeaterComponents(this.context.displayRepeaterComponents);
                                                console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                                // this.setState({isPageRefresh: true});
                                                // document.getElementById("tab").click();
                                            }
                                        }
                                    }
                                    console.log("Inside Display Repeater components", this.context.displayRepeaterComponents);
                                    // this.setState({isPageRefresh: true});
                                    // document.getElementById("tab").click();
                                }
                            }
                        }
                        console.log("Inside Settings Display components", this.context.displayComponents);
                        
                        // this.setState({isPageRefresh: true});
                        // document.getElementById("tab").click();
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
                    }
                }
                
                    // if(response.data.fields[i].type === "oEmbed") {
                    //     this.context.fieldIdArray[i] = response.data.fields[i].ID;
                    //     this.context.setFieldIdArray(this.context.fieldIdArray);
                    //     this.context.fieldLabelArray[i] = response.data.fields[i].label;
                    //     this.context.setFieldLabelArray(this.context.fieldLabelArray);
                    //     this.context.fieldNameArray[i] = response.data.fields[i].name;
                    //     this.context.setFieldNameArray(this.context.fieldNameArray);
                    //     var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                    //     this.context.fieldTypeArray[i] = fieldType;
                    //     this.context.setFieldTypeArray(this.context.fieldTypeArray);
                    //     this.context.instructionsArray[i] = response.data.fields[i].instructions
                    //     this.context.setInstructionsArray(this.context.instructionsArray);
                    //     this.context.requiredArray[i] = response.data.fields[i].required;
                    //     this.context.setRequiredArray(this.context.requiredArray);
                    //     var embedSize = [response.data.fields[i].embed_size[0], response.data.fields[i].embed_size[1]];
                    //     this.context.embedSizeOembedArray[i] = embedSize;
                    //     this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray);
                    //     this.context.conditionalLogicOembedArray[i] = response.data.fields[i].conditional_logic;
                    //     this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);
                    //     var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                    //     this.context.wrapperAttributesOembedArray[i] = wrapperAttributes;
                    //     this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray);
                    //     this.context.addedFieldsComponentArray.push(i);
                    //     this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                    //     this.context.addFieldGroupName = response.data.post_title[0].post_title;
                    //     this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                    //     this.context.fieldGroupNameStatus = true;
                    //     this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                    //     this.setState({displayFieldGroupStatus: true});
                    //     this.setState({showFieldDetails: true});  
                    // }  
            }  
            
        }
        catch (e) {
            console.log(e)
        }           
    }

    async getOptionsTypeRule(groupIndex, rulesIndex, selectedOption) {
        var formData = new FormData();
        formData.set('action', (selectedOption === "Post Type") ? 'getPostTypeRule' :
        (selectedOption === "Post Template") ? 'getPostTemplateRule' :
        (selectedOption === 'Post Status') ? 'getPostStatusRule' :
        (selectedOption === 'Post Format') ? 'getPostFormatRule' :
        (selectedOption === 'Post') ? 'getallPosts' :
        (selectedOption === 'Post Category') ? 'getPostCategoryRule' :
        (selectedOption === 'Post Taxonomy') ? 'getPostTaxonomy' : 
        (selectedOption === 'Page Template') ? 'getPageTemplate' : 
        (selectedOption === 'Page Type') ? 'getPageTypeRule' : 
        (selectedOption === 'Page Parent') ? 'getparentPages' : 
        (selectedOption === 'Page') ? 'getPages' : 
        (selectedOption === 'Current User') ? 'getCurrentUsers' :
        (selectedOption === 'Current User Role') ? 'getCurrentUserRole' :
        (selectedOption === 'User Form') ? 'getUserForm' :
        (selectedOption === 'User Role') ?  'getUserRole' :
        (selectedOption === 'Taxonomy') ?  'getTaxonomy' :
        (selectedOption === 'Attachment') ? 'getAttachmentRules' : 
        (selectedOption === 'Widget') ? 'getWidget' :
        (selectedOption === 'Menu') ? 'getMenu' :
        (selectedOption === 'Comment') ? 'getComment' : 
        (selectedOption === 'Menu Item') ? 'getMenuItem' : "");
             
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Location Response Index", response.data);
                console.log("Location Rules Index", rulesIndex);
                    this.context.locationRuleArray[groupIndex].typeOptions[rulesIndex].options = response.data;
                    // this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray] = response.data[0];
                    this.context.setLocationRuleArray(this.context.locationRuleArray);
                // this.setState({typeOptions: response.data, typeRule: response.data[0]});
            }
        }        
        catch (e) {
            console.log(e)
        }
    }    

    render() {
        return(             
            <div className="container body-container">
                <div className="row d-flex mt-3" id="fieldgrouptitle">                    
                    <div className="col-md-9">
                        <input className="form-control" type="text" id="textnewfieldgroup" placeholder="Add title" value={this.context.addNewFieldGroupName} onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                        {/* <p className="float-right col-md-3" style={{display: (this.context.fieldGroupNameStatus) ? "block" : "none"}}>Field Group Published <i class="fa fa-times-circle-o" aria-hidden="true" onClick={(event)=>{ this.context.setFieldGroupNameStatus(false); }}></i> </p> */}
                    </div>                     
                    <SettingsIndex showActiveInactiveButton={true} />   
                    <SettingsIndex showUpdateButtonTop={true} />                           
                </div>
        
                
                {/* {(!this.context.fieldGroupNameStatus) ? 
                    
                         <h1>Add New Field Group</h1>  */}
                            
                     
                         {/* <div>
                            <p style={{display: (this.context.fieldGroupNameStatus) ? "block" : "none"}}>Field Group Published <i class="fa fa-times-circle-o" aria-hidden="true" onClick={(event)=>{ this.context.setFieldGroupNameStatus(false); }}></i> </p>
                        </div>
                        <div className="d-flex">
                             <h1>Edit Field Group</h1>
                            <button type="button" className="btn btn-outline-primary btn-sm" onClick={(event) => {this.context.fieldGroupNameStatus = false; this.context.this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus); }}>Add New</button>
                        </div>
                        <div id="fieldgrouptitle">
                            <input className="form-control" type="text" id="texteditfieldgroup" value={this.context.addNewFieldGroupName} onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                        </div> 
                     </> */}
                <div className="row d-flex nopadding">
                    <DragDropContext onDragEnd={this.onDragEnd}>
                        <div className="col-md-6 mt-2">
                            <div className ="row flex-column">
                                <div className="d-flex">
                                    <div className="col-md-4 nopadding">
                                        <ul className="nav nav-pills flex-column mt-2">
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number"]), selected1:  getItems(["Email", "Image", "Gallery"]) }); }}>Basic</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                {/* <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker"]), selected1: getItems(["DateTime Picker", "Range", "Password"]) }); }}>Advanced</a> */}
                                                <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["File", "oEmbed", "Color Picker"]), selected1: getItems(["DateTime Picker", "Range", "Password"]) }); }}>Advanced</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button"]), selected1: getItems(["Button Group", "True/False"]) }); }} >Options</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url"]), selected1: getItems(["Relationship", "Taxonomy", "User"]) }); }}>Relationship</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                {/* <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion"]), selected1: getItems(["Group", "Tab"]) }); }}>Layout</a> */}
                                                <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Group", "Repeater"]), selected1: getItems([]) }); }}>Layout</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-4 nopadding">
                                        <Droppable droppableId="droppable2">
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
                                                                    {(item.content === "Text") ? <svg className="float-left mr-2 ml-3" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                    {(item.content === "TextArea") ? <i className="fa fa-bars float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Range") ? <i className="fa fa-tasks float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Email") ? <i className="fa fa-envelope float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Url") ? <i className="fa fa-globe float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Image") ? <i className="fa fa-picture-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "File") ? <i className="fa fa-file float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Select") ? <i className="fa fa-check float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Button Group") ? <i className="fa fa-square-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "True/False") ? <i className="fa fa-check-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Link") ? <svg className="float-left mr-2 ml-3" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                    {(item.content === "Post Object") ? <i className="fa fa-modx float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Page Link") ? <i className="fa fa-link float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left ml-3 mt-1 mr-3" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "User") ? <i className="fa fa-user-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Google Map") ? <svg className="float-left mr-2 ml-3" xmlns="http://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                    {/* {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Date Time Picker") ? <i className="fa fa-clock-o float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Message") ? <i className="fa fa-commenting float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Tab") ? <i className="fa fa-window-restore float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Repeater") ? <i className="fa fa-repeat float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
                                                                    {/* {(item.content === "Gallery") ? <i className="fa fa-camera float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}  */}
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
                                    <div className="col-md-4 nopadding">
                                        <Droppable droppableId="droppable2">
                                            {(provided, snapshot) => (
                                                <div
                                                    ref={provided.innerRef}
                                                    style={getListStyle(snapshot.isDraggingOver)}>
                                                    {this.state.selected1.map((item, index) => (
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
                                                                    {/* {(item.content === "Text") ? <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                    {(item.content === "TextArea") ? <i className="fa fa-bars float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Range") ? <i className="fa fa-tasks float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Email") ? <i className="fa fa-envelope float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Url") ? <i className="fa fa-globe float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Image") ? <i className="fa fa-picture-o float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "File") ? <i className="fa fa-file float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Select") ? <i className="fa fa-check float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Button Group") ? <i className="fa fa-object-group float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "True/False") ? <i className="fa fa-check-circle float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Link") ? <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                    {(item.content === "Post Object") ? <i className="fa fa-modx float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Page Link") ? <i className="fa fa-link float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "User") ? <i className="fa fa-user-circle float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Google Map") ? <svg className="float-left mr-2" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""} */}
                                                                    {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "DateTime Picker") ? <i className="fa fa-clock-o float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Message") ? <i className="fa fa-commenting float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Tab") ? <i className="fa fa-window-restore float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Group") ? <i className="fa fa-users float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Repeater") ? <i className="fa fa-repeat float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Gallery") ? <i className="fa fa-camera float-left mr-2 ml-3 p-1" aria-hidden="true"></i> :""} 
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
                            </div>
                                <div  className="row" 
                                    //   style={{width:"508px"}}
                                >
                                    <LocationIndex/>
                                </div>
                                {(this.context.themeCode !== "") ?
                                <div className={`row flex-column border rounded mt-2 ${(Object.keys(this.context.themeCode).length < 2) ? `scroll-theme-code-low` : `scroll-theme-code-actual`}`}>                               
                                    <div className="col-md-12 nopadding">
                                    <h5 className="text-center" style={{backgroundColor:"#00a699",color:"white"}}>Theme Code</h5>
                                    {/* <hr/> */}
                                    {Object.keys(this.context.themeCode).map((themeCode, index) => {
                                        return(
                                            <div className="row col-md-12 nopadding">
                                                <div className="col-md-12 justify-content-between" style={{backgroundColor: (index % 2 == 0) ? "white" : "#cce2e0"}}>
                                                    <h2 className="float-left">{themeCode}</h2>                                                                                              
                                                    {(!this.state.showThemeCode[index]) ? 
                                                    <i class="fa fa-caret-down float-right fa-lg px-2 py-2 mx-1 my-1"
                                                        aria-hidden="true" 
                                                        onClick={(event) => {
                                                                                this.state.showThemeCode[index] = true;
                                                                                this.setState({showThemeCode: this.state.showThemeCode});
                                                                            }
                                                                }
                                                    ></i> 
                                                    : "" }
                                                    {(this.state.showThemeCode[index]) ?
                                                    <i class="fa fa-caret-up float-right fa-lg px-2 py-2 mx-1 my-1"
                                                        aria-hidden="true" 
                                                        onClick={(event) => {
                                                                                this.state.showThemeCode[index] = false;
                                                                                this.setState({showThemeCode: this.state.showThemeCode});
                                                                            }
                                                                }
                                                    ></i> 
                                                    : "" } 
                                                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1 float-right" 
                                                        style={{cursor: "pointer", color: "##d4492a"}}
                                                        onClick={(event) => { this.setState({copied: true}); navigator.clipboard.writeText(this.context.themeCode[themeCode]) }}
                                                    ></i>    
                                                </div>
                                                {(this.state.showThemeCode[index]) ?
                                                <div className="col-md-12" style={{backgroundColor: "#f6f6f6"}}>
                                                    
                                                    {this.context.themeCode[themeCode].split("\n").map((codeLine,key) => {
                                                            return(                                                                
                                                                <div className="ml-2 d-flex"key={key}>
                                                                    <div className="ml-2 mr-2">
                                                                        {key+1}
                                                                    </div>
                                                                    <div className="border-right border-dark"></div>
                                                                    <div className="ml-2" style={{fontWeight:"500"}}>
                                                                    {codeLine}
                                                                    </div>
                                                                </div>
                                                            )
                                                        })                                                  
                                                    }
                                                </div>
                                                : "" }
                                                <br></br>
                                            </div>                                                                                          
                                        )                                    
                                    })}
                                    </div>
                                </div>
                                : 
                                <div className = "row flex-column border rounded mt-2">
                                    <h5 className="text-center" style={{backgroundColor:"#00a699",color:"white"}}>Theme Code</h5>                                
                                        <div className="col-md-12 nopadding">
                                            <div style={{fontSize:"small",textAlign:"center",color:"grey"}}> Theme code will be displayed once the field group published </div>
                                        </div>
                                </div> 
                                }
                        </div>
                        <div className="col-md-6 mt-2 pr-0">
                            <Droppable droppableId="droppable">
                                {(provided, snapshot) => (
                                    <div
                                        className={(this.context.displayComponents.length == 0) ? "h-100 d-flex justify-content-center align-items-center" :  "col-md-12 scroll w-100"}
                                        //className="col-md-12 scroll w-100"
                                        ref={provided.innerRef}
                                        style={getListStyle1(snapshot.isDraggingOver)}>
                                        {(this.context.displayComponents.length == 0) ?
                                            <div style={{fontSize:"initial",textAlign:"center",color:"grey"}}> Drop  the custom fields in this dropable area </div> :
                                        this.context.displayComponents.map((component, index) => (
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
                                                        (component.field_name === "group") ? <GroupComponent groupFieldIndex={index}/> : 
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
                <div className="row"> 
                    <SettingsIndex showUpdateButtonBottom={true} /> 
                </div>
            </div>                                         

        )
    }
}
