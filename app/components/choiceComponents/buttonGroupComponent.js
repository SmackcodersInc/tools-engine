import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class ButtonGroupComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showButtonGroupComponentFields: false,
            showSmartView: false,
            showAdvancedView: false,
            showCloseField: false,
            conditionalLogic: "no",
            allowNullButtonGroup: "No",
            setLayout: [],
            deletedCustomFieldStatus: false,
        }
    }

    componentDidMount() {
        if(this.context.displayComponents[this.props.buttonGroupIndex] !== undefined) {
            if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] == undefined){
            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] = true;
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] = false;
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] =  [   
                {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]},
                {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]},
                ]
            }                                                                        
            if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] == undefined &&
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] == undefined) {
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = true;
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] = false;  
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] = false; 
                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"]}
                ]
                    this.context.setDisplayComponents(this.context.displayComponents);
           }
        }
        if(this.context.displayComponents[this.props.groupFieldIndex] !== undefined && 
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"] !== undefined && 
            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].length > 0){
                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"] == undefined){
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"] = true;
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"] = false;
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLayout"] =  [   
                        {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"]},
                        {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"]},
                    ]
                    this.context.setDisplayComponents(this.context.displayComponents);
                }

                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] == undefined
                && this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] == undefined){
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] = true;
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] = false; 
                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                        {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"]},
                        {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"]},
                        {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"]}
                    ]
                    this.context.setDisplayComponents(this.context.displayComponents);
                }
        }
        if(this.context.displayComponents[this.props.repeaterFieldIndex] !== undefined && this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"] !== undefined && 
        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].length > 0){
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"] = false;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLayout"] =  [   
                    {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"]},
                    {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"]},
                ]
                this.context.setDisplayComponents(this.context.displayComponents);
            }
            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] == undefined &&
            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] == undefined){
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] = true;
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] = false; 
                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                    {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"]},
                    {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"]},
                    {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"]}
                ]
                this.context.setDisplayComponents(this.context.displayComponents); 
            }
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
            (this.context.displayComponents[this.props.buttonGroupIndex] !== undefined)  ?  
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
                        <b><label className="nopadding" for="buttongroup"><i className="fa fa-object-group float-left ml-3 mr-3" aria-hidden="true"></i> Button Group: {(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] !== undefined) ? this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] : ""}</label></b><br></br>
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
                                                    this.deleteCustomFields(this.context.displayComponents[this.props.buttonGroupIndex].field_index, this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupName);
                                                    this.context.displayComponents.splice(this.props.buttonGroupIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {/* <i className="fa fa-pencil-square fa-lg float-right px-2 py-2 mx-1 my-1"
                            aria-hidden="true" 
                            onClick={(event) => { 
                                                    if(this.state.showCloseField) { 
                                                        this.setState({showCloseField: false}); 
                                                    } 
                                                    else { 
                                                        this.setState({showCloseField: true}); 
                                                    } 
                                                    (this.state.showButtonGroupComponentFields) ? 
                                                        this.setState({showButtonGroupComponentFields: false}) : 
                                                        this.setState({showButtonGroupComponentFields: true})
                                                }
                                    } 
                        /> */}
                        {(this.context.displayComponents[this.props.buttonGroupIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labelbuttongroup = this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupLabel;
                                                if(this.context.displayComponents[this.props.buttonGroupIndex].buttonGrouptLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelbuttongroup.replace(labelbuttongroup.slice(labelbuttongroup.indexOf('copy'),labelbuttongroup.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.buttonGroupIndex + 1, 0, {"field_name": "buttongroup",
                                                "field_index" : `buttongroup${this.props.buttonGroupIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.buttonGroupIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "buttonGroupLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.buttonGroupIndex].cloneIndex
                                                : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupLabel+'copy'+ this.context.displayComponents[this.props.buttonGroupIndex].cloneIndex,
                                                "buttonGroupName" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupName,
                                                "buttonGroupInstructions": this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupInstructions,
                                                "buttonGroupRequired" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupRequired,
                                                "buttonGroupChoices" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupChoices,
                                                "buttonGroupAllowNull" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupAllowNull,
                                                "buttonGroupDefaultValue" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupDefaultValue,
                                                "buttonGroupLayout": this.allowNullButtonGroupcontext.displayComponents[this.props.buttonGroupIndex].buttonGroupLayout,
                                                "buttonGroupReturnFormat": this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupReturnFormat,
                                                "buttonGroupHorizontal" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupHorizontal,
                                                "buttonGroupVertical" : this.context.displayComponents[this.props.buttonGroupIndex].buttonGroupVertical,
                                            }); 
                                            this.context.displayComponents[this.props.buttonGroupIndex].cloneIndex++ ;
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
                    {/* <input className="form-control" 
                            type="text" 
                            id="buttongroup" 
                            name="buttongroup" 
                            style={{display: (this.state.showButtonGroupComponentFields) ? "none" : "block"}} 
                    />
                    {(this.state.showButtonGroupComponentFields) ? */}
                    {(this.state.showSmartView) ?
                    <div className="container bg-light justify-content-md-center mt-2 pt-3">
                        <div className="text-center ">
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouplabel">Field Label</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="buttongrouplabel" 
                                    name="buttongrouplabel"
                                    placeholder="Field Label"
                                    value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] } 
                                    onChange={(event) =>    { 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="buttongroupname">Field Name</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="buttongroupname" 
                                    name="buttongroupname"
                                    placeholder="Field Name"
                                    value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] } 
                                    onClick = {(event) => {
                                        console.log("Text Name", this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"]);
                                        if(this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] === "" || this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] === undefined) {
                                            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] = this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLabel"].toLowerCase().replace(/ /g,"_");
                                            this.context.setDisplayComponents(this.context.displayComponents);
                                        }
                                    }}
                                    onChange={(event) =>    {
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupName"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                            }
                                />
                                <br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouprequired">Mandatory</label>
                                <input 
                                    className="mt-1 ml-2"
                                    type="checkbox" 
                                    id="buttongrouprequired" 
                                    name="buttongrouprequired"
                                    checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] } 
                                    onClick={(event)=>  { 
                                                            this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupRequired"] = event.target.checked; 
                                                            this.context.setDisplayComponents(this.context.displayComponents);
                                                            console.log("Display Components", this.context.displayComponents);
                                                        }
                                            } 
                                />
                                <br></br>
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
                                    <label for="buttongroupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="buttongroupinstructions" 
                                        name="buttongroupinstructions" 
                                        rows="4" 
                                        cols="25"
                                        value = { this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupInstructions"] } 
                                        onChange={(event)=>  { 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupInstructions"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                        className="form-control col-md-8"
                                        id="buttongroupTextarea" 
                                        rows="3"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupChoices"] } 
                                        placeholder="Enter each choice on a new line."
                                        onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupChoices"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                    />                           
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label> 
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox"
                                                checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNullButtonGroup: "Yes"});  
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNullButtonGroup: "No"}); 
                                                                        } 
                                                                    }
                                                       }
                                                        
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullButtonGroup == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullButtonGroup == "No") ? "4px" : "0px"}}>{this.state.allowNullButtonGroup}</span>
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="defaultvalue"
                                        value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] } 
                                        onChange={(event) => {
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>                                    
                                        <input
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="horizontalbuttongroup"  
                                            value="horizontalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                        <input 
                                            type="radio"
                                            className="mt-1 ml-2" 
                                            id="verticalbuttongroup" 
                                            value="verticalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="verticalbuttongroup">Vertical</label>
                                    
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuebuttongroup"  
                                            value="valuebuttongroup" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                                             this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"][0]['return_value']
                                            : true)
                                            : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="valuebuttongroup">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="idbuttongroup"  
                                            value="idbuttongroup" 
                                            checked={ 
                                            (this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] = this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"][1]['return_label']
                 : true)
                 : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] = event.target.checked;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <label for="idbuttongroup">Label</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="botharraybuttongroup"  
                                            value="botharraybuttongroup"  
                                            checked={ 
                                                (this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] = this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                          
                                                                }
                                                    }
                                        />
                                        <label for="botharraybuttongroup">Both (Array)</label>
                                </div> 
                                {/* <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Conditional Logic</label>
                                    <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            checked = { this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] }
                                            onClick={(event)=>{
                                                                this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupConditionalLogic"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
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
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
                                        <div className="col-md-8 d-flex">
                                            <div className="ml-2">
                                                <label className="border mb-0">width</label>
                                                    <input className="form-control" 
                                                            type="number" 
                                                            id="buttongroupwrapperattributeswidth" 
                                                            name="buttongroupwrapperattributeswidth" 
                                                            value={ this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"] } 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"] =event.target.value; 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
                                                                                    ]
                                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                                    console.log("Display Components", this.context.displayComponents);
                                                                                }
                                                                    }
                                                    />
                                                <label className="border mb-0 ">%</label><br></br>
                                            </div>
                                            <div className="ml-2">
                                                <label className="border mb-0">class</label>
                                                    <input className="form-control" 
                                                            type="text" 
                                                            id="buttongroupwrapperattributesclass" 
                                                            name="buttongroupwrapperattributesclass" 
                                                            value={this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]}
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"] = event.target.value; 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
                                                                                    ]
                                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                                    console.log("Display Components", this.context.displayComponents);                                                                                    
                                                                                }
                                                                    }
                                                    />
                                                    <br></br>
                                            </div>
                                            <div className="ml-2">
                                                <label className="border mb-0">id</label>
                                                    <input className="form-control" 
                                                            type="text" 
                                                            id="buttongroupwrapperattributesid" 
                                                            name="buttongroupwrapperattributesid"
                                                            value={this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]} 
                                                            onChange={(event)=> { 
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"] =event.target.value;
                                                                                    this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributes"] =  [   
                                                                                        {"width": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesWidth"]},
                                                                                        {"class": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesClass"]},
                                                                                        {"id": this.context.displayComponents[this.props.buttonGroupIndex]["buttonGroupWrapperAttributesId"]}
                                                                                    ]
                                                                                    this.context.setDisplayComponents(this.context.displayComponents); 
                                                                                    console.log("Display Components", this.context.displayComponents);
                                                                                }
                                                                    }
                                                    />
                                            </div>
                                        </div>
                                </div>  */}
                                {/* <button 
                                        type="button" 
                                        style={{backgroundColor: "#00a699",color: "white"}}
                                        className="btn btn-light btn-sm border float-right text-center" 
                                        onClick={(event)=>  { 
                                                                this.setState({ showCloseField: false}); 
                                                                (this.state.showButtonGroupComponentFields) ? 
                                                                    this.setState({showButtonGroupComponentFields: false}) : 
                                                                    this.setState({showButtonGroupComponentFields: true}); 
                                                            }
                                                } 
                                >   
                                Close Field
                                </button>   */}
                            </div>         
                        </div>
                    </div>
                    :""}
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
                        <label className="nopadding" for="buttongroup"><i className="fa fa-object-group float-left ml-3 mr-3" aria-hidden="true"></i> Button Group: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLabel"] : ""}</label><br></br>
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
                                                    this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupName, this.props.groupFieldIndex);
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupButtonGroupIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].flagclone === false)  ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                var setlabelname = false;
                                                var alterlabel;
                                                var labelbuttongroup = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupLabel;
                                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGrouptLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labelbuttongroup.replace(labelbuttongroup.slice(labelbuttongroup.indexOf('copy'),labelbuttongroup.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupButtonGroupIndex + 1, 0, {"field_name": "buttongroup",
                                                    "field_index" : `buttongroup${this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "buttonGroupLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].cloneIndex
                                                : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupLabel+'copy'+ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].cloneIndex,
                                                "buttonGroupName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupName,
                                                "buttonGroupInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupInstructions,
                                                "buttonGroupRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupRequired,
                                                "buttonGroupChoices" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupChoices,
                                                "buttonGroupAllowNull" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupAllowNull,
                                                "buttonGroupDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupDefaultValue,
                                                "buttonGroupLayout": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupLayout,
                                                "buttonGroupReturnFormat": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupReturnFormat,
                                                "buttonGroupHorizontal" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupHorizontal,
                                                "buttonGroupVertical" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].buttonGroupVertical,
                                                }); 
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex].cloneIndex++ ;
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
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
                            <div className="text-center ">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouplabel">Field Label</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="buttongrouplabel" 
                                        name="buttongrouplabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLabel"] } 
                                        onChange={(event) =>    { 
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongroupname">Field Name</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="buttongroupname" 
                                        name="buttongroupname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"]);
                                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"] === undefined) {
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouprequired">Mandatory</label>
                                    <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="buttongrouprequired" 
                                        name="buttongrouprequired"
                                        checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupRequired"] } 
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <br></br>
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
                                    <label for="buttongroupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="buttongroupinstructions" 
                                        name="buttongroupinstructions" 
                                        rows="4" 
                                        cols="25"
                                        value = { this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupInstructions"] } 
                                        onChange={(event)=>  { 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupInstructions"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                        className="form-control col-md-8"
                                        id="buttongroupTextarea" 
                                        rows="3"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupChoices"] } 
                                        placeholder="Enter each choice on a new line."
                                        onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupChoices"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                            }
                                                }
                                    />                           
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label> 
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox"
                                                checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNullButtonGroup: "Yes"});  
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNullButtonGroup: "No"}); 
                                                                        } 
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullButtonGroup == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullButtonGroup == "No") ? "4px" : "0px"}}>{this.state.allowNullButtonGroup}</span>  
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="defaultvalue"
                                        value={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupDefaultValue"] } 
                                        onChange={(event) => {
                                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>                                    
                                        <input
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="horizontalbuttongroup"  
                                            value="horizontalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                        <input 
                                            type="radio"
                                            className="mt-1 ml-2" 
                                            id="verticalbuttongroup" 
                                            value="verticalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="verticalbuttongroup">Vertical</label>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuebuttongroup"  
                                            value="valuebuttongroup" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                                             this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] = 
                                             this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"][0]['return_value']
                                            : true)
                                            : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="valuebuttongroup">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="idbuttongroup"  
                                            value="idbuttongroup" 
                                            checked={ 
                                            (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] = 
                 this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"][1]['return_label']
                 : true)
                 : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] = event.target.checked;  
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <label for="idbuttongroup">Label</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="botharraybuttongroup"  
                                            value="botharraybuttongroup"  
                                            checked={ 
                                                (this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] = 
                     this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                          
                                                                }
                                                    }
                                        />
                                        <label for="botharraybuttongroup">Both (Array)</label>
                                </div> 
                            </div>         
                        </div>
                    </div>
                :""}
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
                        <label className="nopadding" for="buttongroup"><i className="fa fa-object-group float-left ml-3 mr-3" aria-hidden="true"></i> Button Group: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLabel"] : ""}</label><br></br>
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
                                                    this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex].buttonGroupName, this.props.repeaterFieldIndex);
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterButtonGroupIndex, 1); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
                        {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["flagclone"] === false)
                        ?
                        <i className="fa fa-clone px-2" 
                            style={{cursor: "pointer"}}
                            onClick={(event) => {
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterButtonGroupIndex, 0, {"field_name": "buttongroup"}); 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                }
                                    }
                        />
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
                            <div className="text-center ">
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouplabel">Field Label</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="buttongrouplabel" 
                                        name="buttongrouplabel"
                                        placeholder="Field Label"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLabel"] } 
                                        onChange={(event) =>    { 
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLabel"] = event.target.value;
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongroupname">Field Name</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="buttongroupname" 
                                        name="buttongroupname"
                                        placeholder="Field Name"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"] } 
                                        onClick = {(event) => {
                                            console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"]);
                                            if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"] === undefined) {
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLabel"].toLowerCase().replace(/ /g,"_");
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                        }}
                                        onChange={(event) =>    {
                                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupName"] = event.target.value; 
                                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                                    console.log("Display Components", this.context.displayComponents); 
                                                                }
                                                }
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto" for="buttongrouprequired">Mandatory</label>
                                    <input 
                                        className="mt-1 ml-2"
                                        type="checkbox" 
                                        id="buttongrouprequired" 
                                        name="buttongrouprequired"
                                        checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupRequired"] } 
                                        onClick={(event)=>  { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupRequired"] = event.target.checked; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                } 
                                    />
                                    <br></br>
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
                                    <label for="buttongroupinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                    <textarea 
                                        className="form-control col-md-8" 
                                        id="buttongroupinstructions" 
                                        name="buttongroupinstructions" 
                                        rows="4" 
                                        cols="25"
                                        value = { this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupInstructions"] } 
                                        onChange={(event)=>  { 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupInstructions"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents); 
                                                            }
                                                } 
                                    />
                                    <br></br>
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Choices</label>
                                    <textarea 
                                        className="form-control col-md-8"
                                        id="buttongroupTextarea" 
                                        rows="3"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupChoices"] } 
                                        placeholder="Enter each choice on a new line."
                                        onChange={(event)=>{ 
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupChoices"] = event.target.value;
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                    />                           
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Allow Null?</label> 
                                    <div className="col-md-8 mx-auto my-auto">
                                        <label className="switch">
                                            <input 
                                                type="checkbox"
                                                checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupAllowNull"] } 
                                                onClick={(event)=>  {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupAllowNull"] = event.target.checked; 
                                                                        if(event.target.checked){
                                                                            this.setState({allowNullButtonGroup: "Yes"});  
                                                                        } 
                                                                        else {
                                                                            this.setState({allowNullButtonGroup: "No"}); 
                                                                        } 
                                                                    }
                                                        }
                                            />
                                            <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "Yes") ? "left" : "right",paddingLeft: (this.state.allowNullButtonGroup == "Yes") ? "4px" : "0px",paddingRight: (this.state.allowNullButtonGroup == "No") ? "4px" : "0px"}}>{this.state.allowNullButtonGroup}</span> 
                                        </label>
                                    </div>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Default Value</label>
                                    <input 
                                        className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                        type="text" 
                                        id="defaultvalue"
                                        value={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupDefaultValue"] } 
                                        onChange={(event) => {
                                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupDefaultValue"] = event.target.value; 
                                                                this.context.setDisplayComponents(this.context.displayComponents);
                                                                console.log("Display Components", this.context.displayComponents);
                                                            }
                                                }
                                />                                   
                                </div>
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Layout</label><br></br>                                    
                                        <input
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="horizontalbuttongroup"  
                                            value="horizontalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                        <input 
                                            type="radio"
                                            className="mt-1 ml-2" 
                                            id="verticalbuttongroup" 
                                            value="verticalbuttongroup" 
                                            checked={ this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"] } 
                                            onClick={(event)=>  { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupLayout"] =  [   
                                                                            {"vertical": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupVertical"]},
                                                                            {"horizontal": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupHorizontal"]},
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }
                                                                } }                                                   
                                        />
                                        <label for="verticalbuttongroup">Vertical</label>
                                </div> 
                                <div className="form-group col-md-12 d-flex pl-0">
                                    <label className="col-md-4 text-left ml-3 my-auto">Return Value</label><br></br>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="valuebuttongroup"  
                                            value="valuebuttongroup" 
                                            checked={ 
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                                             this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] = 
                                             this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"][0]['return_value']
                                            : true)
                                            : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) {
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] = false; 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    } 
                                                                }
                                                    } 
                                        />
                                        <label for="valuebuttongroup">Value</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="idbuttongroup"  
                                            value="idbuttongroup" 
                                            checked={ 
                                            (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] == undefined) 
                                            ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                                             this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] = 
                                             this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"][1]['return_label']
                                            : true)
                                            : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] = event.target.checked;  
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents); 
                                                                    } 
                                                                }
                                                    }
                                        />
                                        <label for="idbuttongroup">Label</label>
                                        <input 
                                            type="radio" 
                                            className="mt-1 ml-2"
                                            id="botharraybuttongroup"  
                                            value="botharraybuttongroup"  
                                            checked={ 
                                                (this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] == undefined) 
                                                ? ((this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] != undefined) ?
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] = 
                     this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"][2]['return_both']
                     : true)
                     : this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"]
                                            } 
                                            onClick={(event) => { 
                                                                    if(event.target.checked) { 
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"] = false;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"] = false;  
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"] = event.target.checked;
                                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnFormat"] =  [   
                                                                            {"return_value": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnValue"]},
                                                                            {"return_label": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnLabel"]},
                                                                            {"return_both": this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterButtonGroupIndex]["buttonGroupReturnBoth"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                    }                                                          
                                                                }
                                                    }
                                        />
                                        <label for="botharraybuttongroup">Both (Array)</label>
                                </div> 
                            </div>         
                        </div>
                    </div>
                :""}
            </div>
            : "" 
        );
    }
}