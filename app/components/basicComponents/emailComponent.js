import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class EmailComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showEmailComponentFields: false,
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

        const selectOptions = this.context.displayComponents.map(field => {
            if (field.numberLabel || field.emailLabel || field.textLabel || field.textAreaLabel || field.imageLabel || field.wysiwygLabel) {
                return(
            <option key={field.ID} value={field.numberDefaultValue || field.emailDefaultValue || field.textDefaultValue ||field.textAreaDefaultValue ||field.wysiwygDefaultValue}>
              {field.numberLabel}{field.emailLabel}{field.textLabel}{field.textAreaLabel}{field.imageLabel}{field.wysiwygLabel}
            </option>
                );
            }
            return null;
        });

        return(
            (this.context.displayComponents[this.props.emailIndex] !== undefined) ?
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
                    <b><label className="nopadding" for="email"><i className="fa fa-envelope float-left ml-3 mr-3" aria-hidden="true"></i>Email: {(this.context.displayComponents[this.props.emailIndex]["emailLabel"] !== undefined) ? this.context.displayComponents[this.props.emailIndex]["emailLabel"] : ""}</label></b><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.emailIndex].field_index, this.context.displayComponents[this.props.emailIndex].emailName);
                                                this.context.displayComponents.splice(this.props.emailIndex, 1); 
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
                                                (this.state.showEmailComponentFields) ? 
                                                    this.setState({showEmailComponentFields: false}) : 
                                                    this.setState({showEmailComponentFields: true})
                                            }
                                } 
                    ></i> */}
                    {(this.props.pageType === "Home")  ?
                    (this.context.displayComponents[this.props.emailIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var setname = false;
                                                var altername;
                                                var alterlabel;
                                                var labelemail = this.context.displayComponents[this.props.emailIndex].emailLabel;
                                                var nameemail = this.context.displayComponents[this.props.emailIndex].emailName;
                                                if(this.context.displayComponents[this.props.emailIndex].emailtLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.emailIndex].emailLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelemail.replace(labelemail.slice(labelemail.indexOf('copy'),labelemail.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                if(this.context.displayComponents[this.props.emailIndex].emailName !== undefined){
                                                    if(this.context.displayComponents[this.props.emailIndex].emailName.indexOf('copy') != -1){
                                                        setname = true;
                                                        altername = nameemail.replace(nameemail.slice(nameemail.indexOf('copy'),nameemail.length),'');
                                                    }
                                                    else{
                                                        setname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.emailIndex + 1, 0, {"field_name": "email",
                                                "field_index" : `email${this.props.emailIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.emailIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "emailLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.emailIndex].cloneIndex
                                                : this.context.displayComponents[this.props.emailIndex].emailLabel+'copy'+ this.context.displayComponents[this.props.emailIndex].cloneIndex,
                                                "emailName" : setname ? 
                                                    namelabel + 'copy' + this.context.displayComponents[this.props.emailIndex].cloneIndex
                                                : this.context.displayComponents[this.props.emailIndex].emailName+'copy'+ this.context.displayComponents[this.props.emailIndex].cloneIndex,
                                                "emailInstructions": this.context.displayComponents[this.props.emailIndex].emailInstructions,
                                                "emailRequired": this.context.displayComponents[this.props.emailIndex].emailRequired,
                                                "emailDefaultValue" : this.context.displayComponents[this.props.emailIndex].emailDefaultValue,
                                                "emailPlaceholderText" : this.context.displayComponents[this.props.emailIndex].emailPlaceholderText,
                                                "emailPrepend" : this.context.displayComponents[this.props.emailIndex].emailPrepend,
                                                "emailAppend" : this.context.displayComponents[this.props.emailIndex].emailAppend,
                                                "emailcondition_text" : this.context.displayComponents[this.props.emailIndex].emailcondition_text,
                                                "emailcondition_field" : this.context.displayComponents[this.props.emailIndex].emailcondition_field,
                                                "emailcondition_condition" : this.context.displayComponents[this.props.emailIndex].emailcondition_condition,

                                                
                                                
                                            }); 
                                            this.context.displayComponents[this.props.emailIndex].cloneIndex++ ;
                                                this.context.setDisplayComponents(this.context.displayComponents); 
                                            }
                                }
                    ></i>
                    :""
                    :""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {/* <input 
                    className="form-control" 
                    type="text" 
                    id="email" 
                    name="email" 
                    style={{display: (this.state.showEmailComponentFields) ? "none" : "block"}} 
                />
                
                {(this.state.showEmailComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emaillabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emaillabel" 
                                placeholder="Field Label"
                                name="emaillabel" 
                                value={this.context.displayComponents[this.props.emailIndex]["emailLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.emailIndex]["emailLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emailname" 
                                placeholder="Field Name"
                                name="emailname" 
                                value={this.context.displayComponents[this.props.emailIndex]["emailName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.emailIndex]["emailName"] === "" || this.context.displayComponents[this.props.emailIndex]["emailName"] === undefined) {
                                        this.context.displayComponents[this.props.emailIndex]["emailName"] = this.context.displayComponents[this.props.emailIndex]["emailLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.emailIndex]["emailName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="emailrequired" 
                                name="emailrequired" 
                                checked={this.context.displayComponents[this.props.emailIndex]["emailRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.emailIndex]["emailRequired"] = event.target.checked;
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
                        {/* <span>--------------------</span> */}
                    </div>
                </div>
                : "" }
                {(this.state.showAdvancedView) ? 
                <div className="container bg-light">
                    <div className="row justify-content-md-center">
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="emailinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="emailinstructions" 
                                    name="emailinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailInstructions"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.emailIndex]["emailInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emaildefaultvalue" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"]}
                                    onChange={(event)=> { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailDefaultValue"] = event.target.value;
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
                                    id="emailplaceholdertext" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.emailIndex]["emailPlaceholderText"] = event.target.value;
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
                                    id="emailprepend" 
                                    value={ this.context.displayComponents[this.props.emailIndex]["emailPrepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailPrepend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailappend" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailAppend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-8 text-left ml-3 my-auto"><h6>Show this field if,</h6></label>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                            
                             
                                 <select 
                                    type="text"
                                    className="select col-md-4 border-top-0 border-left-0 border-right-0"
                                    id="emailcondition_field"
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_field"]}
                                    
                                    onChange={(event) => { 
                                                            
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_field"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                >
                                    {selectOptions}
                                    
                                </select>
                                {console.log('this.context.displayComponents')}
                                {console.log(this.context.displayComponents)}
                                <select 
                                    type="text"
                                    className="selectcondition col-md-4 border-top-0 border-left-0 border-right-0"
                                    id="emailcondition_condition" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"]}
                                    
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                >
                                    <option value="has_any_value">Has any value</option>
                                    <option value="has_no_value">Has no value</option>
                                    <option value="equal_to">Value is equal to</option>
                                    <option value="not_equal_to">Value is not equal to</option>
                                    <option value="value_matches_pattern">Value matches pattern</option>
                                    <option value="value_contains">Value contains</option>
                                </select>  
                                <input
                                    className="selectcondition col-md-4 border-top-0 border-left-0 border-right-0"
                                    type="text"
                                    id="emailcondition_text" 
                                    // ref={input => (this.input = input)} 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_text"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_text"] = event.target.value;
                                                            console.log("display components");
                                                            console.log(this.context.displayComponents);
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                            // this.context.setEmailValue(event.target.value);

                                                        }
                                            }
                                ></input>  
                            </div>
                            {/* <button type="submit">Submit</button> */}
        {/* </form> */}
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="emailconditionallogic">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="emailconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="emailconditionallogic" 
                                        name="emailconditionallogic" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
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
                                                id="emailwrapperattributeswidth" 
                                                name="emailwrapperattributeswidth" 
                                                value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"]}
                                                onChange={(event)=>{ 
                                                                    this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesWidth"] =event.target.value; 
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
                                            id="emailwrapperattributesclass" 
                                            name="emailwrapperattributesclass" 
                                            value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesClass"] = event.target.value; 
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
                                            id="emailwrapperattributesid" 
                                            name="emailwrapperattributesid" 
                                            value={this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"]}
                                            onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.emailIndex]["emailWrapperAttributesId"] =event.target.value; 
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
                                                    (this.state.showEmailComponentFields) ? 
                                                        this.setState({showEmailComponentFields: false}) : 
                                                        this.setState({showEmailComponentFields: true}); 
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
                    <label className="nopadding" for="email"><i className="fa fa-envelope float-left ml-3 mr-3" aria-hidden="true"></i>Email: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailLabel"] : ""}</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupEmailIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.props.pageType === "Home")  ?
                    (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labeltext = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel !== undefined){
                                // if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel.indexOf('copy') != -1){
                                //     setlabelname = true;
                                //     alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                // }
                                // else{
                                //     setlabelname = false;
                                // }
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel != ""){
                                    setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].cloneIndex;
                                }
                                else{
                                    setlabelname = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupEmailIndex + 1 , 0, {"field_name": "email",
                                            "field_index" : `email${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "emailLabel" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailLabel === undefined ?
                                                alterlabel : setlabelname, 
                                                "emailName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailName,
                                                "emailInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailInstructions,
                                                "emailDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailDefaultValue,
                                                "emailPlaceholderText" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailPlaceholderText,
                                                "emailPrepend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailPrepend,
                                                "emailAppend" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailAppend,
                                                "emailcondition_text" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailcondition_text,
                                                "emailcondition_field" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailcondition_field,
                                                "emailcondition_condition" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].emailcondition_condition,

                                        }); 
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex].cloneIndex++ ;
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                }
                    ></i>
                    :""
                    :
                    ""}
                    <i class="fa fa-arrows px-2" 
                        style={{cursor:"pointer"}}
                        aria-hidden="true"
                    ></i>
                </div>
                <br></br>
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emaillabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emaillabel" 
                                placeholder="Field Label"
                                name="emaillabel" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emailname" 
                                placeholder="Field Name"
                                name="emailname" 
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="emailrequired" 
                                name="emailrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="emailinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="emailinstructions" 
                                    name="emailinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailInstructions"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emaildefaultvalue" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailDefaultValue"]}
                                    onChange={(event)=> { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailDefaultValue"] = event.target.value;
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
                                    id="emailplaceholdertext" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailPlaceholderText"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailPlaceholderText"] = event.target.value;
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
                                    id="emailprepend" 
                                    value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailPrepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailPrepend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailappend" 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupEmailIndex]["emailAppend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-8 text-left ml-3 my-auto"><h6>(optional) Show this field if,</h6></label>
                            </div>
                            {/* <form onSubmit={this.handleSubmit}> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                                        
                                 <select 
                                    className="form-control col-md-4 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailcondition_field" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_field"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_field"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                        }
                                            }
                                >
                                    <option >Number</option>
                                    <option>Email</option>
                                    <option>Text</option>
                                </select>
                                <select 
                                    className="selectcondition col-md-4 border-top-0 border-left-0 border-right-0"
                                    id="emailcondition_condition" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"]}
                                    
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                >
                                    <option value="has_any_value">Has any value</option>
                                    <option value="has_no_value">Has no value</option>
                                    <option value="equal_to">Value is equal to</option>
                                    <option value="not_equal_to">Value is not equal to</option>
                                    <option value="value_contains">Value contains</option>
                                    <option value="greater_than">Value is greater than</option>
                                    <option value="less_than">Value is less than</option>


                                </select> 
                                <input 
                                    className="form-control col-md-4 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailcondition_text" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_text"]}
                                    
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_text"] = event.target.value;
                                                            console.log(event.target.value);
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                ></input>  
                                 {console.log("display component")}
                                {console.log(this.context.displayComponents)}
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="emailconditionallogic">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="emailconditionallogic">
                                    <input 
                                        type="checkbox" 
                                        id="emailconditionallogic" 
                                        name="emailconditionallogic" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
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
                    <label className="nopadding" for="email"><i className="fa fa-envelope float-left ml-3 mr-3" aria-hidden="true"></i>Email: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailLabel"] : ""}</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex].emailName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterEmailIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.props.pageType === "Home")
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterEmailIndex, 0, {"field_name": "email"}); 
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
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emaillabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emaillabel" 
                                placeholder="Field Label"
                                name="emaillabel" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"]["emailLabel"]}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailname">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="emailname" 
                                placeholder="Field Name"
                                name="emailname" 
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailName"]}
                                onClick = {(event) => {
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => { 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailName"] = event.target.value;
                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="emailrequired">Mandatory</label>
                            <input 
                                type="checkbox" 
                                className="mt-1 ml-2"
                                id="emailrequired" 
                                name="emailrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailRequired"] = event.target.checked;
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
                        <div className="col-md-12 text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label for="emailinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control float-left col-md-8"
                                    id="emailinstructions" 
                                    name="emailinstructions" rows="4" cols="25" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailInstructions"] }
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emaildefaultvalue" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailDefaultValue"]}
                                    onChange={(event)=> { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailDefaultValue"] = event.target.value;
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
                                    id="emailplaceholdertext" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailPlaceholderText"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailPlaceholderText"] = event.target.value;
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
                                    id="emailprepend" 
                                    value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailPrepend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailPrepend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            } 
                                />
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto">Append</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailappend" 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailAppend"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterEmailIndex]["emailAppend"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                ></input>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-8 text-left ml-3 my-auto"><h6>(optional) Show this field if,</h6></label>
                            </div>
                            {/* <form onSubmit={this.handleSubmit}> */}
                            <div className="form-group col-md-12 d-flex pl-0">
                                                       
                                 <select 
                                    className="form-control col-md-4 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailcondition_field"
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_field"]}
                                    
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_field"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                >
                                    <option >Number</option>
                                    <option>Email</option>
                                    <option>Text</option>
                                </select>
                                <select 
                                    className="selectcondition col-md-4 border-top-0 border-left-0 border-right-0"
                                    id="emailcondition_condition" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"]}
                                    
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_condition"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                >
                                    <option value="equal_to">Equal to</option>
                                    <option value="less_than">Less than</option>
                                    <option value="greater_than">Greater than</option>
                                </select> 
                                <input 
                                    className="form-control col-md-4 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="emailcondition_text" 
                                    value={this.context.displayComponents[this.props.emailIndex]["emailcondition_text"]}
                                    onChange={(event) => { 
                                                            this.context.displayComponents[this.props.emailIndex]["emailcondition_text"] = event.target.value;
                                                            this.context.setDisplayComponents(this.context.displayComponents); 
                                                        }
                                            }
                                ></input>   
                            </div>
                            <div className="col-md-8 mx-auto my-auto">
                                    {/* <label className="switch" for="emailconditionallogic"> */}
                                    <input 
                                        type="checkbox" 
                                        id="emailconditionallogic" 
                                        // name="emailconditionallogic" 
                                        value={this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.emailIndex]["emailConditionalLogic"] = event.target.checked;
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
                                    {/* </label> */}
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