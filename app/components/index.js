import React, { Component, useContext, useEffect } from 'react';
import { AppContext } from '../context.js';
//import { Accordion, AccordionItem, AccordionItemButton, AccordionItemHeading, AccordionItemPanel, } from 'react-accessible-accordion';
//import 'react-accessible-accordion/dist/fancy-example.css';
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
import ReactTooltip from 'react-tooltip';
import CloneComponent from './layoutComponents/cloneComponent.js';
import ToolsComponent from '../components/toolsComponents/toolsComponent.js';

document.addEventListener('DOMContentLoaded', function() {
    if ((document.getElementById('tools') != null) && typeof (document.getElementById('tools') != undefined)){
        ReactDOM.render(
            <ToolsComponent />,
            document.getElementById('tools')            
        );
    }
})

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
    width: 200,
    marginLeft:"20px",
    fontWeight:500,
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
            selected1: getItems(["Email", "Image","Gallery"]),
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
                            this.context.displayComponents.push({"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "TextArea") {
                            this.context.displayComponents.push({"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Number") {
                            this.context.displayComponents.push({"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Range") {
                            this.context.displayComponents.push({"field_name": "range", "field_index": `range-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Email") {
                            this.context.displayComponents.push({"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Url") {
                            this.context.displayComponents.push({"field_name": "url", "field_index": `url-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Password") {
                            this.context.displayComponents.push({"field_name": "password", "field_index": `password-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Image") {
                            this.context.displayComponents.push({"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Gallery") {
                            this.context.displayComponents.push({"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "File") {
                            this.context.displayComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Wysiwyg") {
                            this.context.displayComponents.push({"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "oEmbed") {
                            this.context.displayComponents.push({"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Select") {
                            this.context.displayComponents.push({"field_name": "select", "field_index": `select-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Checkbox") {
                            this.context.displayComponents.push({"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Radio Button") {
                            this.context.displayComponents.push({"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Button Group") {
                            this.context.displayComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "True/False") {
                            this.context.displayComponents.push({"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Link") {
                            this.context.displayComponents.push({"field_name": "link", "field_index": `link-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Post Object") {
                            this.context.displayComponents.push({"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Page Link") {
                            this.context.displayComponents.push({"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Relationship") {
                            this.context.displayComponents.push({"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Taxonomy") {
                            this.context.displayComponents.push({"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "User") {
                            this.context.displayComponents.push({"field_name": "user", "field_index": `user-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Google Map") {
                            this.context.displayComponents.push({"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Date Picker") {
                            this.context.displayComponents.push({"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "DateTime Picker") {
                            this.context.displayComponents.push({"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Time Picker") {
                            this.context.displayComponents.push({"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Color Picker") {
                            this.context.displayComponents.push({"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Message") {
                            this.context.displayComponents.push({"field_name": "message", "field_index": `message-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Accordion") {
                            this.context.displayComponents.push({"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Tab") {
                            this.context.displayComponents.push({"field_name": "tab", "field_index": `tab-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Group") {
                            this.context.displayComponents.push({"field_name": "group", "field_index": `group-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Repeater") {
                            this.context.displayComponents.push({"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Clone"){
                            this.context.displayComponents.push({"field_name": "clone", "field_index": `clone-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }     
                    }

                    else {
                        if(result.draggableId === "Text") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "TextArea") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Number") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "number", "field_index": `number-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Range") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "range", "field_index": `range-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Email") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "email", "field_index": `email-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);  
                        }
                        if(result.draggableId === "Url") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "url", "field_index": `url-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                        }
                        if(result.draggableId === "Password") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "password", "field_index": `password-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Image") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "image", "field_index": `image-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Gallery") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`,"cloneIndex": 0,"flagclone": false });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "File") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "file", "field_index": `file-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Wysiwyg") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "oEmbed") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Select") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "select", "field_index": `select-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Checkbox") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Radio Button") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Button Group") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "True/False") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Link") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "link", "field_index": `link-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Post Object") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Page Link") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "pagelink", "field_index": `pagelink-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Relationship") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Taxonomy") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "User") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "user", "field_index": `user-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Google Map") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "googlemap", "field_index": `googlemap-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Date Picker") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "datepicker", "field_index": `datepicker-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "DateTime Picker") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Time Picker") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "timepicker", "field_index": `timepicker-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Color Picker") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Message") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "message", "field_index": `message-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Accordion") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "accordion", "field_index": `accordion-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Tab") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Group") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "group", "field_index": `group-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }
                        if(result.draggableId === "Repeater") {
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}` });
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }   
                        if(result.draggableId === "Clone"){
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "clone", "field_index": `clone-${this.makeid(5)}` ,"cloneIndex": 0,"flagclone": false});
                            this.context.setDisplayComponents(this.context.displayComponents);
                        }                             
                    }          
        
                    this.setState({
                        items: result.droppable,
                        // selected: result.droppable2
                        selected: this.state.selected,
                        selected1: this.state.selected1
                    });

                }

                }
            
        };
    
            
    componentDidMount() {
        var ref = window.location.href;        
        var page = this.parseQueryString("?", ref);
        if (page.post_type === 'tools-engine'){
            this.getPostTypes();
            this.getUsers();
            this.getTaxonomies();
        }
        if((page.post !== "") && (page.action === "edit")) {
            this.context.activeOptions.push({"label": "Delete", "value": "Delete"});
            this.context.setActiveOptions(this.context.activeOptions);
            this.sendPostIdAction(page.post, page.action);
        }
       
        var headingLine = document.getElementsByClassName("wp-heading-inline");
        var groupName = document.getElementById("titlewrap");
        if(groupName.getAttribute("style") == null || groupName.getAttribute("style") == "") {
            groupName.setAttribute("style", "display: none;");
        }
        else {
            groupName.style.display = "none";
        }       
        
        document.getElementById("postbox-container-1").style.display = "none";
        document.getElementById("postbox-container-2").style.width = "130%";
    }

    copyThemeCode(themeCode){
        navigator.clipboard.writeText(themeCode)
    }

    async getPostTypes() {        
        var formData = new FormData();        
        formData.set("action", "basicRulePosttype");
        formData.set("group_name", this.context.addNewFieldGroupName);
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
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
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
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
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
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
        var formData = new FormData();
        formData.set('action', 'sendIdAction');
        formData.set('post_id', post);
        formData.set('action_type', action);
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {                
                (response.data.active) === "Draft" ?
                    this.context.setActiveField({"label" : "Draft", "value": "Draft"}) :
                    this.context.setActiveField({"label" : "Publish", "value": "Publish"})
                this.context.setUrl(response.data.url);
                this.context.fieldGroupNameStatus = response.data.success;                
                this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                this.context.addNewFieldGroupName = response.data.post_title.post_title[0].post_title;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);
                this.context.addNewFieldGroupPostName = response.data.post_title.post_name[0].post_name;
                this.context.setAddNewFieldGroupPostName(this.context.addNewFieldGroupPostName);
                this.context.themeCode = response.data.code;
                this.context.setThemeCode(this.context.themeCode);
                response.data.code.map((code, index) => {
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
                    /** Comment below line for remove the post_format option in taxonomies module */
                    this.context.setTaxonomies(response.data.location[2].taxonomies);
                }
                
                // this.context.setLocationRuleArray(this.context.locationRuleArray);
                this.context.setFieldGroupFields(response.data.fields);
                if(response.data.fields !== null) {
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,                   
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,           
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,                       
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
                            this.context.displayComponents[i]["imagePreviewSize"] = response.data.fields[i].preview_size;                     
                            this.context.displayComponents[i]["imageFileType"] = response.data.fields[i].allowed_file_types;
                            this.context.displayComponents[i]["imageReturnFormat"] = response.data.fields[i].return_format;

                            this.context.displayComponents[i]["radiobuttonImageArray"] = response.data.fields[i].return_format[0].imageArray;
                            this.context.displayComponents[i]["radiobuttonImageUrl"] = response.data.fields[i].return_format[1].imageUrl;
                            this.context.displayComponents[i]["radiobuttonImageId"] = response.data.fields[i].return_format[2].imageId;
    
                            this.context.displayComponents[i]["imageLibrary"] = response.data.fields[i].library;                        
                            this.context.displayComponents[i]["libraryAll"] = response.data.fields[i].all;
                            this.context.displayComponents[i]["libararyUploadtoPost"] = response.data.fields[i].uploadedToPost;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            // this.context.displayComponents[i]["imageMinimum"] = response.data.fields[i].minimum;
                            // this.context.displayComponents[i]["imageMaximum"] = response.data.fields[i].maximum;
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
    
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
                            this.context.displayComponents[i]["fileLibrary"] = response.data.fields[i].library;                        
                            this.context.displayComponents[i]["libraryAll"] = response.data.fields[i].all;
                            this.context.displayComponents[i]["libraryUploadtoPost"] = response.data.fields[i].uploadedToPost;
                            this.context.displayComponents[i]["fileMinimumSize"] = response.data.fields[i].minimum;
                            this.context.displayComponents[i]["fileMaximumSize"] = response.data.fields[i].maximum;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            if(response.data.fields[i].embed_size !== undefined && response.data.fields[i].embed_size.length > 0) {
                                this.context.displayComponents[i]["embedWidth"] = response.data.fields[i].embed_size[0].width;
                                this.context.displayComponents[i]["embedHeight"] = response.data.fields[i].embed_size[1].height;
                            }
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            // this.context.displayComponents[i]["oembedConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["imageWrapperAttributes"] = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,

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
                            this.context.displayComponents[i]["selectReturnLabel"] = response.data.fields[i].return_format[0].return_label;
                            this.context.displayComponents[i]["selectReturnValue"] = response.data.fields[i].return_format[1].return_value;
                            this.context.displayComponents[i]["selectReturnBoth"] = response.data.fields[i].return_format[2].return_both;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            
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

                            this.context.displayComponents[i]["checkboxVertical"] = response.data.fields[i].layout[0].vertical;
                            this.context.displayComponents[i]["checkboxHorizontal"] = response.data.fields[i].layout[1].horizontal;
                            
                            this.context.displayComponents[i]["checkboxAllowCustom"] = response.data.fields[i].allow_custom; 
                            this.context.displayComponents[i]["checkboxToggle"] = response.data.fields[i].toggle;
                            this.context.displayComponents[i]["checkboxReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["checkboxReturnLabel"] = response.data.fields[i].return_format[0].return_label;
                            this.context.displayComponents[i]["checkboxReturnValue"] = response.data.fields[i].return_format[1].return_value;
                            this.context.displayComponents[i]["checkboxReturnBoth"] = response.data.fields[i].return_format[2].return_both;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,                   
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
                            this.context.displayComponents[i]["radiobuttonReturnLabel"] = response.data.fields[i].return_format[0].return_label;
                            this.context.displayComponents[i]["radiobuttonReturnValue"] = response.data.fields[i].return_format[1].return_value;
                            this.context.displayComponents[i]["radiobuttonReturnBoth"] = response.data.fields[i].return_format[2].return_both;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["buttonGroupVertical"] = response.data.fields[i].layout[0].vertical;
                            this.context.displayComponents[i]["buttonGroupHorizontal"] = response.data.fields[i].layout[1].horizontal;
                            this.context.displayComponents[i]["buttonGroupAllowNull"] = response.data.fields[i].allow_null; 
                            this.context.displayComponents[i]["buttonGroupLayout"] = response.data.fields[i].layout; 
                            this.context.displayComponents[i]["buttonGroupReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["buttonGroupReturnLabel"] = response.data.fields[i].return_format[0].return_label;
                            this.context.displayComponents[i]["buttonGroupReturnValue"] = response.data.fields[i].return_format[1].return_value;
                            this.context.displayComponents[i]["buttonGroupReturnBoth"] = response.data.fields[i].return_format[2].return_both;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,                   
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["userSelectMultipleValues"] = response.data.fields[i].select_multiple_values;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["googleMapLat"] = response.data.fields[i].center[0] != undefined ? response.data.fields[i].center[0].latitude : "";
                            this.context.displayComponents[i]["googleMapLng"] = response.data.fields[i].center[1] != undefined ? response.data.fields[i].center[1].longitude : "";
                            this.context.displayComponents[i]["googleMapCenter"] = response.data.fields[i].center;
                            this.context.displayComponents[i]["googleMapZoom"] = response.data.fields[i].zoom;
                            this.context.displayComponents[i]["googleMapHeight"] = response.data.fields[i].height;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                            // this.context.displayComponents[i]["googleMapConditionalLogic"] = response.data.fields[i].conditional_logic;
                            // this.context.displayComponents[i]["googleMapWrapperAttiributes"] = response.data.fields[i].wrapper;
                            this.context.setDisplayComponents(this.context.displayComponents);
                            // this.setState({isPageRefresh: true});
                            // document.getElementById("googlemap").click();
                        }
                        if(response.data.fields[i].type === "clone") {
                            this.context.displayComponents.push({"ID": response.data.fields[i].ID});
                            this.context.displayComponents[i]["field_index"] = response.data.fields[i].field_index;
                            this.context.displayComponents[i]["field_name"] = response.data.fields[i].field_name;
                            this.context.displayComponents[i]["cloneLabel"] = response.data.fields[i].label;
                            this.context.displayComponents[i]["cloneName"] = response.data.fields[i].name;
                            this.context.displayComponents[i]["type"] = response.data.fields[i].type;
                            this.context.displayComponents[i]["cloneRequired"] = response.data.fields[i].required;
                            this.context.displayComponents[i]["cloneInstructions"] = response.data.fields[i].instructions;
                            // this.context.displayComponents[i]["clonePrepend"] = response.data.fields[i].prepend;
                            // this.context.displayComponents[i]["cloneAppend"] = response.data.fields[i].append;
                            this.context.displayComponents[i]["cloneDisplay"] = response.data.fields[i].display;
                            this.context.displayComponents[i]["cloneFields"] = response.data.fields[i].fields;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
                           
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            this.context.displayComponents[i]["flagDatePicker"] = response.data.fields[i].display_type[0].date;
                            this.context.displayComponents[i]["flagTimePicker"] = response.data.fields[i].display_type[1].time;
                            this.context.displayComponents[i]["flagDateTimePicker"] = response.data.fields[i].display_type[2].both;
                            this.context.displayComponents[i]["dateTimeValueDate"] = response.data.fields[i].display_type[0].date; 
                            this.context.displayComponents[i]["dateTimeValueTime"] = response.data.fields[i].display_type[1].time; 
                            this.context.displayComponents[i]["dateTimeValueBoth"] = response.data.fields[i].display_type[2].both; 

                            this.context.displayComponents[i]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].display_format;
                            this.context.displayComponents[i]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].return_format;
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            this.context.displayComponents[i]["flagclone"] = response.data.fields[i].flagclone,
                            this.context.displayComponents[i]["cloneIndex"] = response.data.fields[i].cloneIndex,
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
                            //this.context.displayComponents[i]["tabConditionalLogic"] = response.data.fields[i].conditional_logic;
                            this.context.setDisplayComponents(this.context.displayComponents);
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
                            if(response.data.fields[i].sub_fields != null && response.data.fields[i].sub_fields.length > 0) {
                                this.context.displayComponents[i]["groupSubGroups"] = [];
                                for(var j=0; j<response.data.fields[i].sub_fields.length; j++) {
                                    if(response.data.fields[i].sub_fields[j].type === "textfield") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textCharacterLimit"] = response.data.fields[i].sub_fields[j].maxlength;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["textConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["textWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("textfield").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "textarea") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaCharacterLimit"] = response.data.fields[i].sub_fields[j].character_limit;                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaRows"] = response.data.fields[i].sub_fields[j].rows;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["textAreaNewLines"] = {"label": response.data.fields[i].sub_fields[j].textAreaNewLines['label'], "value": response.data.fields[i].sub_fields[j].textAreaNewLines['value']};
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["textAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["textareaWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("textarea").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "number") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["numberStepSize"] = response.data.fields[i].sub_fields[j].step_size;                    
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["numberConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["numberWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("number").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "range") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeStepSize"] = response.data.fields[i].sub_fields[j].step_size; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangePrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["rangeAppend"] = response.data.fields[i].sub_fields[j].append;            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["rangeConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["rangeWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("range").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "email") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailcondition_text"] = response.data.fields[i].sub_fields[j].condition_text;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailcondition_field"] = response.data.fields[i].sub_fields[j].condition_field;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["emailcondition_condition"] = response.data.fields[i].sub_fields[j].condition_condition;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["emailConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["emailWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("email").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "url") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["urlPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["urlConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["urlWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("url").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "password") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["passwordAppend"] = response.data.fields[i].sub_fields[j].append;                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["passwwordConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["passwordWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("password").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "image") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imagePreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;                     
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonImageArray"] = response.data.fields[i].sub_fields[j].return_format[0].imageArray;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonImageUrl"] = response.data.fields[i].sub_fields[j].return_format[1].imageUrl;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonImageId"] = response.data.fields[i].sub_fields[j].return_format[2].imageId;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["libraryAll"] = response.data.fields[i].sub_fields[j].all;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["libararyUploadtoPost"] = response.data.fields[i].sub_fields[j].uploadedToPost;
                
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageMaximum"] = response.data.fields[i].sub_fields[j].maximum;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("image").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "gallery") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryPreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["galleryReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonGalleryArray"] = response.data.fields[i].sub_fields[j].return_format[0].galleryArray;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonGalleryUrl"] = response.data.fields[i].sub_fields[j].return_format[1].galleryUrl;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonGalleryId"] = response.data.fields[i].sub_fields[j].return_format[2].galleryId;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["galleryLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["galleryMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["galleryMaximum"] = response.data.fields[i].sub_fields[j].maximum;                     
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("image").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "file") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonFileArray"] = response.data.fields[i].sub_fields[j].return_format[0].fileArray;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonFileUrl"] = response.data.fields[i].sub_fields[j].return_format[1].fileUrl;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonFileId"] = response.data.fields[i].sub_fields[j].return_format[2].fileId;

                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["libraryAll"] = response.data.fields[i].sub_fields[j].all;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["libraryUploadtoPost"] = response.data.fields[i].sub_fields[j].uploadedToPost;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileMinimumSize"] = response.data.fields[i].sub_fields[j].minimum;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["fileMaximumSize"] = response.data.fields[i].sub_fields[j].maximum;

                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("file").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "oEmbed") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["oEmbedLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["oEmbedName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["oembedInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["oEmbedRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["embedSize"] = response.data.fields[i].sub_fields[j].embed_size;
                                        if(response.data.fields[i].sub_fields[j].embed_size !== undefined && response.data.fields[i].sub_fields[j].embed_size.length > 0) {
                                            this.context.displayComponents[i]["groupSubGroups"][j]["embedWidth"] = response.data.fields[i].sub_fields[j].embed_size[0].width;
                                            this.context.displayComponents[i]["groupSubGroups"][j]["embedHeight"] = response.data.fields[i].sub_fields[j].embed_size[1].height;
                                        }
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["oembedConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("oEmbed").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "wysiwyg") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;                   
                                        this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].sub_fields[j].show_media_upload_buttons;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygToolbar"] = response.data.fields[i].sub_fields[j].toolbar;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygTabs"] = response.data.fields[i].sub_fields[j].tabs;     
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygDelayInitialization"] = response.data.fields[i].sub_fields[j].delay_intialization;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("wysiwyg").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "select") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["selectStylisedUI"] = response.data.fields[i].sub_fields[j].stylish_ui;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["selectReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["selectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["selectWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("select").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "checkbox") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxLayout"] = response.data.fields[i].sub_fields[j].layout; 
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxAllowCustom"] = response.data.fields[i].sub_fields[j].allow_custom; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxToggle"] = response.data.fields[i].sub_fields[j].toggle;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["checkboxReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["checkboxConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["checkboxWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("checkbox").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "radiobutton") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonDefault"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonLayout"] = response.data.fields[i].sub_fields[j].layout; 
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonAllownull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonOther"] = response.data.fields[i].sub_fields[j].other;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("radiobutton").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "buttongroup") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("buttongroup").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "truefalse") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseMessage"] = response.data.fields[i].sub_fields[j].message;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseDefault"] = response.data.fields[i].sub_fields[j].default; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseStylisedUi"] = response.data.fields[i].sub_fields[j].stylised_ui;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["trueFalseWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("truefalse").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "link") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkLinkArray"] = response.data.fields[i].sub_fields[j].return_value[0].linkarray;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["linkLinkUrl"] = response.data.fields[i].sub_fields[j].return_value[1].linkurl;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["linkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["linkWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("link").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "postobject") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["postObjectSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["postObjectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["postObjectAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("postobject").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "pagelink") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkAllowArchives"] = response.data.fields[i].sub_fields[j].allow_archives_urls;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["pageLinkareaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("pagelink").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "relationship") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipMinimumPosts"] = response.data.fields[i].sub_fields[j].minimum_posts;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipMaximumPosts"] = response.data.fields[i].sub_fields[j].maximum_posts;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["relationshipPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["relationshipFilters"] = response.data.fields[i].sub_fields[j].filters;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["relationshipElements"] = response.data.fields[i].sub_fields[j].elements; 
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["relationshipConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["relationshipAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("relationship").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "taxonomy") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyTaxonomy"] = response.data.fields[i].sub_fields[j].taxonomy; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyObject"] = response.data.fields[i].sub_fields[j].return_value;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyTermObject"] = response.data.fields[i].sub_fields[j].return_value[0].termobject;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyTermId"] = response.data.fields[i].sub_fields[j].return_value[1].termid;
                                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyAppearance"] = response.data.fields[i].sub_fields[j].appearance;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyCreateTerms"] = response.data.fields[i].sub_fields[j].create_terms; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["taxonomySaveTerms"] = response.data.fields[i].sub_fields[j].save_terms;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyLoadTerms"] = response.data.fields[i].sub_fields[j].load_terms;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("taxonomy").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "user") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userAreaNewLines"] = response.data.fields[i].sub_fields[j].filter_by_role; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userRadioButtonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonUserArray"] = response.data.fields[i].sub_fields[j].return_format[0].userarray;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonUserObject"] = response.data.fields[i].sub_fields[j].return_format[1].userobject;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["radiobuttonUserId"] = response.data.fields[i].sub_fields[j].return_format[2].userid;
                
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["userSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["userAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["userAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("user").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "googlemap") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapCenter"] = response.data.fields[i].sub_fields[j].center;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapLat"] = response.data.fields[i].sub_fields[j].center[0] != undefined ? response.data.fields[i].sub_fields[j].center[0].latitude : "";
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapLng"] = response.data.fields[i].sub_fields[j].center[1] != undefined ? response.data.fields[i].sub_fields[j].center[1].longitude : "";
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapZoom"] = response.data.fields[i].sub_fields[j].zoom;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["googleMapHeight"] = response.data.fields[i].sub_fields[j].height;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["googleMapConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["googleMapWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("googlemap").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "datepicker") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["datePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["datePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["datePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["datePickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("datepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "datetimepicker") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerDisplayType"] = response.data.fields[i].sub_fields[j].display_type; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagDatePicker"] = response.data.fields[i].sub_fields[j].display_type[0].date;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagTimePicker"] = response.data.fields[i].sub_fields[j].display_type[1].time;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagDateTimePicker"] = response.data.fields[i].sub_fields[j].display_type[2].both;
                                        
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimeValueDate"] = response.data.fields[i].sub_fields[j].display_type[0].date; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimeValueTime"] = response.data.fields[i].sub_fields[j].display_type[1].time; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimeValueBoth"] = response.data.fields[i].sub_fields[j].display_type[2].both; 
            
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("datetimepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "timepicker") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerHourMinuteDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["timePickerHourMinuteReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["timePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["timePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("timepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "colorpicker") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerConditional"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["colorPickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("colorpicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "message") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageNewLines"] = response.data.fields[i].sub_fields[j].new_lines; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageArea"] = response.data.fields[i].sub_fields[j].message;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["messageAreaEscapeHtml"] = response.data.fields[i].sub_fields[j].escape_html;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["messageAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["groupSubGroups"][j]["messageAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("message").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "accordion") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionOpen"] = response.data.fields[i].sub_fields[j].open;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionMultiExpand"] = response.data.fields[i].sub_fields[j].multi_expand;
                                        //this.context.displayComponents[i]["groupSubGroups"][j]["accordionConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["accordionEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("accordion").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "tab") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["tabLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["tabName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["tabRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["tabPlacement"] = response.data.fields[i].sub_fields[j].placement; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["tabEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,
                                        //this.context.displayComponents[i]["groupSubGroups"][j]["tabConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("tab").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "group") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["groupLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["groupName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["groupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["groupSubGroups"][j]["flagclone"] = response.data.fields[i].sub_fields[j].flagclone,
                                        this.context.displayComponents[i]["groupSubGroups"][j]["cloneIndex"] = response.data.fields[i].sub_fields[j].cloneIndex,

                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        if(response.data.fields[i].sub_fields[j].sub_fields[j].length > 0) {
            
                                        }
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("tab").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "repeater") {
                                        this.context.displayComponents[i]["groupSubGroups"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["repeaterLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["repeaterName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["groupSubGroups"][j]["repeaterRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.setDisplayComponents(this.context.displayComponents);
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
                            // this.setState({isPageRefresh: true});
                            // document.getElementById("tab").click();
                            if(response.data.fields[i].sub_fields.length > 0) {
                                this.context.displayComponents[i]["repeaterSubFields"] = [];
                                for(var j=0; j<response.data.fields[i].sub_fields.length; j++) {
                                    if(response.data.fields[i].sub_fields[j].type === "textfield") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textCharacterLimit"] = response.data.fields[i].sub_fields[j].maxlength;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["textConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["textWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("textfield").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "textarea") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaCharacterLimit"] = response.data.fields[i].sub_fields[j].character_limit;                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaRows"] = response.data.fields[i].sub_fields[j].rows;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaNewLines"] = {"label": response.data.fields[i].sub_fields[j].textAreaNewLines['label'], "value": response.data.fields[i].sub_fields[j].textAreaNewLines['value']};
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["textAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["textareaWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("textarea").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "number") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["numberStepSize"] = response.data.fields[i].sub_fields[j].step_size;                    
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["numberConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["numberWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("number").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "range") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeMinimumValue"] = response.data.fields[i].sub_fields[j].minimum_value; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeMaximumValue"] = response.data.fields[i].sub_fields[j].maximum_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeStepSize"] = response.data.fields[i].sub_fields[j].step_size; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangePrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["rangeAppend"] = response.data.fields[i].sub_fields[j].append;            
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["rangeConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["rangeWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("range").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "email") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailAppend"] = response.data.fields[i].sub_fields[j].append;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailcondition_text"] = response.data.fields[i].sub_fields[j].condition_text;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailcondition_field"] = response.data.fields[i].sub_fields[j].condition_field;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["emailcondition_condition"] = response.data.fields[i].sub_fields[j].condition_condition;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["emailConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["emailWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("email").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "url") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["urlPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["urlConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["urlWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("url").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "password") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordPlaceholderText"] = response.data.fields[i].sub_fields[j].placeholder;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordPrepend"] = response.data.fields[i].sub_fields[j].prepend;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["passwordAppend"] = response.data.fields[i].sub_fields[j].append;                        
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["passwwordConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["passwordWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("password").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "image") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imagePreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;                     
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonImageArray"] = response.data.fields[i].sub_fields[j].return_format[0].imageArray;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonImageUrl"] = response.data.fields[i].sub_fields[j].return_format[1].imageUrl;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonImageId"] = response.data.fields[i].sub_fields[j].return_format[2].imageId;

                                        this.context.displayComponents[i]["repeaterSubFields"][j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;   
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["libraryAll"] = response.data.fields[i].sub_fields[j].all;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["libararyUploadtoPost"] = response.data.fields[i].sub_fields[j].uploadedToPost;         
                            
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageMaximum"] = response.data.fields[i].sub_fields[j].maximum;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("image").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "gallery") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryPreviewSize"] = response.data.fields[i].sub_fields[j].preview_size;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["galleryReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonGalleryArray"] = response.data.fields[i].sub_fields[j].return_format[0].galleryArray;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonGalleryUrl"] = response.data.fields[i].sub_fields[j].return_format[1].galleryUrl;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonGalleryId"] = response.data.fields[i].sub_fields[j].return_format[2].galleryId;
                            
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["galleryLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["galleryMinimum"] = response.data.fields[i].sub_fields[j].minimum;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["galleryMaximum"] = response.data.fields[i].sub_fields[j].maximum;                     
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("image").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "file") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileFileType"] = response.data.fields[i].sub_fields[j].allowed_file_types;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonFileArray"] = response.data.fields[i].sub_fields[j].return_format[0].fileArray;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonFileUrl"] = response.data.fields[i].sub_fields[j].return_format[1].fileUrl;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonFileId"] = response.data.fields[i].sub_fields[j].return_format[2].fileId;

                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileLibrary"] = response.data.fields[i].sub_fields[j].library;                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["libraryAll"] = response.data.fields[i].sub_fields[j].all;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["libraryUploadtoPost"] = response.data.fields[i].sub_fields[j].uploadedToPost;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileMinimumSize"] = response.data.fields[i].sub_fields[j].minimum;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["fileMaximumSize"] = response.data.fields[i].sub_fields[j].maximum;
                            
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("file").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "oEmbed") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["oEmbedLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["oEmbedName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["oembedInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["oEmbedRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["embedSize"] = response.data.fields[i].sub_fields[j].embed_size;
                                        if(response.data.fields[i].sub_fields[j].embed_size !== undefined && response.data.fields[i].sub_fields[j].embed_size.length > 0) {
                                            this.context.displayComponents[i]["repeaterSubFields"][j]["embedWidth"] = response.data.fields[i].sub_fields[j].embed_size[0].width;
                                            this.context.displayComponents[i]["repeaterSubFields"][j]["embedHeight"] = response.data.fields[i].sub_fields[j].embed_size[1].height;
                                        }
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["oembedConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("oEmbed").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "wysiwyg") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygInstructions"] = response.data.fields[i].sub_fields[j].instructions;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygRequired"] = response.data.fields[i].sub_fields[j].required;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;                   
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].sub_fields[j].show_media_upload_buttons;
                            
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygToolbar"] = response.data.fields[i].sub_fields[j].toolbar;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygTabs"] = response.data.fields[i].sub_fields[j].tabs;     
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygDelayInitialization"] = response.data.fields[i].sub_fields[j].delay_intialization;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["imageWrapperAttributes"] = [response.data.fields[i].sub_fields[j].wrapper[0], response.data.fields[i].sub_fields[j].wrapper[1], response.data.fields[i].sub_fields[j].wrapper[2]];
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("wysiwyg").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "select") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["selectStylisedUI"] = response.data.fields[i].sub_fields[j].stylish_ui;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["selectReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["selectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["selectWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("select").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "checkbox") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxLayout"] = response.data.fields[i].sub_fields[j].layout; 
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxAllowCustom"] = response.data.fields[i].sub_fields[j].allow_custom; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxToggle"] = response.data.fields[i].sub_fields[j].toggle;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["checkboxWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("checkbox").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "radiobutton") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonDefault"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonLayout"] = response.data.fields[i].sub_fields[j].layout; 
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonAllownull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonOther"] = response.data.fields[i].sub_fields[j].other;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("radiobutton").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "buttongroup") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupChoices"] = response.data.fields[i].sub_fields[j].choices;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupDefaultValue"] = response.data.fields[i].sub_fields[j].default_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupVertical"] = response.data.fields[i].sub_fields[j].layout[0].vertical;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupHorizontal"] = response.data.fields[i].sub_fields[j].layout[1].horizontal;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupLayout"] = response.data.fields[i].sub_fields[j].layout; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnLabel"] = response.data.fields[i].sub_fields[j].return_format[0].return_label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnValue"] = response.data.fields[i].sub_fields[j].return_format[1].return_value;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupReturnBoth"] = response.data.fields[i].sub_fields[j].return_format[2].return_both;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["buttonGroupWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("buttongroup").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "truefalse") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseMessage"] = response.data.fields[i].sub_fields[j].message;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseDefault"] = response.data.fields[i].sub_fields[j].default; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseStylisedUi"] = response.data.fields[i].sub_fields[j].stylised_ui;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["trueFalseWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("truefalse").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "link") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkReturnValue"] = response.data.fields[i].sub_fields[j].return_value;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkLinkArray"] = response.data.fields[i].sub_fields[j].return_value[0].linkarray;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["linkLinkUrl"] = response.data.fields[i].sub_fields[j].return_value[1].linkurl;
                                        
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["linkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["linkWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("link").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "postobject") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["postObjectAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("postobject").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "pagelink") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkAllowNull"] = response.data.fields[i].sub_fields[j].allow_null; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkAllowArchives"] = response.data.fields[i].sub_fields[j].allow_archives_urls;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["pageLinkareaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("pagelink").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "relationship") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipFilterByPostType"] = response.data.fields[i].sub_fields[j].filter_by_post_type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipFilterByTaxonomy"] = response.data.fields[i].sub_fields[j].filter_by_taxonomy; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipMinimumPosts"] = response.data.fields[i].sub_fields[j].minimum_posts;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipMaximumPosts"] = response.data.fields[i].sub_fields[j].maximum_posts;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipPostObject"] = response.data.fields[i].sub_fields[j].return_format[0].postobject;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipPostId"] = response.data.fields[i].sub_fields[j].return_format[1].postid;
                                        
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipFilters"] = response.data.fields[i].sub_fields[j].filters;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipElements"] = response.data.fields[i].sub_fields[j].elements; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["relationshipAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("relationship").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "taxonomy") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyTaxonomy"] = response.data.fields[i].sub_fields[j].taxonomy; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyObject"] = response.data.fields[i].sub_fields[j].return_value;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyTermObject"] = response.data.fields[i].sub_fields[j].return_value[0].termobject;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyTermId"] = response.data.fields[i].sub_fields[j].return_value[1].termid;
                                        
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyAppearance"] = response.data.fields[i].sub_fields[j].appearance;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyCreateTerms"] = response.data.fields[i].sub_fields[j].create_terms; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomySaveTerms"] = response.data.fields[i].sub_fields[j].save_terms;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyLoadTerms"] = response.data.fields[i].sub_fields[j].load_terms;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["taxonomyAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("taxonomy").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "user") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userAreaNewLines"] = response.data.fields[i].sub_fields[j].filter_by_role; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userRadioButtonReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonUserArray"] = response.data.fields[i].sub_fields[j].return_format[0].userarray;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonUserObject"] = response.data.fields[i].sub_fields[j].return_format[1].userobject;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["radiobuttonUserId"] = response.data.fields[i].sub_fields[j].return_format[2].userid;
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userAllowNull"] = response.data.fields[i].sub_fields[j].allow_null;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["userSelectMultipleValues"] = response.data.fields[i].sub_fields[j].select_multiple_values;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["userAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["userAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("user").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "googlemap") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapCenter"] = response.data.fields[i].sub_fields[j].center;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapZoom"] = response.data.fields[i].sub_fields[j].zoom;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapHeight"] = response.data.fields[i].sub_fields[j].height;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["googleMapWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("googlemap").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "datepicker") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["datePickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("datepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "datetimepicker") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerDisplayType"] = response.data.fields[i].sub_fields[j].display_type; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["flagDatePicker"] = response.data.fields[i].sub_fields[j].display_type[0].date;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["flagTimePicker"] = response.data.fields[i].sub_fields[j].display_type[1].time;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["flagDateTimePicker"] = response.data.fields[i].sub_fields[j].display_type[2].both;                                    
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimeValueDate"] = response.data.fields[i].sub_fields[j].display_type[0].date; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimeValueTime"] = response.data.fields[i].sub_fields[j].display_type[1].time; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimeValueBoth"] = response.data.fields[i].sub_fields[j].display_type[2].both; 
                            
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerDateMonthYearDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerDateMonthYearReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerWeekStartsOn"] = response.data.fields[i].sub_fields[j].week_starts_on;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["dateTimePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("datetimepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "timepicker") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerHourMinuteDisplayFormat"] = response.data.fields[i].sub_fields[j].display_format;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerHourMinuteReturnFormat"] = response.data.fields[i].sub_fields[j].return_format;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["timePickerWrapperAttiributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("timepicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "colorpicker") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerDefaultValue"] = response.data.fields[i].sub_fields[j].default_value; 
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerConditional"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["colorPickerWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("colorpicker").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "message") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageNewLines"] = response.data.fields[i].sub_fields[j].new_lines; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageArea"] = response.data.fields[i].sub_fields[j].message;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["messageAreaEscapeHtml"] = response.data.fields[i].sub_fields[j].escape_html;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["messageAreaConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        // this.context.displayComponents[i]["repeaterSubFields"][j]["messageAreaWrapperAttributes"] = response.data.fields[i].sub_fields[j].wrapper;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("message").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "accordion") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionInstructions"] = response.data.fields[i].sub_fields[j].instructions; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionOpen"] = response.data.fields[i].sub_fields[j].open;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionMultiExpand"] = response.data.fields[i].sub_fields[j].multi_expand;
                                        //this.context.displayComponents[i]["repeaterSubFields"][j]["accordionConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["accordionEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("accordion").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "tab") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["tabLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["tabName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] =response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["tabRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["tabPlacement"] = response.data.fields[i].sub_fields[j].placement; 
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["tabEndPoint"] = response.data.fields[i].sub_fields[j].endpoint;
                                        //this.context.displayComponents[i]["repeaterSubFields"][j]["tabConditionalLogic"] = response.data.fields[i].sub_fields[j].conditional_logic;
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("tab").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "group") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["groupLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["groupName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["groupRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        if(response.data.fields[i].sub_fields[j].sub_fields[j].length > 0) {
                            
                                        }
                                        // this.setState({isPageRefresh: true});
                                        // document.getElementById("tab").click();
                                    }
                                    if(response.data.fields[i].sub_fields[j].type === "repeater") {
                                        this.context.displayComponents[i]["repeaterSubFields"].push({"ID": response.data.fields[i].sub_fields[j].ID});
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_index"] = response.data.fields[i].sub_fields[j].field_index;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["field_name"] = response.data.fields[i].sub_fields[j].field_name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["repeaterLabel"] = response.data.fields[i].sub_fields[j].label;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["repeaterName"] = response.data.fields[i].sub_fields[j].name;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["type"] = response.data.fields[i].sub_fields[j].type;
                                        this.context.displayComponents[i]["repeaterSubFields"][j]["repeaterRequired"] = response.data.fields[i].sub_fields[j].required; 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }
                            }
                        }  
                    }
                }
            }
        }
        catch (e) {
            console.log(e)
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
             
        formData.set("securekey", window.smack_tools_engine_object.nonce);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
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
            <div className="body-container">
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
                                    <div className="col-md-3 nopadding">
                                        <ul className="nav nav-pills flex-column mt-2">
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number"]), selected1:  getItems(["Email", "Image", "Gallery"]) }); }}>Basic</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                {/* <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker"]), selected1: getItems(["DateTime Picker", "Range", "Password"]) }); }}>Advanced</a> */}
                                                <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["File", "oEmbed", "Color Picker"]), selected1: getItems(["DateTime Picker", "Range", "Password"]) }); }}>Advanced</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button"]), selected1: getItems(["Button Group", "True/False","Google Map"]) }); }} >Options</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url"]), selected1: getItems(["Relationship", "Taxonomy", "User"]) }); }}>Relationship</a>
                                            </li>
                                            <li class="nav-item mr-2">
                                                {/* <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion"]), selected1: getItems(["Group", "Tab"]) }); }}>Layout</a> */}
                                                <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Group", "Repeater"]), selected1: getItems(["Clone"]) }); }}>Layout</a>
                                            </li>
                                        </ul>
                                    </div>
                                    <div className="col-md-4 nopadding left_align">
                                        <Droppable droppableId="droppable2">
                                            {(provided, snapshot) => (
                                                <div className="drag_drop_width"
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
                                                                    {(item.content === "Text") ? <svg className="float-left mr-2 ml-3 fa_icon_deign" xmlns="https://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="#fff" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" ><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                    {(item.content === "TextArea") ? <i className="fa fa-bars float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Range") ? <i className="fa fa-tasks float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Email") ? <i className="fa fa-envelope float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Url") ? <i className="fa fa-globe float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Image") ? <i className="fa fa-picture-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "File") ? <i className="fa fa-file float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Select") ? <i className="fa fa-check float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} &nbsp;&nbsp;&nbsp;&nbsp;
                                                                    {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Button Group") ? <i className="fa fa-square-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "True/False") ? <i className="fa fa-check-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Link") ? <svg className="float-left mr-2 ml-3 fa_icon_deign" xmlns="https://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                    {(item.content === "Post Object") ? <i className="fa fa-modx float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Page Link") ? <i className="fa fa-link float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left ml-3 mt-1 mr-3" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "User") ? <i className="fa fa-user-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Google Map") ? <svg className="float-left mr-2 ml-3 fa_icon_deign" xmlns="https://www.w3.org/2000/svg" width="15" height="18" viewBox="0 0 26 26" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                    {/* {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Date Time Picker") ? <i className="fa fa-clock-o float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Message") ? <i className="fa fa-commenting float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Tab") ? <i className="fa fa-window-restore float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1 fa_icon_deign" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Repeater") ? <i className="fa fa-repeat float-left ml-3 mr-4 mt-1 fa_icon_deign" aria-hidden="true"></i> :""} 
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
                                    <div className="col-md-4 nopadding left_align_minus">
                                        <Droppable droppableId="droppable2">
                                            {(provided, snapshot) => (
                                                <div className="drag_drop_width"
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
                                                                    {/* {(item.content === "Text") ? <svg className="float-left ml-3 mr-3" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                                                    {(item.content === "TextArea") ? <i className="fa fa-bars float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Range") ? <i className="fa fa-tasks float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Email") ? <i className="fa fa-envelope float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Url") ? <i className="fa fa-globe float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Image") ? <i className="fa fa-picture-o float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} &nbsp;&nbsp;&nbsp;&nbsp;
                                                                    {/* {(item.content === "File") ? <i className="fa fa-file float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Wysiwyg") ? <i className="fa fa-xing-square float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Select") ? <i className="fa fa-check float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Button Group") ? <i className="fa fa-object-group float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "True/False") ? <i className="fa fa-check-circle float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Link") ? <svg className="float-left ml-3 mr-3" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                                                    {(item.content === "Post Object") ? <i className="fa fa-modx float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Page Link") ? <i className="fa fa-link float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "User") ? <i className="fa fa-user-circle float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Google Map") ? <svg className="float-left mr-2 fa_icon_deign" xmlns="https://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                                                    {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "DateTime Picker") ? <i className="fa fa-clock-o float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {/* {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left mr-3 py-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Message") ? <i className="fa fa-commenting float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""} */}
                                                                    {(item.content === "Tab") ? <i className="fa fa-window-restore float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""}
                                                                    {(item.content === "Group") ? <i className="fa fa-users float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Repeater") ? <i className="fa fa-repeat float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Clone") ? <i className="fa fa-clone float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} 
                                                                    {(item.content === "Gallery") ? <i className="fa fa-camera float-left mr-2 ml-3 p-1 fa_icon_deign" aria-hidden="true"></i> :""} 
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
                                <div className="row flex-column border rounded mt-2 "> 
                                                           
                                    <div className="col-md-12 nopadding">
                                    <h5 className="text-center header_title_style" >Theme Code</h5>
                                    {/* <hr/> */}
                                    <div className = {`${(this.context.themeCode.length < 2) ? `scroll-theme-code-low` : `scroll-theme-code-actual`}`}>
                                    {this.context.themeCode.map((themeCode, index) => {
                                        return(
                                            <div className="row col-md-12 nopadding">
                                                <div className="col-md-12 justify-content-between" style={{backgroundColor: (index % 2 == 0) ? "white" : "#cce2e0"}}>
                                                    <h2 className="float-left">{themeCode.theme_code_name}</h2>                                                                                              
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
                                                         
                                                    {/* <span style={{color: 'red', marginLeft: '190px'}}>{(this.state.copyStatus[index] === 'Copied') ? 'Copied.' : "Copy to clipboard" }</span> */}
                                                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1 float-right"
                                                            onClick={(event) => { navigator.clipboard.writeText(themeCode.theme_code) }} 
                                                            data-for='soclose' 
                                                            data-tip='Copied'
                                                            data-event={"click"}
                                                            data-iscapture={true}
                                                            style={{cursor: "pointer", color: "##d4492a"}}                                                            
                                                    ></i>
                                                    <ReactTooltip id='soclose'
                                                        event = "click"
                                                        getContent={(dataTip) => 
                                                        <div style={{maxWidth: "150px"}}><p>{dataTip}</p></div> }
                                                        effect='solid'
                                                        delayHide={100}
                                                        delayShow={500}
                                                        delayUpdate={500}
                                                        place={'right'}
                                                        border={true}
                                                        type={'dark'} >                                                        
                                                    </ReactTooltip>                                                     
                                                </div>
                                                {(this.state.showThemeCode[index]) ?
                                                <div className="col-md-12" style={{backgroundColor: "#f6f6f6"}}>
                                                    
                                                    {themeCode.theme_code.split("\n").map((codeLine,key) => {
                                                            return(                                                                
                                                                <div className="ml-2 d-flex"key={key}>
                                                                    <div className="ml-2 mr-2">
                                                                        {key+1}
                                                                    </div>
                                                                    <div className="border-right border-dark"></div>
                                                                    <div className="ml-2" style={{fontWeight:"500", whiteSpace: "pre-wrap"}}>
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
                                </div>
                                : 
                                <div className = "row flex-column border rounded mt-2 ">
                                    <h5 className="text-center header_title_style" >Theme Code</h5>                                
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
                                                        {(component.field_name === "textfield") ? <TextFieldComponent textFieldIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "textarea") ? <TextAreaComponent textAreaIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "number") ? <NumberComponent numberIndex={index} pageType="Home" /> : 
                                                        (component.field_name === "range") ? <RangeComponent rangeIndex={index} pageType="Home" /> :
                                                        (component.field_name === "email") ? <EmailComponent emailIndex={index} pageType="Home" /> :
                                                        (component.field_name === "url") ? <UrlComponent urlIndex={index} pageType="Home" /> :
                                                        (component.field_name === "password") ? <PasswordComponent passwordIndex={index} pageType="Home" /> : 
                                                        (component.field_name === "image") ? <ImageComponent imageIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "gallery") ? <GalleryComponent galleryIndex={index} pageType="Home" /> :
                                                        (component.field_name === "file") ? <FileComponent fileIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "wysiwyg") ? <WysiwygComponent wysiwygIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "oEmbed") ? <OembedComponent oEmbedIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "select") ? <SelectComponent selectIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "checkbox") ? <CheckboxComponent checkboxIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "radiobutton") ? <RadioButtonComponent radioButtonIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "buttongroup") ? <ButtonGroupComponent buttonGroupIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "truefalse") ? <TrueFalseComponent trueFalseIndex={index} pageType="Home"/> :
                                                        (component.field_name === "link") ? <LinkComponent linkIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "postobject") ? <PostObjectComponent postObjectIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "relationship") ? <RelationshipComponent relationshipIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "taxonomy") ? <TaxonomyComponent taxonomyIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "user") ? <UserComponent userIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "googlemap") ? <GoogleMapComponent googleMapIndex={index} pageType="Home"/> :
                                                        (component.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "datetimepicker") ? <DateTimePickerComponent dateTimePickerIndex={index} pageType="Home"/> :
                                                        (component.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index} pageType="Home"/> :
                                                        (component.field_name === "colorpicker") ? <ColorPickerComponent colorPickerIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "message") ? <MessageComponent messageIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "accordion") ? <AccordionComponent accordionIndex={index} pageType="Home"/> :
                                                        (component.field_name === "tab") ? <TabComponent tabIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "group") ? <GroupComponent groupFieldIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "repeater") ? <RepeaterComponent repeaterFieldIndex={index} pageType="Home"/> : 
                                                        (component.field_name === "clone") ? <CloneComponent cloneFieldIndex={index} pageType="Home"/> : "" }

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
