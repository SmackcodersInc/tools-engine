import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class AccordionComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showAccordionComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            toggleDisplay: "no",
            showCloseField: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
        if(this.context.groupFields !== null) {
            this.context.groupFields.map(
                (fields, index) => {
                    if(fields.field_index === deletedFieldIndex) {
                        this.state.deletedCustomFieldStatus = true;
                        this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                    }
                }
            )
            if(this.state.deletedCustomFieldStatus) {
                var formData = new FormData();
                formData.set('action', 'smack_delete_field');
                formData.set('group_name', this.context.addNewFieldGroupPostName);
                formData.set('field_name', fieldName);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
                    console.log("Delete Field Response", response);
                }        
                catch(e) {
                    console.log("Exception", e);
                }
            }
        }
    }

    render() {
        return(
            <div className="row border rounded mx-auto my-auto" id="text">
                <div className="col-md-10 float-left nopadding"
                    style={{cursor: "pointer"}}
                    onClick={(event)=>{ 
                        if(this.state.showSmartView) {
                            this.setState({showSmartView: false})
                            this.setState({showAdvancedView: false})
                        }
                        else {
                            this.setState({showSmartView: true})
                        }
                    }
                }>
                    <label className="nopadding" for="accordion"><i className="fa fa-caret-square-o-down float-left ml-3 mr-3" aria-hidden="true"></i><b>Accordion: {(this.context.displayComponents[this.props.accordionIndex]["accordionLabel"] !== undefined) ? this.context.displayComponents[this.props.accordionIndex]["accordionLabel"] : ""}</b></label><br></br>
                </div> 
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                        <i class="fa fa-caret-down px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.setState({showSmartView: true});
                                                }
                                    }
                        ></i> :
                        (this.state.showSmartView) ?
                        <i class="fa fa-caret-up px-2"
                            aria-hidden="true" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                this.setState({showSmartView: false, showAdvancedView: false});
                                                }
                                    }
                        ></i>
                    : "" }
                    <i className="fa fa-times-circle px-2"  
                        aria-hidden="true" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.deleteCustomFields(this.context.displayComponents[this.props.accordionIndex].field_index, this.context.displayComponents[this.props.accordionIndex].accordionName);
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
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents.splice(this.props.accordionIndex, 0, {"field_name": "accordion"}); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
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
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="accordionrequired">Mandatory</label>
                            <input 
                                className="mt-1" 
                                type="checkbox" 
                                id="accordionrequired" 
                                name="accordionrequired" 
                                checked={this.context.displayComponents[this.props.accordionIndex]["accordionRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.accordionIndex]["accordionRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents); 
                                                }
                                        } 
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>Advanced<i className="fa fa-angle-double-down fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>Advanced<i className="fa fa-angle-double-up fa-lg px-2 py-2 mx-1 my-1" ></i></span>
                            : ""}
                            </span>
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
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
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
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
                                                                    this.setState({toggleDisplay: "Yes"}); 
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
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
                                                                    this.setState({toggleDisplay: "Yes"});
                                                                } 
                                                                else {
                                                                    this.setState({toggleDisplay: "No"}); 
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
                            {/* <button 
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
                            </button> */}
                        </div>
                    </div>
                </div>
                : "" } 
            </div>
        );
    }
}