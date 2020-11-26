import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showLinkComponentFields: false,
            showCloseField: false,
            conditionalLogic: "no",
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="link">Link</label><br></br>
                <i className="fa fa-times float-right" 
                    aria-hidden="true" 
                    onClick={(event) => {
                                        this.context.displayComponents.splice(this.props.linkIndex, 1); 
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
                                        (this.state.showLinkComponentFields) ? 
                                            this.setState({showLinkComponentFields: false}) : 
                                            this.setState({showLinkComponentFields: true})
                                    }
                            } 
                ></i>
                <i className="fa fa-copy float-right" 
                    onClick={(event) => {
                                            this.context.displayComponents.splice(this.props.linkIndex, 0, {"field_name": "link"}); 
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                            }
                ></i>
                <input 
                    type="text" 
                    className="form-control" 
                    id="link" 
                    name="link" 
                    style={{display: (this.state.showLinkComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showLinkComponentFields) ?
                <div className="container">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group">
                                <label for="linklabel"><b>Field Label</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="linklabel" 
                                    name="linklabel" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkLabel"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.linkIndex]["linkLabel"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="linkname"><b>Field Name</b></label>
                                <input 
                                    className="form-control" 
                                    type="text" 
                                    id="linkname" 
                                    name="linkname" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkName"]}
                                    onChange={(event) => {
                                                            this.context.displayComponents[this.props.linkIndex]["linkName"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>
                            <div class="form-group">
                                <label for="linkinstructions" className="mr-2"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="linkinstructions" 
                                    name="linkinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.linkIndex]["linkInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label for="linkrequired" className="mr-2"><b>Required</b></label>
                                <input 
                                    className="form-control" 
                                    type="checkbox" 
                                    id="linkrequired" 
                                    name="linkrequired" 
                                    value={this.context.displayComponents[this.props.linkIndex]["linkRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.linkIndex]["linkRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group">
                                <label><b>Return Value</b></label><br></br>
                                <>
                                    <input 
                                        type="radio" 
                                        id="linkarray"  
                                        value="linkarray"
                                        checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] } 
                                        onClick={(event) => {
                                                                if(event.target.checked){ 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = event.target.checked; 
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = false; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ 
                                                                        {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, 
                                                                        {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} 
                                                                    ]; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                    
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="linkarray">Link Array</label>
                                </>
                                <>
                                    <input 
                                        type="radio" 
                                        id="linkurl"  
                                        value="linkurl"
                                        checked={ this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] } 
                                        onClick={(event) => {
                                                                if(event.target.checked) { 
                                                                     
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkArray"] = false;
                                                                    this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"] = event.target.checked; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    this.context.displayComponents[this.props.linkIndex]["linkReturnValue"] = [ 
                                                                        {"linkarray": this.context.displayComponents[this.props.linkIndex]["linkLinkArray"]}, 
                                                                        {"linkurl": this.context.displayComponents[this.props.linkIndex]["linkLinkUrl"]} 
                                                                    ]; 
                                                                    console.log("Display Components", this.context.displayComponents);
                                                                } 
                                                            }
                                                } 
                                    />
                                    <label for="linkurl">Link URL</label>
                                </>
                            </div>
                            <div className="form-group">
                                    <label><b>Conditional Logic</b></label>
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            value={this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"]}
                                            checked = { this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.linkIndex]["linkConditionalLogic"] = event.target.checked; 
                                                                console.log("Display Components", this.context.displayComponents);
                                                                if(event.target.checked){
                                                                    this.setState({conditionalLogic: "yes"});                                                                   
                                                                } else {
                                                                    this.setState({conditionalLogic: "no"}); 
                                                                } 
                                                            }
                                                    }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>  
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
                                                    id="linkwrapperattributeswidth" 
                                                    name="linkwrapperattributeswidth"  
                                                    value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                        ]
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
                                                    id="linkwrapperattributesclass" 
                                                    name="linkwrapperattributesclass" 
                                                    value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                        ]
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
                                                    id="linkwrapperattributesid" 
                                                    name="linkwrapperattributesid"
                                                    value={this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]} 
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.linkIndex]["linkWrapperAttributesId"]}
                                                                        ]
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
                                            (this.state.showLinkComponentFields) ? 
                                                this.setState({showLinkComponentFields: false}) : 
                                                this.setState({showLinkComponentFields: true});
                                        }
                                } 
                    >Close Field</button>
                : "" }
            </div> 
        );
    }
}