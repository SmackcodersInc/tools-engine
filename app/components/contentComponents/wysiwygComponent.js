import React, { Component } from 'react';
import Select from 'react-select';
import { AppContext } from '../../context.js';

export default class WysiwygComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showWysiwygComponentFields: false,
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
            <div className="border rounded" id="text">
                <label for="wysiwyg">Wysiwyg Editor</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.wysiwygIndex, 1); 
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
                                            (this.state.showWysiwygComponentFields) ? 
                                                this.setState({showWysiwygComponentFields: false}) : 
                                                this.setState({showWysiwygComponentFields: true})
                                        }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.wysiwygIndex, 0, {"field_name": "wysiwyg"}); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i>
                <input 
                    className="form-control" 
                    type="text" 
                    id="wysiwyg" 
                    name="wysiwyg" 
                    style={{display: (this.state.showWysiwygComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showWysiwygComponentFields) ?
                <div className = "container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="wysiwyglabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="wysiwyglabel" 
                                    name="wysiwyglabel" 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="wysiwygname"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="wysiwygname" 
                                    name="wysiwygname" 
                                    value={this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.wysiwygIndex]["wysiwygName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="wysiwygrequired"><b>Required</b></label>
                                <input 
                                    type="checkbox" 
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
                            <div className="form-group">
                                <label for="wysiwyginstructions" className="mr-2"><b>Instructions</b></label>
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
                            <div className="form-group">
                                <label for="wysiwygdefaultvalue" className="mr-2"><b>Default Value</b></label>
                                <textarea 
                                    className="form-control text-center" 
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
                            <div className="form-group"> 
                                <label><b>Tool Bar</b></label>
                                <Select 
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
                            </div><div className="form-group"> 
                                <label><b>Tabs</b></label>
                                <Select 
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
                            <div className="form-group">
                                <label for="wysiwygshowmediauploadbuttons"><b>Show Media Upload Buttons?</b></label><br></br>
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
                            <div className="form-group">
                                <label for="wysiwygdelayinitialization"><b>Delay initialization?</b></label><br></br>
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
                            <div className="form-group">
                                <label for="wysiwygconditional"><b>Conditional Logic</b></label><br></br>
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
                            <div className="form-group">   
                                <label><b>Wrapper Attributes</b></label><br></br>
                                <div className="d-flex">
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                    <div className="ml-5">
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
                                            (this.state.showWysiwygComponentFields) ? 
                                                this.setState({showWysiwygComponentFields: false}) : 
                                                this.setState({showWysiwygComponentFields: true}); 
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