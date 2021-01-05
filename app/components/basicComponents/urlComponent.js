import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class UrlComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showUrlComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
        }
    }

    render() {
        return(
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="url"><i className="fa fa-globe float-left ml-3 mr-4 mt-1" aria-hidden="true"></i><b>Url</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle float-right fa-lg px-2 py-2 mx-1 my-1"  
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.urlIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1" 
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
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.urlIndex, 0, {"field_name": "url"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="url" 
                    name="url" 
                    style={{display: (this.state.showUrlComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showUrlComponentFields) ? */}
                    <div className="container mt-3 pt-3">
                        <div className="row justify-content-md-center">
                            {(this.state.showSmartView) ?
                            <div className="col-md-12 text-center bg-light">
                                <>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="urllabel"><b>Field Label</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="text" 
                                        placeholder="Field Label"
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
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="urlname"><b>Field Name</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        type="text" 
                                        id="urlname" 
                                        name="urlname" 
                                        placeholder="Field Name"
                                        value={this.context.displayComponents[this.props.urlIndex]["urlName"]}
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.urlIndex]["urlName"]);
                                            if(this.context.displayComponents[this.props.urlIndex]["urlName"] === "" || this.context.displayComponents[this.props.urlIndex]["urlName"] === undefined) {
                                                this.context.displayComponents[this.props.urlIndex]["urlName"] = this.context.displayComponents[this.props.urlIndex]["urlLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.urlIndex]["urlName"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="urlinstructions"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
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
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="urlrequired"><b>Required</b></label>
                                    <input 
                                        className="mt-1 ml-2"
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
                                <span>------------------Advanced </span>
                                    {(!this.state.showAdvancedView) ?
                                        <i className="fa fa-caret-down fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}></i>
                                    : (this.state.showAdvancedView) ?
                                        <i className="fa fa-caret-up fa-lg px-2 py-2 mx-1 my-1" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}></i>
                                    : ""}
                                <span>--------------------</span>
                                        
                                </> 
                                </div>: "" }
                                {(this.state.showAdvancedView) ? 
                                <div className="col-md-12 text-center bg-light">
                                <>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Default Value</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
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
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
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
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="urlconditional"><b>Conditional Logic</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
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
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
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
                                        <div className="ml-2">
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
                                        <div className="ml-2">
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
                                </div>   */}
                                <button 
                                    type="button" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    className="btn btn-light btn-sm border float-right text-center" 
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
                                </></div>: ""}                        
                            </div>
                        </div>
                    </div>  
        );
    }
}