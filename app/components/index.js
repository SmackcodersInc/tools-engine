import React, { Component, useContext, useEffect } from 'react';
import { AppContext } from '../context.js';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import ReactDOM from 'react-dom';
// import { Draggable, Droppable } from 'react-drag-and-drop';
import AddFieldComponent from './addFieldComponent.js';
import axios from 'axios';
import TextFieldComponent from './basicComponents/textFieldComponent.js';
import TextAreaComponent from './basicComponents/textAreaComponent.js';
import NumberComponent from './basicComponents/numberComponent.js';
import RangeComponent from './basicComponents/rangeComponent.js';
import EmailComponent from './basicComponents/emailComponent.js';
import UrlComponent from './basicComponents/urlComponent.js';
import PasswordComponent from './basicComponents/passwordComponent.js';
import ImageComponent from './contentComponents/imageComponent.js';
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

const getItemStyle = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: 'none',
    padding: grid * 2,
    margin: `0 0 ${grid}px 0`,

    // change background colour if dragging
    background: isDragging ? '#00a699' : '#cce2e0',

    // styles we need to apply on draggables
    ...draggableStyle
});

const getItemStyle1 = (isDragging, draggableStyle) => ({
    // some basic styles to make the items look a bit nicer
    userSelect: 'none',
    padding: grid * 2,
    margin: `0 0 ${grid}px 0`,
    fontSize: `18px`,

    // change background colour if dragging
    background: isDragging ? '#00a699' : '#cce2e0',

    // styles we need to apply on draggables
    ...draggableStyle
});

