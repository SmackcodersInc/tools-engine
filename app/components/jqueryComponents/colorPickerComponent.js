import React, { Component } from 'react';
import { AppContext } from '../../context.js'   ;
import axios from 'axios';

export default class ColorPickerComponent extends Component {
        static contextType = AppContext;
        constructor(props) {
            super(props);
            this.state = {
                showColorPickerComponentFields: false,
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

        async deleteSubGroupCustomFields(deletedFieldIndex, fieldName, groupIndex) {
            console.log("Inside Delete Color Picker")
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
            (this.context.displayComponents[this.props.colorPickerIndex] !== undefined)  ?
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
                    <b><label className="nopadding" for="colorpicker"><i className="fa fa-paint-brush float-left ml-3 mr-3" aria-hidden="true"></i>Color Picker: {(this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"] !== undefined) ? this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"] : ""}</label></b><br></br>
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
                                                this.deleteCustomFields(this.context.displayComponents[this.props.colorPickerIndex].field_index, this.context.displayComponents[this.props.colorPickerIndex].colorPickerName);
                                                this.context.displayComponents.splice(this.props.colorPickerIndex, 1); 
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
                                            (this.state.showColorPickerComponentFields) ? 
                                                this.setState({showColorPickerComponentFields: false}) : 
                                                this.setState({showColorPickerComponentFields: true})
                                        }
                                } 
                    ></i> */}
                    {(this.context.displayComponents[this.props.colorPickerIndex].flagclone === false)  ?
                    <i className="fa fa-clone float-right px-2"
                        style={{cursor: "pointer"}} 
                        onClick={(event) => {
                                                var setlabelname = false;
                                                var alterlabel;
                                                var labeltext = this.context.displayComponents[this.props.colorPickerIndex].colorPickerLabel;
                                                if(this.context.displayComponents[this.props.colorPickerIndex].colorPickertLabel !== undefined){
                                                    if(this.context.displayComponents[this.props.colorPickerIndex].colorPickerLabel.indexOf('copy') != -1){
                                                        setlabelname = true;
                                                        alterlabel = labeltext.replace(labeltext.slice(labeltext.indexOf('copy'),labeltext.length),'');
                                                    }
                                                    else{
                                                        setlabelname = false;
                                                    }
                                                }
                                                this.context.displayComponents.splice(this.props.colorPickerIndex + 1, 0, {"field_name": "colorpicker",
                                                "field_index" : `colorpicker${this.props.colorPickerIndex+1}-${this.makeid(5)}`,
                                                "cloneIndex" : this.context.displayComponents[this.props.colorPickerIndex].cloneIndex + 1 ,
                                                "flagclone" : true,
                                                "colorPickerLabel" : setlabelname ? 
                                                    alterlabel + 'copy' + this.context.displayComponents[this.props.colorPickerIndex].cloneIndex
                                                : this.context.displayComponents[this.props.colorPickerIndex].colorPickerLabel+'copy'+ this.context.displayComponents[this.props.colorPickerIndex].cloneIndex,
                                                "colorPickerName" : this.context.displayComponents[this.props.colorPickerIndex].colorPickerName,
                                                "colorPickerInstructions": this.context.displayComponents[this.props.colorPickerIndex].colorPickerInstructions,
                                                "colorPickerRequired" : this.context.displayComponents[this.props.colorPickerIndex].colorPickerRequired,
                                                "colorPickerDefaultValue" : this.context.displayComponents[this.props.colorPickerIndex].colorPickerDefaultValue
                                            }); 
                                            this.context.displayComponents[this.props.colorPickerIndex].cloneIndex++ ;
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
                    className="form-control" 
                    type="text" 
                    id="colorpicker" 
                    name="colorpicker" 
                    style={{display: (this.state.showColorPickerComponentFields) ? "none" : "block"}} 
                />
                {(this.state.showColorPickerComponentFields) ? */}
                {(this.state.showSmartView) ?
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickerlabel" 
                                name="colorpickerlabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickername" 
                                name="colorpickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"]);
                                    if(this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"] === "" || this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"] === undefined) {
                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"] = this.context.displayComponents[this.props.colorPickerIndex]["colorPickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerrequired">Mandatory</label>
                            <input 
                                className="form-control mt-1" 
                                type="checkbox" 
                                id="colorpickerrequired" 
                                name="colorpickerrequired" 
                                checked={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.colorPickerIndex]["colorPickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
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
                                <label for="colorpickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="colorpickerinstructions" 
                                    name="colorpickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerdefaultvalue">Default value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="colorpickerdefaultvalue" 
                                    name="colorpickerdefaultvalue"
                                    placeholder='#FFFFFF' 
                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerDefaultValue"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents);
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            {/* <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerconditional">Conditional Logic</label><br></br>
                                <div className="col-md-8 mx-auto my-auto">
                                    <label className="switch" for="colorpickerconditional">
                                    <input 
                                        type="checkbox" 
                                        id="colorpickerconditional" 
                                        name="colorpickerconditional" 
                                        value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerConditional"]}
                                        onClick={(event)=>{
                                                            this.context.displayComponents[this.props.colorPickerIndex]["colorPickerConditional"] = event.target.checked; 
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
                                <label className="col-md-4 text-left ml-3 my-auto">Wrapper Attributes</label><br></br>
                                    <div className="col-md-8 d-flex">
                                        <div className="ml-2">
                                            <label className="border mb-0">width</label>
                                                <input 
                                                    className="form-control" 
                                                    type="number" 
                                                    id="colorpickerwrapperattributeswidth" 
                                                    name="colorpickerwrapperattributeswidth" 
                                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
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
                                                    id="colorpickerwrapperattributesclass" 
                                    <div className="form-group col-md-12 d-flex pl-0">
                                <label for="colorpickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control text-center" 
                                    id="colorpickerinstructions" 
                                    name="colorpickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>                         name="colorpickerwrapperattributesclass" 
                                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"] = event.target.value; 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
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
                                                    id="colorpickerwrapperattributesid" 
                                                    name="colorpickerwrapperattributesid" 
                                                    value={this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                    onChange={(event)=>{ 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"] =event.target.value; 
                                                                        this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributes"] =  [   
                                                                            {"width": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesWidth"]},
                                                                            {"class": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesClass"]},
                                                                            {"id": this.context.displayComponents[this.props.colorPickerIndex]["colorPickerWrapperAttributesId"]}
                                                                        ]
                                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                                        console.log("Display Components", this.context.displayComponents);
                                                                    }
                                                            }
                                                >
                                                </input>
                                        </div>
                                    </div>
                            </div> */}
                            {/* <button 
                                type="button" 
                                className="btn btn-light btn-sm border float-right text-center" 
                                style={{backgroundColor: "#00a699",color: "white"}}
                                onClick={(event)=>{ 
                                                    this.setState({ showCloseField: false}); 
                                                    (this.state.showColorPickerComponentFields) ? 
                                                        this.setState({showColorPickerComponentFields: false}) : 
                                                        this.setState({showColorPickerComponentFields: true}); 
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
                    <label className="nopadding" for="colorpicker"><i className="fa fa-paint-brush float-left ml-3 mr-3" aria-hidden="true"></i>Color Picker: {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerLabel"] !== undefined) ? this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerLabel"] : ""}</label><br></br>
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
                                                this.deleteSubGroupCustomFields(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].field_index, this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerName, this.props.groupFieldIndex);
                                                this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupColorPickerIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].flagclone === false)  ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                            var setlabelname = false;
                            var alterlabel;
                            var labelcolorpicker = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerLabel;
                            if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerLabel !== undefined){
                                if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerLabel.indexOf('copy') != -1){
                                    setlabelname = true;
                                    alterlabel = labelcolorpicker.replace(labelcolorpicker.slice(labelcolorpicker.indexOf('copy'),labelcolorpicker.length),'');
                                }
                                else{
                                    setlabelname = false;
                                }
                            }
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"].splice(this.props.groupColorPickerIndex + 1, 0, {"field_name": "colorpicker",
                                            "field_index" : `colorpicker${this.props.ColorPickerIndex+1}-${this.makeid(5)}`,
                                            "cloneIndex" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].cloneIndex + 1 ,
                                            "flagclone" : true,
                                            "colorPickerLabel" : setlabelname ? 
                                                alterlabel + 'copy' + this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].cloneIndex
                                            : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerLabel+'copy'+
                                             this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].cloneIndex,
                                            "colorPickerName" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerName,
                                            "colorPickerInstructions": this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerInstructions,
                                            "colorPickerRequired" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerRequired,
                                            "colorPickerDefaultValue" : this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].colorPickerDefaultValue});
                                            this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex].cloneIndex++ ;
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
                <div className="container bg-light justify-content-md-center mt-2 pt-3">
                    <div className="text-center">
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickerlabel" 
                                name="colorpickerlabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickername" 
                                name="colorpickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"]);
                                    if(this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"] === "" || this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"] === undefined) {
                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"] = this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="colorpickerrequired" 
                                name="colorpickerrequired" 
                                checked={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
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
                                <label for="colorpickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="colorpickerinstructions" 
                                    name="colorpickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerdefaultvalue">Default value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="colorpickerdefaultvalue" 
                                    name="colorpickerdefaultvalue"
                                    placeholder='#FFFFFF' 
                                    value={this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.groupFieldIndex]["groupSubGroups"][this.props.groupColorPickerIndex]["colorPickerDefaultValue"] = event.target.value; 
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
                    <label className="nopadding" for="colorpicker"><i className="fa fa-paint-brush float-left ml-3 mr-3" aria-hidden="true"></i>Color Picker: {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerLabel"] !== undefined) ? this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerLabel"] : ""}</label><br></br>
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
                                                this.deleteSubRepeaterCustomFields(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex].field_index, this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex].colorPickerName, this.props.repeaterFieldIndex);
                                                this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterColorPickerIndex, 1); 
                                                this.context.setDisplayComponents(this.context.displayComponents);
                                            }
                                }
                    ></i>
                    {(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["flagclone"] === false)
                    ?
                    <i className="fa fa-clone px-2" 
                        style={{cursor: "pointer"}}
                        onClick={(event) => {
                                            this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"].splice(this.props.repeaterColorPickerIndex, 0, {"field_name": "colorpicker"}); 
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
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerlabel">Field Label</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickerlabel" 
                                name="colorpickerlabel" 
                                placeholder="Field Label"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerLabel"]}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerLabel"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickername">Field Name</label>
                            <input 
                                className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                type="text" 
                                id="colorpickername" 
                                name="colorpickername" 
                                placeholder="Field Name"
                                value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"]}
                                onClick = {(event) => {
                                    console.log("Text Name", this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"]);
                                    if(this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"] === "" || this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"] === undefined) {
                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"] = this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerLabel"].toLowerCase().replace(/ /g,"_");
                                        this.context.setDisplayComponents(this.context.displayComponents);
                                    }
                                }}
                                onChange={(event) => {
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerName"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                        }
                            /><br></br>
                        </div>
                        <div className="form-group col-md-12 d-flex pl-0">
                            <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerrequired">Mandatory</label>
                            <input 
                                className="form-control" 
                                type="checkbox" 
                                id="colorpickerrequired" 
                                name="colorpickerrequired" 
                                checked={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerRequired"]}
                                onClick={(event)=>{ 
                                                    this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerRequired"] = event.target.checked; 
                                                    this.context.setDisplayComponents(this.context.displayComponents);
                                                    console.log("Display Components", this.context.displayComponents);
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
                                <label for="colorpickerinstructions" className="col-md-4 text-left ml-3 my-auto">Instructions</label>
                                <textarea 
                                    className="form-control col-md-8" 
                                    id="colorpickerinstructions" 
                                    name="colorpickerinstructions" rows="4" cols="25"
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerInstructions"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerInstructions"] = event.target.value; 
                                                        this.context.setDisplayComponents(this.context.displayComponents);
                                                        console.log("Display Components", this.context.displayComponents); 
                                                    }
                                            } 
                                /><br></br>
                            </div>
                            <div className="form-group col-md-12 d-flex pl-0">
                                <label className="col-md-4 text-left ml-3 my-auto" for="colorpickerdefaultvalue">Default value</label>
                                <input 
                                    className="form-control col-md-8 border-top-0 border-left-0 border-right-0"
                                    type="text" 
                                    id="colorpickerdefaultvalue" 
                                    name="colorpickerdefaultvalue"
                                    placeholder='#FFFFFF' 
                                    value={this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerDefaultValue"]}
                                    onChange={(event)=>{ 
                                                        this.context.displayComponents[this.props.repeaterFieldIndex]["repeaterSubFields"][this.props.repeaterColorPickerIndex]["colorPickerDefaultValue"] = event.target.value; 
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
