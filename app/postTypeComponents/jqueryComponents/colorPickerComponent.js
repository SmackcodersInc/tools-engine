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
            color: 'red'       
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
            <div className="wp-ultimate-custom-fields" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldLabel}</label><br></br>                
                {(this.state.colorFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldInstructions}</p> : ""}
                <div className="d-flex">
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldValue}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               
                </div>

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
        )
    }
}