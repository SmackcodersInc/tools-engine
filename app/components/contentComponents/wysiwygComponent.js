import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class WysiwygComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showWysiwygComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false
        },
        this.optionsToolBar = [
            {
                options: [
                    { label: "Full", value: "Full" },
                    { label: "Basic", value: "Basic"},
                ]

            },
        ];
        this.optionsTabs = [
            {
                options: [
                    { label: "Visual & Text", value:"Visual & Text" },
                    { label: "Visual Only", value: "Visual Only"},
                    { label: "Text Only", value: "Text Only"}
                ]
            },
        ];
    }

    render() {
        return(
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="wysiwyg"><i className="fa fa-xing-square float-left mt-1 ml-3 mr-4" aria-hidden="true"></i> <b>Wysiwyg</b></label><br></br>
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
                                            this.context.displayComponents.splice(this.props.wysiwygIndex, 1); 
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
                                                    this.setState({showCloseField: true}); 
                                                } 
                                                (this.state.showWysiwygComponentFields) ? 
                                                    this.setState({showWysiwygComponentFields: false}) : 
                                                    this.setState({showWysiwygComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.wysiwygIndex, 0, {"field_name": "wysiwyg"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="wysiwyg" 
                    name="wysiwyg" 
                    style={{display: (this.state.showWysiwygComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showWysiwygComponentFields) ? */}
                <div className="container mt-3 pt-3">
                    <div className="row justify-content-md-center">
                        {(this.state.showSmartView) ?
                         <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwyglabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="wysiwyglabel" 
                                    name="wysiwyglabel" 
                                    placeholder="Field Label"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygname"><b>Field Name</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="wysiwygname" 
                                    name="wysiwygname" 
                                    placeholder="Field Name"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"]);
                                        if(this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] === "" || this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] === undefined) {
                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] = this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygrequired"><b>Required</b></label>
                                <input 
                                    type="checkbox" 
                                    className="mt-1 ml-2"
                                    id="wysiwygrequired" 
                                    name="wysiwygrequired"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygRequired"]} 
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="wysiwyginstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="wysiwyginstructions" 
                                    name="wysiwyginstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygInstructions"] = event.target.value; 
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
                                    
                            </></div> 
                            : "" }
                            {(this.state.showAdvancedView) ? 
                             <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdefaultvalue"><b>Default Value</b></label>
                                <textarea 
                                    className="form-control"
                                    id="wysiwygdefaultvalue" 
                                    name="wysiwygdefaultvalue" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Tool Bar</b></label>
                                <Select 
                                    className="col-md-8"
                                    options={this.optionsToolBar} 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygToolbar"]}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygToolbar"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                >
                                </Select>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Tabs</b></label>
                                <Select 
                                    className="col-md-8"
                                    options={this.optionsTabs} 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygTabs"]}
                                    onChange={(value) => { 
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygTabs"] = value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                >
                                </Select>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygshowmediauploadbuttons"><b>Show Media Upload Buttons?</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygshowmediauploadbuttons">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygshowmediauploadbuttons" 
                                            name="wysiwygshowmediauploadbuttons" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygShowMediaUploadButtons"] = event.target.checked; 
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
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygdelayinitialization"><b>Delay initialization?</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygdelayinitialization">
                                        <input 
                                            type="checkbox" 
                                            id="wysiwygdelayinitialization" 
                                            name="wysiwygdelayinitialization" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDelayInitialization"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygDelayInitialization"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto" for="wysiwygconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="wysiwygconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="wysiwygconditionallogic" 
                                        name="wysiwygconditionallogic" 
                                        value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygConditionalLogic"] = event.target.checked;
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
                                            id="wysiwygwrapperattributeswidth" 
                                            name="wysiwygwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesWidth"] =event.target.value; 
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
                                            id="wysiwygwrapperattributesclass" 
                                            name="wysiwygwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesClass"] = event.target.value; 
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
                                            id="wysiwygwrapperattributesid" 
                                            name="wysiwygwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.wysiwygIndex]["wysiwygWrapperAttributesId"] =event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                    </div>
                                </div>
                            </div> */}
                            <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showWysiwygComponentFields) ? 
                                                        this.setState({showWysiwygComponentFields: false}) : 
                                                        this.setState({showWysiwygComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button>
                            </></div> : "" }    
                        </div>
                    </div>
                </div>
        );
    }
}