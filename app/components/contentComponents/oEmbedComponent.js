import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class OembedComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showoEmbedComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false
        }
    }

    render() {
        return(
            <div className="border rounded mx-auto my-auto" id="text">
                <div className="float-left">
                    <label className="px-2 py-2 mx-1 my-1" for="oEmbed"><i className="fa fa-anchor float-left ml-3 mr-4 mt-1" aria-hidden="true"></i><b>oEmbed</b></label><br></br>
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
                                            this.context.displayComponents.splice(this.props.oEmbedIndex, 1); 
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
                                                (this.state.showoEmbedComponentFields) ? 
                                                    this.setState({showoEmbedComponentFields: false}) : 
                                                    this.setState({showoEmbedComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.oEmbedIndex, 0, {"field_name": "oEmbed"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="oEmbed" 
                    name="oEmbed" 
                    style={{display: (this.state.showoEmbedComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showoEmbedComponentFields) ? */}
                <div className="container mt-3 pt-3">
                    <div className="row justify-content-md-center">
                        {(this.state.showSmartView) ?
                        <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedlabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                    type="text" 
                                    id="oEmbedlabel" 
                                    placeholder="Field Label"
                                    name="oEmbedlabel" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedname"><b>Field Name</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="oEmbedname" 
                                    name="oEmbedname" 
                                    placeholder="Field Name"
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"]);
                                        if(this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] === "" || this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] === undefined) {
                                            this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] = this.context.displayComponents[this.props.oEmbedIndex]["oEmbedLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oEmbedName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oEmbedrequired"><b>Required</b></label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="oEmbedrequired" 
                                    name="oEmbedrequired" 
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oEmbedRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oEmbedRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="oembedinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="oembedinstructions" 
                                    name="oembedinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.oEmbedIndex]["oembedInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.oEmbedIndex]["oembedInstructions"] = event.target.value; 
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
                                    
                            </> </div>
                            : "" }
                            {(this.state.showAdvancedView) ? 
                            <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Embed Size</b></label><br></br>
                                <div className="d-flex">
                                    <div>
                                        <label className="border mb-0">width</label>
                                        <input 
                                            type="number" 
                                            size="12"
                                            id="embedwidth" 
                                            name="embedwidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"] =event.target.value;
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                    <div className="ml-2">
                                        <label className="border mb-0">Height</label>
                                        <input 
                                            type="number" 
                                            size="12"
                                            id="embedheight" 
                                            name="embedheight" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"] = event.target.value; 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["embedSize"] =  [   
                                                                    {"width": this.context.displayComponents[this.props.oEmbedIndex]["embedWidth"]},
                                                                    {"height": this.context.displayComponents[this.props.oEmbedIndex]["embedHeight"]},
                                                                ]
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        >
                                        </input>
                                        <label className="border mb-0 ">px</label><br></br>
                                    </div>
                                </div>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="oembedconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="oembedconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="oembedconditionallogic" 
                                        name="oembedconditionallogic" 
                                        value={this.context.displayComponents[this.props.oEmbedIndex]["oembedConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.oEmbedIndex]["oembedConditionalLogic"] = event.target.checked;  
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
                                            id="oembedwrapperattributeswidth" 
                                            name="oembedwrapperattributeswidth" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesWidth"] =event.target.value; 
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
                                            id="oembedwrapperattributesclass" 
                                            name="oembedwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesClass"] = event.target.value; 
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
                                            id="oembedwrapperattributesid" 
                                            name="oembedwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.oEmbedIndex]["oembedWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showoEmbedComponentFields) ? 
                                                        this.setState({showoEmbedComponentFields: false}) : 
                                                        this.setState({showoEmbedComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button>
                            </> </div>: "" }  
                        </div>
                </div>
            </div> 
        );
    }
}