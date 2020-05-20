import React, { Component, useContext, useEffect } from 'react';
import { AppContext } from '../context.js';
import AddFieldComponent from './addFieldComponent.js'
import axios from 'axios';


export default class Index extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            displayFieldGroupStatus: false
        }
        this.styles = {
            headerWrapper: {
                borderBottomColor: 'red',
                borderBottomWidth: 2,
                marginBottom: 30,
            },
            header: {
                fontSize: 36,
                alignSelf: 'auto',
                color: 'red',
            
            },
        };        
    }

    componentDidMount() {
        var ref = window.location.href;        
        var page = this.parseQueryString("?", ref);
        console.log("Reference", page);
        if((page.post !== "") && (page.action === "edit")) {
            this.sendPostIdAction(page.post, page.action);
        }
        // console.log('test', document.getElementById('publish'));
        // console.log("Data Sent To Bacck End", this.context.fieldLabelArray);
        // console.log("Data Sent To Back End", this.context.fieldNameArray);
        // document.getElementById('publish').onclick = this.onPublish;
    }

    parseQueryString(splitOne, query) {
        var keys = query.split(splitOne);
        var vars = keys[1].split("&");
        var query_string = {};
        for (var i = 0; i < vars.length; i++) {
          var pair = vars[i].split("=");
          var key = decodeURIComponent(pair[0]);
          var value = decodeURIComponent(pair[1]);
          // If first entry with this name
          if (typeof query_string[key] === "undefined") {
            query_string[key] = decodeURIComponent(value);
            // If second entry with this name
          } else if (typeof query_string[key] === "string") {
            var arr = [query_string[key], decodeURIComponent(value)];
            query_string[key] = arr;
            // If third or later entry with this name
          } else {
            query_string[key].push(decodeURIComponent(value));
          }
        }
        return query_string;
    }

    async sendPostIdAction(post, action) {
        console.log("Post ID", post);
        console.log("Action", action);
        var formData = new FormData();
        formData.set('action', 'sendIdAction');
        formData.set('post_id', post);
        formData.set('action_type', action);
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Ajax Response", response.data);
                for(var i=0; i<response.data.fields.length; i++) {
                    if(response.data.fields[i].type === "Text") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueArray(this.context.defaultValueArray);
                        this.context.placeHolderTextArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextArray(this.context.placeHolderTextArray);
                        this.context.prependArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependArray(this.context.prependArray);
                        this.context.appendArray[i] = response.data.fields[i].append;
                        this.context.setAppendArray(this.context.appendArray);
                        this.context.characterLimitArray[i] = response.data.fields[i].maxlength;
                        this.context.setCharacterLimitArray(this.context.characterLimitArray);
                        this.context.conditionalLogicArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicArray(this.context.conditionalLogicArray);                        
                        // this.context.wrapperAttributesArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true});
                    }
                    if(response.data.fields[i].type === "Text Area") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueTextAreaArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueTextAreaArray(this.context.defaultValueTextAreaArray);
                        this.context.placeHolderTextTextAreaArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextTextAreaArray(this.context.placeHolderTextTextAreaArray);
                        this.context.characterLimitTextAreaArray[i] = response.data.fields[i].character_limit;
                        this.context.setCharacterLimitTextAreaArray(this.context.characterLimitTextAreaArray);
                        this.context.rowsTextAreaArray[i] = response.data.fields[i].rows;
                        this.context.setRowsTextAreaArray(this.context.rowsTextAreaArray); 
                        var newLines = {"label": response.data.fields[i].newlines, "value": response.data.fields[i].newlines};
                        this.context.newLinesTextAreaArray[i] = newLines;
                        this.context.setNewLinesTextAreaArray(this.context.newLinesTextAreaArray);
                        this.context.conditionalLogicTextAreaArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray); 
                        // this.context.wrapperAttributesTextAreaArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Number") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueNumberArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueNumberArray(this.context.defaultValueNumberArray);
                        this.context.placeHolderTextNumberArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextNumberArray(this.context.placeHolderTextNumberArray); 
                        this.context.prependNumberArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependNumberArray(this.context.prependNumberArray);
                        this.context.appendNumberArray[i] = response.data.fields[i].append;
                        this.context.setAppendNumberArray(this.context.appendNumberArray);
                        this.context.minimumValueNumberArray[i] = response.data.fields[i].minimum_value;
                        this.context.setMinimumValueNumberArray(this.context.minimumValueNumberArray);
                        this.context.maximumValueNumberArray[i] = response.data.fields[i].maximum_value;
                        this.context.setMaximumValueNumberArray(this.context.maximumValueNumberArray);
                        this.context.stepSizeNumberArray[i] = response.data.fields[i].step_size;
                        this.context.setStepSizeNumberArray(this.context.stepSizeNumberArray);
                        this.context.conditionalLogicNumberArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray);
                        // this.context.wrapperAttributesNumberArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Range") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueRangeArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueRangeArray(this.context.defaultValueRangeArray);
                        this.context.minimumValueRangeArray[i] = response.data.fields[i].minimum_value;
                        this.context.setMinimumValueRangeArray(this.context.minimumValueRangeArray);
                        this.context.maximumValueRangeArray[i] = response.data.fields[i].maximum_value;
                        this.context.setMaximumValueRangeArray(this.context.maximumValueRangeArray);
                        this.context.stepSizeRangeArray[i] = response.data.fields[i].step_size;
                        this.context.setStepSizeRangeArray(this.context.stepSizeRangeArray);
                        this.context.prependRangeArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependRangeArray(this.context.prependRangeArray);
                        this.context.appendRangeArray[i] = response.data.fields[i].append;
                        this.context.setAppendRangeArray(this.context.appendRangeArray);
                        this.context.conditionalLogicRangeArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray);
                        // this.context.wrapperAttributesRangeArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Email") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueEmailArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueEmailArray(this.context.defaultValueEmailArray);
                        this.context.placeHolderTextEmailArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextEmailArray(this.context.placeHolderTextEmailArray);
                        this.context.prependEmailArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependEmailArray(this.context.prependEmailArray);
                        this.context.appendEmailArray[i] = response.data.fields[i].append;
                        this.context.setAppendEmailArray(this.context.appendEmailArray);
                        this.context.conditionalLogicEmailArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray);
                        // this.context.wrapperAttributesEmailArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Url") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.defaultValueUrlArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueUrlArray(this.context.defaultValueUrlArray);
                        this.context.placeHolderTextUrlArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextUrlArray(this.context.placeHolderTextUrlArray);
                        this.context.conditionalLogicUrlArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray);
                        // this.context.wrapperAttributesUrlArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Password") {
                        this.context.fieldLabelArray[i] = response.data.fields[i].label;
                        this.context.setFieldLabelArray(this.context.fieldLabelArray);
                        this.context.fieldNameArray[i] = response.data.fields[i].name;
                        this.context.setFieldNameArray(this.context.fieldNameArray);
                        var fieldType = {"label": response.data.fields[i].type, "value": response.data.fields[i].type};
                        this.context.fieldTypeArray[i] = fieldType;
                        this.context.setFieldTypeArray(this.context.fieldTypeArray);
                        this.context.instructionsArray[i] = response.data.fields[i].instructions
                        this.context.setInstructionsArray(this.context.instructionsArray);
                        this.context.requiredArray[i] = response.data.fields[i].required;
                        this.context.setRequiredArray(this.context.requiredArray);
                        this.context.placeHolderTextPasswordArray[i] = response.data.fields[i].placeholder;
                        this.context.setPlaceHolderTextPasswordArray(this.context.placeHolderTextPasswordArray);
                        this.context.prependPasswordArray[i] = response.data.fields[i].prepend;
                        this.context.setPrependPasswordArray(this.context.prependPasswordArray);
                        this.context.appendPasswordArray[i] = response.data.fields[i].append;
                        this.context.setAppendPasswordArray(this.context.appendPasswordArray);
                        this.context.conditionalLogicPasswordArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray);
                        // this.context.wrapperAttributesPasswordArray[i] = response.data.fields.wrapper;
                        // this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.editFieldGroupName = response.data.post_title[i].post_title;
                        this.context.setEditFieldGroupName(this.context.editFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                }
            }
        }
        catch (e) {
            console.log(e)
        }           
    }

    onPublish() {
        // window.alert("Clicked Publish");
        // console.log('publish clicked');
        console.log("Data Sent To Bacck End", this.context.fieldLabelArray);
        console.log("Data Sent To Back End", this.context.fieldNameArray);
    }
    
    
    render() {
        return(
            <>
            <div className="container">
                    {(!this.context.fieldGroupNameStatus) ? 
                    <>
                    <h1>Add New Field Group</h1>
                    <div id="fieldgrouptitle">
                        <input className="form-control" type="text" id="textnewfieldgroup" placeholder="Add title" onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                    </div>
                    </> : 
                    <>
                    <div>
                        <p style={{display: (this.state.displayFieldGroupStatus) ? "none" : "block"}}>Field Group Published <i class="fa fa-times-circle-o" aria-hidden="true" onClick={(event)=>{ this.setState({displayFieldGroupStatus: true}); }}></i> </p>
                    </div>
                    <div className="d-flex">
                    <h1>Edit Field Group</h1>
                    <button type="button" className="btn btn-outline-primary btn-sm" onClick={(event) => {this.context.fieldGroupNameStatus = false; this.context.this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus); }}>Add New</button>
                    </div>
                    <div id="fieldgrouptitle">
                        <input className="form-control" type="text" id="texteditfieldgroup" value={this.context.editFieldGroupName} onChange={(event)=>{this.context.editFieldGroupName = event.target.value; this.context.setEditFieldGroupName(this.context.editFieldGroupName); }}></input>
                    </div> 
                    </> }
                    <h1>Fields</h1>
                    <div className="">
                    <table className="border">
                    <tr style={this.styles.headerWrapper} >
                        <th style={{width: "5%"}}>Order</th>
                        <th style={{width: "5%"}}>Label</th>
                        <th style={{width: "5%"}}>Name</th>
                        <th style={{width: "5%"}}>Type</th>
                    </tr>
                    </table>
                    </div>
                    {(!this.state.showFieldDetails) ?
                    <div>
                        <table className="border">                        
                            <tr>
                                <td style={{width:"5%"}}>No fields. Click the + Add Field button to create your first field.</td>
                            </tr>
                            <tr>
                                <button type="button" className="btn btn-primary btn-sm float-right" onClick={(event)=>{this.setState({showFieldDetails: true}); this.context.addedFieldsComponentArray.push(0); this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray)}}>Add Field</button>
                            </tr>
                        </table>
                    </div>
                    : <AddFieldComponent/> 
                    }             
            </div>
            </>

        )
    }
}
