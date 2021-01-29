import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class RepeaterComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showRepeaterComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
        }
    }

    async deleteCustomFields(deletedFieldIndex, fieldName){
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
            formData.set('group_name', this.context.addNewFieldGroupName);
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

    render() {
        return(            
            <div className="row border rounded mx-auto my-auto nopadding" id="repeater">            
                <div className="col-md-10 float-left nopadding"
                        style={{cursor: "pointer"}}
                        onClick={(event)=>{ 
                            if(this.state.showSmartView) {
                                this.setState({showSmartView: false});
                                this.setState({showAdvancedView: false});
                            }
                            else {
                                this.setState({showSmartView: true});                                
                            }
                        }
                    }
                >        
                    <label className="nopadding" for="repeaterfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Repeater : {(this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterLabel"] !== undefined) ? this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterLabel"] : "" }</b></label><br></br>
                </div>
                
                <div className="col-md-2 float-right d-flex flex-row-reverse nopadding">
                    {(!this.state.showSmartView) ?
                    <i class="fa fa-caret-down px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                                this.setState({showSmartView: true});
                                            }
                                }
                    ></i> :
                    (this.state.showSmartView) ?
                    <i class="fa fa-caret-up px-2"
                        style={{cursor: "pointer"}}
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.setState({showSmartView: false, showAdvancedView: false});
                                            }
                                }
                    ></i>
                    : "" }
            
                    <i className="fa fa-times-circle px-2" 
                        style={{cursor: "pointer"}} 
                        aria-hidden="true" 
                        onClick={(event) => {
                                            this.deleteCustomFields(this.context.displayGroupComponents[this.props.repeaterFieldIndex].field_index, this.context.displayGroupComponents[this.props.repeaterFieldIndex].repeaterName);
                                            this.context.displayGroupComponents.splice(this.props.repeaterFieldIndex, 1); 
                                            this.context.setDisplayGroupComponents(this.context.displayGroupComponents);                                    
                                        }
                                }
                    ></i>
                   
                    <i className="fa fa-clone px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.displayGroupComponents.splice(this.props.repeaterFieldIndex, 0, {"field_name": "repeater"}); 
                                            this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                        }
                                }
                    ></i>
                </div> 
                               
                <br></br>
                
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="repeaterfieldlabel"><b>Field Label</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="repeaterfieldlabel" 
                                name="repeaterlabel"
                                placeholder="Field Label"
                                value={ this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterLabel"]  }
                                onChange={(event) => { 
                                                        this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterLabel"] = event.target.value; 
                                                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                                        console.log("Display Components", this.context.displayGroupComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="repeaterfieldname"><b>Field Name</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="repeaterfieldname" 
                                name="repeatername"
                                placeholder="Field Name"                           
                                value={ this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterName"] }
                                onClick = {(event) => {
                                    if(this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterName"] === "" || this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterName"] === undefined) {
                                        this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterName"] = this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                    }
                                }}
                                onChange={(event) => {                                                          
                                                        this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterName"] = event.target.value; 
                                                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                                        console.log("Display Components", this.context.displayGroupComponents); 
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="repeaterrequired" className="col-md-4 repeater-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="repeaterrequired" 
                                name="repeaterrequired" 
                                value={this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterRequired"] = event.target.checked;
                                                    this.context.setDisplayGroupComponents(this.context.displayGroupComponents); 
                                                    console.log("Display Components", this.context.displayGroupComponents); 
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
                    </div> 
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="repeaterinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="repeaterinstructions" 
                                    name="repeaterinstructions" rows="4" cols="25" 
                                    value={this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayGroupComponents[this.props.repeaterFieldIndex]["repeaterInstructions"] = event.target.value;
                                                        this.context.setDisplayGroupComponents(this.context.displayGroupComponents);
                                                        console.log("Display Components", this.context.displayGroupComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                        </div>`
                    </div>
                </div>
                : "" }                
            </div>
        );
    }
}