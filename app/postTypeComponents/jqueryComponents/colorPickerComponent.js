import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import { SketchPicker } from 'react-color';


export default class ColorPickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            showColorPicker: false,
            colorFieldLabel: this.props.colorFieldLabel,
            colorFieldName: this.props.colorFieldName,
            colorFieldValue: this.props.colorFieldValue,
            colorFieldInstructions: this.props.colorFieldInstructions,    
            color: 'red' ,
            colorFieldPageType: this.props.colorFieldPageType,       
        }
        this.handleChange = this.handleChange.bind(this);   
    }

    handleChange(color, c) {
        console.log('color', color);
        console.log('ccc', c);
        this.setState({ colorFieldValue: color.hex });
    }

    render() {
        {console.log("Inside colorPicker Field")}
        return(
            (this.state.colorFieldPageType === "post") ?
            <div className="tools-engine mb-3" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldLabel}</label><br></br>                
                {(this.state.colorFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldInstructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldValue}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               

                    { (this.state.showColorPicker) ? 
                        <>
                            <input className="colorpicker-text ml-2" type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/>
                            <SketchPicker
                                id="colorpicker"
                                className="colorpicker-wrap"
                                name={this.state.colorFieldName} 
                                value={this.state.colorFieldValue}
                                color={this.state.colorFieldValue}
                                onChange={this.handleChange}
                                onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                            />
                        </>
                    : ""}
                </div>
            </div>
            :
            (this.state.colorFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldLabel}</th>                
                    {(this.state.colorFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldInstructions}</p> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldValue, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{marginLeft: 'inherit'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                 
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/> */}
                                <input className="ml-2" style={{width: "10%"}} type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/>
                                <SketchPicker
                                    id="colorpicker"
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldName} 
                                    value={this.state.colorFieldValue}
                                    color={this.state.colorFieldValue}
                                    onChange={this.handleChange}
                                    onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                                />
                            </>
                        : ""}
                    </td>
                </tr>
            </table>
            :
            (this.state.colorFieldPageType === "taxonomy") ?
            <div className="tools-engine mb-3" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldLabel}</label>               
                {(this.state.colorFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldInstructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldValue}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               
                

                { (this.state.showColorPicker) ? 
                    <>
                        <input className="colorpicker-text" type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/>
                        <SketchPicker
                            id="colorpicker"
                            className="colorpicker-wrap"
                            name={this.state.colorFieldName} 
                            value={this.state.colorFieldValue}
                            color={this.state.colorFieldValue}
                            onChange={this.handleChange}
                            onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                        />
                     </>
                : ""}
                </div> 
            </div>
            :
            (this.state.colorFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldLabel}</th>                
                    {(this.state.colorFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldInstructions}</p> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldValue, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{marginLeft: 'inherit'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                 
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/> */}
                                <input className="ml-2" style={{width: "10%"}} type="text" name={this.state.colorFieldName} value={this.state.colorFieldValue}/>
                                <SketchPicker
                                    id="colorpicker"
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldName} 
                                    value={this.state.colorFieldValue}
                                    color={this.state.colorFieldValue}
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