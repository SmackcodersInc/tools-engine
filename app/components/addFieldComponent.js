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
    render() {
        return(
            <div className="container">
                <table className="border">
                    <tr style={{backgroundColor: "#007bff"}} className="border">
                        <td style={{width: "5%"}}> <div className="numberCircle">1</div></td>
                        <td style={{width: "5%"}}>{this.state.fieldLabel}</td>
                        <td style={{width: "5%"}}>{this.state.fieldName}</td>
                        <td style={{width: "5%"}}>{this.state.fieldType}</td>
                    </tr>
                    <tr className="border">
                        <td className="border" style={{width: "5%"}}> <label><b>Field Label</b></label> <p><i>This is the name which will appear on the EDIT page</i></p></td>
                        <td className="border" colspan="3"><input className="form-control" type="text" id="fieldlabel"></input></td>
                    </tr>
                    <tr className="border">
                        <td  className="border" style={{width: "5%"}}> <label><b>Field Name</b></label><p><i>Single word, no spaces. Underscores and dashes allowed</i></p></td>
                        <td className="border" colspan="3"><input className="form-control" type="text" id="fieldname"></input></td>

                    </tr>
                    <tr className="border">
                        <td className="border" style={{width: "5%"}}> <label><b>Field Type</b></label></td>
                        <td className="border" colspan="3">
                            <Select options={this.options} ></Select>
                        </td>
                    </tr>
                    <tr className="border">
                        <td className="border" style={{width: "5%"}}> <label><b>Instructions</b></label><p><i>Instructions for authors. Shown when submitting data</i></p> </td>
                        <td className="border" colspan="3">
                            <textarea class="form-control rounded-0" id="exampleFormControlTextarea2" rows="3"></textarea>
                        </td>
                    </tr>
                    <tr className="border">
                        <td className="border" style={{width: "5%"}}> <label><b>Required?</b></label></td>
                        <td className="border" colspan="3">
                            <label className="switch">
                                <input type="checkbox" />
                                <span className="slider"></span>
                            </label>
                        </td>
                    </tr>
                </table>
            </div>
        )
    }

}



