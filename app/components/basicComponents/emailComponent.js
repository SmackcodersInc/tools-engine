import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class EmailComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showEmailComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
        }
    }

    render() {
        return(
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="email"><i className="fa fa-envelope float-left ml-3 mr-4 mt-1" aria-hidden="true"></i><b>Email</b></label><br></br>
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
                                                this.context.displayComponents.splice(this.props.emailIndex, 1); 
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
                                                (this.state.showEmailComponentFields) ? 
                                                    this.setState({showEmailComponentFields: false}) : 
                                                    this.setState({showEmailComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.emailIndex, 0, {"field_name": "email"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="email" 
                    name="email" 
                    style={{display: (this.state.showEmailComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showEmailComponentFields) ? */}
                    <div className="container mt-3 pt-3">
                        <div className="row justify-content-md-center">
                            {(this.state.showSmartView) ?
                            <div className="col-md-12 text-center bg-light">
                                <>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="emaillabel"><b>Field Label</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="emaillabel" 
                                        placeholder="Field Label"
                                        name="emaillabel" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailLabel"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="emailname"><b>Field Name</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="emailname" 
                                        placeholder="Field Name"
                                        name="emailname" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailName"]}
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.emailIndex]["emailName"]);
                                            if(this.context.displayComponents[this.props.emailIndex]["emailName"] === "" || this.context.displayComponents[this.props.emailIndex]["emailName"] === undefined) {
                                                this.context.displayComponents[this.props.emailIndex]["emailName"] = this.context.displayComponents[this.props.emailIndex]["emailLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailName"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="emailinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="emailinstructions" 
                                        name="emailinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailInstructions"] }
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailInstructions"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="emailrequired"><b>Required</b></label>
                                    <input 
                                        type="checkbox" 
                                        className="mt-1 ml-2"
                                        id="emailrequired" 
                                        name="emailrequired" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailRequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailRequired"] = event.target.checked;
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
                                        id="emaildefaultvalue" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"]}
                                        onChange={(event)=> { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"] = event.target.value;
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
                                        id="emailplaceholdertext" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Prepend</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="emailprepend" 
                                        value={ this.context.displayComponents[this.props.emailIndex]["emailPrepend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailPrepend"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Append</b></label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="emailappend" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailAppend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.emailIndex]["emailAppend"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    ></input>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="emailconditionallogic"><b>Conditional Logic</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="emailconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="emailconditionallogic" 
                                            name="emailconditionallogic" 
                                            value={this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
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
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto"><b>Wrapper Attributes</b></label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
                                            <label className="border mb-0">width</label>
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    id="emailwrapperattributeswidth" 
                                                    name="emailwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"] =event.target.value; 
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
                                                id="emailwrapperattributesclass" 
                                                name="emailwrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"] = event.target.value; 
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
                                                id="emailwrapperattributesid" 
                                                name="emailwrapperattributesid" 
                                                value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"] =event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            ></input>
                                        </div>
                                    </div>
                                </div> */}
                                <button 
                                    type="button" 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    onClick={(event)=>{ 
                                                        this.setState({ showCloseField: false}); 
                                                        (this.state.showEmailComponentFields) ? 
                                                            this.setState({showEmailComponentFields: false}) : 
                                                            this.setState({showEmailComponentFields: true}); 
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