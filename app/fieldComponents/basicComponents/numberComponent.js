import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class NumberComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showNumberComponentFields: false,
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

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
    }
    
    updateValue(key, value) {
        if(this.props.updateRepeaterUnderRepeaters) {
            console.log("Inside Repeater Update");
            this.props.value[key] = value;
            this.props.updateRepeaterUnderRepeaters(this.props.orderNumber, this.props.value);
        }
        else {
            this.props.value[key] = value;
            this.context.setFieldComponents(this.props.value, this.props.numberIndex);
            console.log("Field Components", this.context.fieldComponents);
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
                    }
                >                
                    <label className="nopadding" for="number"><i className="fa fa-tencent-weibo float-left ml-3 mr-3" aria-hidden="true"></i> <b>Number: {(this.props.updateRepeaterUnderRepeaters) ? this.props.value["label"] : (this.context.fieldComponents[this.props.numberIndex]["label"] !== undefined) ? this.context.fieldComponents[this.props.numberIndex]["label"] : "" }</b></label><br></br>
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
                            this.deleteCustomFields(this.context.fieldComponents[this.props.numberIndex].field_index, this.context.fieldComponents[this.props.numberIndex].name);
                            this.context.fieldComponents.splice(this.props.numberIndex, 1); 
                            this.context.setFieldComponents(this.context.fieldComponents);                                    
                        }}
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
                                                (this.state.showNumberComponentFields) ? 
                                                    this.setState({showNumberComponentFields: false}) : 
                                                    this.setState({showNumberComponentFields: true}); 
                                            }
                                } 
                    ></i> */}
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            this.context.fieldComponents.splice(this.props.numberIndex, 0, {"field_name": "number"}); 
                            this.context.setFieldComponents(this.context.fieldComponents);
                        }}                       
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
                    id="number" 
                    name="number" 
                    style={{display: (this.state.showNumberComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showNumberComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light mt-2 pt-3 justify-content-md-center">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldlabel"><b>Field Label</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="numberfieldlabel" 
                                name="numberfieldlabel" 
                                placeholder="Field Label"
                                value={ this.props.value["label"]}
                                onChange={(event) => {
                                    this.updateValue('label', event.target.value);
                                }}
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldname"><b>Field Name</b></label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="numberfieldname" 
                                name="numberfieldname"
                                placeholder="Field Name"                                
                                value={ this.props.value["name"] }
                                onClick = {(event) => {
                                    if(this.props.value["name"] === "" || this.props.value["name"] === undefined) {
                                        this.props.value["name"] = this.props.value["label"].toLowerCase().replace(/ /g,"_");
                                        this.updateValue('name', this.props.value["name"]);
                                    }
                                }}
                                onChange={(event) => {  
                                    this.updateValue('name', event.target.value);                                                                              
                                }}
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberrequired"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="numberrequired" 
                                name="numberrequired" 
                                checked={ this.props.value["required"] }
                                onClick={(event)=>{ 
                                    this.updateValue('required', event.target.checked);
                                }} 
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
                                <label for="numberinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="numberinstructions" 
                                    name="numberinstructions" rows="4" cols="25" 
                                    value={ this.props.value["instructions"] }
                                    onChange={(event)=>{ 
                                        this.updateValue('instructions', event.target.value);                                        
                                    }} 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberdefaultvalue"><b>Default Value</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberdefaultvalue" 
                                    name="numberdefaultvalue"
                                    value={ this.props.value["default_value"] }
                                    onChange={(event) => { 
                                        this.updateValue('default_value', event.target.value);                                       
                                    }}
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Placeholder Text</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberplaceholdertext" 
                                    value="numberplaceholdertext"
                                    value={ this.props.value["placeholder"] }
                                    onChange={(event) => {
                                        this.updateValue('placeholder', event.target.value);                                        
                                    }}
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Prepend</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberprepend" 
                                    name="numberprepend" 
                                    value={ this.props.value["prepend"] }
                                    onChange={(event) => { 
                                        this.updateValue('prepend', event.target.value);                                    
                                    }}
                                ></input>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Append</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberappend" 
                                    name="numberappend" 
                                    value={ this.props.value["append"] }
                                    onChange={(event) => {
                                        this.updateValue('append', event.target.value);                                       
                                    }}
                                />
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Minimum Value</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberminimumvalue"
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberMinimumValue"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Maximum Value</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numbermaximumvalue" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberMaximumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberMaximumValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto"><b>Step Size</b></label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberstepsize" 
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberStepSize"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberStepSize"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);  
                                                            console.log("Display Components", this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberconditional"><b>Conditional Logic</b></label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="numberconditionallogic">
                                    <input type="checkbox" 
                                        id="numberconditionallogic" 
                                        name="numberconditionallogic" 
                                        value={this.context.displayComponents[this.props.numberIndex]["numberConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.numberIndex]["numberConditionalLogic"] = event.target.checked; 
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
                                                id="numberwrapperattributeswidth" 
                                                name="numberwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesWidth"] =event.target.value;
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
                                            id="numberwrapperattributesclass" 
                                            name="numberwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesClass"] }
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesClass"] = event.target.value; 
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
                                            id="numberwrapperattributesid" 
                                            name="numberwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.numberIndex]["numberWrapperAttributesId"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                    }
                                        ></input>
                                    </div>
                                </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                className="btn btn-light btn-sm border float-right text-center" 
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showNumberComponentFields) ? 
                                                        this.setState({showNumberComponentFields: false}) : 
                                                        this.setState({showNumberComponentFields: true}); 
                                                }
                                        } 
                            >
                                Close Field
                            </button> */}
                        </div>
                    </div>
                </div>
                : ""}
            </div>
        );
    }
}