const getListStyle = isDraggingOver => ({
    background: isDraggingOver ? 'lightblue' : 'white',
    padding: grid,
    width: 250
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
            showContentFields: false,
            showChoiceFields: false,
            showRelationalFields: false,
            showJqueryFields: false,
            showLayoutFields: false,
            isPageRefresh: false,
            items: getItems(0),
            selected: getItems(["Text", "TextArea", "Number", "Range", "Url", "Password","Email"]),
            basicComponents: ["Text", "TextArea", "Number", "Range", "Url", "Password","Email"]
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
                        if(result.draggableId === "File") {
                            this.context.displayComponents.push({"field_name": "file", "field_index": `file-${this.makeid(5)}`});
                            this.context.setDisplayComponents(this.context.displayComponents); 
                            console.log("Context Display Components", this.context.displayComponents); 
                        }
                        if(result.draggableId === "Wysiwyg Editior") {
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
                            this.context.displayComponents.push({"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`});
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
                            this.context.displayComponents.splice(destination.index, 0, {"field_name": "tab", "field_index": `tab-${this.makeid(5)}` });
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
    
        // Normally you would want to split things out into separate components.
        // But in this example everything is just done in one place for simplicity
    
    componentDidMount() {
        

        // var postBodyContent = document.getElementById('post-body-content');
        // if (postBodyContent !== null) {
        //     this.context.inputValue = document.createElement("input");
        //     this.context.inputValue.type = "text";
        //     this.context.inputValue.name = "wucfFields";
        //     this.context.inputValue.id = "wucfFields";
        //     this.context.inputValue.value = "";
        //     this.context.setInputValue(this.context.inputValue);
        //     postBodyContent.appendChild(this.context.inputValue); // put it into the DOM
        // }

        // document.getElementsByClassName("wp-heading-inline").style.display = "block";
        // document.getElementsByClassName("page-title-action").style.display = "block";
        // document.getElementById("title").style.display = "block";
        
        var ref = window.location.href;        
        var page = this.parseQueryString("?", ref);
        console.log("Reference", page);
        if((page.post !== "") && (page.action === "edit")) {
            this.sendPostIdAction(page.post, page.action);
        }

        document.getElementById("postbox-container-1").style.display = "none";
        document.getElementById("postbox-container-2").style.width = "135%";
        document.getElementById("titlewrap").style.visibility = "hidden";
        // if(page.post_type === "ultimate-field-group") {
        //     document.getElementById("postbox-container-1").style.display = "none";
        //     document.getElementById("postbox-container-2").style.width = "135%";
        //     document.getElementById("titlewrap").style.visibility = "hidden";
        // }

        // this.state.selected = getItems(0,this.state.basicComponents.length, this.state.basicComponents);
        
        // console.log('test', document.getElementById('publish'));
        // console.log("Data Sent To Bacck End", this.context.fieldLabelArray);
        // console.log("Data Sent To Back End", this.context.fieldNameArray);
        // document.getElementById('publish').onclick = this.onPublish;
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
                this.context.setUrl(response.data.url);
                this.context.fieldGroupNameStatus = response.data.success;                
                this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                this.context.addNewFieldGroupName = response.data.post_title[0].post_title;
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
                        // this.context.displayComponents[i]["textCharacterLimit"] = response.data.fields[i].maxlength;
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
                        // this.context.displayComponents[i]["textAreaCharacterLimit"] = response.data.fields[i].maxlength;                        
                        // this.context.displayComponents[i]["textAreaRows"] = response.data.fields[i].rows;
                        this.context.displayComponents[i]["textAreaNewLines"] = {"label": response.data.fields[i].newlines, "value": response.data.fields[i].newlines};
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
                        this.context.displayComponents[i]["fileReturnFormat"] = response.data.fields[i].return_format;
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
                        this.context.displayComponents[i]["wysiwygToolbar"] = response.data.fields[i].toolbar;
                        this.context.displayComponents[i]["wysiwygTabs"] = response.data.fields[i].tabs;                        
                        this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] = response.data.fields[i].show_media_upload_buttons;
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
                        this.context.displayComponents[i]["selectAllowNull"] = response.data.fields[i].allow_null;
                        this.context.displayComponents[i]["selectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                        // this.context.displayComponents[i]["selectStylisedUI"] = response.data.fields[i].stylish_ui;
                        this.context.displayComponents[i]["selectReturnFormat"] = response.data.fields[i].return_format;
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
                        // this.context.displayComponents[i]["checkboxAllowCustom"] = response.data.fields[i].allow_custom; 
                        this.context.displayComponents[i]["checkboxDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["checkboxLayout"] = response.data.fields[i].layout; 
                        this.context.displayComponents[i]["checkboxToggle"] = response.data.fields[i].toggle;
                        this.context.displayComponents[i]["checkboxReturnFormat"] = response.data.fields[i].return_value;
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
                        this.context.displayComponents[i]["radiobuttonAllownull"] = response.data.fields[i].allow_null; 
                        this.context.displayComponents[i]["radiobuttonDefault"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["radiobuttonLayout"] = response.data.fields[i].layout; 
                        // this.context.displayComponents[i]["radiobuttonOther"] = response.data.fields[i].other;
                        this.context.displayComponents[i]["radiobuttonReturnFormat"] = response.data.fields[i].return_value;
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
                        this.context.displayComponents[i]["buttonGroupAllowNull"] = response.data.fields[i].allow_null; 
                        this.context.displayComponents[i]["buttonGroupDefaultValue"] = response.data.fields[i].default_value;
                        this.context.displayComponents[i]["buttonGroupLayout"] = response.data.fields[i].layout; 
                        this.context.displayComponents[i]["buttonGroupReturnValue"] = response.data.fields[i].return_value;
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
                        this.context.displayComponents[i]["postObjectAllowNull"] = response.data.fields[i].allow_null; 
                        this.context.displayComponents[i]["postObjectFilterByTaxonomy"] = response.data.fields[i].filter_by_taxonomy;
                        this.context.displayComponents[i]["postObjectSelectMultipleValues"] = response.data.fields[i].select_multiple_values; 
                        this.context.displayComponents[i]["postObjectReturnFormat"] = response.data.fields[i].return_format;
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
                        // this.context.displayComponents[i]["relationshipFilters"] = response.data.fields[i].filters;
                        // this.context.displayComponents[i]["relationshipElements"] = response.data.fields[i].elements; 
                        this.context.displayComponents[i]["relationshipMinimumPosts"] = response.data.fields[i].minimum_posts;
                        this.context.displayComponents[i]["relationshipMaximumPosts"] = response.data.fields[i].maximum_posts;
                        this.context.displayComponents[i]["relationshipReturnFormat"] = response.data.fields[i].return_format;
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
                        this.context.displayComponents[i]["taxonomyAppearance"] = response.data.fields[i].appearance;
                        // this.context.displayComponents[i]["taxonomyCreateTerms"] = response.data.fields[i].create_terms; 
                        // this.context.displayComponents[i]["taxonomySaveTerms"] = response.data.fields[i].save_terms;
                        // this.context.displayComponents[i]["taxonomyLoadTerms"] = response.data.fields[i].load_terms;
                        this.context.displayComponents[i]["taxonomyObject"] = response.data.fields[i].return_value;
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
                        this.context.displayComponents[i]["userAllowNull"] = response.data.fields[i].allow_null;
                        this.context.displayComponents[i]["userSelectMultipleValues"] = response.data.fields[i].select_multiple_values;
                        this.context.displayComponents[i]["userRadioButtonReturnFormat"] = response.data.fields[i].return_format;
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
                }
                for(var i=0; i<response.data.fields.length; i++) {
                    if(response.data.fields[i].type === "Text") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueArray(this.context.defaultValueArray);
                        this.context.placeHolderTextArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextArray(this.context.placeHolderTextArray);
                        this.context.prependArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependArray(this.context.prependArray);
                        this.context.appendArray[i] = response.data.fields[i].append;
                        this.context.setAppendArray(this.context.appendArray);
                        this.context.characterLimitArray[i] = response.data.fields[i].maxlength;
                        this.context.setCharacterLimitArray(this.context.characterLimitArray);
                        this.context.conditionalLogicArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicArray(this.context.conditionalLogicArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];                         
                        this.context.wrapperAttributesArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true});
                    }
                    if(response.data.fields[i].type === "Text Area") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueTextAreaArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueTextAreaArray(this.context.defaultValueTextAreaArray);
                        this.context.placeHolderTextTextAreaArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextTextAreaArray(this.context.placeHolderTextTextAreaArray);
                        this.context.characterLimitTextAreaArray[i] = response.data.fields[i].character_limit;
                        this.context.setCharacterLimitTextAreaArray(this.context.characterLimitTextAreaArray);
                        this.context.rowsTextAreaArray[i] = response.data.fields[i].rows;
                        this.context.setRowsTextAreaArray(this.context.rowsTextAreaArray); 
                        var newLines = {"label": response.data.fields[i].newlines, "value": response.data.fields[i].newlines};
                        this.context.newLinesTextAreaArray[i] = newLines;
                        this.context.setNewLinesTextAreaArray(this.context.newLinesTextAreaArray);
                        this.context.conditionalLogicTextAreaArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]]; 
                        this.context.wrapperAttributesTextAreaArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Number") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueNumberArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueNumberArray(this.context.defaultValueNumberArray);
                        this.context.placeHolderTextNumberArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextNumberArray(this.context.placeHolderTextNumberArray); 
                        this.context.prependNumberArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependNumberArray(this.context.prependNumberArray);
                        this.context.appendNumberArray[i] = response.data.fields[i].append;
                        this.context.setAppendNumberArray(this.context.appendNumberArray);
                        this.context.minimumValueNumberArray[i] = response.data.fields[i].minimum_value;
                        this.context.setMinimumValueNumberArray(this.context.minimumValueNumberArray);
                        this.context.maximumValueNumberArray[i] = response.data.fields[i].maximum_value;
                        this.context.setMaximumValueNumberArray(this.context.maximumValueNumberArray);
                        this.context.stepSizeNumberArray[i] = response.data.fields[i].step_size;
                        this.context.setStepSizeNumberArray(this.context.stepSizeNumberArray);
                        this.context.conditionalLogicNumberArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesNumberArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Range") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueRangeArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueRangeArray(this.context.defaultValueRangeArray);
                        this.context.minimumValueRangeArray[i] = response.data.fields[i].minimum_value;
                        this.context.setMinimumValueRangeArray(this.context.minimumValueRangeArray);
                        this.context.maximumValueRangeArray[i] = response.data.fields[i].maximum_value;
                        this.context.setMaximumValueRangeArray(this.context.maximumValueRangeArray);
                        this.context.stepSizeRangeArray[i] = response.data.fields[i].step_size;
                        this.context.setStepSizeRangeArray(this.context.stepSizeRangeArray);
                        this.context.prependRangeArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependRangeArray(this.context.prependRangeArray);
                        this.context.appendRangeArray[i] = response.data.fields[i].append;
                        this.context.setAppendRangeArray(this.context.appendRangeArray);
                        this.context.conditionalLogicRangeArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesRangeArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Email") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueEmailArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueEmailArray(this.context.defaultValueEmailArray);
                        this.context.placeHolderTextEmailArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextEmailArray(this.context.placeHolderTextEmailArray);
                        this.context.prependEmailArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependEmailArray(this.context.prependEmailArray);
                        this.context.appendEmailArray[i] = response.data.fields[i].append;
                        this.context.setAppendEmailArray(this.context.appendEmailArray);
                        this.context.conditionalLogicEmailArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesEmailArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Url") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueUrlArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueUrlArray(this.context.defaultValueUrlArray);
                        this.context.placeHolderTextUrlArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextUrlArray(this.context.placeHolderTextUrlArray);
                        this.context.conditionalLogicUrlArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesUrlArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Password") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.placeHolderTextPasswordArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextPasswordArray(this.context.placeHolderTextPasswordArray);
                        this.context.prependPasswordArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependPasswordArray(this.context.prependPasswordArray);
                        this.context.appendPasswordArray[i] = response.data.fields[i].append;
                        this.context.setAppendPasswordArray(this.context.appendPasswordArray);
                        this.context.conditionalLogicPasswordArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesPasswordArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Image") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.imageArrayImageArray[i] = response.data.fields[i].return_format[0].imageArray;
                        this.context.setImageArrayImageArray(this.context.imageArrayImageArray);
                        this.context.imageUrlImageArray[i] = response.data.fields[i].return_format[1].imageUrl;
                        this.context.setImageUrlImageArray(this.context.imageUrlImageArray);
                        this.context.imageIdImageArray[i] = response.data.fields[i].return_format[2].imageId;
                        this.context.setImageIdImageArray(this.context.imageIdImageArray);
                        this.context.previewSizeImageArray[i] = response.data.fields[i].preview_size;
                        this.context.allImageArray[i] = response.data.fields[i].library[0].all;
                        this.context.setAllImageArray(this.context.allImageArray);
                        this.context.uploadedToPostImageArray[i] = response.data.fields[i].library[1].uploadedToPost;
                        this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray);
                        this.context.minimumImageArray[i][0].width = response.data.fields[i].minimum[0].width;
                        this.context.minimumImageArray[i][1].height = response.data.fields[i].minimum[1].height;
                        this.context.minimumImageArray[i][2].filesize = response.data.fields[i].minimum[2].filesize;
                        this.context.setMinimumImageArray(this.context.minimumImageArray);
                        this.context.maximumImageArray[i][0].width = response.data.fields[i].maximum[0].width;
                        this.context.maximumImageArray[i][1].height = response.data.fields[i].maximum[1].height;
                        this.context.maximumImageArray[i][2].filesize = response.data.fields[i].maximum[2].filesize;
                        this.context.setMaximumImageArray(this.context.maximumImageArray);
                        this.context.allowedFileTypesImageArray[i] = response.data.fields[i].allowed_file_types;
                        this.context.setAllowedFileTypesImageArray(this.context.allowedFileTypesImageArray);
                        this.context.conditionalLogicImageArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesImageArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "File") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.fileArrayFileArray[i] = response.data.fields[i].return_value[0].fileArray;
                        this.context.setFileArrayFileArray(this.context.fileArrayFileArray);
                        this.context.fileUrlFileArray[i] = response.data.fields[i].return_value[1].fileUrl;
                        this.context.setFileUrlFileArray(this.context.fileUrlFileArray);
                        this.context.fileIdFileArray[i] = response.data.fields[i].return_value[2].fileId;
                        this.context.setFileIdFileArray(this.context.fileIdFileArray);
                        this.context.allFileArray[i] = response.data.fields[i].library[0].all;
                        this.context.setAllFileArray(this.context.allFileArray);
                        this.context.uploadedToPostFileArray[i] = response.data.fields[i].library[1].uploadedToPost;
                        this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray);
                        this.context.minimumFileArray[i] = response.data.fields[i].minimum;
                        this.context.setMinimumFileArray(this.context.minimumFileArray);
                        this.context.maximumFileArray[i] = response.data.fields[i].maximum;
                        this.context.setMaximumFileArray(this.context.maximumFileArray);
                        this.context.allowedFileTypesFileArray[i] = response.data.fields[i].allowed_file_types;
                        this.context.setAllowedFileTypesFileArray(this.context.allowedFileTypesFileArray);
                        this.context.conditionalLogicFileArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesFileArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesFileArray(this.context.wrapperAttributesFileArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.adddFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Wysiwyg Editor") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueWysiwygArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueWysiwygArray(this.context.defaultValueWysiwygArray);
                        var tabs = {"label": response.data.fields[i].tabs, "value": response.data.fields[i].tabs}
                        this.context.tabsWysiwygArray[i] = tabs;
                        this.context.setTabsWysiwygArray(this.context.tabsWysiwygArray);
                        var toolBar = {"label": response.data.fields[i].toolbar, "value": response.data.fields[i].toolbar}
                        this.context.toolBarWysiwygArray[i] = toolBar;
                        this.context.setToolBarWysiwygArray(this.context.toolBarWysiwygArray);
                        this.context.showMediaUploadButtonsWysiwygArray[i] = response.data.fields[i].show_media_upload_buttons;
                        this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray);
                        this.context.delayInitializationWysiwygArray[i] = response.data.fields[i].delay_intialization;
                        this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray);
                        this.context.conditionalLogicWysiwygArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesWysiwygArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "oEmbed") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        var embedSize = [response.data.fields[i].embed_size[0], response.data.fields[i].embed_size[1]];
                        this.context.embedSizeOembedArray[i] = embedSize;
                        this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray);
                        this.context.conditionalLogicOembedArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesOembedArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true});  
                    }    
                }
            }
        }
        catch (e) {
            console.log(e)
        }           
    }

    onPublish() {
        // window.alert("Clicked Publish");
        // console.log('publish clicked');
        console.log("Data Sent To Bacck End", this.context.fieldLabelArray);
        console.log("Data Sent To Back End", this.context.fieldNameArray);
    }

    onDrop(data) {
        console.log(data);
        if(data.basic === "textfield") {
            this.context.displayComponents.push({"field_name": "textfield"});
            this.context.setDisplayComponents(this.context.displayComponents);            
        }
        if(data.basic === "textarea") {
            this.context.displayComponents.push({"field_name": "textarea"});
            this.context.setDisplayComponents(this.context.displayComponents);
        }
        if(data.basic === "number") {
            this.context.displayComponents.push({"field_name": "number"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.basic === "range") {
            this.context.displayComponents.push({"field_name": "range"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.basic === "email") {
            this.context.displayComponents.push({"field_name": "email"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.basic === "url") {
            this.context.displayComponents.push({"field_name": "url"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.basic === "password") {
            this.context.displayComponents.push({"field_name": "password"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.content === "image") {
            this.context.displayComponents.push({"field_name": "image"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.content === "file") {
            this.context.displayComponents.push({"field_name": "file"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.content === "wysiwyg") {
            this.context.displayComponents.push({"field_name": "wysiwyg"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.content === "oEmbed") {
            this.context.displayComponents.push({"field_name": "oEmbed"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.choice === "select") {
            this.context.displayComponents.push({"field_name": "select"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.choice === "checkbox") {
            this.context.displayComponents.push({"field_name": "checkbox"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        } 
        if(data.choice === "radiobutton") {
            this.context.displayComponents.push({"field_name": "radiobutton"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        } 
        if(data.choice === "buttongroup") {
            this.context.displayComponents.push({"field_name": "buttongroup"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }  
        if(data.choice === "truefalse") {
            this.context.displayComponents.push({"field_name": "truefalse"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        } 
        if(data.relational === "link") {
            this.context.displayComponents.push({"field_name": "link"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }  
        if(data.relational === "postobject") {
            this.context.displayComponents.push({"field_name": "postobject"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }  
        if(data.relational === "pagelink") {
            this.context.displayComponents.push({"field_name": "pagelink"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }  
        if(data.relational === "relationship") {
            this.context.displayComponents.push({"field_name": "relationship"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }     
        if(data.relational === "taxonomy") {
            this.context.displayComponents.push({"field_name": "taxonomy"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }   
        if(data.relational === "user") {
            this.context.displayComponents.push({"field_name": "user"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        } 
        if(data.jquery === "googlemap") {
            this.context.displayComponents.push({"field_name": "googlemap"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }  
        if(data.jquery === "datepicker") {
            this.context.displayComponents.push({"field_name": "datepicker"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }     
        if(data.jquery === "datetimepicker") {
            this.context.displayComponents.push({"field_name": "datetimepicker"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }      
        if(data.jquery === "timepicker") {
            this.context.displayComponents.push({"field_name": "timepicker"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.jquery === "colorpicker") {
            this.context.displayComponents.push({"field_name": "colorpicker"});
            this.context.setDisplayComponents(this.context.displayComponents);  
        }
        if(data.layout === "message") {
            this.context.displayComponents.push({"field_name": "message"});
            this.context.setDisplayComponents(this.context.displayComponents);
        }     
        if(data.layout === "accordion") {
            this.context.displayComponents.push({"field_name": "accordion"});
            this.context.setDisplayComponents(this.context.displayComponents);
        }   
        if(data.layout === "tab") {
            this.context.displayComponents.push({"field_name": "tab"});
            this.context.setDisplayComponents(this.context.displayComponents);
        } 
        if(data.layout === "group") {
            this.context.displayComponents.push({"field_name": "group"});
            this.context.setDisplayComponents(this.context.displayComponents);
        }                                                       
        // => banana 
    }

       
    render() {
        // const Type = ({size=24, color="#000000"}) => (<svg xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>);           
        
        return( 
            
            <>
            
            <div className="container">
                    {(!this.context.fieldGroupNameStatus) ? 
                    <>
                    <h1>Add New Field Group</h1>
                    <div id="fieldgrouptitle">
                        <input className="form-control" type="text" id="textnewfieldgroup" placeholder="Add title" onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                    </div>
                    </> : 
                    <>
                    <div>
                        <p style={{display: (this.state.displayFieldGroupStatus) ? "none" : "block"}}>Field Group Published <i class="fa fa-times-circle-o" aria-hidden="true" onClick={(event)=>{ this.setState({displayFieldGroupStatus: true}); }}></i> </p>
                    </div>
                    <div className="d-flex">
                    <h1>Edit Field Group</h1>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={(event) => {this.context.fieldGroupNameStatus = false; this.context.this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus); }}>Add New</button>
                    </div>
                    <div id="fieldgrouptitle">
                        <input className="form-control" type="text" id="texteditfieldgroup" value={this.context.addNewFieldGroupName} onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                    </div> 
                    </> }
                    <h1>Fields</h1>
                    <ul className="nav nav-pills nav-fill">
                        <li className="nav-item">
                            <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showContentFields: false, showChoiceFields: false, showRelationalFields: false, showJqueryFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Text", "TextArea", "Number", "Range", "Url", "Password","Email"]) }); }}>Basic</a>
                        </li>
                        <li className="nav-item" style={{backgroundColor: (this.state.showContentFields) ? "#00a699" : ""}}>
                            <a className={`nav-link ${(this.state.showContentFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showContentFields: true, showChoiceFields: false, showRelationalFields: false, showJqueryFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Image", "File", "Wysiwyg Editor", "oEmbed"])}); }}>Content</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.state.showChoiceFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showContentFields: false, showChoiceFields: true, showRelationalFields: false, showJqueryFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"])}); }} >Choice</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.state.showRelationalFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showContentFields: false, showChoiceFields: false, showRelationalFields: true, showJqueryFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Page Link", "Relationship", "Taxonomy", "User"])}); }}>Relational</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.state.showJqueryFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showContentFields: false, showChoiceFields: false, showRelationalFields: false, showJqueryFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "Date Picker", "Date Time Picker", "Time Picker", "Color Picker"])}); }}>JQUERY</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showContentFields: false, showChoiceFields: false, showRelationalFields: false, showJqueryFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion", "Tab", "Group"])}); }}>Layout</a>
                        </li>
                    </ul>
                    
                    
                <div className="d-flex w-100">  
                <DragDropContext onDragEnd={this.onDragEnd}>
                <Droppable droppableId="droppable">
                    {(provided, snapshot) => (
                        <div
                            className = "w-75"
                            ref={provided.innerRef}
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
                
                <Droppable droppableId="droppable2">
                    {(provided, snapshot) => (
                        <div
                            className="w-25"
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
                                            style={getItemStyle1(
                                                snapshot.isDragging,
                                                provided.draggableProps.style
                                            )}>
                                            {(item.content === "Text") ? <svg className="float-left ml-3 mr-4" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg> : ""}
                                            {(item.content === "TextArea") ? <i className="fa fa-bars float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Number") ? <i className="fa fa-tencent-weibo float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Range") ? <i className="fa fa-tasks float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Email") ? <i className="fa fa-envelope float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Url") ? <i className="fa fa-globe float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Password") ? <i className="fa fa-expeditedssl float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Image") ? <i className="fa fa-picture-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "File") ? <i className="fa fa-file float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Wysiwyg Editor") ? <i className="fa fa-xing-square float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "oEmbed") ? <i className="fa fa-anchor float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Select") ? <i className="fa fa-check float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Checkbox") ? <i className="fa fa-check-square float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Radio Button") ? <i className="fa fa-dot-circle-o float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Button Group") ? <i className="fa fa-square-o float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "True/False") ? <i className="fa fa-check-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Link") ? <svg className="float-left ml-3 mr-4 mt-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg> :""}
                                            {(item.content === "Post Object") ? <i className="fa fa-modx float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Page Link") ? <i className="fa fa-link float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Relationship") ? <i className="fa fa-handshake-o float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Taxonomy") ? <i className="fa fa-share-alt float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "User") ? <i className="fa fa-user-circle float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Google Map") ? <svg className="float-left ml-3 mr-4 mt-1" xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg> :""}
                                            {(item.content === "Date Picker") ? <i className="fa fa-calendar float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Date Time Picker") ? <i className="fa fa-clock-o float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Time Picker") ? <i className="fa fa-hourglass-half float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Color Picker") ? <i className="fa fa-paint-brush float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Message") ? <i className="fa fa-commenting float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Accordion") ? <i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4" aria-hidden="true"></i> :""}
                                            {(item.content === "Tab") ? <i className="fa fa-window-restore float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""}
                                            {(item.content === "Group") ? <i className="fa fa-users float-left ml-3 mr-4 mt-1" aria-hidden="true"></i> :""} 
                                            {item.content}
                                        </div>
                                    )}
                                </Draggable>
                            ))}
                            {provided.placeholder}
                        </div>
                    )}
                </Droppable>
            </DragDropContext>

            </div>
            
                        {/* <Draggable >
                            <div className="text-center" 
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={getItemStyle(
                                    snapshot.isDragging,
                                    provided.draggableProps.style
                                )}
                                // style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} >
                                // <svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                                >
                                
                                Text Field
                            </div>
                        </Draggable> */}

                    
                    
                    {/* <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                        <Draggable >
                            <div className="text-center" 
                                ref={provided.innerRef}
                                {...provided.draggableProps}
                                {...provided.dragHandleProps}
                                style={getItemStyle(
                                    snapshot.isDragging,
                                    provided.draggableProps.style
                                )}
                                // style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} >
                                // <svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>
                                >
                                
                                Text Field
                            </div>
                    </Draggable>
                    </div> */}
                    
                            
                            {/* <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} ><svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg>Text Field</div>                            
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}}><i className="fa fa-bars fa-sm float-left ml-3" aria-hidden="true"></i>Text Area</div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} ><i className="fa fa-tencent-weibo fa-sm float-left ml-3" aria-hidden="true"></i>Number</div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "130px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} ><i className="fa fa-tasks fa-sm float-left ml-3" aria-hidden="true"></i>Range</div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "170px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} >< i className="fa fa-envelope fa-sm float-left ml-3" aria-hidden="true"></i>Email</div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "210px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} ><i className="fa fa-globe fa-sm float-left ml-3" aria-hidden="true"></i>Url</div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "250px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} ><i className="fa fa-expeditedssl fa-sm float-left ml-3" aria-hidden="true"></i>Password</div> */}
                            
                    
                           
                    
                    
                    {/*<div className="d-flex">
                    <DragDropContext onDragEnd={this.onDragEnd}>   
                        <Droppable
                            types={['basic', 'content', 'choice', 'relational', 'jquery', 'layout']} // <= allowed drop types
                            onDrop={this.onDrop.bind(this)}> 
                            <div id="droppable_area" className="border rounded text-center" style={{width: "800px", height: "auto", minHeight: "1000px", maxWidth: "98%"}}> 
                                    ***** Drag a field to this area *****
                                {this.context.displayComponents.map((components, index) => {
                                    return(
                                        (components.field_name === "textfield") ? <TextFieldComponent textFieldIndex={index}/> : 
                                        (components.field_name === "textarea") ? <TextAreaComponent textAreaIndex={index}/> : 
                                        (components.field_name === "number") ? <NumberComponent numberIndex={index} /> : 
                                        (components.field_name === "range") ? <RangeComponent rangeIndex={index} /> :
                                        (components.field_name === "email") ? <EmailComponent emailIndex={index} /> :
                                        (components.field_name === "url") ? <UrlComponent urlIndex={index} /> :
                                        (components.field_name === "password") ? <PasswordComponent passwordIndex={index} /> :
                                        (components.field_name === "image") ? <ImageComponent imageIndex={index}/> : 
                                        (components.field_name === "file") ? <FileComponent fileIndex={index}/> : 
                                        (components.field_name === "wysiwyg") ? <WysiwygComponent wysiwygIndex={index}/> : 
                                        (components.field_name === "oEmbed") ? <OembedComponent oEmbedIndex={index}/> : 
                                        (components.field_name === "select") ? <SelectComponent selectIndex={index}/> : 
                                        (components.field_name === "checkbox") ? <CheckboxComponent checkboxIndex={index}/> : 
                                        (components.field_name === "radiobutton") ? <RadioButtonComponent radioButtonIndex={index}/> : 
                                        (components.field_name === "buttongroup") ? <ButtonGroupComponent buttonGroupIndex={index}/> : 
                                        (components.field_name === "truefalse") ? <TrueFalseComponent trueFalseIndex={index}/> :
                                        (components.field_name === "link") ? <LinkComponent linkIndex={index}/> : 
                                        (components.field_name === "postobject") ? <PostObjectComponent postObjectIndex={index}/> : 
                                        (components.field_name === "pagelink") ? <PageLinkComponent pageLinkIndex={index}/> : 
                                        (components.field_name === "relationship") ? <RelationshipComponent relationshipIndex={index}/> : 
                                        (components.field_name === "taxonomy") ? <TaxonomyComponent taxonomyIndex={index}/> : 
                                        (components.field_name === "user") ? <UserComponent userIndex={index}/> : 
                                        (components.field_name === "googlemap") ? <GoogleMapComponent googleMapIndex={index}/> :
                                        (components.field_name === "datepicker") ? <DatePickerComponent datePickerIndex={index}/> : 
                                        (components.field_name === "datetimepicker") ? <DateTimePickerComponent dateTimePickerIndex={index}/> :
                                        (components.field_name === "timepicker") ? <TimePickerComponent timePickerIndex={index}/> :
                                        (components.field_name === "colorpicker") ? <ColorPickerComponent colorPickerIndex={index}/> : 
                                        (components.field_name === "message") ? <MessageComponent messageIndex={index}/> : 
                                        (components.field_name === "accordion") ? <AccordionComponent accordionIndex={index}/> :
                                        (components.field_name === "tab") ? <TabComponent tabIndex={index}/> : 
                                        (components.field_name === "group") ? <GroupComponent groupIndex={index}/> : ""
                                    )
                                }) }                       
                                            
                            </div>
                        </Droppable> 
                    </DragDropContext>

                    {(this.state.showBasicFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "textfield"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><Draggable className="mx-auto my-auto px-auto py-auto" type="basic" id="textfield" data="textfield">Text Field</Draggable></div>                            
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "textarea"}); this.context.setDisplayComponents(this.context.displayComponents);} else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-bars fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="textarea" data="textarea">Text Area</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "number"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-tencent-weibo fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="number" data="number">Number</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "130px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "range"}); this.context.setDisplayComponents(this.context.displayComponents);} else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-tasks fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="range" data="range">Range</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "170px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "email"}); this.context.setDisplayComponents(this.context.displayComponents);} else { this.setState({isPageRefresh: false}); } }}>< i className="fa fa-envelope fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="email" data="email">Email</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "210px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "url"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-globe fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="url" data="url">Url</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "250px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "password"}); this.context.setDisplayComponents(this.context.displayComponents);} else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-expeditedssl fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="basic" id="password" data="password">Password</Draggable></div>
                        </div> :
                        (this.state.showContentFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "image"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-picture-o fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="content" id="image" data="image">Image</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "file"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-file fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="content" id="file" data="file">File</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "40px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px",backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "wysiwyg"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-xing-square fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="content" id="wysiwyg" data="wysiwyg">Wysiwyg Editor</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "135px", fontSize: "15px", padding: "6px", margin: "auto", color: "white", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "oEmbed"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-anchor fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="content" id="oEmbed" data="oEmbed">oEmbed</Draggable></div>
                        </div> :
                        (this.state.showChoiceFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "select"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-check fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="choice" id="select" data="select">Select</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "checkbox"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-check-square fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="choice" id="checkbox" data="checkbox">Checkbox</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "radiobutton"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-dot-circle-o fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="choice" id="radiobutton" data="radiobutton">Radio Button</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "130px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "buttongroup"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-square-o fa-sm float-left ml-1 ml-3" aria-hidden="true"></i><Draggable type="choice" id="buttongroup" data="buttongroup">Button Group</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "170px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "truefalse"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-check-circle fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="choice" id="truefalse" data="truefalse">True/False</Draggable></div>
                        </div> :
                        (this.state.showRelationalFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "link"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"></path><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"></path></svg><Draggable type="relational" id="link" data="link">Link</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "postobject"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-modx fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="relational" id="postobject" data="postobject">Post Object</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "pagelink"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-link fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="relational" id="pagelink" data="pagelink">Page Link</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "130px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "relationship"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-handshake-o fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="relational" id="relationship" data="relationship">Relationship</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "170px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "taxonomy"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-share-alt fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="relational" id="taxonomy" data="taxonomy">Taxonomy</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "210px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "user"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-user-circle fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="relational" id="user" data="user">User</Draggable></div>
                        </div> :
                        (this.state.showJqueryFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "googlemap"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><svg className="float-left ml-3" xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 22s-8-4.5-8-11.8A8 8 0 0 1 12 2a8 8 0 0 1 8 8.2c0 7.3-8 11.8-8 11.8z"/><circle cx="12" cy="10" r="3"/></svg><Draggable type="jquery" id="googlemap" data="googlemap">Google Map</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "datepicker"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-calendar fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="jquery" id="datepicker" data="datepicker">Date Picker</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "40px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "datetimepicker"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-clock-o fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="jquery" id="datetimepicker" data="datetimepicker">Date Time Picker</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "135px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "timepicker"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-hourglass-half fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="jquery" id="timepicker" data="timepicker">Time Picker</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "175px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "colorpicker"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); }}}><i className="fa fa-paint-brush fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="jquery" id="colorpicker" data="colorpicker">Color Picker</Draggable></div>
                        </div> :
                        (this.state.showLayoutFields) ?
                        <div className="border rounded" style={{width: "27%", height: "auto", minHeight: "1000px", position: "relative"}}>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "10px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "message"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-commenting fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="layout" id="message" data="message">Message</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "50px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "accordion"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); }}}><i className="fa fa-caret-square-o-down fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="layout" id="accordion" data="accordion">Accordion</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "90px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "tab"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-window-restore fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="layout" id="tab" data="tab">Tab</Draggable></div>
                            <div className="text-center" style={{ width: "180px", height: "35px", left:"2px", right: "2px", top: "130px", fontSize: "15px", padding: "6px", color: "white", margin: "auto", borderRadius: "5px", backgroundColor: "#00a699", position: "absolute"}} onClick={(event) => { if(!this.state.isPageRefresh) { this.context.displayComponents.push({"field_name": "group"}); this.context.setDisplayComponents(this.context.displayComponents); } else { this.setState({isPageRefresh: false}); } }}><i className="fa fa-users fa-sm float-left ml-3" aria-hidden="true"></i><Draggable type="layout" id="group" data="group">Group</Draggable></div>
                        </div> :
                        ""
                    }
                </div>   */}                 
            </div>
            </>

        )
    }
}