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
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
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
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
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
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <div className="form-group">
                            <label for="colorpickerinstructions" className="mr-2"><b>Instructions</b></label>
                            <textarea 
                                className="form-control text-center" 
                                id="colorpickerinstructions" 
                                name="colorpickerinstructions" rows="4" cols="25"
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"]}
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
                                type="text" 
                                id="colorpickerdefaultvalue" 
                                name="colorpickerdefaultvalue"
                                placeholder='#FFFFFF' 
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerDefaultValue"]}
                                onChange={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerDefaultValue"] = event.target.value; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerConditional"]}
                                onClick={(event)=>{
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerConditional"] = event.target.checked; 
                                                    console.log("Display Components", this.context.displayComponents); 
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
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
                                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                        {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                        {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                        {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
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
