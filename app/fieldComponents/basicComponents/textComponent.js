import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class TextComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showTextComponentFields: false,
            toggleDisplay: "no",
            showCloseField: false,
            showSmartView: false,
            showAdvancedView: false,
            deletedCustomFieldStatus: false,
            textComponentDetails: { },
        }
    }

    componentDidMount() {
    //    if(this.props.textFieldIndex >= this.context.fieldComponents.length) {
    //        this.context.fieldComponents.push(
    //            {    
    //                ID: this.props.textFieldIndex,
    //                 // field_index: "",
    //                 // field_name: "",
    //                 label: "",
    //                 name: "",
    //                 type: "",
    //                 instructions: "",
    //                 required: "",
    //                 default_value: "",
    //                 placeholder: "",
    //                 prepend: "",
    //                 append: "", 
    //                 maxlength: ""                
    //             }
    //         );
    //    }
      
        this.state.textComponentDetails = this.props.value;
            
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
    render() {
        return(  
            <div className="row border rounded mx-auto my-auto nopadding" id="text">
                {console.log("Group Field Components", this.context.fieldComponents)}            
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
                    <label className="nopadding" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field : {(this.context.fieldComponents[this.props.textFieldIndex]["label"] !== undefined) ? this.context.fieldComponents[this.props.textFieldIndex]["label"] : "" }</b></label><br></br>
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
                                            this.deleteCustomFields(this.context.fieldComponents[this.props.textFieldIndex].field_index, this.context.fieldComponents[this.props.textFieldIndex].name);
                                            this.context.fieldComponents.splice(this.props.textFieldIndex, 1); 
                                            this.context.setFieldComponents(this.context.fieldComponents);                                    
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
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                            this.context.fieldComponents.splice(this.props.textFieldIndex, 0, {"field_name": "textfield"}); 
                                            this.context.setFieldComponents(this.context.fieldComponents);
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
                    type="text" 
                    className="form-control" 
                    id="textfield" 
                    name="textfield" 
                    style={{display: (this.state.showTextComponentFields) ? "none" : "block"}} 
                /> */}
                {(this.state.showSmartView) ?
                <div className="container justify-content-md-center mt-2 pt-3 bg-light">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="textfieldlabel"><b>Field Label</b></label>
                            <input 
                                type="text" 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0" 
                                id="textfieldlabel" 
                                name="textlabel"
                                placeholder="Field Label"
                                value={ this.state.textComponentDetails["label"] }
                                onChange={(event) => { 
                                                        this.state.textComponentDetails["label"] = event.target.value
                                                        this.setState({textComponentDetails: this.state.textComponentDetails});
                                                        this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                        console.log("Field Components", this.context.fieldComponents);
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
                                value={ this.state.textComponentDetails["name"] }
                                onClick = {(event) => {
                                    this.state.textComponentDetails["name"] = event.target.value;
                                    if(this.state.textComponentDetails["name"] === "" || this.state.textComponentDetails["name"] === undefined) {
                                        this.state.textComponentDetails["name"] = this.state.textComponentDetails["label"].toLowerCase().replace(/ /g,"_");
                                        this.setState({textComponentDetails: this.state.textComponentDetails});
                                        this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                        console.log("Field Components", this.context.fieldComponents);
                                    }
                                }}
                                onChange={(event) => {  
                                                        this.state.textComponentDetails["name"] = event.target.value;
                                                        this.setState({textComponentDetails: this.state.textComponentDetails});
                                                        this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                        console.log("Field Components", this.context.fieldComponents);                                                       
                                                    }
                                        }
                            />
                            <br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label for="textrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="textrequired" 
                                name="textrequired" 
                                checked={this.state.textComponentDetails["required"]}
                                onClick={(event)=>{ 
                                                    this.state.textComponentDetails["required"] = event.target.checked;
                                                    this.setState({textComponentDetails: this.state.textComponentDetails});
                                                    this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex); 
                                                    console.log("Field Components", this.context.fieldComponents);  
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
                                <label for="textinstructions" className="col-md-4 text-left ml-3 my-auto"><b>Instructions</b></label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="textinstructions" 
                                    name="textinstructions" rows="4" cols="25" 
                                    value={this.state.textComponentDetails["instructions"]}
                                    onChange={(event)=>{ 
                                                        this.state.textComponentDetails["instructions"] = event.target.value;
                                                        this.setState({ textComponentDetails: this.state.textComponentDetails});
                                                        this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex); 
                                                        console.log("Field Components", this.context.fieldComponents);  
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="textdefaultvalue"><b>Default Value</b></label>
                                <input 
                                    type="text" 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    id="textdefaultvalue" 
                                    name="textdefaultvalue" 
                                    value={this.state.textComponentDetails["default_value"]}
                                    onChange={(event) => { 
                                                            this.state.textComponentDetails["default_value"] = event.target.value; 
                                                            this.setState({ textComponentDetails: this.state.textComponentDetails});
                                                            this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                            console.log("Field Components", this.context.fieldComponents);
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
                                    value={ this.state.textComponentDetails["placeholder"]}
                                    onChange={(event) => { 
                                                            this.state.textComponentDetails["placeholder"] = event.target.value; 
                                                            this.setState({ textComponentDetails: this.state.textComponentDetails});
                                                            this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                            console.log("Field Components", this.context.fieldComponents);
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
                                    value={this.state.textComponentDetails["prepend"]}
                                    onChange={(event) => { 
                                                            this.state.textComponentDetails["prepend"] = event.target.value;
                                                            this.setState({ textComponentDetails: this.state.textComponentDetails});
                                                            this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                            console.log("Field Components", this.context.fieldComponents);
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
                                    value={this.state.textComponentDetails["append"]}
                                    onChange={(event) => { 
                                                            this.state.textComponentDetails["append"] = event.target.value;
                                                            this.setState({ textComponentDetails: this.state.textComponentDetails});
                                                            this.context.setFieldComponents(this.state.textComponentDetails, this.props.textFieldIndex);
                                                            console.log("Field Components", this.context.fieldComponents);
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


                            {/* <button 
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
                            </button> */}
                        </div>
                    </div>
                </div>
                : "" }                
            </div>
        )
    }
}