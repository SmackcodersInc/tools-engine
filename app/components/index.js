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
        document.getElementById("postbox-container-1").style.display = "none";
        document.getElementById("postbox-container-2").style.width = "135%";
        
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
                this.context.setUrl(response.data.url);
                for(var i=0; i<response.data.fields.length; i++) {
                    if(response.data.fields[i].type === "Text") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];                         
                        this.context.wrapperAttributesArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true});
                    }
                    if(response.data.fields[i].type === "Text Area") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]]; 
                        this.context.wrapperAttributesTextAreaArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Number") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesNumberArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Range") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesRangeArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Email") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesEmailArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Url") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesUrlArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Password") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesPasswordArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Image") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        this.context.imageArrayImageArray[i] = response.data.fields[i].return_format[0].imageArray;
                        this.context.setImageArrayImageArray(this.context.imageArrayImageArray);
                        this.context.imageUrlImageArray[i] = response.data.fields[i].return_format[1].imageUrl;
                        this.context.setImageUrlImageArray(this.context.imageUrlImageArray);
                        this.context.imageIdImageArray[i] = response.data.fields[i].return_format[2].imageId;
                        this.context.setImageIdImageArray(this.context.imageIdImageArray);
                        this.context.previewSizeImageArray[i] = response.data.fields[i].preview_size;
                        this.context.allImageArray[i] = response.data.fields[i].library[0].all;
                        this.context.setAllImageArray(this.context.allImageArray);
                        this.context.uploadedToPostImageArray[i] = response.data.fields[i].library[1].uploadedToPost;
                        this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray);
                        this.context.minimumImageArray[i][0].width = response.data.fields[i].minimum[0].width;
                        this.context.minimumImageArray[i][1].height = response.data.fields[i].minimum[1].height;
                        this.context.minimumImageArray[i][2].filesize = response.data.fields[i].minimum[2].filesize;
                        this.context.setMinimumImageArray(this.context.minimumImageArray);
                        this.context.maximumImageArray[i][0].width = response.data.fields[i].maximum[0].width;
                        this.context.maximumImageArray[i][1].height = response.data.fields[i].maximum[1].height;
                        this.context.maximumImageArray[i][2].filesize = response.data.fields[i].maximum[2].filesize;
                        this.context.setMaximumImageArray(this.context.maximumImageArray);
                        this.context.allowedFileTypesImageArray[i] = response.data.fields[i].allowed_file_types;
                        this.context.setAllowedFileTypesImageArray(this.context.allowedFileTypesImageArray);
                        this.context.conditionalLogicImageArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesImageArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "File") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        this.context.fileArrayFileArray[i] = response.data.fields[i].return_value[0].fileArray;
                        this.context.setFileArrayFileArray(this.context.fileArrayFileArray);
                        this.context.fileUrlFileArray[i] = response.data.fields[i].return_value[1].fileUrl;
                        this.context.setFileUrlFileArray(this.context.fileUrlFileArray);
                        this.context.fileIdFileArray[i] = response.data.fields[i].return_value[2].fileId;
                        this.context.setFileIdFileArray(this.context.fileIdFileArray);
                        this.context.allFileArray[i] = response.data.fields[i].library[0].all;
                        this.context.setAllFileArray(this.context.allFileArray);
                        this.context.uploadedToPostFileArray[i] = response.data.fields[i].library[1].uploadedToPost;
                        this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray);
                        this.context.minimumFileArray[i] = response.data.fields[i].minimum;
                        this.context.setMinimumFileArray(this.context.minimumFileArray);
                        this.context.maximumFileArray[i] = response.data.fields[i].maximum;
                        this.context.setMaximumFileArray(this.context.maximumFileArray);
                        this.context.allowedFileTypesFileArray[i] = response.data.fields[i].allowed_file_types;
                        this.context.setAllowedFileTypesFileArray(this.context.allowedFileTypesFileArray);
                        this.context.conditionalLogicFileArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesFileArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesFileArray(this.context.wrapperAttributesFileArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.adddFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "Wysiwyg Editor") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        this.context.defaultValueWysiwygArray[i] = response.data.fields[i].default_value;
                        this.context.setDefaultValueWysiwygArray(this.context.defaultValueWysiwygArray);
                        var tabs = {"label": response.data.fields[i].tabs, "value": response.data.fields[i].tabs}
                        this.context.tabsWysiwygArray[i] = tabs;
                        this.context.setTabsWysiwygArray(this.context.tabsWysiwygArray);
                        var toolBar = {"label": response.data.fields[i].toolbar, "value": response.data.fields[i].toolbar}
                        this.context.toolBarWysiwygArray[i] = toolBar;
                        this.context.setToolBarWysiwygArray(this.context.toolBarWysiwygArray);
                        this.context.showMediaUploadButtonsWysiwygArray[i] = response.data.fields[i].show_media_upload_buttons;
                        this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray);
                        this.context.delayInitializationWysiwygArray[i] = response.data.fields[i].delay_intialization;
                        this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray);
                        this.context.conditionalLogicWysiwygArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesWysiwygArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
                        this.context.fieldGroupNameStatus = true;
                        this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                        this.setState({displayFieldGroupStatus: true});
                        this.setState({showFieldDetails: true}); 
                    }
                    if(response.data.fields[i].type === "oEmbed") {
                        this.context.fieldIdArray[i] = response.data.fields[i].ID;
                        this.context.setFieldIdArray(this.context.fieldIdArray);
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
                        var embedSize = [response.data.fields[i].embed_size[0], response.data.fields[i].embed_size[1]];
                        this.context.embedSizeOembedArray[i] = embedSize;
                        this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray);
                        this.context.conditionalLogicOembedArray[i] = response.data.fields[i].conditional_logic;
                        this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);
                        var wrapperAttributes = [response.data.fields[i].wrapper[0], response.data.fields[i].wrapper[1], response.data.fields[i].wrapper[2]];
                        this.context.wrapperAttributesOembedArray[i] = wrapperAttributes;
                        this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray);
                        this.context.addedFieldsComponentArray.push(i);
                        this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
                        this.context.addFieldGroupName = response.data.post_title[0].post_title;
                        this.context.setAddNewFieldGroupName(this.context.addFieldGroupName);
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
                        <input className="form-control" type="text" id="texteditfieldgroup" value={this.context.addNewFieldGroupName} onChange={(event)=>{this.context.addNewFieldGroupName = event.target.value; this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName); }}></input>
                    </div> 
                    </> }
                    <h1>Fields</h1>
                    
                    <table className="border">
                    <tr style={this.styles.headerWrapper} >
                        <th style={{width: "34%"}}>Order</th>
                        <th style={{width: "34%"}}>Label</th>
                        <th style={{width: "34%"}}>Name</th>
                        <th style={{width: "34%"}}>Type</th>
                    </tr>
                    </table>
                    
                    {(!this.state.showFieldDetails) ?
                    
                        <table className="border">                        
                            <tr>
                                <td style={{width:"3%"}}>No fields. Click the + Add Field button to create your first field.</td>
                            </tr>
                            <tr>
                                <button className="form-control" type="button" className="smack-btn smack-btn-primary btn-sm float-right" onClick={(event)=>{this.setState({showFieldDetails: true}); this.context.addedFieldsComponentArray.push(0); this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray)}}>Add Field</button>
                            </tr>
                        </table>
                   
                    : <AddFieldComponent/> 
                    }             
            </div>
            </>

        )
    }
}
