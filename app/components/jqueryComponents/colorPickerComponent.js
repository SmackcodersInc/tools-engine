import React, { Component } from 'react';
import { AppContext } from '../../context.js'   ;

export default class ColorPickerComponent extends Component {
        static contextType = AppContext;
        constructor(props) {
            super(props);
            this.state = {
                showColorPickerComponentFields: false,
                toggleDisplay: "no",
                showCloseField: false
            }
        }

    render() {
        return(
            <div className="border rounded" id="text">
            <label for="colorpicker">Color Picker</label><br></br>
            <i className="fa fa-times float-right" 
                aria-hidden="true" 
                onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.colorPickerIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                        }
            ></i>
            <i className="fa fa-pencil float-right" 
                aria-hidden="true" 
                onClick={(event) => { 
                                    if(this.state.showCloseField) { 
                                        this.setState({showCloseField: false}); 
                                    } 
                                    else { 
                                        this.setState({showCloseField: true}); 
                                    } 
                                    (this.state.showColorPickerComponentFields) ? 
                                        this.setState({showColorPickerComponentFields: false}) : 
                                        this.setState({showColorPickerComponentFields: true})
                                }
                        } 
            ></i>
            <i className="fa fa-copy float-right" 
                onClick={(event) => {
                                    this.context.displayComponents.splice(this.props.colorPickerIndex, 0, {"field_name": "colorpicker"}); 
                                    this.context.setDisplayComponents(this.context.displayComponents);
                                }
                        }
            ></i>
            <input 
                className="form-control" 
                type="text" 
                id="link" 
                name="link" 
                style={{display: (this.state.showColorPickerComponentFields) ? "none" : "block"}} 
            />
            {(this.state.showColorPickerComponentFields) ?
            <div className = "container">
                <div className="row justify-content-md-center">
                    <div className="col-md-12 text-center">
                        <div className="form-group">
                            <label for="colorpickerlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control" 
                                type="text" 
                                id="colorpickerlabel" 
                                name="colorpickerlabel" 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerlabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorpickerlabel"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group">
                            <label for="colorpickername"><b>Field Name</b></label>
                            <input 
                                className="form-control" 
                                type="text" 
                                id="colorpickername" 
                                name="colorpickername" 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickername"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorpickername"] = event.target.value; 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group">
                            <label for="colorpickerrequired"><b>Required</b></label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="colorpickerrequired" 
                                name="colorpickerrequired" 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerrequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerrequired"] = event.target.checked; 
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                    </div>
                        <div className="form-group">
                            <label for="colorpickerdefaultvalue"><b>Default value</b></label>
                            <input 
                                className="form-control" 
                                type="color" 
                                id="colorpickerdefaultvalue" 
                                name="colorpickerdefaultvalue" 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerdefaultvalue"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerdefaultvalue"] = event.target.value; 
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                    <div className="col-md-12 text-center">
                        <div className="form-group">
                            <label for="colorpickerconditional"><b>Conditional Logic</b></label><br></br>
                            <label className="switch" for="colorpickerconditional">
                            <input 
                                type="checkbox" 
                                id="colorpickerconditional" 
                                name="colorpickerconditional" 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerconditional"]}
                                onClick={(event)=>{
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerconditional"] = event.target.checked;  
                                                    if(event.target.checked) { 
                                                        this.setState({toggleDisplay: "yes"}); 
                                                    } 
                                                    else {
                                                        this.setState({toggleDisplay: "no"}); 
                                                    }
                                                }
                                        }
                            />
                            <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                            </label>
                        </div>
                        <div className="form-group">   
                            <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
                                        <label className="border mb-0">width</label>
                                            <input 
                                                className="form-control" 
                                                type="number" 
                                                id="colorpickerwrapperattributeswidth" 
                                                name="colorpickerwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributeswidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributeswidth"] =event.target.value; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input>
                                            <label className="border mb-0 ">%</label><br></br>
                                    </div>
                                    <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="colorpickerwrapperattributesclass" 
                                                name="colorpickerwrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributesclass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributesclass"] = event.target.value; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input><br></br>
                                    </div>
                                    <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="colorpickerwrapperattributesid" 
                                                name="colorpickerwrapperattributesid" 
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributesid"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorpickerwrapperattributesid"] =event.target.value; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input>
                                    </div>
                                </div>
                        </div>
                    </div>
                </div>
            </div>
            : "" 
        }
        {(this.state.showCloseField) ?
            <button 
                type="button" 
                className="btn btn-light btn-sm border float-bottom text-center" 
                onClick={(event)=>{ 
                                    this.setState({ showCloseField: false}); 
                                    (this.state.showColorPickerComponentFields) ? 
                                        this.setState({showColorPickerComponentFields: false}) : 
                                        this.setState({showColorPickerComponentFields: true}); 
                                }
                        } 
            >
                Close Field
            </button>
        : "" }
        </div> 
        );
    }
}
