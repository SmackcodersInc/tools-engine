import React, { Component } from 'react';
import { AppContext } from '../context';
import Select from 'react-select';

export default class AddFieldComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            fieldLabel: "(no label)",
            fieldName: "",
            fieldType: "",
            toggleDisplay: "no",
            conditionalLogic: "no",
            selectedOption: "Text",
            value: {label: "Text", value: "Text"}
        }
        this.options = [
            {
              label: "Basic",
              options: [
                { label: "Text", value: "Text" },
                { label: "Text Area", value: "Text Area" },
                { label: "Number", value: "Number" },
                { label: "Range", value: "Range" },
                { label: "Email", value: "Email" },
                { label: "Url", value: "Url" },
                { label: "Range", value: "Range" },
                { label: "Password", value: "Password" },
              ]
            },
            {
                label: "Content",
                options: [                
                  { label: "Image", value: "Image" },
                  { label: "File", value: "File" },
                  { label: "Wysiwyg Editor", value: "Wysiwyg Editor" },
                  { label: "oEmbed", value: "oEmbed" }
                
                ]
            },
            {
                label: "Choice",
                options: [                
                  { label: "Select", value: "Select" },
                  { label: "Checkbox", value: "Checkbox" },
                  { label: "Radio Button", value: "Radio Button" },
                  { label: "True/False", value: "True/False" }
                
                ]
            }, 
            {
                label: "Relational",
                options: [                
                  { label: "Link", value: "Link" },
                  { label: "Post Object", value: "Post Object" },
                  { label: "Page Link", value: "Page Link" },
                  { label: "Relationship", value: "Relationship" },
                  { label: "Taxonomy", value: "Taxonomy" },
                  { label: "User", value: "User" }
                
                ]
            },
            {
                label: "JQuery",
                options: [                
                  { label: "Google Map", value: "Google Map" },
                  { label: "Date Picker", value: "Date Picker" },
                  { label: "Date Time Picker", value: "Date Time Picker" },
                  { label: "Time Picker", value: "Time Picker" },
                  { label: "Color Picker", value: "Color Picker" }               
                ]
            }, 
            {
                label: "Layout",
                options: [                
                  { label: "Message", value: "Message" },
                  { label: "Accordion", value: "Accordion" },
                  { label: "Tab", value: "Tab" },
                  { label: "Group", value: "Group" },
                ]
            },                                  
        ];
    }

    handleChange(value) {
        this.setState({ value: value });
    }
    
    render() {
        return(
            <div className="container">
                <table className="border">
                    <tr style={{backgroundColor: "#007bff"}} className="border">
                        <td style={{width: "5%"}} colspan="1"> <div className="numberCircle">1</div></td>
                        <td className="Order" style={{width: "5%"}} colspan="3">{this.state.fieldLabel} <div className="LabelHover" ><a href="#" style={{color: "white"}} onClick={(event)=>{this.setState({show})}}>Edit</a><a href="#" style={{color: "white"}}>Duplicate</a><a href="#" style={{color: "white"}}>Move</a><a href="#" style={{color: "white"}}>Delete</a> </div></td>
                        <td style={{width: "5%"}} colspan="3">{this.state.fieldName}</td>
                        <td style={{width: "5%"}} colspan="3">{this.state.fieldType}</td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> 
                            <label><b>Field Label</b></label> 
                                <p>
                                    <i>This is the name which will appear on the EDIT page</i>
                                </p>
                            </td>
                        <td className="border" colspan="9"><input className="form-control" type="text" id="fieldlabel"></input></td>
                    </tr>
                    <tr className="border col-md-12">
                        <td  className="border" style={{width: "5%"}}> <label><b>Field Name</b></label><p><i>Single word, no spaces. Underscores and dashes allowed</i></p></td>
                        <td className="border" colspan="9"><input className="form-control" type="text" id="fieldname"></input></td>

                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Field Type</b></label></td>
                        <td className="border" colspan="9">
                            <Select value={this.state.value} options={this.options} onChange={value => this.handleChange(value)}></Select>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Instructions</b></label><p><i>Instructions for authors. Shown when submitting data</i></p> </td>
                        <td className="border" colspan="9">
                            <textarea class="form-control rounded-0" id="exampleFormControlTextarea2" rows="3"></textarea>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Required?</b></label></td>
                        <td className="border" colspan="9">
                            <label className="switch">
                                <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({toggleDisplay: "yes"})} else {this.setState({toggleDisplay: "no"})}}}/>
                                <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>
                                
                            </label>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                        <td className="border" colspan="9">
                            <input className="form-control" type="text" id="defaultvalue"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                        <td className="border" colspan="9">
                            <input className="form-control" type="text" id="placeholdertext"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                        <td className="border" colspan="9">
                            <input className="form-control" type="text" id="prepend"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                        <td className="border" colspan="9">
                            <input className="form-control" type="text" id="prepend"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Character Limit</b></label><p><i>Leave blank for no limit</i></p></td>
                        <td className="border" colspan="9">
                            <input className="form-control" type="number" id="prepend"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                        <td className="border" colspan="9">
                            <label className="switch">
                                <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"})} else {this.setState({conditionalLogic: "no"})}}}/>
                                <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                
                            </label>
                        </td>
                    </tr>
                    <tr className="border col-md-4">
                        <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                        <td className="border" colspan="3">
                            <label className="border mb-0">width</label>
                            <input className="form-control" type="number"></input>
                            <label className="border mb-0">%</label>
                        </td>
                        <td className="border" colspan="3">
                            <label className="border mb-0">class</label>
                            <input className="form-control" type="text"></input>
                        </td>
                        <td className="border" colspan="3">
                            <label className="border mb-0">id</label>
                            <input className="form-control" type="text"></input>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                        <td className="border" colspan="9">
                            <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true})}}>Close Field</button>
                        </td>
                    </tr>
                    <tr className="border col-md-12">
                        <td className="border" colspan="12">
                            <button type="button" className="btn btn-primary btn-sm border float-right" onClick={(event)=>{this.context.setAddedFieldsComponentArray(1)}}>Add Field</button>
                        </td>
                    </tr>
                </table>
            </div>
        )
    }

}



