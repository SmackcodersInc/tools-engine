import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RangeComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRangeComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="range">Range</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.rangeIndex, 1); 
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
                                                this.setState({showCloseField: true})
                                            } 
                                            (this.state.showRangeComponentFields) ? 
                                                this.setState({showRangeComponentFields: false}) : 
                                                this.setState({showRangeComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.rangeIndex, 0, {"field_name": "range"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="range" 
                    name="range" 
                    style={{display: (this.state.showRangeComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showRangeComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="rangelabel"><b>Field Label</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="rangelabel" 
                                        name="rangelabel" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeLabel"]}
                                        onChange={(event) => { 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="rangename"><b>Field Name</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="rangename" 
                                        name="rangename" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeName"]}
                                        onChange={(event) => { 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="rangeinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea className="form-control text-center" 
                                        id="rangeinstructions" 
                                        name="rangeinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeInstructions"] }
                                        onChange={(event)=> { 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="rangerequired"><b>Required</b></label>
                                    <input type="checkbox" 
                                        id="rangerequired" 
                                        name="rangerequired" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeRequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeRequired"] = event.target.checked;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="rangedefaultvalue" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeDefaultValue"] }
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeDefaultValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                }
                                    ></input>
                                </div>
                                <div className="form-group">
                                    <label><b>Minimum Value</b></label>
                                    <input className="form-control" 
                                        placeholder="0" 
                                        type="number" 
                                        id="rangeminimumvalue" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeMinimumValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeMinimumValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Maximum Value</b></label>
                                    <input className="form-control" 
                                        placeholder="100" 
                                        type="number" 
                                        id="rangemaximumvalue" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeMaximumValue"] }
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeMaximumValue"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />                                    
                                </div>
                                <div className="form-group">
                                    <label><b>Step Size</b></label>
                                    <input className="form-control" 
                                        placeholder="1" 
                                        type="number" 
                                        id="rangestepsize" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeStepSize"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeStepSize"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Prepend</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="rangeprepend" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangePrepend"]}
                                        onChange={(event) => { 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangePrepend"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);  
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Append</b></label>
                                    <input className="form-control" 
                                        type="text" 
                                        id="rangeappend" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeAppend"]}
                                        onChange={(event) => { 
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeAppend"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label for="rangeconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="rangeconditionallogic">
                                    <input type="checkbox" 
                                        id="rangeconditionallogic" 
                                        name="rangeconditionallogic" 
                                        value={this.context.displayComponents[this.props.rangeIndex]["rangeConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.rangeIndex]["rangeConditionalLogic"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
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
                                                <input className="form-control" 
                                                    type="number" 
                                                    id="rangewrapperattributeswidth" 
                                                    name="rangewrapperattributeswidth"
                                                    value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input className="form-control" 
                                                type="text" 
                                                id="rangewrapperattributesclass" 
                                                name="rangewrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input className="form-control" 
                                                type="text" 
                                                id="rangewrapperattributesid" 
                                                name="rangewrapperattributesid" 
                                                value={this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.rangeIndex]["rangeWrapperAttributesId"] =event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input>
                                        </div>
                                    </div>
                                </div>
                            </div>
                        </div>
                    </div>              
                    : "" }
                    {(this.state.showCloseField) ?
                        <button 
                            type="button" 
                            className="btn btn-light btn-sm border float-bottom text-center" 
                            onClick={(event)=>{ 
                                                this.setState({ showCloseField: false}); 
                                                (this.state.showRangeComponentFields) ? 
                                                    this.setState({showRangeComponentFields: false}) : 
                                                    this.setState({showRangeComponentFields: true}); 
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