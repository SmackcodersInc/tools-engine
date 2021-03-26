import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';
import Select from 'react-select';
import { DragDropContext, Droppable, Draggable } from 'react-beautiful-dnd';
import TextFieldComponent from '../repeaterNewComponents/basicComponents/textFieldComponent.js';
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
import RelationshipComponent from '../relationalComponents/relationshipComponent.js';
import TaxonomyComponent from '../relationalComponents/taxonomyComponent.js';
import UserComponent from '../relationalComponents/userComponent.js';
import DateTimePickerComponent from '../jqueryComponents/dateTimePickerComponent.js';
import ColorPickerComponent from '../jqueryComponents/colorPickerComponent.js';
import MessageComponent from '../layoutComponents/messageComponent.js';
// import RepeaterComponent from '../repeaterNewComponents/layoutComponents/repeaterComponent.js'
// import RepeaterUnderRepeaterComponent from '../repeaterNewComponents/layoutComponents/repeaterComponent.js';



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

export default class RepeaterComponentNew extends Component {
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
            subFields: [],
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

    componentDidMount() {
        this.setState({showSmartView: false});
        console.log("Sub Fields", this.state.subFields);
        // console.log("Key", key);
        // console.log("Value", value);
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
                    {console.log("Repeater Neew Component", this.state.showSmartView)}          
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
                        <label className="nopadding" for="repeaterfield"> <i class="fa fa-repeat float-left ml-3 mr-3" aria-hidden="true"></i> 
                            <b>Repeater : </b>
                                {/* {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] : "" } */}
                        </label>
                        <br></br>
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
                                    // value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"]  }
                                    // onChange={(event) => { 
                                    //                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"] = event.target.value; 
                                    //                         this.context.setDisplayComponents(this.context.displayComponents);
                                    //                         console.log("Display Components", this.context.displayComponents); 
                                    //                     }
                                    //         }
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
                                    // value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] }
                                    // onClick = {(event) => {
                                    //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] === undefined) {
                                    //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterLabel"].toLowerCase().replace(/ /g,"_");
                                    //         this.context.setDisplayComponents(this.context.displayComponents);
                                    //     }
                                    // }}
                                    // onChange={(event) => {                                                          
                                    //                         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterName"] = event.target.value; 
                                    //                         this.context.setDisplayComponents(this.context.displayComponents);
                                    //                         console.log("Display Components", this.context.displayComponents); 
                                    //                     }
                                    //         }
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
                                    // checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterRequired"]}
                                    // onClick={(event)=>{ 
                                    //                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterRequired"] = event.target.checked;
                                    //                     this.context.setDisplayComponents(this.context.displayComponents); 
                                    //                     console.log("Display Components", this.context.displayComponents); 
                                    //                 }
                                    //         } 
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
                                        // value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterInstructions"]}
                                        // onChange={(event)=>{ 
                                        //                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterInstructions"] = event.target.value;
                                        //                     this.context.setDisplayComponents(this.context.displayComponents);
                                        //                     console.log("Display Components", this.context.displayComponents); 
                                        //                 }
                                        //         } 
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
                                                this.state.subFields.push(value.value);
                                                this.setState({subFields: this.state.subFields});
                                                // if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] == undefined)  {
                                                //     this.state.subRepeaterElements.push(value.value);
                                                //     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] = this.state.subRepeaterElements;
                                                //     this.context.setDisplayComponents(this.context.displayComponents);
                                                //     console.log("Display Components", this.context.displayComponents);
                                                // }
                                                // else {
                                                //     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].push(value.value)
                                                //     this.context.setDisplayComponents(this.context.displayComponents);
                                                //     console.log("Display Components", this.context.displayComponents);
                                                // }
                                                // for(var i = 0; i < this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length; i++) {
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "textfield") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "textfield", "field_index": `textfield-${this.makeid(5)}`}
                                                //     }
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "TextArea") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "textarea", "field_index": `textarea-${this.makeid(5)}`}
                                                //     }
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Number") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "number", "field_index": `number-${this.makeid(5)}`}
                                                //     }
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Wysiwyg") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "wysiwyg", "field_index": `wysiwyg-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Select") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "select", "field_index": `select-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Button Group") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "buttongroup", "field_index": `buttongroup-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Radio Button") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "radiobutton", "field_index": `radiobutton-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Checkbox") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "checkbox", "field_index": `checkbox-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "True/False") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "truefalse", "field_index": `truefalse-${this.makeid(5)}`}
                                                //     }                                     
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Image") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "image", "field_index": `image-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Gallery") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "gallery", "field_index": `gallery-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "File") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "file", "field_index": `file-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Email") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "email", "field_index": `email-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "oEmbed") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "oEmbed", "field_index": `oEmbed-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Color Picker") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "colorpicker", "field_index": `colorpicker-${this.makeid(5)}`}
                                                //     }
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "DateTime Picker") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "datetimepicker", "field_index": `datetimepicker-${this.makeid(5)}`}
                                                //     }   
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Range") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "range", "field_index": `range-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Password") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "password", "field_index": `password-${this.makeid(5)}`}
                                                //     }                                                      
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Link") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "link", "field_index": `link-${this.makeid(5)}`}
                                                //     }
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Post Object") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "postobject", "field_index": `postobject-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Url") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "url", "field_index": `url-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Relationship") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "relationship", "field_index": `relationship-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Taxonomy") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "taxonomy", "field_index": `taxonomy-${this.makeid(5)}`}
                                                //     } 
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "User") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "user", "field_index": `user-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Message") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "message", "field_index": `message-${this.makeid(5)}`}
                                                //     }  
                                                //     if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] === "Repeater") {
                                                //         this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][i] = {"field_name": "repeater", "field_index": `repeater-${this.makeid(5)}`}
                                                //     }  
                                                // }
                                            }}
                                        >
                                        </Select>
                                    </div>
                                </div>
                                <br></br>                                
                                    {/* { (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined) && 
                                        (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ?                                                      */}
                                        {this.state.subFields.length > 0 ?
                                            <DragDropContext onDragEnd={this.onDragEnd}>
                                                <div className="col-md-12 nopadding d-flex">
                                                    <div className="col-md-12 nopadding">
                                                        <Droppable droppableId="repeaterdroppable">
                                                            {(provided, snapshot) => (
                                                                <div
                                                                    className="col-md-12 w-100 h-100"
                                                                    ref={provided.innerRef}
                                                                    style={getListStyle1(snapshot.isDraggingOver)}>
                                                                    
                                                                        {/* {this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].map((subRepeaterElement, index) => { */}
                                                                        {this.state.subFields.map((subRepeaterElement, index) => {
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
                                                                                    {(subRepeaterElement === "textfield") ? <TextFieldComponent key={index} value={subRepeaterElement}/> : 
                                                                                    (subRepeaterElement === "textarea") ? <TextAreaComponent  textAreaIndex={index}/> : 
                                                                                    (subRepeaterElement === "number") ? <NumberComponent numberIndex={index}/> : 
                                                                                    (subRepeaterElement === "range") ? <RangeComponent rangeIndex={index}/> :
                                                                                    (subRepeaterElement === "email") ? <EmailComponent emailIndex={index}/> :
                                                                                    (subRepeaterElement === "url") ? <UrlComponent urlIndex={index}/> :
                                                                                    (subRepeaterElement === "password") ? <PasswordComponent passwordIndex={index}/> : 
                                                                                    (subRepeaterElement === "image") ? <ImageComponent imageIndex={index}/> : 
                                                                                    (subRepeaterElement === "gallery") ? <GalleryComponent  galleryIndex={index}/> :
                                                                                    (subRepeaterElement === "file") ? <FileComponent fileIndex={index}/> : 
                                                                                    (subRepeaterElement === "wysiwyg") ? <WysiwygComponent wysiwygIndex={index}/> : 
                                                                                    (subRepeaterElement === "oEmbed") ? <OembedComponent oEmbedIndex={index}/> : 
                                                                                    (subRepeaterElement === "select") ? <SelectComponent selectIndex={index}/> : 
                                                                                    (subRepeaterElement === "checkbox") ? <CheckboxComponent checkboxIndex={index}/> : 
                                                                                    (subRepeaterElement === "radiobutton") ? <RadioButtonComponent radioButtonIndex={index}/> : 
                                                                                    (subRepeaterElement === "buttongroup") ? <ButtonGroupComponent buttonGroupIndex={index}/> : 
                                                                                    (subRepeaterElement === "truefalse") ? <TrueFalseComponent trueFalseIndex={index}/> :
                                                                                    (subRepeaterElement === "link") ? <LinkComponent linkIndex={index}/> : 
                                                                                    (subRepeaterElement === "postobject") ? <PostObjectComponent postObjectIndex={index}/> : 
                                                                                    (subRepeaterElement === "pagelink") ? <PageLinkComponent pageLinkIndex={index}/> : 
                                                                                    (subRepeaterElement === "relationship") ? <RelationshipComponent relationshipIndex={index}/> : 
                                                                                    (subRepeaterElement === "taxonomy") ? <TaxonomyComponent taxonomyIndex={index}/> : 
                                                                                    (subRepeaterElement === "user") ? <UserComponent userIndex={index}/> : 
                                                                                    (subRepeaterElement === "googlemap") ? <GoogleMapComponent googleMapIndex={index}/> :
                                                                                    (subRepeaterElement === "datepicker") ? <DatePickerComponent datePickerIndex={index}/> : 
                                                                                    (subRepeaterElement === "datetimepicker") ? <DateTimePickerComponent dateTimePickerIndex={index}/> :
                                                                                    (subRepeaterElement === "timepicker") ? <TimePickerComponent timePickerIndex={index}/> :
                                                                                    (subRepeaterElement === "colorpicker") ? <ColorPickerComponent colorPickerIndex={index}/> : 
                                                                                    (subRepeaterElement === "message") ? <MessageComponent messageIndex={index}/> : 
                                                                                    (subRepeaterElement === "accordion") ? <AccordionComponent accordionIndex={index}/> :
                                                                                    (subRepeaterElement === "tab") ? <TabComponent tabIndex={index}/> : 
                                                                                    (subRepeaterElement === "Repeater") ? <RepeaterComponentNew key={index} value={subRepeaterElement} /> : 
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