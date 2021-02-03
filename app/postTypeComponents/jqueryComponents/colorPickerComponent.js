import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import { SketchPicker } from 'react-color';


export default class ColorPickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            showColorPicker: false,
            // colorFieldLabel: this.props.colorFieldLabel,
            // colorFieldName: this.props.colorFieldName,
            // colorFieldValue: this.props.colorFieldValue,
            // colorFieldInstructions: this.props.colorFieldInstructions,    
            color: 'red' ,
           // colorFieldPageType: this.props.colorFieldPageType,
           colorFieldData: JSON.parse(this.props.colorFieldParams),        
        }
        this.handleChange = this.handleChange.bind(this);   
    }

    handleChange(color, c) {
        //this.setState({ colorFieldValue: color.hex });
        this.state.colorFieldData.field_value = color.hex;
        this.setState({ colorFieldData: this.state.colorFieldData });
    }

    render() {
        {console.log("Inside colorPicker Field")}
        return(
            (this.state.colorFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</label><br></br>                
                {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldData.field_value}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               

                    { (this.state.showColorPicker) ? 
                        <>
                            <input className="colorpicker-text ml-2" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                            <SketchPicker
                                id="colorpicker"
                                className="colorpicker-wrap"
                                name={this.state.colorFieldData.field_name} 
                                value={this.state.colorFieldData.field_value}
                                color={this.state.colorFieldData.field_value}
                                onChange={this.handleChange}
                                onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                            />
                        </>
                    : ""}
                </div>
            </div>
            :
            (this.state.colorFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</th>                
                    {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldData.field_value, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{marginLeft: 'inherit'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                 
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/> */}
                                <input className="ml-2" style={{width: "10%"}} type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                                <SketchPicker
                                    id="colorpicker"
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldData.field_name} 
                                    value={this.state.colorFieldData.field_value}
                                    color={this.state.colorFieldData.field_value}
                                    onChange={this.handleChange}
                                    onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                                />
                            </>
                        : ""}
                    </td>
                </tr>
            </table>
            :
            (this.state.colorFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</label>               
                {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldData.field_value}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               
                

                { (this.state.showColorPicker) ? 
                    <>
                        <input className="colorpicker-text" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                        <SketchPicker
                            id="colorpicker"
                            className="colorpicker-wrap"
                            name={this.state.colorFieldData.field_name} 
                            value={this.state.colorFieldData.field_value}
                            color={this.state.colorFieldData.field_value}
                            onChange={this.handleChange}
                            onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                        />
                     </>
                : ""}
                </div> 
            </div>
            :
            (this.state.colorFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</th>                
                    {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldData.field_value, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{marginLeft: 'inherit'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                 
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/> */}
                                <input className="ml-2" style={{width: "10%"}} type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                                <SketchPicker
                                    id="colorpicker"
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldData.field_name} 
                                    value={this.state.colorFieldData.field_value}
                                    color={this.state.colorFieldData.field_value}
                                    onChange={this.handleChange}
                                    onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                                />
                            </>
                        : ""}
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}