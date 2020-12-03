import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class UrlComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showUrlComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="url">Url</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.urlIndex, 1); 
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
                                            (this.state.showUrlComponentFields) ? 
                                                this.setState({showUrlComponentFields: false}) : 
                                                this.setState({showUrlComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.urlIndex, 0, {"field_name": "url"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="url" 
                    name="url" 
                    style={{display: (this.state.showUrlComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showUrlComponentFields) ?
                    <div className="container">
                        <div className="row justify-content-md-center">
                            <div className="col-md-12 text-center">
                                <div className="form-group">
                                    <label for="urllabel"><b>Field Label</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="urllabel" 
                                        name="urllabel" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlLabel"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.urlIndex]["urlLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="urlname"><b>Field Name</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="urlname" 
                                        name="urlname" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlName"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.urlIndex]["urlName"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div class="form-group">
                                    <label for="urlinstructions" className="mr-2"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control text-center" 
                                        id="urlinstructions" 
                                        name="urlinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.urlIndex]["urlInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label for="urlrequired"><b>Required</b></label>
                                    <input 
                                        className="form-control" 
                                        type="checkbox" 
                                        id="urlrequired" 
                                        name="urlrequired" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlRequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.urlIndex]["urlRequired"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group">
                                    <label><b>Default Value</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="urldefaultvalue" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlDefaultValue"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.urlIndex]["urlDDefaultValue"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label><b>Placeholder Text</b></label>
                                    <input 
                                        className="form-control" 
                                        type="text" 
                                        id="urlplaceholdertext" 
                                        value={this.context.displayComponents[this.props.urlIndex]["urlPlaceholderText"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.urlIndex]["urlPlaceholderText"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                </div>
                                <div className="form-group">
                                    <label for="urlconditional"><b>Conditional Logic</b></label><br></br>
                                    <label className="switch" for="urlconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="urlconditionallogic" 
                                            name="urlconditionallogic" 
                                            value={this.context.displayComponents[this.props.urlIndex]["urlConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.urlIndex]["urlConditionalLogic"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                                    id="urlwrapperattributeswidth" 
                                                    name="urlwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                ></input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="urlwrapperattributesclass" 
                                                name="urlwrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesClass"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input><br></br>
                                        </div>
                                        <div className="ml-5">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="urlwrapperattributesid" 
                                                name="urlwrapperattributesid" 
                                                value={this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesId"] }
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.urlIndex]["urlWrapperAttributesId"] = event.target.value;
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
                                            (this.state.showUrlComponentFields) ? 
                                                this.setState({showUrlComponentFields: false}) :
                                                this.setState({showUrlComponentFields: true}); 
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