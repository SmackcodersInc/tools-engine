import React, { Component} from 'react';
import { AppContextSettings } from '../contextSettings.js';
import { AppContextFields } from '../contextFields.js'
import Select from 'react-select';
import axios from 'axios';




export default class SettingsIndex extends Component {
    static contextType = AppContextSettings;
    static contextType = AppContextFields;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            active: false,
            styleOptionValue: { label: "Standard (WP metabox)", value: "Standard (WP metabox)"},
            positionOptionValue: {label: "Normal (after content)", value: "Normal (after content)"},
            labelPlacementValue: { label: "Top aligned", value: "Top aligned" },
            instructionPlacementValue: { label: "Below labels", value: "Below labels" },
            firstData: [],
        }
        this.options = [
            {
                options: [
                    { label: "Standard (WP metabox)", value: "Standard (WP metabox)"},
                    {label: "Seamless (no metabox)", value: "Seamless (no metabox)"}
                ]
            },
        ];
        this.options1 = [
            {
                options: [
                    { label: "High (after title)", value: "High (after title)"},
                    {label: "Normal (after content)", value: "Normal (after content)"},
                    {label: "side", value: "side"}
                ]
            },
        ];
        this.options2 = [
            {
                options: [
                    { label: "Top aligned", value: "Top aligned"},
                    {label: "Left aligned", value: "Left aligned"},
                ]
            },
        ];
        this.options3 = [
            {
                options: [
                    { label: "Below labels", value: "Below labels"},
                    {label: "Below fields", value: "Below fields"},
                ]
            },
        ];        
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
     
     

    publish() {
        var formData = new FormData();
        formData.set("action", "save_post");
        console.log(this.makeid(5));
        
        for(var i =0; i<this.context.addedFieldsComponentArray.length; i++) {
            if(this.context.fieldTypeArray[i].value == "Text") {
                var val = [
                    {"label": this.context.fieldLabelArray[i]},
                    {"name": this.context.fieldNameArray[i]},
                    {"type": this.context.fieldTypeArray[i].value},
                    {"instructions": this.context.instructionsArray[i]},
                    {"required": this.context.requiredArray[i]},
                    {"default_value": this.context.defaultValueArray[i]},
                    {"placeholder": this.context.placeHolderTextArray[i]},
                    {"prepend": this.context.prependArray[i]},
                    {"append": this.context.appendArray[i]},
                    {"maxlength": this.context.characterLimitArray[i]},
                    {"conditional_logic": this.context.conditionalLogicArray[i]},
                    {"wrapper": this.context.wrapperAttributesArray[i]},
                ]

                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData.push(obj);
            }

        }
        console.log("Field Label", this.context.fieldLabelArray);
        console.log("Field Name", this.context.fieldNameArray);
        console.log("Field Type", this.context.fieldTypeArray);
        console.log("Instructions", this.context.instructionsArray);
        console.log("Required", this.context.requiredArray);
        console.log("Default Value", this.context.defaultValueArray);
        console.log("Placeholder Text", this.context.placeHolderTextArray);
        console.log("Prepend", this.context.prependArray);
        console.log("Append", this.context.appendArray);
        console.log("Character Limit", this.context.characterLimitArray );
        console.log("Conditional Logic", this.context.conditionalLogicArray);
        console.log("Wrapper Attributes", this.context.wrapperAttributesArray);
        console.log("First Data", this.state.firstData);
        
        // formdata.append("ultimate_smack_fields", this.state.dataFirst);
    }

    render() {
        return(
            <>
                <div className="container">
                    <h1>Settings</h1>
                    <div className="">
                        <table className="border">
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> <label><b>Active</b></label></td>
                                <td className="border col-md-9" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({active: "yes"})} else {this.setState({active: "no"})}}}/>
                                        <span className="slider" style={{textAlign: (this.state.active == "yes") ? "left" : "right"}}>{this.state.active}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> <label><b>Style</b></label></td>
                                <td className="border col-md-9" colspan="9">
                                    <Select value={this.state.styleOptionValue} options={this.options} ></Select>                                    
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> <label><b>Position</b></label></td>
                                <td className="border col-md-9" colspan="9">
                                    <Select value={this.state.positionOptionValue} options={this.options1} ></Select>                                    
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> <label><b>Label placement</b></label></td>
                                <td className="border col-md-9" colspan="9">
                                    <Select value={this.state.labelPlacementValue} options={this.options2} ></Select>                                    
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> <label><b>Instruction placement</b></label></td>
                                <td className="border col-md-9" colspan="9">
                                    <Select value={this.state.instructionPlacementValue} options={this.options3} ></Select>                                    
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> 
                                    <label><b>Order No.</b></label> 
                                        <p>
                                            <i>Field groups with a lower order will appear first</i>
                                        </p>
                                </td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="number" id="orderno1"></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> 
                                    <label><b>Description</b></label> 
                                        <p>
                                            <i>Shown in field group list</i>
                                        </p>
                                </td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="orderno"></input>
                                </td>

                            </tr>
                            <tr className="border col-md-12">
                                <td className="border col-md-3" style={{width: "5%"}}> 
                                    <label><b>Hide on screen</b></label> 
                                        <p>
                                            <i>Select items to hide them from the edit screen.</i>
                                        </p>
                                        <p>
                                            <i>If multiple field groups appear on an edit screen, the first field group's options will be used (the one with the lowest order number)</i>
                                        </p>
                                </td>
                                <td className="border" colspan="9">
                                    <input type="checkbox" id="toggleall" name="toggleall" value="" />
                                    <label for="vehicle1"> Toggle All</label><br></br>
                                    <input type="checkbox" id="permalink" name="permalink" value="" />
                                    <label for="permalink"> Permalink</label><br></br>
                                    <input type="checkbox" id="contenteditor" name="contenteditor" value="" />
                                    <label for="contenteditor"> Content Editor</label><br></br> 
                                    <input type="checkbox" id="excerp" name="excerp" value="" />
                                    <label for="excerp"> Excerpt</label><br></br>
                                    <input type="checkbox" id="discussion" name="discussion" value="" />
                                    <label for="discussion"> Discussion</label><br></br> 
                                    <input type="checkbox" id="comments" name="comments" value="" /> 
                                    <label for="comments"> Comments</label><br></br> 
                                    <input type="checkbox" id="revisions" name="revisions" value="" /> 
                                    <label for="revisions"> Revisions</label><br></br>
                                    <input type="checkbox" id="slug" name="slug" value="" /> 
                                    <label for="slug"> Slug</label><br></br> 
                                    <input type="checkbox" id="author" name="author" value="" /> 
                                    <label for="author"> Author</label><br></br> 
                                    <input type="checkbox" id="format" name="format" value="" /> 
                                    <label for="format"> Format</label><br></br>
                                    <input type="checkbox" id="pageattributes" name="pageattributes" value="" /> 
                                    <label for="format"> Page Attributes</label><br></br>
                                    <input type="checkbox" id="featuredimage" name="featturedimage" value="" /> 
                                    <label for="format"> Featured Image</label><br></br>
                                    <input type="checkbox" id="categories" name="categories" value="" /> 
                                    <label for="format"> Categories</label><br></br>
                                    <input type="checkbox" id="tags" name="tags" value="" /> 
                                    <label for="format"> Tags</label><br></br>
                                    <input type="checkbox" id="sendtrackbags" name="sendtrackbags" value="" /> 
                                    <label for="format"> Send Trackbacks</label><br></br>
                                </td>
                            </tr>
                        </table>
                        <button type="button" class="btn btn-primary btn-sm float-right" onClick={(event)=>{this.publish();}}>Publish</button>
                    </div>
                </div>
            </>
                            
        )
    }
}