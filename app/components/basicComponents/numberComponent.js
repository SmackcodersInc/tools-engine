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
                formData.set("securekey", window.smack_tools_engine_object.nonce);
                try {
                    const response = await axios({
                        method: 'post',
                        url: ajaxurl,
                        data: formData,
                        config: { headers: { 'Content-Type': 'multipart/form-data' } }
                    });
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
                if(fields.type === 'group' && groupIndex == index && fields.sub_fields != null) {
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
            formData.set("securekey", window.smack_tools_engine_object.nonce);

            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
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
            formData.set("securekey", window.smack_tools_engine_object.nonce);
            
            try {
                const response = await axios({
                    method: 'post',
                    url: ajaxurl,
                    data: formData,
                    config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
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
            (this.context.displayComponents[this.props.numberIndex] !== undefined) ?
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
                    <b><label className="nopadding" for="number"><i className="fa fa-tencent-weibo float-left ml-3 mr-3" aria-hidden="true"></i> Number: {(this.context.displayComponents[this.props.numberIndex]["numberLabel"] !== undefined) ? this.context.displayComponents[this.props.numberIndex]["numberLabel"] : ""}</label></b><br></br>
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
                                            this.deleteCustomFields(this.context.displayComponents[this.props.numberIndex].field_index, this.context.displayComponents[this.props.numberIndex].numberName);
                                            this.context.displayComponents.splice(this.props.numberIndex, 1); 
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
                                                    this.setState({showCloseField: true}) 
                                                } 
                                                (this.state.showNumberComponentFields) ? 
                                                    this.setState({showNumberComponentFields: false}) : 
                                                    this.setState({showNumberComponentFields: true}); 
                                            }
                                } 
                    ></i> */}
                    {(this.props.pageType === "Home")  ?
                    (this.context.displayComponents[this.props.numberIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var setname = false;
                                                var altername;
                                                var labelnum = this.context.displayComponents[this.props.numberIndex].numberLabel;
                                                var namenum = this.context.displayComponents[this.props.numberIndex].numberName;
                                                if(this.context.displayComponents[this.props.numberIndex].numbertLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.numberIndex].numberLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelnum.replace(labelnum.slice(labelnum.indexOf('copy'),labelnum.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                if(this.context.displayComponents[this.props.numberIndex].numberName !== undefined){
                                                    if(this.context.displayComponents[this.props.numberIndex].numberName.indexOf('copy') != -1){
                                                        setname = true;
                                                        altername = namenum.replace(namenum.slice(namenum.indexOf('copy'),namenum.length),'');
                                                    }
                                                    else{
                                                        setname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.numberIndex + 1, 0, {"field_name": "number",
                                                "field_index" : `number${this.props.numberIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.numberIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "numberLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.numberIndex].cloneIndex
                                                : this.context.displayComponents[this.props.numberIndex].numberLabel+'copy'+ this.context.displayComponents[this.props.numberIndex].cloneIndex,
                                                "numberName" : setname ? 
                                                altername + 'copy' + this.context.displayComponents[this.props.numberIndex].cloneIndex
                                                : this.context.displayComponents[this.props.numberIndex].numberName+'copy'+ this.context.displayComponents[this.props.numberIndex].cloneIndex,
                                                "numberInstructions": this.context.displayComponents[this.props.numberIndex].numberInstructions,
                                                "numberRequired": this.context.displayComponents[this.props.numberIndex].numberRequired,
                                                "numberDefaultValue" : this.context.displayComponents[this.props.numberIndex].numberDefaultValue,
                                                "numberPlaceholderText" : this.context.displayComponents[this.props.numberIndex].numberPlaceholderText,
                                                "numberPrepend" : this.context.displayComponents[this.props.numberIndex].numberPrepend,
                                                "numberAppend" : this.context.displayComponents[this.props.numberIndex].numberAppend,
                                                "numberMinimumValue" : this.context.displayComponents[this.props.numberIndex].numberMinimumValue,
                                                "numberMaximumValue" : this.context.displayComponents[this.props.numberIndex].numberMaximumValue,
                                                "numberStepSize" : this.context.displayComponents[this.props.numberIndex].numberStepSize,

                                            }); 
                                            this.context.displayComponents[this.props.numberIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :
                    ""
                     :   ""}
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="numberfieldlabel" 
                                name="numberlabel" 
                                value={this.context.displayComponents[this.props.numberIndex]["numberLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.numberIndex]["numberLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="numberfieldname" 
                                placeholder="Field Name"
                                name="numberfieldname"
                                value={ this.context.displayComponents[this.props.numberIndex]["numberName"]} 
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.numberIndex]["numberName"] === "" || this.context.displayComponents[this.props.numberIndex]["numberName"] === undefined) {
                                        this.context.displayComponents[this.props.numberIndex]["numberName"] = this.context.displayComponents[this.props.numberIndex]["numberLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.numberIndex]["numberName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="numberrequired" 
                                name="numberrequired" 
                                checked={this.context.displayComponents[this.props.numberIndex]["numberRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.numberIndex]["numberRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="numberinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="numberinstructions" 
                                    name="numberinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberdefaultvalue">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberdefaultvalue" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberDefaultValue"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberDefaultValue"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberplaceholdertext" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberprepend" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            }
                                ></input>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberappend" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberAppend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberAppend"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberminimumvalue"
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberMinimumValue"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numbermaximumvalue" 
                                    value={this.context.displayComponents[this.props.numberIndex]["numberMaximumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.numberIndex]["numberMaximumValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberstepsize" 
                                    value={ this.context.displayComponents[this.props.numberIndex]["numberStepSize"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.numberIndex]["numberStepSize"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);  
                                                        }
                                            } 
                                />
                            </div>
                         {/*   <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="numberconditionallogic">
                                    <input type="checkbox" 
                                        id="numberconditionallogic" 
                                        name="numberconditionallogic" 
                                        value={this.context.displayComponents[this.props.numberIndex]["numberConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.numberIndex]["numberConditionalLogic"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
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
            :
            (this.context.displayComponents[this.props.groupFieldIndex] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0) ?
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
                <label className="nopadding" for="number"><i className="fa fa-tencent-weibo float-left ml-3 mr-3" aria-hidden="true"></i> Number: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberLabel"] : ""}</label><br></br>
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
                                        this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberName, this.props.groupFieldIndex);
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupNumberIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i> 
                {(this.props.pageType === "Home")  ?
                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].flagclone === false)  ?
                <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberLabel != ""){
                                    setlabelname = this.context.displayComponents[this.props.groupNumberIndex]["groupSubGroups"][this.props.groupNumberIndex].numberLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].cloneIndex;
                                }
                                else{
                                    setlabelname = this.context.displayComponents[this.props.groupNumberIndex]["groupSubGroups"][this.props.groupNumberIndex].numberLabel;
                                }

                            }
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupNumberIndex + 1, 0, {"field_name": "number",
                                                "field_index" : `number${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "numberLabel" :this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberLabel === undefined ?
                                                alterlabel : setlabelname, 
                                                "numberName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberName,
                                                "numberInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberInstructions,
                                                "numberDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberDefaultValue,
                                                "numberPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberPlaceholderText,
                                                "numberPrepend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberPrepend,
                                                "numberAppend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberAppend,
                                                "numberMinimumValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberMinimumValue,
                                                "numberMaximumValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberMaximumValue,
                                                "numberStepSize": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].numberStepSize
                                            });
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    :
                    ""
                     :""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br> 
                {(this.state.showSmartView) ?
                <div className="container bg-light mt-2 pt-3 justify-content-md-center">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="numberfieldlabel" 
                                name="numberlabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="numberfieldname" 
                                placeholder="Field Name"
                                name="numberfieldname"
                                value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberName"]} 
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="numberrequired" 
                                name="numberrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="numberinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="numberinstructions" 
                                    name="numberinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberdefaultvalue">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberdefaultvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberDefaultValue"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberDefaultValue"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberplaceholdertext" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberprepend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            }
                                ></input>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberappend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberAppend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberAppend"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberminimumvalue"
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberMinimumValue"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numbermaximumvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberMaximumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberMaximumValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberstepsize" 
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberStepSize"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupNumberIndex]["numberStepSize"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);  
                                                        }
                                            } 
                                />
                                        </div>
                            </div>
                    </div>
                </div>
                : ""}
            </div>
            : 
            (this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0) ?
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
                <label className="nopadding" for="number"><i className="fa fa-tencent-weibo float-left ml-3 mr-3" aria-hidden="true"></i> Number: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberLabel"] : ""}</label><br></br>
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
                                        this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex].numberName, this.props.repeaterFieldIndex);
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterNumberIndex, 1); 
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                            }
                ></i> 
                {(this.props.pageType === "Home")
                ?
                <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterNumberIndex, 0, {"field_name": "number"});
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    : ""
                    }
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br> 
                {(this.state.showSmartView) ?
                <div className="container bg-light mt-2 pt-3 justify-content-md-center">
                    <div className="text-center ">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                placeholder="Field Label"
                                id="numberfieldlabel" 
                                name="numberlabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberfieldname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="numberfieldname" 
                                placeholder="Field Name"
                                name="numberfieldname"
                                value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberName"]} 
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="numberrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="numberrequired" 
                                name="numberrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberRequired"] = event.target.checked;
                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                }
                                        }
                            /><br></br>
                        </div>
                        <span>  
                            {(!this.state.showAdvancedView) ?
                                <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: true}); }}>&nbsp;<i className="fa fa-caret-down fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
                            : (this.state.showAdvancedView) ?
                            <span className="Advance_expand" onClick={(event)=>{ this.setState({showAdvancedView: false}); }}>&nbsp;<i className="fa fa-caret-up fa-lg my-1 pb-3"></i> &nbsp;&nbsp;&nbsp;Advanced</span>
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
                                <label for="numberinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="numberinstructions" 
                                    name="numberinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberInstructions"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />                                    
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="numberdefaultvalue">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberdefaultvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberDefaultValue"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberDefaultValue"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Placeholder Text</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberplaceholdertext" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberPlaceholderText"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberPlaceholderText"] = event.target.value; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Prepend</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberprepend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberPrepend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberPrepend"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            }
                                ></input>
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="numberappend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberAppend"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberAppend"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>  
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Minimum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberminimumvalue"
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberMinimumValue"] } 
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberMinimumValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Maximum Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numbermaximumvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberMaximumValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberMaximumValue"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                            } 
                                />
                            </div>
                           <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Step Size</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="number" 
                                    id="numberstepsize" 
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberStepSize"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterNumberIndex]["numberStepSize"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);  
                                                        }
                                            } 
                                />
                                        </div>
                            </div>
                    </div>
                </div>
                : ""}
            </div>
            : ""    
        );
    }
}