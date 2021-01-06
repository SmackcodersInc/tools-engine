import React, { Component } from 'react';
import { AppContext } from '../../context.js';
 
export default class TextFieldComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextComponentFields: false,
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
                    <label className="px-2" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field</b></label><br></br>
                </div>
                <div className="float-right d-flex flex-row-reverse">
                    {(!this.state.showSmartView) ?
                    <i class="fa fa-caret-down px-2"
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.setState({showSmartView: true});
                                            }
                                }
                    ></i> :
                    (this.state.showSmartView) ?
                    <i class="fa fa-caret-up px-2"
                        aria-hidden="true" 
                        onClick={(event) => {
                                               this.setState({showSmartView: false, showAdvancedView: false});
                                            }
                                }
                    ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.textFieldIndex, 1); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    {/* <i className="fa fa-pencil-square fa-lg px-2 py-2 mx-1 my-1" 
                        aria-hidden="true" 
                        onClick={(event) => { 
                                                if(this.state.showCloseField) { 
                                                    this.setState({showCloseField: false}); 
                                                } 
                                                else { 
                                                    this.setState({showCloseField: true}); 
                                                } 
                                                (this.state.showTextComponentFields) ? 
                                                    this.setState({showTextComponentFields: false}) : 
                                                    this.setState({showTextComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.textFieldIndex, 0, {"field_name": "textfield"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>                
                <br></br>
                {/* <input 
                    type="text" 
                    className="form-control" 
                    id="textfield" 
                    name="textfield" 
                    style={{display: (this.state.showTextComponentFields) ? "none" : "block"}} 
                /> */}
                
                
                
                {(this.state.showSmartView) ?
                    <div className="container pt-3">
                        <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center bg-light">
                            <>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textfieldlabel"><b>Field Label</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        id="textfieldlabel" 
                                        name="textlabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.textFieldIndex]["textLabel"] }
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textLabel"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textfieldname"><b>Field Name</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        id="textfieldname" 
                                        name="textname"
                                        placeholder="Field Name"                           
                                        value={ this.context.displayComponents[this.props.textFieldIndex]["textName"]}
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.textFieldIndex]["textName"]);
                                            if(this.context.displayComponents[this.props.textFieldIndex]["textName"] === "" || this.context.displayComponents[this.props.textFieldIndex]["textName"] === undefined) {
                                                this.context.displayComponents[this.props.textFieldIndex]["textName"] = this.context.displayComponents[this.props.textFieldIndex]["textLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) => {                                                          
                                                                this.context.displayComponents[this.props.textFieldIndex]["textName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="textinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                    <textarea 
                                        className="form-control float-left col-md-8"
                                        id="textinstructions" 
                                        name="textinstructions" rows="4" cols="25" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textInstructions"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                                } 
                                    />                                    
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label for="textrequired" className="col-md-4 text-left ml-3 my-auto"><b>Required</b></label>
                                    <input 
                                        type="checkbox" 
                                        className="mt-1 ml-2"
                                        id="textrequired" 
                                        name="textrequired" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textRequired"]}
                                        onClick={(event)=>{ 
                                                            this.context.displayComponents[this.props.textFieldIndex]["textRequired"] = event.target.checked;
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
                        </div>
                        </div>
                        </div>: "" }

                        {(this.state.showAdvancedView) ? 
                        <div className="container pt-3">
                            `<div className="row justify-content-md-center">
                            <div className="col-md-12 text-center bg-light">
                                <>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textdefaultvalue"><b>Default Value</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        id="textdefaultvalue" 
                                        name="textdefaultvalue" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textDefaultValue"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textplaceholdertext"><b>Placeholder Text</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        id="textplaceholdertext" 
                                        name="textplaceholdertext" 
                                        value={ this.context.displayComponents[this.props.textFieldIndex]["textPlaceholderText"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textPlaceholderText"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textprepend"><b>Prepend</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        id="textprepend" 
                                        name="textprepend" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textPrepend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textPrepend"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textappend"><b>Append</b></label>
                                    <input 
                                        type="text" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        id="textappend" 
                                        name="textappend" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textAppend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textAppend"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textcharacterlimit"><b>Character Limit</b></label>
                                    <input 
                                        type="number" 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                        id="textcharacterlimit" 
                                        name="textcharacterlimit" 
                                        value={this.context.displayComponents[this.props.textFieldIndex]["textCharacterLimit"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.textFieldIndex]["textCharacterLimit"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div>
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textconditional"><b>Conditional Logic</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="textconditionallogic">
                                        <input 
                                            type="checkbox"
                                            id="textconditionallogic" 
                                            name="textconditionallogic" 
                                            value={this.context.displayComponents[this.props.textFieldIndex]["textConditionalLogic"] }
                                            onClick={(event)=>{
                                                    this.context.displayComponents[this.props.textFieldIndex]["textConditionalLogic"] = event.target.checked; 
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
                                    <label className="col-md-4 text-left ml-3 my-auto" for="textwrapperattributes"><b>Wrapper Attributes</b></label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
                                            <label className="border mb-0">width</label>
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    id="textwrapperattributeswidth" 
                                                    name="textwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributes"] = [
                                                                            { "width": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesWidth"] },
                                                                            { "class": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesClass"] },
                                                                            { "id": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesId"] }
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                >
                                                </input>
                                            <label className="border mb-0 ">%</label><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">class</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="textwrapperattributesclass" 
                                                name="textwrapperattributesclass" 
                                                value={this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesClass"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesClass"] = event.target.value; 
                                                                    this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributes"] = [
                                                                        { "width": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesWidth"] },
                                                                        { "class": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesClass"] },
                                                                        { "id": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesId"] }
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input><br></br>
                                        </div>
                                        <div className="ml-2">
                                            <label className="border mb-0">id</label>
                                            <input 
                                                className="form-control" 
                                                type="text" 
                                                id="textwrapperattributesid" 
                                                name="textwrapperattributesid" 
                                                value={ this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesId"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesId"] =event.target.value; 
                                                                    this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributes"] = [
                                                                        { "width": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesWidth"] },
                                                                        { "class": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesClass"] },
                                                                        { "id": this.context.displayComponents[this.props.textFieldIndex]["textWrapperAttributesId"] }
                                                                    ]
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                }
                                                        }
                                            >
                                            </input>
                                        </div>
                                    </div>
                                </div>  */}


                                <button 
                                    style={{backgroundColor: "#00a699",color: "white"}}
                                    type="button" 
                                    className="btn btn-light btn-sm border float-right text-center" 
                                    onClick={(event)=>{ 
                                                        this.setState({ showCloseField: false}); 
                                                        (this.state.showTextComponentFields) ? 
                                                            this.setState({showTextComponentFields: false}) : 
                                                            this.setState({showTextComponentFields: true}); 
                                                    }
                                            } 
                                >
                                    Close Field
                                </button>

                                </> </div>`
                            </div>
                        </div>
                        : "" }                
                    </div>
        );
    }
}