import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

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

    async deleteSubGroupCustomFields(deletedFieldIndex, fieldName, groupIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'group' && groupIndex == index) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[groupIndex].name);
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

    async deleteSubRepeaterCustomFields(deletedFieldIndex, fieldName, repeaterIndex) {
        this.context.groupFields.map(
            (fields, index) => {
                if(fields.type === 'repeater' && repeaterIndex == index) {
                    fields.sub_fields.map((subfields, subfieldsIndex) => {
                        if(subfields.field_index === deletedFieldIndex) {
                            this.state.deletedCustomFieldStatus = true;
                            this.setState({deletedCustomFieldStatus: this.state.deletedCustomFieldStatus});
                        }
                    })
                }
            })
        if(this.state.deletedCustomFieldStatus) {
            var formData = new FormData();
            formData.set('action', 'smack_delete_sub_field');
            formData.set('parent_group_name', this.context.addNewFieldGroupName);
            formData.set('group_name', this.context.groupFields[repeaterIndex].name);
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
            (this.context.displayComponents[this.props.textFieldIndex] !== undefined)  ?  
                <div className="row border rounded mx-auto my-auto nopadding" id="text">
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
                        <label className="nopadding" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field : {(this.context.displayComponents[this.props.textFieldIndex]["textLabel"] !== undefined) ? this.context.displayComponents[this.props.textFieldIndex]["textLabel"] : "" }</b></label><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.textFieldIndex].field_index, this.context.displayComponents[this.props.textFieldIndex].textName);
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
                        {(this.context.displayComponents[this.props.textFieldIndex].flagclone === false)  ? 
                        <i className="fa fa-clone px-2"
                            style={{cursor: "pointer"}} 
                            onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.textFieldIndex].textLabel;
                                                if(this.context.displayComponents[this.props.textFieldIndex].textLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.textFieldIndex].textLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                

                                                this.context.displayComponents.splice(this.props.textFieldIndex + 1, 0, {"field_name": "textfield",
                                                "field_index" : `textfield${this.props.textFieldIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.textFieldIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "textLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.textFieldIndex].cloneIndex
                                                : this.context.displayComponents[this.props.textFieldIndex].textLabel+'copy'+ this.context.displayComponents[this.props.textFieldIndex].cloneIndex,
                                                "textName" : this.context.displayComponents[this.props.textFieldIndex].textName,
                                                "textInstructions": this.context.displayComponents[this.props.textFieldIndex].textInstructions,
                                                "textRequired": this.context.displayComponents[this.props.textFieldIndex].textRequired,
                                                "textDefaultValue" : this.context.displayComponents[this.props.textFieldIndex].textDefaultValue,
                                                "textPlaceholderText" : this.context.displayComponents[this.props.textFieldIndex].textPlaceholderText,
                                                "textPrepend" : this.context.displayComponents[this.props.textFieldIndex].textPrepend,
                                                "textAppend" : this.context.displayComponents[this.props.textFieldIndex].textAppend
                                            }); 
                                            this.context.displayComponents[this.props.textFieldIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        :
                        ""}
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
                                    value={ this.context.displayComponents[this.props.textFieldIndex]["textLabel"]  }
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
                                    value={ this.context.displayComponents[this.props.textFieldIndex]["textName"] }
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
                                <label for="textrequired" className="col-md-4 text-left ml-3 my-auto"><b>Mandatory</b></label>
                                <input 
                                    type="checkbox" 
                                    className="mt-1 ml-2"
                                    id="textrequired" 
                                    name="textrequired" 
                                    checked={this.context.displayComponents[this.props.textFieldIndex]["textRequired"]}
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
                :                
                (this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ?
                <div className="row border rounded mx-auto my-auto nopadding" id="text"> 
                    {console.log("Group Group", this.context.displayComponents[this.props.groupFieldIndex])} 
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
                        <label className="nopadding" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field : {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textLabel"] : "" }</b></label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTextFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);                                    
                                            }
                                    }
                        ></i>
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].flagclone === false)  ? 
                        <i className="fa fa-clone px-2"
                            style={{cursor: "pointer"}} 
                            onClick={(event) => {
                                var setlabelname = false;
                                var alterlabel;
                                var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textLabel;
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textLabel !== undefined){
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textLabel.indexOf('copy') != -1){
                                        setlabelname = true;
                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                    }
                                    else{
                                        setlabelname = false;
                                    }
                                }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupTextFieldIndex + 1, 0, {"field_name": "textfield",
                                                "field_index" : `textfield${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "textLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].cloneIndex,
                                                "textName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textName,
                                                "textInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textInstructions,
                                                "textDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textDefaultValue,
                                                "textPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textPlaceholderText,
                                                "textPrepend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textPrepend,
                                                "textAppend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].textAppend
                            }); 

                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                    }
                        ></i>
                        :
                            ""}                                
                        <i class="fa fa-arrows px-2" 
                            style={{cursor:"pointer"}}
                            aria-hidden="true"
                        ></i>
                    </div>
                    <br></br>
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
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textLabel"]  }
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textLabel"] = event.target.value; 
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
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"] }
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"]);
                                        if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"] === undefined) {
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {                                                          
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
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
                                    checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textRequired"] = event.target.checked;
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
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textInstructions"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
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
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textDefaultValue"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textDefaultValue"] = event.target.value; 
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
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textPlaceholderText"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textPlaceholderText"] = event.target.value; 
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
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textPrepend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textPrepend"] = event.target.value;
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
                                        value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textAppend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupTextFieldIndex]["textAppend"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div> 
                                </div>
                        </div>
                    </div>
                    : "" }                
                </div>
                :  
                (this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ?
                <div className="row border rounded mx-auto my-auto nopadding" id="text"> 
                    {console.log("Group Group", this.context.displayComponents[this.props.repeaterFieldIndex])} 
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
                        <label className="nopadding" for="textfield"> <svg className="float-left ml-3 mr-3" xmlns="http://www.w3.org/2000/svg" width="16" height="18" viewBox="0 0 24 24" fill="none" stroke="#000000" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="4 7 4 4 20 4 20 7"></polyline><line x1="9" y1="20" x2="15" y2="20"></line><line x1="12" y1="4" x2="12" y2="20"></line></svg><b>Text Field : {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textLabel"] : "" }</b></label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex].textName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTextFieldIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);                                    
                                            }
                                    }
                        ></i>
                        <i className="fa fa-clone px-2"
                            style={{cursor: "pointer"}} 
                            onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterTextFieldIndex, 0, {"field_name": "textfield"}); 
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
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textLabel"]  }
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textLabel"] = event.target.value; 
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
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"] }
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"]);
                                        if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"] === undefined) {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) => {                                                          
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textName"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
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
                                    checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textRequired"]}
                                    onClick={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textRequired"] = event.target.checked;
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
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textInstructions"]}
                                        onChange={(event)=>{ 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textInstructions"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents); 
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
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textDefaultValue"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textDefaultValue"] = event.target.value; 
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
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textPlaceholderText"]} 
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textPlaceholderText"] = event.target.value; 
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
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textPrepend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textPrepend"] = event.target.value;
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
                                        value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textAppend"]}
                                        onChange={(event) => { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterTextFieldIndex]["textAppend"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                }
                                    /><br></br>
                                </div> 
                                </div>
                        </div>
                    </div>
                    : "" }                
                </div>
                : ""
            );
    }
}