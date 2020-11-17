import React, { Component } from 'react';
import { AppContext } from '../../context.js'   ;

export default class ColorPickerComponent extends Component {
        static contextType = AppContext;
        constructor(props) {
            super(props);
            this.state = {
                showColorPickerComponentFields: false,
            }
        }

    render() {
        return(
            <div className="border rounded" id="text">
            <label for="colorpicker">Color Picker</label><br></br>
            <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.colorPickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
            <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showColorPickerComponentFields) ? this.setState({showColorPickerComponentFields: false}) : this.setState({showColorPickerComponentFields: true})}} ></i>
            <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.colorPickerIndex, 0, {"field_name": "colorpicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
            <input className="form-control" type="text" id="link" name="link" style={{display: (this.state.showColorPickerComponentFields) ? "none" : "block"}} />
            {(this.state.showColorPickerComponentFields) ?
            <div className = "container">
                <div className="row justify-content-md-center">
                    <div className="col-md-12 text-center">
                        <div className="form-group">
                            <label for="colorpickerlabel"><b>Field Label</b></label>
                            <input className="form-control" type="text" id="colorpickerlabel" name="colorpickerlabel" onChange={(event) => {this.context.displayComponents[this.props.colorPickerIndex]["colorpickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                        </div>
                        <div className="form-group">
                            <label for="colorpickername"><b>Field Name</b></label>
                            <input className="form-control" type="text" id="colorpickername" name="colorpickername" onChange={(event) => {this.context.displayComponents[this.props.colorPickerIndex]["colorpickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                        </div>
                        <div className="form-group">
                            <label for="colorpickerrequired"><b>Required</b></label>
                            <input className="form-control" type="checkbox" id="colorpickerrequired" name="colorpickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.colorPickerIndex]["colorpickerrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                        </div>
                    </div>
                        <div className="form-group">
                            <label for="colorpickerdefaultvalue"><b>Default value</b></label>
                            <input className="form-control" type="color" id="colorpickerdefaultvalue" name="colorpickerdefaultvalue" onClick={(event)=>{ this.context.displayComponents[this.props.colorPickerIndex]["colorpickerdefaultvalue"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                        </div>
                </div>
            </div>
            : "" }
        </div> 
        );
    }
}
