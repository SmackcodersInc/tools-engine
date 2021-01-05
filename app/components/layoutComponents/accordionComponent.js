import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class AccordionComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showAccordionComponentFields: false,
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
                    <label className="px-2 py-2 mx-1 my-1" for="accordion"><i className="fa fa-caret-square-o-down float-left ml-3 mt-1 mr-4" aria-hidden="true"></i><b>Accordion</b></label><br></br>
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
                                            this.context.displayComponents.splice(this.props.accordionIndex, 1); 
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
                                            (this.state.showAccordionComponentFields) ? 
                                                this.setState({showAccordionComponentFields: false}) : 
                                                this.setState({showAccordionComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    <i className="fa fa-clone float-right fa-lg px-2 py-2 mx-1 my-1" 
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.accordionIndex, 0, {"field_name": "accordion"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="accordion" 
                    name="accordion" 
                    style={{display: (this.state.showAccordionComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showAccordionComponentFields) ? */}
                <div className="container mt-3 pt-3">
                    <div className="row justify-content-md-center">
                        {(this.state.showSmartView) ?
                        <div className="col-md-12 text-center bg-light">
                            <>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="accordionlabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="accordionlabel" 
                                    placeholder="Field Label"
                                    name="accordionlabel" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionLabel"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionLabel"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="accordionname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="accordionname" 
                                    placeholder="Field Name"
                                    name="accordionname" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionName"]}
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.accordionIndex]["accordionName"]);
                                        if(this.context.displayComponents[this.props.accordionIndex]["accordionName"] === "" || this.context.displayComponents[this.props.accordionIndex]["accordionName"] === undefined) {
                                            this.context.displayComponents[this.props.accordionIndex]["accordionName"] = this.context.displayComponents[this.props.accordionIndex]["accordionLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.accordionIndex]["accordionName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            }
                                /><br></br>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="accordionrequired">Required</label>
                                <input 
                                    className="mt-1" 
                                    type="checkbox" 
                                    id="accordionrequired" 
                                    name="accordionrequired" 
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.accordionIndex]["accordionRequired"] = event.target.checked; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="accordioninstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="accordioninstructions" 
                                    name="accordioninstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.accordionIndex]["accordionInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.accordionIndex]["accordionInstructions"] = event.target.value; 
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
                                    <label className="col-md-4 text-left ml-3 my-auto" for="accordionopen"><b>Open</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="accordionopen">
                                        <input 
                                            type="checkbox" 
                                            id="accordionopen" 
                                            name="accordionopen" 
                                            value={this.context.displayComponents[this.props.accordionIndex]["accordionOpen"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.accordionIndex]["accordionOpen"] = event.target.checked;  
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
                                    <label className="col-md-4 text-left ml-3 my-auto" for="accordionmultiexpand"><b>Multiexpand</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="accordionmultiexpand">
                                        <input 
                                            type="checkbox" 
                                            id="accordionmultiexpand" 
                                            name="accordionmultiexpand" 
                                            value={this.context.displayComponents[this.props.accordionIndex]["accordionMultiExpand"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.accordionIndex]["accordionMultiExpand"] = event.target.checked;  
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
                                    <label className="col-md-4 text-left ml-3 my-auto" for="accordionendpoint"><b>Endpoint</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="accordionendpoint">
                                        <input 
                                            type="checkbox" 
                                            id="accordionendpoint" 
                                            name="accordionendpoint" 
                                            value={this.context.displayComponents[this.props.accordionIndex]["accordionEndPoint"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.accordionIndex]["accordionEndPoint"] = event.target.checked;  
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
                                    <label className="col-md-4 text-left ml-3 my-auto" for="accordionconditional"><b>Conditional Logic</b></label><br></br>
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch" for="accordionconditionallogic">
                                        <input 
                                            type="checkbox" 
                                            id="accordionconditionallogic" 
                                            name="accordionconditionallogic" 
                                            value={this.context.displayComponents[this.props.accordionIndex]["accordionConditionalLogic"]}
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.accordionIndex]["accordionConditionalLogic"] = event.target.checked;  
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
                            </div> */}
                            <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); (
                                                    this.state.showAccordionComponentFields) ? 
                                                        this.setState({showAccordionComponentFields: false}) : 
                                                        this.setState({showAccordionComponentFields: true}); 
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