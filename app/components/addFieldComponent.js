import React, { Component } from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import Index from './index.js';
import axios from 'axios';

export default class AddFieldComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            closedFieldComponents: [],
            fieldLabel: "(no label)",
            fieldName: "",
            fieldType: "",
            toggleDisplay: "no",
            showMediaUploadButtons: "no",
            delayInitialization: "no",
            conditionalLogic: "no",
            allowNull: "no",
            toggle: "no",
            stylisedUI: "no",
            allowCustom: "no",
            allowNullRadioButton: "no",
            allowNullButtonGroup: "no",
            allowNullPostObject: "no",
            selectMultipleValues: "no",
            allowArchivesUrls: "no",
            createTermsRelation: "no",
            saveTermsRelation: "no",
            loadTermsRelation: "no",
            userSelectMultipleValues: "no",
            escapeHtml: "no",
            openAccordion: "no",
            multiExpandAccordion: "no",
            endPointAccordion: "no",
            endPointTab:"no",
            selectedOption: "Text",
            dateMonthYearFormat: "d/m/y",
            timeFormat: "g:i a",
            checkedCustomDateMonthYearFormat: false,
            checkedCustomTimeFormat: false,
            timePickerDateMonthYearFormat: "d/m/y g:i a",
            value: {label: "Text", value: "Text"},
            newLinevalue: {label: "Automatically add <br>", value: "Automatically add <br>"},
            imagePreviewSize: { label: "Medium (300 x 300)", value: "Medium (300 x 300)" },
            tabs: { label: "Visual & Text", value:"Visual & Text" },
            toolBar: { label: "Full", value: "Full"},
            returnFormat:{ label: "Value", value: "Value" },
            relationTaxonomy: { label: "Category", value: "Category" },
            relationAppearance: { label: "Checkbox", value: "Checkbox" },
            datePickerWeek: { label: "Monday", value: "Monday"},
            selectedLayoutNewLine: { label: "Automatically add paragraphs", value: "Automatically add paragraphs" },
            selectedPlacement: { label: "Top aligned", value: "Top aligned" },
            
        }
        this.optionsFieldType = [
            {
              label: "Basic",
              options: [
                { label: "Text", value: "Text" },
                { label: "Text Area", value: "Text Area" },
                { label: "Number", value: "Number" },
                { label: "Range", value: "Range" },
                { label: "Email", value: "Email" },
                { label: "Url", value: "Url" },
                { label: "Password", value: "Password" },
              ]
            },
            {
                label: "Content",
                options: [                
                  { label: "Image", value: "Image" },
                  { label: "Gallery", value: "Gallery" },
                  { label: "File", value: "File" },
                  { label: "Wysiwyg Editor", value: "Wysiwyg Editor" },
                  { label: "oEmbed", value: "oEmbed" }
                
                ]
            },
            {
                label: "Choice",
                options: [                
                  { label: "Select", value: "Select" },
                  { label: "Checkbox", value: "Checkbox" },
                  { label: "Radio Button", value: "Radio Button" },
                  { label: "Button Group", value: "Button Group"},
                  { label: "True/False", value: "True/False" }
                
                ]
            }, 
            {
                label: "Relational",
                options: [                
                  { label: "Link", value: "Link" },
                  { label: "Post Object", value: "Post Object" },
                  { label: "Page Link", value: "Page Link" },
                  { label: "Relationship", value: "Relationship" },
                  { label: "Taxonomy", value: "Taxonomy" },
                  { label: "User", value: "User" }
                
                ]
            },
            {
                label: "JQuery",
                options: [                
                  { label: "Google Map", value: "Google Map" },
                  { label: "Date Picker", value: "Date Picker" },
                  { label: "Date Time Picker", value: "Date Time Picker" },
                  { label: "Time Picker", value: "Time Picker" },
                  { label: "Color Picker", value: "Color Picker" }               
                ]
            }, 
            {
                label: "Layout",
                options: [                
                  { label: "Message", value: "Message" },
                  { label: "Accordion", value: "Accordion" },
                  { label: "Tab", value: "Tab" },
                  { label: "Group", value: "Group" },
                ]
            },                                  
        ];
        this.optionsNewLine = [
            {
                options: [                
                    { label: "Automatically add paragraphs", value: "Automatically add paragraphs" },
                    { label: "Automatically add <br>", value: "Automatically add <br>" },
                    { label: "No Formatting", value: "No Formatting" },
                ]
            },
        ];
        this.optionsImagePreviewSize = [
            {
                options: [  
                    { label: "Thumbnail (150 x 150)", value: "Thumbnail (150 x 150)" },              
                    { label: "Medium (300 x 300)", value: "Medium (300 x 300)" },                    
                    { label: "Large (1024 X 1024)", value: "Large (1024 X 1024)" },
                    { label: "Medium_large", value: "Medium_large" },
                    { label: "Post Thumbnail(1568 x 9999)", value: "Post Thumbnail(1568 x 9999)" },
                    { label: "Full Size", value: "Full Size" },
                ]
            },
        ];
        this.optionsTabs = [
            {
                options: [
                    { label: "Visual & Text", value:"Visual & Text" },
                    { label: "Visual Only", value: "Visual Only"},
                    { label: "Text Only", value: "Text Only"}
                ]
            },
        ];
        this.optionsToolBar = [
            {
                options: [
                    { label: "Full", value: "Full" },
                    { label: "Basic", value: "Basic"},
                    { label: "Both (Array)", value: "Both (Array)"}
                ]

            },
        ];
        this.optionsReturnFormat = [
            {
                options: [
                    { label: "Value", value: "Value" },
                    { label: "Label", value: "Label"},
                    { label: "Both (Array)", value: "Both (Array)" }
                ]
            }
        ];
        this.optionsReturnValue = [
            {
                options: [
                    { label: "Value", value: "Value" },
                    { label: "Label", value: "Label"},
                    { label: "Both (Array)", value: "Both (Array)" }
                ]
            }
        ];
        this.optionsFilterByPostTypePostObject = [];
        this.optionsFilterByPostTypePageLink = [];
        this.optionsFilterByPostTypeRelationship = [];
        // this.optionsFilterByPostType = [
        //     {
        //         options: [
        //             { label: "Field", value:"Field" },
        //             { label: "Page", value: "Page" },
        //             { label: "Media", value: "Media" },
        //             { label: "Field Group", value: "Field Group"},
        //             { label: "Post", value: "Post"}
        //         ]
        //     }
        // ];
        this.optionsFilterByTaxonomyPostObject = [];
        this.optionsFilterByTaxonomyPageLink = [];
        this.optionsFilterByTaxonomyRelationship = [];

        // this.optionsFilterByTaxonomy = [
        //     {
        //         options: [
        //             { label: "Book", value: "Book"}
        //         ]
        //     }
        // ];
        this.optionsRelationTaxonomy = [
            {
                options: [
                    { label: "Category", value: "Category"},
                    { label: "Tag", value: "Tag"},
                    { label: "Format", value: "Format"}
                ]
            }
        ];
        this.optionsRelationAppearance = [
            {
                label: "Multiple Values",
                options: [
                    { label: "Checkbox", value: "Checkbox"},
                    { label: "Multi Select", value: "Multi Select"}
                ]
            },
            {
                label: "Single Value",
                options: [
                    { label: "Radio Buttons", value: "Radio Buttons"},
                    { label: "Select", value: "Select"}
                ]
            },
           
        ]; 
        this.optionsUserRoles = [];
        // this.optionsUserRoles = [
        //     {
        //         options: [
        //             { label: "Administrator", value: "Administrator" },
        //             { label: "Author", value: "Author" },
        //             { label: "Contributor", value: "Contributor"},
        //             { label: "Subscriber", value: "Subscriber"},
        //             { label: "Editor", value: "Editor"}
        //         ]
        //     }
        // ];
        this.optionsWeeks = [
            {
                options: [
                    { label: "Sunday", value: "Sunday"},
                    { label: "Monday", value: "Monday"},
                    { label: "Tuesday", value: "Tuesday"},
                    { label: "Wednesday", value: "Wednesday"},
                    { label: "Thursday", value: "Thursday"},
                    { label: "Friday", value: "Friday"}
                ]
            }
        ];
        this.optionsPlacement = [
            {
                options: [
                    { label: "Top aligned", value: "Top aligned"},
                    { label: "Left aligned", value: "Left aligned"}
                ]
            }
        ]
        this.data = [
            {
                "field_5e4f661c5c590": [
                    {"ID": 0},
                    {"key":  "field_5e4f661c5c590"},
                    {"parent": 18534},
                    {"menu_order": 0},
                    {"save": "settings"},
                    {"label": "new field texts"},
                    {"name": "new_field_texts"},
                    {"type": "text"},
                    {"instructions": "instructions"},
                    {"required": 1},
                    {"default_value": "textdefaultvalue"},
                    {"placeholder": "textPlaceholder"},
                    {"prepend": "textPrepend"},
                    {"append": "textAppend"},
                    {"maxlength": 44},
                    {"conditional_logic": 0},
                    {"wrapper": [
                                    {"width": 90},
                                    {"class": 10},
                                    {"id": 10},
                                ]
                    }
                ]
            },
            {
                "field_5e4f661c5c591": [
                    {"ID": 0},
                    {"key":  "field_5e4f661c5c591"},
                    {"parent": 18534},
                    {"menu_order": 0},
                    {"save": "settings"},
                    {"label": "new field texts"},
                    {"name": "new_field_texts"},
                    {"type": "text"},
                    {"instructions": "instructions"},
                    {"required": 1},
                    {"default_value": "textdefaultvalue"},
                    {"placeholder": "textPlaceholder"},
                    {"prepend": "textPrepend"},
                    {"append": "textAppend"},
                    {"maxlength": 44},
                    {"conditional_logic": 0},
                    {"wrapper": [
                                    {"width": 90},
                                    {"class": 10},
                                    {"id": 10},
                                ]
                    }
                ]
            }

        ];
    }

    componentDidMount () {
        this.getPostTypes();
        this.getTaxonomyTypes();
        this.getCurrentUserRoles();
        // console.log('test', document.getElementById('publish'));
        // document.getElementById('publish').onclick = this.onPublish;
    }

    onPublish() {
        // this.forceUpdate();
        // console.log("Data Sent To Bacck End", this.state.fieldLabelArray);
        // console.log("Data Sent To Back End", this.state.fieldNameArray);
        
    }

    handleChange(value) {
        this.setState({ value: value });
    }

    handleNewLines(value) {
        this.setState({newLineValue: value})
    }

    async getPostTypes() {
        var formData = new FormData();  
        formData.set('action', 'getPostTypeRule');     
        // formData.set('action', (this.selectedOption === "Post Type") ? 'getPostTypeRule' :
        // (this.selectedOption === 'Post Taxonomy') ? 'Post Taxonomy' : "");
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                // console.log("Post Type Response", response.data);
                var options = {};
                var optionsKey = "options";
                var postTypeArray = [];
                options[optionsKey] = response.data;
                postTypeArray.push(options);
                this.optionsFilterByPostTypePostObject = postTypeArray;
                this.optionsFilterByPostTypePageLink = postTypeArray;
                this.optionsFilterByPostTypeRelationship = postTypeArray;                
            }
        }        
        catch (e) {
            console.log(e)
        }
    } 
    
    async getTaxonomyTypes() {
        var formData = new FormData();  
        formData.set('action', 'getPostTaxonomy');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                // console.log("Post Taxonomy Response", response.data);
                var taxonomyArray = [];
                var postTaxonomyArray = [];
                for(var i = 0; i<response.data.taxonomies.length; i++) {
                    taxonomyArray.push({"label": response.data.taxonomies[i], "value": response.data.taxonomies[i]});
                }
                var options = {};
                var optionsKey = "options";                
                options[optionsKey] = taxonomyArray;
                postTaxonomyArray.push(options);
                this.optionsFilterByTaxonomyPostObject = postTaxonomyArray;
                this.optionsFilterByTaxonomyPageLink = postTaxonomyArray;
                this.optionsFilterByTaxonomyRelationship = postTaxonomyArray;
            }
        }        
        catch (e) {
            console.log(e)
        }
    }

    async getCurrentUserRoles() {
        var formData = new FormData();  
        formData.set('action', 'getCurrentUserRole');     
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Current User Roles Response", response.data);
                var options = {};
                var optionsKey = "options";
                var currentUserRoleArray = [];
                options[optionsKey] = response.data;
                currentUserRoleArray.push(options);
                this.optionsUserRoles = currentUserRoleArray;
            }
        }
        catch (e) {
            console.log(e);
        }
    }


    checkClosedField(index) {
        for(var i=0; i<this.state.closedFieldComponents.length; i++) {
            if(this.state.closedFieldComponents[i] === index) {
                return true;
            }
        }
    }

    showClosedFieldComponent(index) {
        for(var i=0; i<this.state.closedFieldComponents.length; i++) {
            if(this.state.closedFieldComponents[i] === index) {
                this.state.closedFieldComponents.splice(i,1);
                this.setState({closedFieldComponents: this.state.closedFieldComponents});
            }
        }
    }

    deleteClosedFieldComponent(index) {
        // console.log("Data Sent To Bacck End", this.context.fieldLabelArray);
        // console.log("Data Sent To Back End", this.context.fieldNameArray);
        for(var i=0; i<this.context.addedFieldsComponentArray.length; i++) {
            // console.log("added Components", this.context.addedFieldsComponentArray);
            if(i === index) {
                 if(i == 0 ) {
                     this.state.closedFieldComponents = [];
                 }
                this.context.addedFieldsComponentArray.splice(i,1);
                this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
            }
        }
    }

    selectedOptions(index) {
        console.log("Field Type",this.context.fieldTypeArray);
        let fieldTypeArray = this.context.fieldTypeArray.map(fieldType => fieldType.label)
        console.log("Fields Type Array", fieldTypeArray);
        console.log("index", index);
        console.log("Called Selected Option");
        for(var i=0; i<this.optionsFieldType.length; i++) {
            for(var j=0; j<this.optionsFieldType[i].options.length; j++) {
                console.log("Options Label", this.optionsFieldType[i].options[j].label);
                console.log("Field Type Array", this.context.fieldTypeArray[index][label]);
                if(this.optionsFieldType[i].options[j] === this.context.fieldTypeArray[index]) {
                    console.log("Selected Option", this.optionsFieldType[i].options[j]);
                    return this.optionsFieldType[i].options[j];
                }
            }
        }
    }

    checkRequiredArray(index) {
        if(this.context.requiredArray[index] == 1) {
            this.state.toggleDisplay = "yes";
            return true;
        }
        if(this.context.requiredArray[index] == 0) {
            this.state.toggleDisplay = "no";
            return false;
        }
    }

    checkShowMediaUploadButtons(index) {
        if(this.context.showMediaUploadButtonsWysiwygArray[index] == 1) {
            this.state.showMediaUploadButtons = "yes";
            return true;
        }
        if(this.context.showMediaUploadButtonsWysiwygArray[index] == 0) {
            this.state.showMediaUploadButtons = "no";
            return false;
        }
    }

    checkDelayInitialization(index) {
        if(this.context.showMediaUploadButtonsWysiwygArray[index] == 1) {
            this.state.showMediaUploadButtons = "yes";
            return true;
        }
        if(this.context.showMediaUploadButtonsWysiwygArray[index] == 0) {
            this.state.showMediaUploadButtons = "no"
            return false;
        } 
    }

    checkAllowNullSelect(index) {
        if(this.context.allowNullSelectArray[index] == 1) {
            this.state.allowNull = "yes";
            return true;
        }
        if(this.context.allowNullSelectArray[index] == 0) {
            this.state.allowNull = "no";
            return false;
        } 
    }

    checkSelectMultipleValuesSelect(index) {
        if(this.context.selectMultipleValuesSelectArray[index] == 1) {
            this.state.selectMultipleValues = "yes";
            return true;
        }
        if(this.context.selectMultipleValuesSelectArray[index] == 0) {
            this.state.selectMultipleValues = "no";
            return false;
        } 
    }

    checkedAllowCustomCheckBox(index) {
        if(this.context.allowCustomCheckBoxArray[index] == 1) {
            this.state.allowCustom = "yes";
            return true;
        }
        if(this.context.allowCustomCheckBoxArray[index] == 0) {
            this.state.allowCustom = "no";
            return false;
        } 
    }

    checkedToggleCheckBox(index) {
        if(this.context.toggleCheckBoxArray[index] == 1) {
            this.state.toggle = "yes";
            return true;
        }
        if(this.context.toggleCheckBoxArray[index] == 0) {
            this.state.toggle = "no";
            return false;
        } 
    }

    checkConditionalLogic(index) {
        if(this.context.fieldTypeArray[index].label === "Text") {
            if(this.context.conditionalLogicArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Text Area") {
            if(this.context.conditionalLogicTextAreaArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicTextAreaArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Number") {
            if(this.context.conditionalLogicNumberArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicNumberArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Range") {
            if(this.context.conditionalLogicRangeArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicRangeArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Email") {
            if(this.context.conditionalLogicEmailArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicEmailArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Url") {
            if(this.context.conditionalLogicUrlArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicUrlArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Password") {
            if(this.context.conditionalLogicPasswordArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicPasswordArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Image") {
            if(this.context.conditionalLogicImageArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicImageArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Gallery") {
            if(this.context.conditionalLogicGalleryArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicGalleryArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "File") {
            if(this.context.conditionalLogicFileArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicFileArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Wysiwyg Editor") {
            if(this.context.conditionalLogicFileArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicFileArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }          
        if(this.context.fieldTypeArray[index].label === "oEmbed") {
            if(this.context.conditionalLogicOembedArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicOembedArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        } 
        if(this.context.fieldTypeArray[index].label === "Select") {
            if(this.context.conditionalLogicSelectArray [index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicSelectArray [index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
        if(this.context.fieldTypeArray[index].label === "Checkbox") {
            if(this.context.conditionalLogicCheckBoxArray[index] == 1) {
                this.state.conditionalLogic = "yes"
                return true;
            }
            if(this.context.conditionalLogicCheckBoxArray[index] == 0) {
                this.state.conditionalLogic = "no"
                return false;
            }
        }
    }

    addTextFieldComponent(index) {  
        // console.log("Add Field Button Clicked"); 
        if(this.context.fieldTypeArray[index].label === "Text") {
            // console.log("Text Inside", index);
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Text", value: "Text"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueArray[index+1] = "";    
            this.context.setDefaultValueArray(this.context.defaultValueArray);
            this.context.placeHolderTextArray[index+1] = "";
            this.context.setPlaceHolderTextArray(this.context.placeHolderTextArray);
            this.context.prependArray[index+1] = "";
            this.context.setPrependArray(this.context.prependArray);
            this.context.appendArray[index+1]= "";
            this.context.setAppendArray(this.context.appendArray);
            this.context.characterLimitArray[index+1] = "";
            this.context.setCharacterLimitArray(this.context.characterLimitArray);
            this.context.conditionalLogicArray[index+1] = 0;
            this.context.setConditionalLogicArray(this.context.conditionalLogicArray);
            this.context.wrapperAttributesArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        
        if(this.context.fieldTypeArray[index].label === "Text Area") {
            // console.log("Text Area Inside", index);
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Text Area", value: "Text Area"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueTextAreaArray[index+1] = "";
            this.context.setDefaultValueTextAreaArray(this.context.defaultValueTextAreaArray);
            this.context.placeHolderTextTextAreaArray[index+1] = "";
            this.context.setPlaceHolderTextTextAreaArray(this.context.placeHolderTextTextAreaArray);
            this.context.characterLimitTextAreaArray[index+1] = "";
            this.context.setCharacterLimitTextAreaArray(this.context.characterLimitTextAreaArray);
            this.context.rowsTextAreaArray[index+1] = "";
            this.context.setRowsTextAreaArray(this.context.rowsTextAreaArray);
            this.context.newLinesTextAreaArray[index+1] = {label: "No Formatting", value: "No Formatting"};
            this.context.setNewLinesTextAreaArray(this.context.newLinesTextAreaArray);
            this.context.conditionalLogicTextAreaArray[index+1] = "";
            this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray); 
            this.context.wrapperAttributesTextAreaArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Number") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Number", value: "Number"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueNumberArray[index+1] = "";
            this.context.setDefaultValueNumberArray(this.context.defaultValueNumberArray);
            this.context.placeHolderTextNumberArray[index+1]="";
            this.context.setPlaceHolderTextNumberArray(this.context.placeHolderTextNumberArray);
            this.context.prependNumberArray[index+1]="";
            this.context.setPrependNumberArray(this.context.prependNumberArray);
            this.context.appendNumberArray[index+1] = "";
            this.context.setAppendNumberArray(this.context.appendNumberArray);
            this.context.minimumValueNumberArray[index+1] = "",
            this.context.setMinimumValueNumberArray(this.context.minimumValueNumberArray);
            this.context.maximumValueNumberArray[index+1] = "";
            this.context.setMaximumValueNumberArray(this.context.maximumValueNumberArray);
            this.context.stepSizeNumberArray[index+1] = "";
            this.context.setStepSizeNumberArray(this.context.stepSizeNumberArray);
            this.context.conditionalLogicNumberArray[index+1] = "";
            this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray);
            this.context.wrapperAttributesNumberArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Range") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Range", value: "Range"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueRangeArray[index+1] = "";
            this.context.setDefaultValueRangeArray(this.context.defaultValueRangeArray);
            this.context.minimumValueRangeArray[index+1] = "",
            this.context.setMinimumValueRangeArray(this.context.minimumValueRangeArray);
            this.context.maximumValueRangeArray[index+1] = "";
            this.context.setMaximumValueRangeArray(this.context.maximumValueRangeArray);
            this.context.stepSizeNumberArray[index+1] = "";
            this.context.setStepSizeRangeArray(this.context.stepSizeRangeArray);
            this.context.prependRangeArray[index+1]="";
            this.context.setPrependRangeArray(this.context.prependRangeArray);
            this.context.appendRangeArray[index+1] = "";
            this.context.setAppendRangeArray(this.context.appendRangeArray);            
            this.context.conditionalLogicRangeArray[index+1] = 0;
            this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray);
            this.context.wrapperAttributesRangeArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Email") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Email", value: "Email"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueEmailArray[index+1] = "";
            this.context.setDefaultValueEmailArray(this.context.defaultValueEmailArray);
            this.context.placeHolderTextEmailArray[index+1] = "";
            this.context.setPlaceHolderTextEmailArray(this.context.placeHolderTextEmailArray)
            this.context.prependEmailArray[index+1] = "";
            this.context.setPrependEmailArray(this.context.prependEmailArray);
            this.context.appendEmailArray[index+1] = "";
            this.context.setAppendEmailArray(this.context.appendEmailArray);
            this.context.conditionalLogicEmailArray[index+1] = 0;
            this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray);
            this.context.wrapperAttributesEmailArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray); 
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);                          
        }
        if(this.context.fieldTypeArray[index].label === "Url") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Url", value: "Url"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueUrlArray[index+1] = "";
            this.context.setDefaultValueUrlArray(this.context.defaultValueUrlArray);
            this.context.placeHolderTextUrlArray[index+1] = "";
            this.context.setPlaceHolderTextUrlArray(this.context.placeHolderTextUrlArray);
            this.context.conditionalLogicUrlArray[index+1] = 0;
            this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray);
            this.context.wrapperAttributesUrlArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray); 
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);                          
        }
        if(this.context.fieldTypeArray[index].label === "Password") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Password", value: "Password"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.placeHolderTextPasswordArray[index+1] = "";
            this.context.setPlaceHolderTextPasswordArray(this.context.placeHolderTextPasswordArray);
            this.context.prependPasswordArray[index+1] = "";
            this.context.setPrependPasswordArray(this.context.prependPasswordArray);
            this.context.appendPasswordArray[index+1] = "";
            this.context.setAppendPasswordArray(this.context.appendPasswordArray);
            this.context.conditionalLogicPasswordArray[index+1] = 0;
            this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray);
            this.context.wrapperAttributesPasswordArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesPasswordArray(this.context.wrapperAttributesPasswordArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);                           
        }
        if(this.context.fieldTypeArray[index].label === "Image") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Image", value: "Image"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.imageArrayImageArray[index+1] = 0;
            this.context.setImageArrayImageArray(this.context.imageArrayImageArray);
            this.context.imageUrlImageArray[index+1] = 0;
            this.context.setImageUrlImageArray(this.context.imageUrlImageArray);
            this.context.imageIdImageArray[index+1] = 0;
            this.context.setImageIdImageArray(this.context.imageIdImageArray);
            this.context.returnFormatImageArray[index+1] = 0;
            this.context.setReturnFormatImageArray(this.context.returnFormatImageArray);
            this.context.previewSizeImageArray[index+1] = { label: "Medium (300 x 300)", value: "Medium (300 x 300)" };
            this.context.setPreviewSizeImageArray(this.context.previewSizeImageArray);
            this.context.allImageArray[index+1] = 0;
            this.context.setAllImageArray(this.context.allImageArray);
            this.context.uploadedToPostImageArray[index+1] = 0;
            this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray);
            this.context.libraryImageArray[index+1] = [{all: ""}, {uploadedToPost: ""}];
            this.context.setLibraryImageArray(this.context.libraryImageArray);
            this.context.minimumImageArray[index+1] = [{width: ""}, {height: ""}, {filesize: ""}];
            this.context.setMinimumImageArray(this.context.minimumImageArray);
            this.context.maximumImageArray[index+1] = [{width: ""}, {height: ""}, {filesize: ""}];
            this.context.setMaximumImageArray(this.context.maximumImageArray);
            this.context.allowedFileTypesImageArray[index+1] = "";
            this.context.setAllowedFileTypesImageArray(this.context.allowedFileTypesImageArray);
            this.context.conditionalLogicImageArray[index+1] = 0;
            this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray);
            this.context.wrapperAttributesImageArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesImageArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        
        if(this.context.fieldTypeArray[index].label === "File") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "File", value: "File"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.fileArrayFileArray[index+1] = 0;
            this.context.setFileArrayFileArray(this.context.fileArrayFileArray);
            this.context.fileUrlFileArray[index+1] = 0;
            this.context.setFileUrlFileArray(this.context.fileUrlFileArray);
            this.context.fileIdFileArray[index+1] = 0;
            this.context.setFileIdFileArray(this.context.fileIdFileArray);
            this.context.returnValueFileArray[index+1] = "";
            this.context.setReturnValueFileArray(this.context.returnValueFileArray);
            this.context.allFileArray[index+1] = 0;
            this.context.setAllFileArray(this.context.allFileArray);
            this.context.uploadedToPostFileArray[index+1] = 0;
            this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray);
            this.context.libraryFileArray[index+1] = [{all: ""}, {uploadedToPost: ""}];
            this.context.setLibraryFileArray(this.context.libraryFileArray);
            this.context.minimumFileArray[index+1] = "";
            this.context.setMinimumFileArray(this.context.minimumFileArray);
            this.context.maximumFileArray[index+1] = "";
            this.context.setMaximumFileArray(this.context.maximumFileArray);
            this.context.allowedFileTypesFileArray[index+1] = "";
            this.context.setAllowedFileTypesFileArray(this.context.allowedFileTypesFileArray);
            this.context.conditionalLogicImageArray[index+1] = 0;
            this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray);
            this.context.wrapperAttributesFileArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesFileArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Wysiwyg Editor") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Wysiwyg Editor", value: "Wysiwyg Editor"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueWysiwygArray[index+1] = "";
            this.context.setDefaultValueWysiwygArray(this.context.defaultValueWysiwygArray);
            this.context.tabsWysiwygArray[index+1] = { label: "Visual & Text", value: "Visual & Text" };
            this.context.setTabsWysiwygArray(this.context.tabsWysiwygArray);
            this.context.toolBarWysiwygArray[index+1] = { label: "Full", value: "Full" };
            this.context.setToolBarWysiwygArray(this.context.toolBarWysiwygArray);            
            this.context.showMediaUploadButtonsWysiwygArray[index+1] = 0;
            this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray);
            this.context.delayInitializationWysiwygArray[index+1] = 0;
            this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray);
            this.context.conditionalLogicWysiwygArray[index+1] = 0;
            this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray);
            this.context.wrapperAttributesWysiwygArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray); 
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "oEmbed") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "oEmbed", value: "oEmbed"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.embedSizeOembedArray[index+1] = [{width: ""},{height: ""}];
            this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray);
            this.context.conditionalLogicOembedArray[index+1] = 0;
            this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);
            this.context.wrapperAttributesOembedArray[index+1] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Select") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Select", value: "Select"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesSelectArray[index+1] = "";
            this.context.setChoicesSelectArray(this.context.choicesSelectArray);
            this.context.defaultValueSelectArray[index+1] = "";
            this.context.setDefaultValueSelectArray(this.context.defaultValueSelectArray);
            this.context.allowNullSelectArray[index+1] = 0;
            this.context.setAllowNullSelectArray(this.context.allowNullSelectArray);
            this.context.selectMultipleValuesSelectArray[index+1] = 0;
            this.context.setSelectMultipleValuesSelectArray(this.context.selectMultipleValuesSelectArray);
            this.context.stylisedUiSelectArray[index+1] = 0;
            this.context.setStylisedUiSelectArray(this.context.stylisedUiSelectArray);
            this.context.returnFormatSelectArray[index+1] = { label: "Value", value: "Value" };
            this.context.setReturnFormatSelectArray(this.context.returnFormatSelectArray);
            this.context.conditionalLogicSelectArray[index+1] = 0;
            this.context.setConditionalLogicSelectArray(this.context.conditionalLogicSelectArray);
            this.context.wrapperAttributesSelectArray[index+1] = "";
            this.context.setWrapperAttributesSelectArray(this.context.wrapperAttributesSelectArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Checkbox") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Checkbox", value: "Checkbox"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesCheckBoxArray[index+1] = "";
            this.context.setChoicesCheckBoxArray(this.context.choicesCheckBoxArray);
            this.context.allowCustomCheckBoxArray[index+1] = 0;
            this.context.setAllowCustomCheckBoxArray(this.context.allowCustomCheckBoxArray);
            this.context.defaultValueCheckBoxArray[index+1] = "";
            this.context.setDefaultValueCheckBoxArray(this.context.defaultValueCheckBoxArray);
            this.context.layoutCheckBoxArray[index+1] = "";
            this.context.setLayoutCheckBoxArray(this.context.layoutCheckBoxArray);
            this.context.toggleCheckBoxArray[index+1] = 0;
            this.context.setToggleCheckBoxArray(this.context.toggleCheckBoxArray);
            this.context.returnValueCheckBoxArray[index+1] = "";
            this.context.setReturnValueCheckBoxArray(this.context.returnValueCheckBoxArray);
            this.context.conditionalLogicCheckBoxArray[index+1] = 0;
            this.context.setConditionalLogicCheckBoxArray(this.context.conditionalLogicCheckBoxArray);
            this.context.wrapperAttributesCheckBoxArray[index+1] = "";
            this.context.setWrapperAttributesCheckBoxArray(this.context.wrapperAttributesCheckBoxArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Radio Button") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Radio Button", value: "Radio Button"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesRadioButtonArray[index+1] = "";
            this.context.setChoicesRadioButtonArray(this.context.choicesRadioButtonArray);
            this.context.allowNullRadioButtonArray[index+1] = 0;
            this.context.setAllowNullRadioButtonArray(this.context.allowNullRadioButtonArray);
            this.context.defaultValueRadioButtonArray[index+1] = "";
            this.context.setDefaultValueRadioButtonArray(this.context.defaultValueRadioButtonArray);
            this.context.verticalRadioButtonArray[index+1] = 0;
            this.context.setVerticalRadioButtonArray(this.context.verticalRadioButtonArray);
            this.context.horizontalRadioButtonArray[index+1] = 0;
            this.context.setHorizontalRadioButtonArray(this.context.horizontalRadioButtonArray);
            this.context.layoutRadioButtonArray[index+1] = "";
            this.context.setLayoutRadioButtonArray(this.context.layoutRadioButtonArray);
            this.context.valueRadioButtonArray[index+1] = 0;
            this.context.setValueRadioButtonArray(this.context.valueRadioButtonArray);
            this.context.labelButtonGroupArray[index+1] = 0;
            this.context.setLabelRadioButtonArray(this.context.labelRadioButtonArray);
            this.context.bothArrayRadioButtonArray[index+1] = 0;
            this.context.setBothArrayRadioButtonArray(this.context.bothArrayRadioButtonArray);
            this.context.returnValueRadioButtonArray[index+1] = "";
            this.context.setReturnValueRadioButtonArray(this.context.returnValueRadioButtonArray);
            this.context.conditionalLogicRadioButtonArray[index+1] = 0;
            this.context.setConditionalLogicRadioButtonArray(this.context.conditionalLogicRadioButtonArray);
            this.context.wrapperAttributesRadioButtonArray[index+1] = "";
            this.context.setWrapperAttributesRadioButtonArray(this.context.wrapperAttributesRadioButtonArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Button Group") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Button Group", value: "Button Group"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesButtonGroupArray[index+1] = "";
            this.context.setChoicesButtonGroupArray(this.context.choicesButtonGroupArray);
            this.context.allowNullButtonGroupArray[index+1] = 0;
            this.context.setAllowNullButtonGroupArray(this.context.allowNullButtonGroupArray);
            this.context.defaultValueButtonGroupArray[index+1] = "";
            this.context.setDefaultValueButtonGroupArray(this.context.defaultValueButtonGroupArray);
            this.context.verticalButtonGroupArray[index+1] = 0;
            this.context.setVerticalButtonGroupArray(this.context.verticalButtonGroupArray);
            this.context.horizontalButtonGroupArray[index+1] = 0;
            this.context.setHorizontalButtonGroupArray(this.context.horizontalButtonGroupArray);
            this.context.layoutButtonGroupArray[index+1] = "";
            this.context.setLayoutButtonGroupArray(this.context.layoutButtonGroupArray);
            this.context.valueButtonGroupArray[index+1] = 0;
            this.context.setValueButtonGroupArray(this.context.valueButtonGroupArray);
            this.context.labelButtonGroupArray[index+1] = 0;
            this.context.setLabelButtonGroupArray(this.context.labelButtonGroupArray);
            this.context.bothArrayButtonGroupArray[index+1] = 0;
            this.context.setBothArrayButtonGroupArray(this.context.bothArrayButtonGroupArray);
            this.context.returnValueButtonGroupArray[index+1] = "";
            this.context.setReturnValueButtonGroupArray(this.context.returnValueButtonGroupArray);
            this.context.conditionalLogicButtonGroupArray[index+1] = 0;
            this.context.setConditionalLogicButtonGroupArray(this.context.conditionalLogicButtonGroupArray);
            this.context.wrapperAttributesButtonGroupArray[index+1] = "";
            this.context.setWrapperAttributesButtonGroupArray(this.context.wrapperAttributesButtonGroupArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "True/False") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "True/False", value: "True/False"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.messageTrueFalseArray[index+1] = "";
            this.context.setMessageTrueFalseArray(this.context.messageTrueFalseArray);
            this.context.defaultTrueFalseArray[index+1] = 0;
            this.context.setDefaultTrueFalseArray(this.context.defaultTrueFalseArray);
            this.context.stylisedUiTrueFalseArray[index+1] = 0;
            this.context.setStylisedUiTrueFalseArray(this.context.stylisedUiTrueFalseArray);
            this.context.conditionalLogicTrueFalseArray[index+1] = 0;
            this.context.setConditionalLogicTrueFalseArray(this.context.conditionalLogicTrueFalseArray);
            this.context.wrapperAttributesTrueFalseArray[index+1] = "";
            this.context.setWrapperAttributesTrueFalseArray(this.context.wrapperAttributesTrueFalseArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Link") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Link", value: "Link"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.linkArrayLinkArray[index+1] = 0;
            this.context.setLinkArrayLinkArray(this.context.linkArrayLinkArray);
            this.context.linkUrlLinkArray[index+1] = 0;
            this.context.setLinkUrlLinkArray(this.context.linkUrlLinkArray);
            this.context.returnValueLinkArray[index+1] = "";
            this.context.setReturnValueLinkArray(this.context.returnValueLinkArray);
            this.context.conditionalLogicLinkArray[index+1] = 0;
            this.context.setConditionalLogicLinkArray(this.context.conditionalLogicLinkArray);
            this.context.wrapperAttributesLinkArray[index+1] = "";
            this.context.setWrapperAttributesLinkArray(this.context.wrapperAttributesLinkArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
        if(this.context.fieldTypeArray[index].label === "Post Object") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Post Object", value: "Post Object"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypePostObjectArray[index+1] = "";
            this.context.setFilterByPostTypePostObjectArray(this.context.filterByPostTypePostObjectArray);
            this.context.filterByTaxonomyPostObjectArray[index+1] = "";
            this.context.setFilterByTaxonomyPostObjectArray(this.context.filterByTaxonomyPostObjectArray);
            this.context.allowNullPostObjectArray[index+1] = 0;
            this.context.setAllowNullPostObjectArray(this.context.allowNullPostObjectArray);
            this.context.selectMultipleValuesPostObjectArray[index+1] = 0;
            this.context.setSelectMultipleValuesPostObjectArray(this.context.selectMultipleValuesPostObjectArray);
            this.context.postObjectPostObjectArray[index+1] = 0;
            this.context.setPostObjectPostObjectArray(this.context.postObjectPostObjectArray);
            this.context.postIdPostObjectArray[index+1] = 0;
            this.context.setPostIdPostObjectArray(this.context.postIdPostObjectArray);
            this.context.returnFormatPostObjectArray[index+1] = "";
            this.context.setReturnFormatPostObjectArray(this.context.returnFormatPostObjectArray);
            this.context.conditionalLogicPostObjectArray[index+1] = 0;
            this.context.setConditionalLogicPostObjectArray(this.context.conditionalLogicPostObjectArray);
            this.context.wrapperAttributesPostObjectArray[index+1] = "";
            this.context.setWrapperAttributesPostObjectArray(this.context.wrapperAttributesPostObjectArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Page Link") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Page Link", value: "Page Link"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypePageLinkArray[index+1] = "";
            this.context.setFilterByPostTypePageLinkArray(this.context.filterByPostTypePageLinkArray);
            this.context.filterByTaxonomyPageLinkArray[index+1] = "";
            this.context.setFilterByTaxonomyPageLinkArray(this.context.filterByTaxonomyPageLinkArray);
            this.context.allowNullPageLinkArray[index+1] = 0;
            this.context.setAllowNullPageLinkArray(this.context.allowNullPageLinkArray);
            this.context.allowArchivesUrlsPageLinkArray[index+1] = 0;
            this.context.setAllowArchivesUrlsPageLinkArray(this.context.allowArchivesUrlsPageLinkArray);
            this.context.selectMultipleValuesPageLinkArray[index+1] = 0;
            this.context.setSelectMultipleValuesPageLinkArray(this.context.selectMultipleValuesPageLinkArray);
            this.context.conditionalLogicPageLinkArray[index+1] = 0;
            this.context.setConditionalLogicPageLinkArray(this.context.conditionalLogicPageLinkArray);
            this.context.wrapperAttributesPageLinkArray[index+1] = "";
            this.context.setWrapperAttributesPageLinkArray(this.context.wrapperAttributesPageLinkArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Relationship") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Relationship", value: "Relationship"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypeRelationshipArray[index+1] = "";
            this.context.setFilterByPostTypeRelationshipArray(this.context.filterByPostTypeRelationshipArray);
            this.context.filterByTaxonomyRelationshipArray[index+1] = "";
            this.context.setFilterByTaxonomyRelationshipArray(this.context.filterByTaxonomyRelationshipArray);
            this.context.searchRelationshipArray[index+1] = 0;
            this.context.setSearchRelationshipArray(this.context.searchRelationshipArray);
            this.context.postTypeRelationshipArray[index+1] = 0;
            this.context.setPostTypeRelationshipArray(this.context.postTypeRelationshipArray);
            this.context.taxonomyRelationshipArray[index+1] = 0;
            this.context.setTaxonomyRelationshipArray(this.context.taxonomyRelationshipArray);
            this.context.filtersRelationshipArray[index+1] = "";
            this.context.setFiltersRelationshipArray(this.context.filtersRelationshipArray);
            this.context.featuredImageRelationshipArray[index+1] = 0;
            this.context.setFeaturedImageRelationshipArray(this.context.featuredImageRelationshipArray);
            this.context.elementsRelationshipArray[index+1] = "";
            this.context.setElementsRelationshipArray(this.context.elementsRelationshipArray);
            this.context.minimumPostsRelationshipArray[index+1] = "";
            this.context.setMinimumPostsRelationshipArray(this.context.minimumPostsRelationshipArray);
            this.context.maximumPostsRelationshipArray[index+1] = "";
            this.context.setMaximumPostsRelationshipArray(this.context.maximumPostsRelationshipArray);
            this.context.postObjectRelationshipArray[index+1] = 0;
            this.context.setPostObjectRelationshipArray(this.context.postObjectRelationshipArray);
            this.context.postIdRelationshipArray[index+1] = 0;
            this.context.setPostIdRelationshipArray(this.context.postIdRelationshipArray);
            this.context.returnFormatRelationshipArray[index+1] = "";
            this.context.setReturnFormatRelationshipArray(this.context.returnFormatRelationshipArray);
            this.context.conditionalLogicRelationshipArray[index+1] = 0;
            this.context.setConditionalLogicRelationshipArray(this.context.conditionalLogicRelationshipArray);
            this.context.wrapperAttributesRelationshipArray[index+1] = "";
            this.context.setWrapperAttributesRelationshipArray(this.context.wrapperAttributesRelationshipArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Taxonomy") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Taxonomy", value: "Taxonomy"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.taxonomyTaxonomyArray[index+1] = "";
            this.context.setTaxonomyTaxonomyArray(this.context.taxonomyTaxonomyArray);
            this.context.appearanceTaxonomyArray[index+1] = "";
            this.context.setAppearanceTaxonomyArray(this.context.appearanceTaxonomyArray);
            this.context.createTermsTaxonomyArray[index+1] = 0;
            this.context.setCreateTermsTaxonomyArray(this.context.createTermsTaxonomyArray);
            this.context.saveTermsTaxonomyArray[index+1] = 0;
            this.context.setSaveTermsTaxonomyArray(this.context.saveTermsTaxonomyArray);
            this.context.loadTermsTaxonomyArray[index+1] = 0;
            this.context.setLoadTermsTaxonomyArray(this.context.loadTermsTaxonomyArray);
            this.context.termObjectTaxonomyArray[index+1] = 0;
            this.context.setTermObjectTaxonomyArray(this.context.termObjectTaxonomyArray);
            this.context.termIdTaxonomyArray[index+1] = 0;
            this.context.setTermIdTaxonomyArray(this.context.termIdTaxonomyArray);
            this.context.returnValueTaxonomyArray[index+1] = "";
            this.context.setReturnValueTaxonomyArray(this.context.returnValueTaxonomyArray);
            this.context. conditionalLogicTaxonomyArray[index+1] = 0;
            this.context.setConditionalLogicTaxonomyArray(this.context.conditionalLogicTaxonomyArray);
            this.context.wrapperAttributesTaxonomyArray[index+1] = "";
            this.context.setWrapperAttributesTaxonomyArray(this.context.wrapperAttributesTaxonomyArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "User") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "User", value: "User"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByRoleUserArray[index+1] = "";
            this.context.setFilterByRoleUserArray(this.context.filterByRoleUserArray);
            this.context.allowNullUserArray[index+1] = 0;
            this.context.setAllowNullUserArray(this.context.allowNullUserArray);
            this.context.selectMultipleValuesUserArray[index+1] = 0;
            this.context.setSelectMultipleValuesUserArray(this.context.selectMultipleValuesUserArray);
            this.context.userArrayUserArray[index+1] = 0;
            this.context.setUserArrayUserArray(this.context.userArrayUserArray);
            this.context.userObjectUserArray[index+1] = 0;
            this.context.setUserObjectUserArray(this.context.userObjectUserArray);
            this.context.userIdUserArray[index+1] = 0;
            this.context.setUserIdUserArray(this.context.userIdUserArray);
            this.context.returnFormatUserArray[index+1] = "";
            this.context.setReturnFormatUserArray(this.context.returnFormatUserArray);
            this.context.conditionalLogicUserArray[index+1] = 0;
            this.context.setConditionalLogicUserArray(this.context.conditionalLogicUserArray);
            this.context.wrapperAttributesUserArray[index+1] = "";
            this.context.setWrapperAttributesUserArray(this.context.wrapperAttributesUserArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Google Map") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Google Map", value: "Google Map"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.latitudeGoogleMapArray[index+1] = "";
            this.context.setLatitudeGoogleMapArray(this.context.latitudeGoogleMapArray);
            this.context.longitudeGoogleMapArray[index+1] = "";
            this.context.setLongitudeGoogleMapArray(this.context.longitudeGoogleMapArray);
            this.context.centerGoogleMapArray[index+1] = "";
            this.context.setCenterGoogleMapArray(this.context.centerGoogleMapArray);
            this.context.setZoomGoogleMapArray[index+1] = "";
            this.context.setZoomGoogleMapArray(this.context.zoomGoogleMapArray);
            this.context.heightGoogleMapArray[index+1] = "";
            this.context.setHeightGoogleMapArray(this.context.heightGoogleMapArray);
            this.context.conditionalLogicGoogleMapArray[index+1] = 0;
            this.context.setConditionalLogicGoogleMapArray(this.context.conditionalLogicGoogleMapArray);
            this.context.wrapperAttributesGoogleMapArray[index+1] = "";
            this.context.setWrapperAttributesGoogleMapArray(this.context.wrapperAttributesGoogleMapArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Date Picker") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Date Picker", value: "Date Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.dateMonthYearDisplayFormatDatePickerArray[index+1] = "d/m/y";
            this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray);
            this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index+1] = false;
            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray);
            this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index+1] = false;
            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray);
            this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index+1] = false;
            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray);
            this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index+1] = false;
            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray);
            this.context.dateMonthYearReturnFormatDatePickerArray[index+1] = "d/m/y";
            this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray);
            this.context.checkedDateMonthYearReturnFormatDatePickerArray[index+1] = false;
            this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray);
            this.context.checkedMonthDateYearReturnFormatDatePickerArray[index+1] = false;
            this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray);
            this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index+1] = false;
            this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray);
            this.context.checkedYearMonthDateReturnFormatDatePickerArray[index+1] = false;
            this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray);
            this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index+1] = false;
            this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray)
            this.context.weekStartsOnDatePickerArray[index+1] = { label: "Monday", value: "Monday" };
            this.context.setWeekStartsOnDatePickerArray(this.context.weekStartsOnDatePickerArray);
            this.context.conditionalLogicDatePickerArray[index+1] = 0;
            this.context.setConditionalLogicDatePickerArray(this.context.conditionalLogicDatePickerArray);
            this.context.wrapperAttributesDatePickerArray[index+1] = "";
            this.context.setWrapperAttributesDatePickerArray(this.context.wrapperAttributesDatePickerArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Date Time Picker") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Date Time Picker", value: "Date Time Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.dateMonthYearDisplayFormatDateTimePickerArray[index+1] = "d/m/y g:i a";
            this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray);
            this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray);
            this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray);            
            this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray);
            this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray);            
            this.context.dateMonthYearReturnFormatDateTimePickerArray[index+1] = "d/m/y g:i a";
            this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray);
            this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray);
            this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray);
            this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray);
            this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index+1] = false;
            this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray);
            this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index+1] = false;            
            this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray);
            this.context.weekStartsOnDateTimePickerArray[index+1] = { label: "Monday", value: "Monday" };
            this.context.setWeekStartsOnDateTimePickerArray(this.context.weekStartsOnDateTimePickerArray);
            this.context.conditionalLogicDateTimePickerArray[index+1] = 0;
            this.context.setConditionalLogicDateTimePickerArray(this.context.conditionalLogicDateTimePickerArray);
            this.context.wrapperAttributesDateTimePickerArray[index+1] = "";
            this.context.setWrapperAttributesDateTimePickerArray(this.context.wrapperAttributesDateTimePickerArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Time Picker") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Time Picker", value: "Time Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.hourMinuteSecondDisplayFormatTimePickerArray[index+1] = "g:i a";
            this.context.setHourMinuteSecondDisplayFormatTimePickerArray(this.context.hourMinuteSecondDisplayFormatTimePickerArray);
            this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index+1] = false;
            this.context.setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray(this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray);
            this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index+1] = false;
            this.context.setCheckedHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray);
            this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index+1] = false;
            this.context.setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray);
            this.context.hourMinuteSecondReturnFormatTimePickerArray[index+1] = "g:i a";
            this.context.setHourMinuteSecondReturnFormatTimePickerArray(this.context.hourMinuteSecondReturnFormatTimePickerArray);
            this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index+1] = false;
            this.context.setCheckedHourMinuteMeridiemReturnFormatTimePickerArray(this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray);
            this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index+1] = false;
            this.context.setCheckedHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedHourMinuteSecondReturnFormatTimePickerArray);
            this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index+1] = false;
            this.context.setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray);
            this.context.conditionalLogicTimePickerArray[index+1] = 0;
            this.context.setConditionalLogicTimePickerArray(this.context.conditionalLogicTimePickerArray);
            this.context.wrapperAttributesTimePickerArray[index+1] = "";
            this.context.setWrapperAttributesTimePickerArray(this.context.wrapperAttributesTimePickerArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Color Picker") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index+1] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index+1]= {label: "Color Picker", value: "Color Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index+1] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueColorPickerArray[index+1] = "";
            this.context.setDefaultValueColorPickerArray(this.context.defaultValueColorPickerArray);
            this.context.conditionalLogicColorPickerArray[index+1] = 0;
            this.context.setConditionalLogicColorPickerArray(this.context.conditionalLogicColorPickerArray);
            this.context.wrapperAttributesColorPickerArray[index+1] = "";
            this.context.setWrapperAttributesColorPickerArray(this.context.wrapperAttributesColorPickerArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
        }
        if(this.context.fieldTypeArray[index].label === "Message") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index+1]= {label: "Message", value: "Message"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.messageMessageArray[index+1] = "";
            this.context.setMessageMessageArray(this.context.messageMessageArray);
            this.context.newLinesMessageArray[index+1] = { label: "Automatically add paragraphs", value: "Automatically add paragraphs" };
            this.context.setNewLinesMessageArray(this.context.newLinesMessageArray);
            this.context.escapeHtmlMessageArray[index+1] = 0;
            this.context.setEscapeHtmlMessageArray(this.context.escapeHtmlMessageArray);
            this.context.conditionalLogicMessageArray[index+1] = 0;
            this.context.setConditionalLogicMessageArray(this.context.conditionalLogicMessageArray);
            this.context.wrapperAttributesMessageArray[index+1] = "";
            this.context.setWrapperAttributesMessageArray(this.context.wrapperAttributesMessageArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);       
        }
        if(this.context.fieldTypeArray[index].label === "Accordion") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index+1]= {label: "Accordion", value: "Accordion"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index+1] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.openAccordionArray[index+1] = 0;
            this.context.setOpenAccordionArray(this.context.openAccordionArray);
            this.context.multiExpandAccordionArray[index+1] = 0;
            this.context.setMultiExpandAccordionArray(this.context.multiExpandAccordionArray);
            this.context.endPointAccordionArray[index+1] = 0;
            this.context.setEndPointAccordionArray(this.context.endPointAccordionArray);
            this.context.conditionalLogicAccordionArray[index+1] = 0;
            this.context.setConditionalLogicAccordionArray(this.context.conditionalLogicAccordionArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);  
        }
        if(this.context.fieldTypeArray[index].label === "Tab") {
            this.context.fieldIdArray[index+1] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index+1] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index+1]= {label: "Tab", value: "Tab"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.placementTabArray[index+1] = { label: "Top aligned", value: "Top aligned" };
            this.context.setPlacementTabArray(this.context.placementTabArray);
            this.context.endPointTabArray[index+1] = 0;
            this.context.setEndPointTabArray(this.context.endPointTabArray);
            this.context.conditionalLogicTabArray[index+1] = 0;
            this.context.setConditionalLogicTabArray(this.context.conditionalLogicTabArray);
            this.context.addedFieldsComponentArray.push(index+1); 
            this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray); 
        }
    }

    updateFieldComponentFieldTypeChange(index) {
            if(this.context.fieldTypeArray[index].label === "Text") {
            // console.log("Text Inside", index);
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Text", value: "Text"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueArray[index] = "";    
            this.context.setDefaultValueArray(this.context.defaultValueArray);
            this.context.placeHolderTextArray[index] = "";
            this.context.setPlaceHolderTextArray(this.context.placeHolderTextArray);
            this.context.prependArray[index] = "";
            this.context.setPrependArray(this.context.prependArray);
            this.context.appendArray[index]= "";
            this.context.setAppendArray(this.context.appendArray);
            this.context.characterLimitArray[index] = "";
            this.context.setCharacterLimitArray(this.context.characterLimitArray);
            this.context.conditionalLogicArray[index] = 0;
            this.context.setConditionalLogicArray(this.context.conditionalLogicArray);
            this.context.wrapperAttributesArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray);
            // if(this.state.clickedAddFieldButton) {
            //     this.context.addedFieldsComponentArray.push(index+1); 
            //     this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
            //     this.setState({clickedAddFieldButton: false});
            // }
        }
        if(this.context.fieldTypeArray[index].label === "Text Area") {
            // console.log("Text Area Inside", index);
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Text Area", value: "Text Area"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueTextAreaArray[index] = "";
            this.context.setDefaultValueTextAreaArray(this.context.defaultValueTextAreaArray);
            this.context.placeHolderTextTextAreaArray[index] = "";
            this.context.setPlaceHolderTextTextAreaArray(this.context.placeHolderTextTextAreaArray);
            this.context.characterLimitTextAreaArray[index] = "";
            this.context.setCharacterLimitTextAreaArray(this.context.characterLimitTextAreaArray);
            this.context.rowsTextAreaArray[index] = "";
            this.context.setRowsTextAreaArray(this.context.rowsTextAreaArray);
            this.context.newLinesTextAreaArray[index] = {label: "No Formatting", value: "No Formatting"};
            this.context.setNewLinesTextAreaArray(this.context.newLinesTextAreaArray);
            this.context.conditionalLogicTextAreaArray[index] = 0;
            this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray); 
            this.context.wrapperAttributesTextAreaArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray);
            // if(this.state.clickedAddFieldButton) { 
            //     this.context.addedFieldsComponentArray.push(index+1); 
            //     this.context.setAddedFieldsComponentArray(this.context.addedFieldsComponentArray);
            //     this.setState({clickedAddFieldButton: false});
            // }  
        }
        if(this.context.fieldTypeArray[index].label === "Number") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Number", value: "Number"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueNumberArray[index] = "";
            this.context.setDefaultValueNumberArray(this.context.defaultValueNumberArray);
            this.context.placeHolderTextNumberArray[index]="";
            this.context.setPlaceHolderTextNumberArray(this.context.placeHolderTextNumberArray);
            this.context.prependNumberArray[index]="";
            this.context.setPrependNumberArray(this.context.prependNumberArray);
            this.context.appendNumberArray[index] = "";
            this.context.setAppendNumberArray(this.context.appendNumberArray);
            this.context.minimumValueNumberArray[index] = "",
            this.context.setMinimumValueNumberArray(this.context.minimumValueNumberArray);
            this.context.maximumValueNumberArray[index] = "";
            this.context.setMaximumValueNumberArray(this.context.maximumValueNumberArray);
            this.context.stepSizeNumberArray[index] = "";
            this.context.setStepSizeNumberArray(this.context.stepSizeNumberArray);
            this.context.conditionalLogicNumberArray[index] = 0;
            this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray);
            this.context.wrapperAttributesNumberArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray);
        }
        if(this.context.fieldTypeArray[index].label === "Range") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Range", value: "Range"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueRangeArray[index] = "";
            this.context.setDefaultValueRangeArray(this.context.defaultValueRangeArray);
            this.context.minimumValueRangeArray[index] = "",
            this.context.setMinimumValueRangeArray(this.context.minimumValueRangeArray);
            this.context.maximumValueRangeArray[index] = "";
            this.context.setMaximumValueRangeArray(this.context.maximumValueRangeArray);
            this.context.stepSizeRangeArray[index] = "";
            this.context.setStepSizeRangeArray(this.context.stepSizeRangeArray);
            this.context.prependRangeArray[index] = "";
            this.context.setPrependRangeArray(this.context.prependRangeArray);
            this.context.appendRangeArray[index] = "";
            this.context.setAppendRangeArray(this.context.appendRangeArray);
            this.context.conditionalLogicRangeArray[index] = 0;
            this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray);
            this.context.wrapperAttributesRangeArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray);           
        }
        if(this.context.fieldTypeArray[index].label === "Email") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Email", value: "Email"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueEmailArray[index] = "";
            this.context.setDefaultValueEmailArray(this.context.defaultValueEmailArray);
            this.context.placeHolderTextEmailArray[index] = "";
            this.context.setPlaceHolderTextEmailArray(this.context.placeHolderTextEmailArray)
            this.context.prependEmailArray[index] = "";
            this.context.setPrependEmailArray(this.context.prependEmailArray);
            this.context.appendEmailArray[index] = "";
            this.context.setAppendEmailArray(this.context.appendEmailArray);
            this.context.conditionalLogicEmailArray[index] = 0;
            this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray);
            this.context.wrapperAttributesEmailArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray);                           
        }
        if(this.context.fieldTypeArray[index].label === "Url") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Url", value: "Url"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueUrlArray[index] = "";
            this.context.setDefaultValueUrlArray(this.context.defaultValueUrlArray);
            this.context.placeHolderTextUrlArray[index] = "";
            this.context.setPlaceHolderTextUrlArray(this.context.placeHolderTextUrlArray);
            this.context.conditionalLogicUrlArray[index] = 0;
            this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray);
            this.context.wrapperAttributesUrlArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray);                           
        }
        if(this.context.fieldTypeArray[index].label === "Password") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Password", value: "Password"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.placeHolderTextPasswordArray[index] = "";
            this.context.setPlaceHolderTextPasswordArray(this.context.placeHolderTextPasswordArray);
            this.context.prependPasswordArray[index] = "";
            this.context.setPrependPasswordArray(this.context.prependPasswordArray);
            this.context.appendPasswordArray[index] = "";
            this.context.setAppendPasswordArray(this.context.appendPasswordArray);
            this.context.conditionalLogicPasswordArray[index] = 0;
            this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray);
            this.context.wrapperAttributesPasswordArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesPasswordArray(this.context.wrapperAttributesPasswordArray);                           
        }
        if(this.context.fieldTypeArray[index].label === "Image") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Image", value: "Image"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.imageArrayImageArray[index] = 0;
            this.context.setImageArrayImageArray(this.context.imageArrayImageArray);
            this.context.imageUrlImageArray[index] = 0;
            this.context.setImageUrlImageArray(this.context.imageUrlImageArray);
            this.context.imageIdImageArray[index] = 0;
            this.context.setImageIdImageArray(this.context.imageIdImageArray);
            this.context.returnFormatImageArray[index] = 0;
            this.context.setReturnFormatImageArray(this.context.returnFormatImageArray);
            this.context.previewSizeImageArray[index] = { label: "Medium (300 x 300)", value: "Medium (300 x 300)" };
            this.context.setPreviewSizeImageArray(this.context.previewSizeImageArray);
            this.context.allImageArray[index] = 0;
            this.context.setAllImageArray(this.context.allImageArray);
            this.context.uploadedToPostImageArray[index] = 0;
            this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray);
            this.context.libraryImageArray[index] = "";
            this.context.setLibraryImageArray(this.context.libraryImageArray);
            this.context.minimumImageArray[index] = [{width: ""}, {height: ""}, {filesize: ""}];
            this.context.setMinimumImageArray(this.context.minimumImageArray);
            this.context.maximumImageArray[index] = [{width: ""}, {height: ""}, {filesize: ""}];
            this.context.setMaximumImageArray(this.context.maximumImageArray);
            this.context.allowedFileTypesImageArray[index] = "";
            this.context.setAllowedFileTypesImageArray(this.context.allowedFileTypesImageArray);
            this.context.conditionalLogicImageArray[index] = 0;
            this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray);
            this.context.wrapperAttributesImageArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesImageArray);
        }
        if(this.context.fieldTypeArray[index].label === "File") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "File", value: "File"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.fileArrayFileArray[index] = 0;
            this.context.setFileArrayFileArray(this.context.fileArrayFileArray);
            this.context.fileUrlFileArray[index] = 0;
            this.context.setFileUrlFileArray(this.context.fileUrlFileArray);
            this.context.fileIdFileArray[index] = 0;
            this.context.setFileIdFileArray(this.context.fileIdFileArray);
            this.context.returnValueFileArray[index] = "";
            this.context.setReturnValueFileArray(this.context.returnValueFileArray);
            this.context.allFileArray[index] = 0;
            this.context.setAllFileArray(this.context.allFileArray);
            this.context.uploadedToPostFileArray[index] = 0;
            this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray);
            this.context.libraryFileArray[index] = [{all: ""}, {uploadedToPost: ""}];
            this.context.setLibraryFileArray(this.context.libraryFileArray);
            this.context.minimumFileArray[index] = "";
            this.context.setMinimumFileArray(this.context.minimumFileArray);
            this.context.maximumFileArray[index] = "";
            this.context.setMaximumFileArray(this.context.maximumFileArray);
            this.context.allowedFileTypesFileArray[index] = "";
            this.context.setAllowedFileTypesFileArray(this.context.allowedFileTypesFileArray);
            this.context.conditionalLogicImageArray[index] = 0;
            this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray);
            this.context.wrapperAttributesFileArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesFileArray);
        }
        if(this.context.fieldTypeArray[index].label === "Wysiwyg Editor") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Wysiwyg Editor", value: "Wysiwyg Editor"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueWysiwygArray[index] = "";
            this.context.setDefaultValueWysiwygArray(this.context.defaultValueWysiwygArray);
            this.context.tabsWysiwygArray[index] = { label: "Visual & Text", value:"Visual & Text" };
            this.context.setTabsWysiwygArray(this.context.tabsWysiwygArray);
            this.context.toolBarWysiwygArray[index] = { label: "Full", value: "Full"};
            this.context.setToolBarWysiwygArray(this.context.toolBarWysiwygArray); 
            this.context.showMediaUploadButtonsWysiwygArray[index] = 0;
            this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray);
            this.context.delayInitializationWysiwygArray[index] = 0;
            this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray);
            this.context.conditionalLogicWysiwygArray[index] = 0;
            this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray);
            this.context.wrapperAttributesWysiwygArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray);
        }
        if(this.context.fieldTypeArray[index].label === "oEmbed") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "oEmbed", value: "oEmbed"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.embedSizeOembedArray[index] = [{width: ""},{height: ""}];
            this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray);
            this.context.conditionalLogicOembedArray[index] = 0;
            this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);
            this.context.wrapperAttributesOembedArray[index] = [{width: ""}, {class: ""}, {id: ""}];
            this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray);
        }
        if(this.context.fieldTypeArray[index].label === "Select") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Select", value: "Select"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesSelectArray[index] = "";
            this.context.setChoicesSelectArray(this.context.choicesSelectArray);
            this.context.defaultValueSelectArray[index] = "";
            this.context.setDefaultValueSelectArray(this.context.defaultValueSelectArray);
            this.context.allowNullSelectArray[index] = 0;
            this.context.setAllowNullSelectArray(this.context.allowNullSelectArray);
            this.context.selectMultipleValuesSelectArray[index] = 0;
            this.context.setSelectMultipleValuesSelectArray(this.context.selectMultipleValuesSelectArray);
            this.context.stylisedUiSelectArray[index] = 0;
            this.context.setStylisedUiSelectArray(this.context.stylisedUiSelectArray);
            this.context.returnFormatSelectArray[index] = { label: "Value", value: "Value" };
            this.context.setReturnFormatSelectArray(this.context.returnFormatSelectArray);
            this.context.conditionalLogicSelectArray[index] = 0;
            this.context.setConditionalLogicSelectArray(this.context.conditionalLogicSelectArray);
            this.context.wrapperAttributesSelectArray[index] = "";
            this.context.setWrapperAttributesSelectArray(this.context.wrapperAttributesSelectArray);
        }
        if(this.context.fieldTypeArray[index].label === "Checkbox") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Checkbox", value: "Checkbox"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesCheckBoxArray[index] = "";
            this.context.setChoicesCheckBoxArray(this.context.choicesCheckBoxArray);
            this.context.allowCustomCheckBoxArray[index] = 0;
            this.context.setAllowCustomCheckBoxArray(this.context.allowCustomCheckBoxArray);
            this.context.defaultValueCheckBoxArray[index] = "";
            this.context.setDefaultValueCheckBoxArray(this.context.defaultValueCheckBoxArray);
            this.context.layoutCheckBoxArray[index] = "";
            this.context.setLayoutCheckBoxArray(this.context.layoutCheckBoxArray);
            this.context.toggleCheckBoxArray[index] = 0;
            this.context.setToggleCheckBoxArray(this.context.toggleCheckBoxArray);
            this.context.returnValueCheckBoxArray[index] = "";
            this.context.setReturnValueCheckBoxArray(this.context.returnValueCheckBoxArray);
            this.context.conditionalLogicCheckBoxArray[index] = 0;
            this.context.setConditionalLogicCheckBoxArray(this.context.conditionalLogicCheckBoxArray);
            this.context.wrapperAttributesCheckBoxArray[index] = "";
            this.context.setWrapperAttributesCheckBoxArray(this.context.wrapperAttributesCheckBoxArray)
        }
        if(this.context.fieldTypeArray[index].label === "Radio Button") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Radio Button", value: "Radio Button"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesRadioButtonArray[index] = "";
            this.context.setChoicesRadioButtonArray(this.context.choicesRadioButtonArray);
            this.context.allowNullRadioButtonArray[index] = 0;
            this.context.setAllowNullRadioButtonArray(this.context.allowNullRadioButtonArray);
            this.context.defaultValueRadioButtonArray[index] = "";
            this.context.setDefaultValueRadioButtonArray(this.context.defaultValueRadioButtonArray);
            this.context.verticalRadioButtonArray[index] = 0;
            this.context.setVerticalRadioButtonArray(this.context.verticalRadioButtonArray);
            this.context.horizontalRadioButtonArray[index] = 0;
            this.context.setHorizontalRadioButtonArray(this.context.horizontalRadioButtonArray);
            this.context.layoutRadioButtonArray[index] = "";
            this.context.setLayoutRadioButtonArray(this.context.layoutRadioButtonArray);
            this.context.valueRadioButtonArray[index] = 0;
            this.context.setValueRadioButtonArray(this.context.valueRadioButtonArray);
            this.context.labelButtonGroupArray[index] = 0;
            this.context.setLabelRadioButtonArray(this.context.labelRadioButtonArray);
            this.context.bothArrayRadioButtonArray[index] = 0;
            this.context.setBothArrayRadioButtonArray(this.context.bothArrayRadioButtonArray); 
            this.context.returnValueRadioButtonArray[index] = "";
            this.context.setReturnValueRadioButtonArray(this.context.returnValueRadioButtonArray);
            this.context.conditionalLogicRadioButtonArray[index] = 0;
            this.context.setConditionalLogicRadioButtonArray(this.context.conditionalLogicRadioButtonArray);
            this.context.wrapperAttributesRadioButtonArray[index] = "";
            this.context.setWrapperAttributesRadioButtonArray(this.context.wrapperAttributesRadioButtonArray);
        }
        if(this.context.fieldTypeArray[index].label === "Button Group") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Button Group", value: "Button Group"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.choicesButtonGroupArray[index] = "";
            this.context.setChoicesButtonGroupArray(this.context.choicesButtonGroupArray);
            this.context.allowNullButtonGroupArray[index] = 0;
            this.context.setAllowNullButtonGroupArray(this.context.allowNullButtonGroupArray);
            this.context.defaultValueButtonGroupArray[index] = "";
            this.context.setDefaultValueButtonGroupArray(this.context.defaultValueButtonGroupArray);
            this.context.verticalButtonGroupArray[index] = 0;
            this.context.setVerticalButtonGroupArray(this.context.verticalButtonGroupArray);
            this.context.horizontalButtonGroupArray[index] = 0;
            this.context.setHorizontalButtonGroupArray(this.context.horizontalButtonGroupArray);
            this.context.layoutButtonGroupArray[index] = "";
            this.context.setLayoutButtonGroupArray(this.context.layoutButtonGroupArray);
            this.context.valueButtonGroupArray[index] = 0;
            this.context.setValueButtonGroupArray(this.context.valueButtonGroupArray);
            this.context.labelButtonGroupArray[index] = 0;
            this.context.setLabelButtonGroupArray(this.context.labelButtonGroupArray);
            this.context.bothArrayButtonGroupArray[index] = 0;
            this.context.setBothArrayButtonGroupArray(this.context.bothArrayButtonGroupArray);            
            this.context.returnValueButtonGroupArray[index] = "";
            this.context.setReturnValueButtonGroupArray(this.context.returnValueButtonGroupArray);
            this.context.conditionalLogicButtonGroupArray[index] = 0;
            this.context.setConditionalLogicButtonGroupArray(this.context.conditionalLogicButtonGroupArray);
            this.context.wrapperAttributesButtonGroupArray[index] = "";
            this.context.setWrapperAttributesButtonGroupArray(this.context.wrapperAttributesButtonGroupArray);
        }
        if(this.context.fieldTypeArray[index].label === "True/False") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "True/False", value: "True/False"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.messageTrueFalseArray[index] = "";
            this.context.setMessageTrueFalseArray(this.context.messageTrueFalseArray);
            this.context.defaultTrueFalseArray[index] = 0;
            this.context.setDefaultTrueFalseArray(this.context.defaultTrueFalseArray);
            this.context.stylisedUiTrueFalseArray[index] = 0;
            this.context.setStylisedUiTrueFalseArray(this.context.stylisedUiTrueFalseArray);
            this.context.conditionalLogicTrueFalseArray[index] = 0;
            this.context.setConditionalLogicTrueFalseArray(this.context.conditionalLogicTrueFalseArray);
            this.context.wrapperAttributesTrueFalseArray[index] = "";
            this.context.setWrapperAttributesTrueFalseArray(this.context.wrapperAttributesTrueFalseArray);
        }
        if(this.context.fieldTypeArray[index].label === "Link") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Link", value: "Link"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.linkArrayLinkArray[index] = 0;
            this.context.setLinkArrayLinkArray(this.context.linkArrayLinkArray);
            this.context.linkUrlLinkArray[index] = 0;
            this.context.setLinkUrlLinkArray(this.context.linkUrlLinkArray);
            this.context.returnValueLinkArray[index] = "";
            this.context.setReturnValueLinkArray(this.context.returnValueLinkArray);
            this.context.conditionalLogicLinkArray[index] = 0;
            this.context.setConditionalLogicLinkArray(this.context.conditionalLogicLinkArray);
            this.context.wrapperAttributesLinkArray[index] = "";
            this.context.setWrapperAttributesLinkArray(this.context.wrapperAttributesLinkArray);
        }
        if(this.context.fieldTypeArray[index].label === "Post Object") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Post Object", value: "Post Object"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypePostObjectArray[index] = "";
            this.context.setFilterByPostTypePostObjectArray(this.context.filterByPostTypePostObjectArray);
            this.context.filterByTaxonomyPostObjectArray[index] = "";
            this.context.setFilterByTaxonomyPostObjectArray(this.context.filterByTaxonomyPostObjectArray);
            this.context.allowNullPostObjectArray[index] = 0;
            this.context.setAllowNullPostObjectArray(this.context.allowNullPostObjectArray);
            this.context.selectMultipleValuesPostObjectArray[index] = 0;
            this.context.setSelectMultipleValuesPostObjectArray(this.context.selectMultipleValuesPostObjectArray);
            this.context.postObjectPostObjectArray[index] = 0;
            this.context.setPostObjectPostObjectArray(this.context.postObjectPostObjectArray);
            this.context.postIdPostObjectArray[index] = 0;
            this.context.setPostIdPostObjectArray(this.context.postIdPostObjectArray);
            this.context.returnFormatPostObjectArray[index] = "";
            this.context.setReturnFormatPostObjectArray(this.context.returnFormatPostObjectArray);
            this.context.conditionalLogicPostObjectArray[index] = 0;
            this.context.setConditionalLogicPostObjectArray(this.context.conditionalLogicPostObjectArray);
            this.context.wrapperAttributesPostObjectArray[index] = "";
            this.context.setWrapperAttributesPostObjectArray(this.context.wrapperAttributesPostObjectArray);
        }
        if(this.context.fieldTypeArray[index].label === "Page Link") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Page Link", value: "Page Link"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypePageLinkArray[index] = "";
            this.context.setFilterByPostTypePageLinkArray(this.context.filterByPostTypePageLinkArray);
            this.context.filterByTaxonomyPageLinkArray[index] = "";
            this.context.setFilterByTaxonomyPageLinkArray(this.context.filterByTaxonomyPageLinkArray);
            this.context.allowNullPageLinkArray[index] = 0;
            this.context.setAllowNullPageLinkArray(this.context.allowNullPageLinkArray);
            this.context.allowArchivesUrlsPageLinkArray[index] = 0;
            this.context.setAllowArchivesUrlsPageLinkArray(this.context.allowArchivesUrlsPageLinkArray);
            this.context.selectMultipleValuesPageLinkArray[index] = 0;
            this.context.setSelectMultipleValuesPageLinkArray(this.context.selectMultipleValuesPageLinkArray);
            this.context.conditionalLogicPageLinkArray[index] = 0;
            this.context.setConditionalLogicPageLinkArray(this.context.conditionalLogicPageLinkArray);
            this.context.wrapperAttributesPageLinkArray[index] = "";
            this.context.setWrapperAttributesPageLinkArray(this.context.wrapperAttributesPageLinkArray);
        }
        if(this.context.fieldTypeArray[index].label === "Relationship") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Relationship", value: "Relationship"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByPostTypeRelationshipArray[index] = "";
            this.context.setFilterByPostTypeRelationshipArray(this.context.filterByPostTypeRelationshipArray);
            this.context.filterByTaxonomyRelationshipArray[index] = "";
            this.context.setFilterByTaxonomyRelationshipArray(this.context.filterByTaxonomyRelationshipArray);
            this.context.searchRelationshipArray[index] = 0;
            this.context.setSearchRelationshipArray(this.context.searchRelationshipArray);
            this.context.postTypeRelationshipArray[index] = 0;
            this.context.setPostTypeRelationshipArray(this.context.postTypeRelationshipArray);
            this.context.taxonomyRelationshipArray[index] = 0;
            this.context.setTaxonomyRelationshipArray(this.context.taxonomyRelationshipArray);
            this.context.filtersRelationshipArray[index] = "";
            this.context.setFiltersRelationshipArray(this.context.filtersRelationshipArray);
            this.context.featuredImageRelationshipArray[index] = 0;
            this.context.setFeaturedImageRelationshipArray(this.context.featuredImageRelationshipArray);
            this.context.elementsRelationshipArray[index] = "";
            this.context.setElementsRelationshipArray(this.context.elementsRelationshipArray);
            this.context.minimumPostsRelationshipArray[index] = "";
            this.context.setMinimumPostsRelationshipArray(this.context.minimumPostsRelationshipArray);
            this.context.maximumPostsRelationshipArray[index] = "";
            this.context.setMaximumPostsRelationshipArray(this.context.maximumPostsRelationshipArray);
            this.context.postObjectRelationshipArray[index] = 0;
            this.context.setPostObjectRelationshipArray(this.context.postObjectRelationshipArray);
            this.context.postIdRelationshipArray[index] = 0;
            this.context.setPostIdRelationshipArray(this.context.postIdRelationshipArray);
            this.context.returnFormatRelationshipArray[index] = "";
            this.context.setReturnFormatRelationshipArray(this.context.returnFormatRelationshipArray);
            this.context.conditionalLogicRelationshipArray[index] = 0;
            this.context.setConditionalLogicRelationshipArray(this.context.conditionalLogicRelationshipArray);
            this.context.wrapperAttributesRelationshipArray[index] = "";
            this.context.setWrapperAttributesRelationshipArray(this.context.wrapperAttributesRelationshipArray);
        }
        if(this.context.fieldTypeArray[index].label === "Taxonomy") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Taxonomy", value: "Taxonomy"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.taxonomyTaxonomyArray[index] = "";
            this.context.setTaxonomyTaxonomyArray(this.context.taxonomyTaxonomyArray);
            this.context.appearanceTaxonomyArray[index] = "";
            this.context.setAppearanceTaxonomyArray(this.context.appearanceTaxonomyArray);
            this.context.createTermsTaxonomyArray[index] = 0;
            this.context.setCreateTermsTaxonomyArray(this.context.createTermsTaxonomyArray);
            this.context.saveTermsTaxonomyArray[index] = 0;
            this.context.setSaveTermsTaxonomyArray(this.context.saveTermsTaxonomyArray);
            this.context.loadTermsTaxonomyArray[index] = 0;
            this.context.setLoadTermsTaxonomyArray(this.context.loadTermsTaxonomyArray);
            this.context.termObjectTaxonomyArray[index] = 0;
            this.context.setTermObjectTaxonomyArray(this.context.termObjectTaxonomyArray);
            this.context.termIdTaxonomyArray[index] = 0;
            this.context.setTermIdTaxonomyArray(this.context.termIdTaxonomyArray);
            this.context.returnValueTaxonomyArray[index] = "";
            this.context.setReturnValueTaxonomyArray(this.context.returnValueTaxonomyArray);
            this.context. conditionalLogicTaxonomyArray[index] = 0;
            this.context.setConditionalLogicTaxonomyArray(this.context.conditionalLogicTaxonomyArray);
            this.context.wrapperAttributesTaxonomyArray[index] = "";
            this.context.setWrapperAttributesTaxonomyArray(this.context.wrapperAttributesTaxonomyArray);
        }
        if(this.context.fieldTypeArray[index].label === "User") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "User", value: "User"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.filterByRoleUserArray[index] = "";
            this.context.setFilterByRoleUserArray(this.context.filterByRoleUserArray);
            this.context.allowNullUserArray[index] = 0;
            this.context.setAllowNullUserArray(this.context.allowNullUserArray);
            this.context.selectMultipleValuesUserArray[index] = 0;
            this.context.setSelectMultipleValuesUserArray(this.context.selectMultipleValuesUserArray);
            this.context.userArrayUserArray[index] = 0;
            this.context.setUserArrayUserArray(this.context.userArrayUserArray);
            this.context.userObjectUserArray[index] = 0;
            this.context.setUserObjectUserArray(this.context.userObjectUserArray);
            this.context.userIdUserArray[index] = 0;
            this.context.setUserIdUserArray(this.context.userIdUserArray);
            this.context.returnFormatUserArray[index] = "";
            this.context.setReturnFormatUserArray(this.context.returnFormatUserArray);
            this.context.conditionalLogicUserArray[index] = 0;
            this.context.setConditionalLogicUserArray(this.context.conditionalLogicUserArray);
            this.context.wrapperAttributesUserArray[index] = "";
            this.context.setWrapperAttributesUserArray(this.context.wrapperAttributesUserArray);
        }
        if(this.context.fieldTypeArray[index].label === "Google Map") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Google Map", value: "Google Map"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.latitudeGoogleMapArray[index] = "";
            this.context.setLatitudeGoogleMapArray(this.context.latitudeGoogleMapArray);
            this.context.longitudeGoogleMapArray[index] = "";
            this.context.setLongitudeGoogleMapArray(this.context.longitudeGoogleMapArray);
            this.context.centerGoogleMapArray[index] = "";
            this.context.setCenterGoogleMapArray(this.context.centerGoogleMapArray);
            this.context.setZoomGoogleMapArray[index] = "";
            this.context.setZoomGoogleMapArray(this.context.zoomGoogleMapArray);
            this.context.heightGoogleMapArray[index] = "";
            this.context.setHeightGoogleMapArray(this.context.heightGoogleMapArray);
            this.context.conditionalLogicGoogleMapArray[index] = 0;
            this.context.setConditionalLogicGoogleMapArray(this.context.conditionalLogicGoogleMapArray);
            this.context.wrapperAttributesGoogleMapArray[index] = "";
            this.context.setWrapperAttributesGoogleMapArray(this.context.wrapperAttributesGoogleMapArray);
        }
        if(this.context.fieldTypeArray[index].label === "Date Picker") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Date Picker", value: "Date Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.dateMonthYearDisplayFormatDatePickerArray[index] = "d/m/y";
            this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray);
            this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index] = false;
            this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray);
            this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index] = false;
            this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray);
            this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index] = false;
            this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray);
            this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index] = false;
            this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray);
            this.context.dateMonthYearReturnFormatDatePickerArray[index] = "d/m/y";
            this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray);
            this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = false;
            this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray);
            this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = false;
            this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray);
            this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = false;
            this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray);
            this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = false;
            this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray);
            this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = false;
            this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray)
            this.context.weekStartsOnDatePickerArray[index] = { label: "Monday", value: "Monday" };
            this.context.setWeekStartsOnDatePickerArray(this.context.weekStartsOnDatePickerArray);
            this.context.conditionalLogicDatePickerArray[index] = 0;
            this.context.setConditionalLogicDatePickerArray(this.context.conditionalLogicDatePickerArray);
            this.context.wrapperAttributesDatePickerArray[index] = "";
            this.context.setWrapperAttributesDatePickerArray(this.context.wrapperAttributesDatePickerArray);
        }
        if(this.context.fieldTypeArray[index].label === "Date Time Picker") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Date Time Picker", value: "Date Time Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = "d/m/y g:i a";
            this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray);
            this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = false;
            this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray);
            this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = false;
            this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray);            
            this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = false;
            this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray);
            this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] = false;
            this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray);            
            this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = "d/m/y g:i a";
            this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray);
            this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = false;
            this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray);
            this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = false;
            this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray);
            this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = false;
            this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray);
            this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = false;
            this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray);
            this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] = false;            
            this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray);
            this.context.weekStartsOnDateTimePickerArray[index] = { label: "Monday", value: "Monday" };
            this.context.setWeekStartsOnDateTimePickerArray(this.context.weekStartsOnDateTimePickerArray);
            this.context.conditionalLogicDateTimePickerArray[index] = 0;
            this.context.setConditionalLogicDateTimePickerArray(this.context.conditionalLogicDateTimePickerArray);
            this.context.wrapperAttributesDateTimePickerArray[index] = "";
            this.context.setWrapperAttributesDateTimePickerArray(this.context.wrapperAttributesDateTimePickerArray);
        }
        if(this.context.fieldTypeArray[index].label === "Time Picker") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Time Picker", value: "Time Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.hourMinuteSecondDisplayFormatTimePickerArray[index] = "g:i a";
            this.context.setHourMinuteSecondDisplayFormatTimePickerArray(this.context.hourMinuteSecondDisplayFormatTimePickerArray);
            this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index] = false;
            this.context.setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray(this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray);
            this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index] = false;
            this.context.setCheckedHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray);
            this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index] = false;
            this.context.setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray);
            this.context.hourMinuteSecondReturnFormatTimePickerArray[index] = "g:i a";
            this.context.setHourMinuteSecondReturnFormatTimePickerArray(this.context.hourMinuteSecondReturnFormatTimePickerArray);
            this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index] = false;
            this.context.setCheckedHourMinuteMeridiemReturnFormatTimePickerArray(this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray);
            this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index] = false;
            this.context.setCheckedHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedHourMinuteSecondReturnFormatTimePickerArray);
            this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index] = false;
            this.context.setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray);
            this.context.conditionalLogicTimePickerArray[index] = 0;
            this.context.setConditionalLogicTimePickerArray(this.context.conditionalLogicTimePickerArray);
            this.context.wrapperAttributesTimePickerArray[index] = "";
            this.context.setWrapperAttributesTimePickerArray(this.context.wrapperAttributesTimePickerArray);
        }
        if(this.context.fieldTypeArray[index].label === "Color Picker") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldNameArray[index] = "";
            this.context.setFieldNameArray(this.context.fieldNameArray);
            this.context.fieldTypeArray[index]= {label: "Color Picker", value: "Color Picker"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.requiredArray[index] = 0;
            this.context.setRequiredArray(this.context.requiredArray);
            this.context.defaultValueColorPickerArray[index] = "";
            this.context.setDefaultValueColorPickerArray(this.context.defaultValueColorPickerArray);
            this.context.conditionalLogicColorPickerArray[index] = 0;
            this.context.setConditionalLogicColorPickerArray(this.context.conditionalLogicColorPickerArray);
            this.context.wrapperAttributesColorPickerArray[index] = "";
            this.context.setWrapperAttributesColorPickerArray(this.context.wrapperAttributesColorPickerArray);
        }
        if(this.context.fieldTypeArray[index].label === "Message") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index]= {label: "Message", value: "Message"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.messageMessageArray[index] = "";
            this.context.setMessageMessageArray(this.context.messageMessageArray);
            this.context.newLinesMessageArray[index] = { label: "Automatically add paragraphs", value: "Automatically add paragraphs" };
            this.context.setNewLinesMessageArray(this.context.newLinesMessageArray);
            this.context.escapeHtmlMessageArray[index] = 0;
            this.context.setEscapeHtmlMessageArray(this.context.escapeHtmlMessageArray);
            this.context.conditionalLogicMessageArray[index] = 0;
            this.context.setConditionalLogicMessageArray(this.context.conditionalLogicMessageArray);
            this.context.wrapperAttributesMessageArray[index] = "";
            this.context.setWrapperAttributesMessageArray(this.context.wrapperAttributesMessageArray);       
        }
        if(this.context.fieldTypeArray[index].label === "Accordion") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index]= {label: "Accordion", value: "Accordion"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.instructionsArray[index] = "";
            this.context.setInstructionsArray(this.context.instructionsArray);
            this.context.openAccordionArray[index] = 0;
            this.context.setOpenAccordionArray(this.context.openAccordionArray);
            this.context.multiExpandAccordionArray[index] = 0;
            this.context.setMultiExpandAccordionArray(this.context.multiExpandAccordionArray);
            this.context.endPointAccordionArray[index] = 0;
            this.context.setEndPointAccordionArray(this.context.endPointAccordionArray);
            this.context.conditionalLogicAccordionArray[index] = 0;
            this.context.setConditionalLogicAccordionArray(this.context.conditionalLogicAccordionArray);
        }
        if(this.context.fieldTypeArray[index].label === "Tab") {
            this.context.fieldIdArray[index] = 0;
            this.context.setFieldIdArray(this.context.fieldIdArray);
            this.context.fieldLabelArray[index] = "";
            this.context.setFieldLabelArray(this.context.fieldLabelArray);
            this.context.fieldTypeArray[index]= {label: "Tab", value: "Tab"}; 
            this.context.setFieldTypeArray(this.context.fieldTypeArray);
            this.context.placementTabArray[index] = { label: "Top aligned", value: "Top aligned" };
            this.context.setPlacementTabArray(this.context.placementTabArray);
            this.context.endPointTabArray[index] = 0;
            this.context.setEndPointTabArray(this.context.endPointTabArray);
            this.context.conditionalLogicTabArray[index] = 0;
            this.context.setConditionalLogicTabArray(this.context.conditionalLogicTabArray);
        }
    }


    render() {      
            return(
            (this.context.addedFieldsComponentArray.length > 0) ?
            <div >
                {this.context.addedFieldsComponentArray.map((addedFieldComponent, index) => {
                return(
                <>
                <table className="border">
                    <tr style={{backgroundColor: "#00a699"}} className="border">
                        <td style={{width: "34%"}} colspan="1"> <div className="numberCircle">{index+1}</div></td>
                        <td className="Order" style={{width: "34%"}} colspan="3">{this.context.fieldLabelArray[index]} <div className="LabelHover" ><a href="#" style={{color: "white"}} onClick={(event)=>{this.showClosedFieldComponent(index);}}>Edit</a><a href="#" style={{color: "white"}}>Duplicate</a><a href="#" style={{color: "white"}}>Move</a><a href="#" style={{color: "white"}} onClick={(event)=>{this.deleteClosedFieldComponent(index);}}>Delete</a> </div></td>
                        <td style={{width: "34%"}} colspan="34">{this.context.fieldNameArray[index]}</td>
                        <td style={{width: "34%"}} colspan="34">{this.context.fieldTypeArray[index].label}</td>
                    </tr>
                </table>
                    
                    
                
                <table className="border field-table" style={{display: (this.checkClosedField(index)) ? "none" : "block"}}>
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> 
                            <label><b>Field Label</b></label> 
                                <p>
                                    <i>This is the name which will appear on the EDIT page</i>
                                </p>
                            </td>
                        <td className="border" colspan="9"><input className="form-control" type="text" id="fieldlabel" value={this.context.fieldLabelArray[index]} onChange={(event)=>{ this.context.fieldLabelArray[index] = event.target.value; this.context.setFieldLabelArray(this.context.fieldLabelArray); }}></input></td>
                    </tr>
                    { !((this.context.fieldTypeArray[index].label === "Message") || (this.context.fieldTypeArray[index].label === "Accordion") || (this.context.fieldTypeArray[index].label === "Tab")) ? 
                    <tr className="border col-md-12">
                        <td  className="border" style={{width: "5%"}}> <label><b>Field Name</b></label><p><i>Single word, no spaces. Underscores and dashes allowed</i></p></td>
                        <td className="border" colspan="9"><input className="form-control" type="text" id="fieldname" value={this.context.fieldNameArray[index]} onChange={(event)=>{ this.context.fieldNameArray[index] = event.target.value; this.context.setFieldNameArray(this.context.fieldNameArray); }}></input></td>
                    </tr>
                    : "" }
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Field Type</b></label></td>
                        <td className="border" colspan="9">
                            <Select value={this.context.fieldTypeArray[index]} options={this.optionsFieldType} onChange={(value) => {this.context.fieldTypeArray[index] = value; this.context.setFieldTypeArray(this.context.fieldTypeArray); this.updateFieldComponentFieldTypeChange(index);}}></Select>
                        </td>
                    </tr>
                    { !((this.context.fieldTypeArray[index].label === "Message") || (this.context.fieldTypeArray[index].label === "Tab")) ? 
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Instructions</b></label><p><i>Instructions for authors. Shown when submitting data</i></p> </td>
                        <td className="border" colspan="9">
                            <textarea class="form-control rounded-0" id="exampleFormControlTextarea2" rows="3" value={this.context.instructionsArray[index]} onChange={(event)=>{this.context.instructionsArray[index] = event.target.value; this.context.setInstructionsArray(this.context.instructionsArray); }}></textarea>
                        </td>
                    </tr>
                    : "" }
                    {!((this.context.fieldTypeArray[index].label === "Message") || (this.context.fieldTypeArray[index].label === "Accordion") || (this.context.fieldTypeArray[index].label === "Tab")) ? 
                    <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Required?</b></label></td>
                        <td className="border" colspan="9">
                            <label className="switch">
                                <input type="checkbox" checked={this.checkRequiredArray(index)} onClick={(event)=>{if(event.target.checked){this.setState({toggleDisplay: "yes"}); this.context.requiredArray[index]=1; this.context.setRequiredArray(this.context.requiredArray); } else {this.setState({toggleDisplay: "no"}); this.context.requiredArray[index]=0; this.context.setRequiredArray(this.context.requiredArray);}}}/>
                                <span className="slider" style={{textAlign: (this.state.toggleDisplay == "yes") ? "left" : "right"}}>{this.state.toggleDisplay}</span>                                
                            </label>
                        </td>
                    </tr>
                    : "" }
                    { (this.context.fieldTypeArray[index].label === "Text") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="textdefaultvalue" value={this.context.defaultValueArray[index]} onChange={(event)=>{this.context.defaultValueArray[index] = event.target.value; this.context.setDefaultValueArray(this.context.defaultValueArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="textplaceholdertext" value={this.context.placeHolderTextArray[index]} onChange={(event)=>{this.context.placeHolderTextArray[index] = event.target.value; this.context.setPlaceHolderTextArray(this.context.placeHolderTextArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="textprepend" value={this.context.prependArray[index]} onChange={(event)=>{this.context.prependArray[index] = event.target.value; this.context.setPrependArray(this.context.prependArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="textappend" value={this.context.appendArray[index]} onChange={(event)=>{this.context.appendArray[index] = event.target.value; this.context.setAppendArray(this.context.appendArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Character Limit</b></label><p><i>Leave blank for no limit</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="number" id="textcharacterlimit" value={this.context.characterLimitArray[index]} onChange={(event)=>{this.context.characterLimitArray[index] = event.target.value; this.context.setCharacterLimitArray(this.context.characterLimitArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicArray[index] = 1; this.context.setConditionalLogicArray(this.context.conditionalLogicArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicArray[index] = 0; this.context.setConditionalLogicArray(this.context.conditionalLogicArray);}  }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesArray[index][0].width} onChange={(event)=>{ this.context.wrapperAttributesArray[index][0].width = event.target.value; this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesArray[index][1].class} onChange={(event)=>{ this.context.wrapperAttributesArray[index][1].class = event.target.value; this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesArray[index][2].id} onChange={(event)=>{ this.context.wrapperAttributesArray[index][2].id = event.target.value; this.context.setWrapperAttributesArray(this.context.wrapperAttributesArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}) }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                        </>
                    : (this.context.fieldTypeArray[index].label === "Text Area") ?
                    <>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="textarea" id="textareadefaultvalue" value={this.context.defaultValueTextAreaArray[index]} onChange={(event)=>{this.context.defaultValueTextAreaArray[index] = event.target.value; this.context.setDefaultValueTextAreaArray(this.context.defaultValueTextAreaArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="textareaplaceholdertext" value={this.context.placeHolderTextTextAreaArray[index]} onChange={(event)=>{this.context.placeHolderTextTextAreaArray[index] = event.target.value; this.context.setPlaceHolderTextTextAreaArray(this.context.placeHolderTextTextAreaArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Character Limit</b></label><p><i>Leave blank for no limit</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="number" id="textareacharacterlimit" value={this.context.characterLimitTextAreaArray[index]} onChange={(event)=>{this.context.characterLimitTextAreaArray[index] = event.target.value; this.context.setCharacterLimitTextAreaArray(this.context.characterLimitTextAreaArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Rows</b></label><p><i>Sets the textarea height</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" placeholder="8" type="number" value={this.context.rowsTextAreaArray[index]} onChange={(event)=>{this.context.rowsTextAreaArray[index] = event.target.value; this.context.setRowsTextAreaArray(this.context.rowsTextAreaArray);}} id="rows"></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>New Lines</b><p><i>Controls how new lines are rendered</i></p></label></td>
                            <td className="border" colspan="9">
                                <Select value={this.context.newLinesTextAreaArray[index]} options={this.optionsNewLine} onChange={(value) => { this.context.newLinesTextAreaArray[index] = value; this.context.setNewLinesTextAreaArray(this.context.newLinesTextAreaArray); }}></Select>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                            <td className="border" colspan="9">
                                <label className="switch">
                                    <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicTextAreaArray[index] = 1; this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray);} else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicTextAreaArray[index] = 0; this.context.setConditionalLogicTextAreaArray(this.context.conditionalLogicTextAreaArray);} }}/>
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                    
                                </label>
                            </td>
                        </tr>
                        <tr className="border col-md-4">
                            <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">width</label>
                                <input className="form-control" type="number" value={this.context.wrapperAttributesTextAreaArray[index][0].width} onChange={(event)=>{ this.context.wrapperAttributesTextAreaArray[index][0].width = event.target.value; this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray); }}></input>
                                <label className="border mb-0">%</label>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">class</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesTextAreaArray[index][1].class} onChange={(event)=>{ this.context.wrapperAttributesTextAreaArray[index][1].class = event.target.value; this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray); }}></input>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">id</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesTextAreaArray[index][2].id} onChange={(event)=>{ this.context.wrapperAttributesTextAreaArray[index][2].id = event.target.value; this.context.setWrapperAttributesTextAreaArray(this.context.wrapperAttributesTextAreaArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                            <td className="border" colspan="9">
                                <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" colspan="12">
                                <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                            </td>
                        </tr>
                    </>
                    : (this.context.fieldTypeArray[index].label === "Number") ?
                    <>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="numberdefaultvalue" value={this.context.defaultValueNumberArray[index]} onChange={(event) => {this.context.defaultValueNumberArray[index] = event.target.value; this.context.setDefaultValueNumberArray(this.context.defaultValueNumberArray);}} ></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="numberplaceholdertext" value={this.context.placeHolderTextNumberArray[index]} onChange={(event) => {this.context.placeHolderTextNumberArray[index] = event.target.value; this.context.setPlaceHolderTextNumberArray(this.context.setPlaceHolderTextNumberArray);} }></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="numberprepend" value={this.context.prependNumberArray[index]} onChange={(event)=>{this.context.prependNumberArray[index] = event.target.value; this.context.setPrependNumberArray(this.context.prependNumberArray);}}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="numberappend" value={this.context.appendNumberArray[index]} onChange={(event)=>{this.context.appendNumberArray[index] = event.target.value; this.context.setAppendNumberArray(this.context.appendNumberArray);}}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Minimum Value</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="number" id="numberminimumvalue" value={this.context.minimumValueNumberArray[index]} onChange={(event)=>{this.context.minimumValueNumberArray[index] = event.target.value; this.context.setMinimumValueNumberArray(this.context.minimumValueNumberArray);}}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Maximum Value</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="number" id="numbermaximumvalue" value={this.context.maximumValueNumberArray[index]} onChange={(event)=>{this.context.maximumValueNumberArray[index] = event.target.value; this.context.setMaximumValueNumberArray(this.context.maximumValueNumberArray);}}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Step Size</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="numberstepsize" value={this.context.stepSizeNumberArray[index]} onChange={(event) => {this.context.stepSizeNumberArray[index] = event.target.value; this.context.setStepSizeNumberArray(this.context.setStepSizeNumberArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                        <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                        <td className="border" colspan="9">
                            <label className="switch">
                                <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicNumberArray[index] = 1; this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicNumberArray[index] = 0; this.context.setConditionalLogicNumberArray(this.context.conditionalLogicNumberArray); }}}/>
                                <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                
                            </label>
                        </td>
                        </tr>
                        <tr className="border col-md-4">
                            <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">width</label>
                                <input className="form-control" type="number" value={this.context.wrapperAttributesNumberArray[index][0].width} onBlur={(event)=>{if(this.context.wrapperAttributesNumberArray[index] == "") { console.log("width"); this.context.wrapperAttributesNumberArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesNumberArray[index][0] = width; this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray); }}></input>
                                <label className="border mb-0">%</label>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">class</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][1].class} onBlur={(event)=>{ if(this.context.wrapperAttributesNumberArray[index] == "") { console.log("class"); this.context.wrapperAttributesNumberArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesNumberArray[index][1] = classWrapper; this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray); }}></input>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">id</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][2].id} onBlur={(event)=>{ if(this.context.wrapperAttributesNumberArray[index] == "") { console.log("id"); this.context.wrapperAttributesNumberArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesNumberArray[index][2] = id; this.context.setWrapperAttributesNumberArray(this.context.wrapperAttributesNumberArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                            <td className="border" colspan="9">
                                <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" colspan="12">
                                <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                            </td>
                        </tr>
                    </> 
                    : (this.context.fieldTypeArray[index].label === "Range") ? 
                    <>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="rangedefaultvalue" value={this.context.defaultValueRangeArray[index]} onChange={(event)=>{this.context.defaultValueRangeArray[index] = event.target.value; this.context.setDefaultValueRangeArray(this.context.defaultValueRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Minimum Value</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" placeholder="0" type="number" id="rangeminimumvalue" value={this.context.minimumValueRangeArray[index]} onChange={(event)=>{this.context.minimumValueRangeArray[index] = event.target.value; this.context.setMinimumValueRangeArray(this.context.minimumValueRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Maximum Value</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" placeholder="100" type="number" id="rangemaximumvalue" value={this.context.maximumValueRangeArray[index]} onChange={(event)=>{this.context.maximumValueRangeArray[index] = event.target.value; this.context.setMaximumValueRangeArray(this.context.maximumValueRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Step Size</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" placeholder="1" type="number" id="rangestepsize" value={this.context.stepSizeRangeArray[index]} onChange={(event)=>{this.context.stepSizeRangeArray[index] = event.target.value; this.context.setStepSizeRangeArray(this.context.stepSizeRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="rangeprepend" value={this.context.prependRangeArray[index]} onChange={(event) => {this.context.prependRangeArray[index] = event.target.value; this.context.setPrependRangeArray(this.context.prependRangeArray); }}></input>
                                </td>
                            </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="text" id="rangeappend" value={this.context.appendRangeArray[index]} onChange={(event) => {this.context.appendRangeArray[index] = event.target.value; this.context.setAppendRangeArray(this.context.appendRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicRangeArray[index] = 1; this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicRangeArray[index] = 0; this.context.setConditionalLogicRangeArray(this.context.conditionalLogicRangeArray);}}}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                        <tr className="border col-md-4">
                            <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">width</label>
                                <input className="form-control" type="number" value={this.context.wrapperAttributesNumberArray[index][0].width} onBlur={(event)=>{if(this.context.wrapperAttributesRangeArray[index] == "") { console.log("width"); this.context.wrapperAttributesRangeArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesRangeArray[index][0] = width; this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray); }}></input>
                                <label className="border mb-0">%</label>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">class</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][1].class} onBlur={(event)=>{ if(this.context.wrapperAttributesRangeArray[index] == "") { console.log("class"); this.context.wrapperAttributesRangeArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesRangeArray[index][1] = classWrapper; this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray); }}></input>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">id</label>
                                <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][2].id} onBlur={(event)=>{ if(this.context.wrapperAttributesRangeArray[index] == "") { console.log("id"); this.context.wrapperAttributesRangeArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesRangeArray[index][2] = id; this.context.setWrapperAttributesRangeArray(this.context.wrapperAttributesRangeArray); }}></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                            <td className="border" colspan="9">
                                <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents});}}>Close Field</button>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" colspan="12">
                                <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                            </td>
                        </tr>
                    </>

                    : (this.context.fieldTypeArray[index].label === "Email") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="emaildefaultvalue" value={this.context.defaultValueEmailArray[index]} onChange={(event)=>{this.context.defaultValueEmailArray[index] = event.target.value; this.context.setDefaultValueEmailArray(this.context.defaultValueEmailArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="emailplaceholdertext" value={this.context.placeHolderTextEmailArray[index]} onChange={(event)=>{this.context.placeHolderTextEmailArray[index] = event.target.value; this.context.setPlaceHolderTextEmailArray(this.context.placeHolderTextEmailArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="emailprepend" value={this.context.prependEmailArray[index]} onChange={(event) => {this.context.prependEmailArray[index] = event.target.value; this.context.setPrependEmailArray(this.context.prependEmailArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="emailappend" value={this.context.appendEmailArray[index]} onChange={(event) => {this.context.appendEmailArray[index] = event.target.value; this.context.setAppendEmailArray(this.context.appendEmailArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicEmailArray[index] = 1; this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray)} else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicEmailArray = 0; this.context.setConditionalLogicEmailArray(this.context.conditionalLogicEmailArray);} }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesNumberArray[index][0].width} onBlur={(event)=>{if(this.context.wrapperAttributesEmailArray[index] == "") { console.log("width"); this.context.wrapperAttributesEmailArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesEmailArray[index][0] = width; this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text"  value={this.context.wrapperAttributesNumberArray[index][1].class} onBlur={(event)=>{ if(this.context.wrapperAttributesEmailArray[index] == "") { console.log("class"); this.context.wrapperAttributesEmailArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesEmailArray[index][1] = classWrapper; this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][2].id} onBlur={(event)=>{ if(this.context.wrapperAttributesEmailArray[index] == "") { console.log("id"); this.context.wrapperAttributesEmailArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesEmailArray[index][2] = id; this.context.setWrapperAttributesEmailArray(this.context.wrapperAttributesEmailArray); }}></input>
                                </td>
                            </tr>
                                <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents});}}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                        </> :
                        (this.context.fieldTypeArray[index].label === "Url") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="urldefaultvalue" value={this.context.defaultValueUrlArray[index]} onChange={(event)=>{this.context.defaultValueUrlArray[index] = event.target.value; this.context.setDefaultValueUrlArray(this.context.defaultValueUrlArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="urlplaceholdertext" value={this.context.placeHolderTextUrlArray[index]} onChange={(event) => {this.context.placeHolderTextUrlArray[index] = event.target.value; this.context.setPlaceHolderTextUrlArray(this.context.placeHolderTextUrlArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicUrlArray[index] = 1; this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicUrlArray[index] = 0; this.context.setConditionalLogicUrlArray(this.context.conditionalLogicUrlArray);}}}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesNumberArray[index][0].width} onBlur={(event)=>{if(this.context.wrapperAttributesUrlArray[index] == "") { console.log("width"); this.context.wrapperAttributesUrlArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesUrlArray[index][0] = width; this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][1].class} onBlur={(event)=>{ if(this.context.wrapperAttributesUrlArray[index] == "") { console.log("class"); this.context.wrapperAttributesUrlArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesUrlArray[index][1] = classWrapper; this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][2].id} onBlur={(event)=>{ if(this.context.wrapperAttributesUrlArray[index] == "") { console.log("id"); this.context.wrapperAttributesUrlArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesUrlArray[index][2] = id; this.context.setWrapperAttributesUrlArray(this.context.wrapperAttributesUrlArray); }}></input>
                                </td>
                            </tr>
                                <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents});}}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                        </>
                        : (this.context.fieldTypeArray[index].label === "Password") ? 
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Placeholder Text</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="passwordplaceholdertext" value={this.context.placeHolderTextPasswordArray[index]} onChange={(event) => {this.context.placeHolderTextPasswordArray[index] = event.target.value; this.context.setPlaceHolderTextPasswordArray(this.context.placeHolderTextPasswordArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Prepend</b></label><p><i>Appears before the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="passwordprepend" value={this.context.prependPasswordArray[index]} onChange={(event)=>{this.context.prependPasswordArray[index] = event.target.value; this.context.setPrependPasswordArray(this.context.prependPasswordArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Append</b></label><p><i>Appears after the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="passwordappend" value={this.context.appendPasswordArray[index]} onChange={(event) => {this.context.appendPasswordArray[index] = event.target.value; this.context.setAppendPasswordArray(this.context.appendPasswordArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicPasswordArray[index] = 1; this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicPasswordArray[index] = 0; this.context.setConditionalLogicPasswordArray(this.context.conditionalLogicPasswordArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesNumberArray[index][0].width} onBlur={(event)=>{if(this.context.wrapperAttributesPasswordArray[index] == "") { console.log("width"); this.context.wrapperAttributesPasswordArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesPasswordArray[index][0] = width; this.context.setWrapperAttributesPasswordArray(this.context.wrapperAttributesPasswordArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][1].class} onBlur={(event)=>{ if(this.context.wrapperAttributesPasswordArray[index] == "") { console.log("class"); this.context.wrapperAttributesPasswordArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesPasswordArray[index][1] = classWrapper; this.context.setWrapperAttributesPasswordArray(this.context.wrapperAttributesPasswordArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesNumberArray[index][2].id} onBlur={(event)=>{ if(this.context.wrapperAttributesPasswordArray[index] == "") { console.log("id"); this.context.wrapperAttributesPasswordArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesPasswordArray[index][2] = id; this.context.setWrapperAttributesPasswordArray(this.context.wrapperAttributesPasswordArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents});}}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                        </>
                         : (this.context.fieldTypeArray[index].label === "Image") ? 
                         <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="imagearray" value="imagearray" checked={(this.context.imageArrayImageArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.imageArrayImageArray[index] = 1; this.context.imageUrlImageArray[index] = 0; this.context.imageIdImageArray[index] = 0; this.context.setImageArrayImageArray(this.context.imageArrayImageArray); this.context.setImageUrlImageArray(this.context.imageUrlImageArray); this.context.setImageIdImageArray(this.context.imageIdImageArray); this.context.returnFormatImageArray[index] = [{"imageArray": this.context.imageArrayImageArray[index]}, {"imageUrl": this.context.imageUrlImageArray[index]}, {"imageId": this.context.imageIdImageArray[index]} ]; this.context.setReturnFormatImageArray(this.context.returnFormatImageArray); }  }}/>
                                        <label for="imagearray">Image Array</label>
                                    </>
                                    <>
                                        <input type="radio" id="imageurl" value="imageurl" checked={(this.context.imageUrlImageArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.imageUrlImageArray[index] = 1; this.context.imageIdImageArray[index] = 0; this.context.imageArrayImageArray[index] = 0; this.context.setImageUrlImageArray(this.context.imageUrlImageArray); this.context.setImageIdImageArray(this.context.imageIdImageArray); this.context.setImageArrayImageArray(this.context.imageArrayImageArray); this.context.returnFormatImageArray[index] = [{"imageArray": this.context.imageArrayImageArray[index]}, {"imageUrl": this.context.imageUrlImageArray[index]}, {"imageId": this.context.imageIdImageArray[index]} ]; this.context.setReturnFormatImageArray(this.context.returnFormatImageArray); }  }}/>
                                        <label for="imageurl">Image URL</label>
                                    </>
                                    <>
                                        <input type="radio" id="imageid" value="imageid" checked={(this.context.imageIdImageArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.imageIdImageArray[index] = 1; this.context.imageArrayImageArray[index] = 0; this.context.imageUrlImageArray[index] = 0; this.context.setImageIdImageArray(this.context.imageIdImageArray); this.context.setImageArrayImageArray(this.context.imageArrayImageArray); this.context.setImageUrlImageArray(this.context.imageUrlImageArray);  this.context.returnFormatImageArray[index] = [{"imageArray": this.context.imageArrayImageArray[index]}, {"imageUrl": this.context.imageUrlImageArray[index]}, {"imageId": this.context.imageIdImageArray[index]} ]; this.context.setReturnFormatImageArray(this.context.returnFormatImageArray); }  }}/>
                                        <label for="imageid">Image ID</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Preview Size</b></label></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.previewSizeImageArray[index]} options={this.optionsImagePreviewSize} onChange={(value) => { this.context.previewSizeImageArray[index] = value; this.context.setPreviewSizeImageArray(this.context.previewSizeImageArray);}}></Select>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Library</b></label><p><i>Limit the media library choice</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="libraryall" value="libraryall" checked={(this.context.allImageArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.allImageArray[index] = 1; this.context.uploadedToPostImageArray[index] = 0; this.context.setAllImageArray(this.context.allImageArray); this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray); this.context.libraryImageArray[index]=[{"all": this.context.allImageArray[index]},{"uploadedToPost": this.context.uploadedToPostImageArray[index]}]; this.context.setLibraryImageArray(this.context.libraryImageArray); } }}/>
                                        <label for="libraryall">All</label>
                                    </>
                                    <>
                                        <input type="radio" id="libraryuploadedtopost" value="libraryuploadedtopost" checked={(this.context.uploadedToPostImageArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.uploadedToPostImageArray[index] = 1; this.context.allImageArray[index]= 0; this.context.setUploadedToPostImageArray(this.context.uploadedToPostImageArray); this.context.setAllImageArray(this.context.allImageArray); this.context.libraryImageArray[index]=[{"all": this.context.allImageArray[index]},{"uploadedToPost": this.context.uploadedToPostImageArray[index]}]; this.context.setLibraryImageArray(this.context.libraryImageArray); } }}/>
                                        <label for="libraryuploadedtopost">Uploaded to post</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Minimum</b></label><p><i>Restrict which images can be uploaded</i></p></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">Width</label>
                                    <input className="form-control" type="text" value={this.context.minimumImageArray[index][0].width} onChange={(event)=>{ this.context.minimumImageArray[index][0].width = event.target.value; this.context.setMinimumImageArray(this.context.minimumImageArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">Height</label>
                                    <input className="form-control" type="text" value={this.context.minimumImageArray[index][1].height} onChange={(event)=>{  this.context.minimumImageArray[index][1].height = event.target.value; this.context.setMinimumImageArray(this.context.minimumImageArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">File size</label>
                                    <input className="form-control" type="text" value={this.context.minimumImageArray[index][2].filesize} onChange={(event)=>{ this.context.minimumImageArray[index][2].filesize = event.target.value; this.context.setMinimumImageArray(this.context.minimumImageArray); }}></input>
                                    <label className="border mb-0">MB</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Maximum</b></label><p><i>Restrict which images can be uploaded</i></p></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">Width</label>
                                    <input className="form-control" type="text" value={this.context.maximumImageArray[index][0].width} onChange={(event)=>{ this.context.maximumImageArray[index][0].width = event.target.value; this.context.setMaximumImageArray(this.context.maximumImageArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">Height</label>
                                    <input className="form-control" type="text" value={this.context.maximumImageArray[index][1].height} onChange={(event)=>{ this.context.maximumImageArray[index][1].height = event.target.value; this.context.setMaximumImageArray(this.context.maximumImageArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">File size</label>
                                    <input className="form-control" type="text" value={this.context.maximumImageArray[index][2].filesize} onChange={(event)=>{ this.context.maximumImageArray[index][2].filesize = event.target.value; this.context.setMaximumImageArray(this.context.maximumImageArray); }}></input>
                                    <label className="border mb-0">MB</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Allowed file types</b></label><p><i>Comma separated list. Leave blank for all types</i></p></td>
                                <td className="border" colspan="9"><input className="form-control" type="text" id="imageallowedfiletype" value={this.context.allowedFileTypesImageArray[index]} onChange={(event) => {this.context.allowedFileTypesImageArray[index] = event.target.value; this.context.setAllowedFileTypesImageArray(this.context.allowedFileTypesImageArray);}}></input></td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicImageArray[index] = 1; this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicImageArray[index] = 0; this.context.setConditionalLogicImageArray(this.context.conditionalLogicImageArray);} }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesImageArray[index][0].width} onChange={(event)=>{ this.context.wrapperAttributesImageArray[index][0].width = event.target.value; this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesImageArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesImageArray[index][1].class} onChange={(event)=>{ this.context.wrapperAttributesImageArray[index][1].class = event.target.value; this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesImageArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesImageArray[index][2].id} onChange={(event)=>{ this.context.wrapperAttributesImageArray[index][2].id = event.target.value; this.context.setWrapperAttributesImageArray(this.context.wrapperAttributesImageArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                         </>
                        : (this.context.fieldTypeArray[index].label === "File") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="filearray" value="filearray" checked={(this.context.fileArrayFileArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) {  this.context.fileArrayFileArray[index] = 1; this.context.fileUrlFileArray[index] = 0; this.context.fileIdFileArray[index] = 0; this.context.setFileArrayFileArray(this.context.fileArrayFileArray); this.context.setFileUrlFileArray(this.context.fileUrlFileArray); this.context.setFileIdFileArray(this.context.fileIdFileArray); this.context.returnValueFileArray[index] = [{"fileArray": this.context.fileArrayFileArray[index]}, {"fileUrl": this.context.fileUrlFileArray[index]}, {"fileId": this.context.fileIdFileArray[index]} ]; this.context.setReturnValueFileArray(this.context.returnValueFileArray); }  }}/>
                                        <label for="filearray">File Array</label>
                                    </>
                                    <>
                                        <input type="radio" id="fileurl" value="fileurl" checked={(this.context.fileUrlFileArray[index]) ? true : false} onClick={(event)=>{ if(event.target.checked) {  this.context.fileUrlFileArray[index] = 1; this.context.fileIdFileArray[index] = 0; this.context.fileArrayFileArray[index] = 0; this.context.setFileUrlFileArray(this.context.fileUrlFileArray); this.context.setFileIdFileArray(this.context.fileIdFileArray); this.context.setFileArrayFileArray(this.context.fileArrayFileArray); this.context.returnValueFileArray[index] = [{"fileArray": this.context.fileArrayFileArray[index]}, {"fileUrl": this.context.fileUrlFileArray[index]}, {"fileId": this.context.fileIdFileArray[index]} ]; this.context.setReturnValueFileArray(this.context.returnValueFileArray); }  }}/>
                                        <label for="fileurl">File URL</label>
                                    </>
                                    <>
                                        <input type="radio" id="fileid" value="fileid" checked={(this.context.fileIdFileArray[index]) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.fileIdFileArray[index] = 1; this.context.fileArrayFileArray[index] = 0; this.context.fileUrlFileArray[index] = 0; this.context.setFileIdFileArray(this.context.fileIdFileArray); this.context.setFileArrayFileArray(this.context.fileArrayFileArray); this.context.setFileUrlFileArray(this.context.fileUrlFileArray);  this.context.returnValueFileArray[index] = [{"fileArray": this.context.fileArrayFileArray[index]}, {"fileUrl": this.context.fileUrlFileArray[index]}, {"fileId": this.context.fileIdFileArray[index]} ]; this.context.setReturnValueFileArray(this.context.returnValueFileArray);  } }}/>
                                        <label for="fileid">File ID</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Library</b></label><p><i>Limit the media library choice</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="fileall" value="fileall" checked={(this.context.allFileArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.allFileArray[index] = 1; this.context.uploadedToPostFileArray[index] = 0; this.context.setAllFileArray(this.context.allFileArray); this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray); this.context.libraryFileArray[index]=[{"all": this.context.allFileArray[index]},{"uploadedToPost": this.context.uploadedToPostFileArray[index]}]; this.context.setLibraryFileArray(this.context.libraryFileArray); } }}/>
                                        <label for="fileall">All</label>
                                    </>
                                    <>
                                        <input type="radio" id="fileuploadedtopost" value="fileuploadedtopost" checked={(this.context.uploadedToPostFileArray[index] == 1) ? true : false} onClick={(event)=>{ if(event.target.checked) { this.context.uploadedToPostFileArray[index] = 1; this.context.allFileArray[index]= 0; this.context.setUploadedToPostFileArray(this.context.uploadedToPostFileArray); this.context.setAllFileArray(this.context.allFileArray); this.context.libraryFileArray[index]=[{"all": this.context.allFileArray[index]},{"uploadedToPost": this.context.uploadedToPostFileArray[index]}]; this.context.setLibraryFileArray(this.context.libraryFileArray); } }}/>
                                        <label for="fileuploadedtopost">Uploaded to post</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Minimun</b></label><p><i>Restrict which files can be uploaded</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="col-md-2" for="minimumfilesize">File Size</label>
                                    <input className="col-md-9" type="text" id="minimumfile" name="minimumfile" value={this.context.minimumFileArray[index]} onChange={(event)=>{ this.context.minimumFileArray[index] = event.target.value; this.context.setMinimumFileArray(this.context.minimumFileArray); }}/>
                                    <label className="col-md-1" for="minimumfilemb">MB</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Maximum</b></label><p><i>Restrict which files can be uploaded</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="col-md-2" for="maximumfilesize">File Size</label>
                                    <input className="col-md-9" type="text" id="maximumfile" name="maximumfile" value={this.context.maximumFileArray[index]} onChange={(event)=>{ this.context.maximumFileArray[index] = event.target.value; this.context.setMaximumFileArray(this.context.maximumFileArray); }}/>
                                    <label className="col-md-1" for="maximumfilemb">MB</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Allowed file types</b></label><p><i>Comma separated list. Leave blank for all types</i></p></td>
                                <td className="border" colspan="9"><input className="form-control" type="text" id="fileallowedfiletype" value={this.context.allowedFileTypesFileArray[index]} onChange={(event) => {this.context.allowedFileTypesFileArray[index] = event.target.value; this.context.setAllowedFileTypesFileArray(this.context.allowedFileTypesFileArray);}}></input></td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){ this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicFileArray[index] = 1; this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray); } else { this.setState({conditionalLogic: "no"}); this.context.conditionalLogicFileArray[index] = 0; this.context.setConditionalLogicFileArray(this.context.conditionalLogicFileArray); }  }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={ this.context.wrapperAttributesFileArray[index][0].width } onChange={(event)=>{ this.context.wrapperAttributesFileArray[index][0].width = event.target.value; this.context.setWrapperAttributesFileArray(this.context.wrapperAttributesFileArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={ this.context.wrapperAttributesFileArray[index][1].class } onChange={(event)=>{ this.context.wrapperAttributesFileArray[index][1].class = event.target.value; this.context.setWrapperAttributesFileArray(this.context.wrapperAttributesFileArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={ this.context.wrapperAttributesFileArray[index][2].id } onChange={(event)=>{ this.context.wrapperAttributesFileArray[index][2].id = event.target.value; this.context.setWrapperAttributesFileArray(this.context.wrapperAttributesFileArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                        </>
                        : (this.context.fieldTypeArray[index].label === "Wysiwyg Editor") ? 
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p> </td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="wysiwygeditorTextarea2" rows="3" value={this.context.defaultValueWysiwygArray[index]} onChange={(event)=>{this.context.defaultValueWysiwygArray[index] = event.target.value; this.context.setDefaultValueWysiwygArray(this.context.defaultValueWysiwygArray); }}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Tabs</b></label></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.tabsWysiwygArray[index]} options={this.optionsTabs} onChange={(value) => {this.context.tabsWysiwygArray[index] = value; this.context.setTabsWysiwygArray(this.context.tabsWysiwygArray); }}></Select>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Toolbar</b></label></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.toolBarWysiwygArray[index]} options={this.optionsToolBar} onChange={(value) => { this.context.toolBarWysiwygArray[index] = value; this.context.setToolBarWysiwygArray(this.context.toolBarWysiwygArray); }}></Select>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Show Media Upload Buttons?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkShowMediaUploadButtons(index)} onClick={(event)=>{if(event.target.checked){this.setState({showMediaUploadButtons: "yes"}); this.context.showMediaUploadButtonsWysiwygArray[index] = 1; this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray); } else {this.setState({showMediaUploadButtons: "no"}); this.context.showMediaUploadButtonsWysiwygArray[index] = 0; this.context.setShowMediaUploadButtonsWysiwygArray(this.context.showMediaUploadButtonsWysiwygArray); }  }}/>
                                        <span className="slider" style={{textAlign: (this.state.showMediaUploadButtons == "yes") ? "left" : "right"}}>{this.state.showMediaUploadButtons}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Delay initialization?</b></label><p><i>TinyMCE will not be initialized until field is clicked</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkDelayInitialization(index)} onClick={(event)=>{if(event.target.checked){this.setState({delayInitialization: "yes"}); this.context.delayInitializationWysiwygArray[index] = 1; this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray); } else {this.setState({delayInitialization: "no"}); this.context.delayInitializationWysiwygArray[index] = 0; this.context.setDelayInitializationWysiwygArray(this.context.delayInitializationWysiwygArray);} }}/>
                                        <span className="slider" style={{textAlign: (this.state.delayInitialization == "yes") ? "left" : "right"}}>{this.state.delayInitialization}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicWysiwygArray[index] = 1; this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicWysiwygArray[index] = 0; this.context.setConditionalLogicWysiwygArray(this.context.conditionalLogicWysiwygArray);} }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesWysiwygArray[index][0].width} onChange={(event)=>{ this.context.wrapperAttributesWysiwygArray[index][0].width = event.target.value; this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesWysiwygArray[index][1].class} onChange={(event)=>{ this.context.wrapperAttributesWysiwygArray[index][1].class = event.target.value; this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesWysiwygArray[index][2].id} onChange={(event)=>{ this.context.wrapperAttributesWysiwygArray[index][2].id = event.target.value; this.context.setWrapperAttributesWysiwygArray(this.context.wrapperAttributesWysiwygArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>                                         
                       </>
                        : (this.context.fieldTypeArray[index].label === "oEmbed") ?
                       <>
                        <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Embed Size</b></label></td>
                                <td className="border" colspan="5">
                                    <label className="border mb-0">Width</label>
                                    <input className="form-control" type="text" placeholder="640" value={this.context.embedSizeOembedArray[index][0].width} onChange={(event)=>{ this.context.embedSizeOembedArray[index][0].width = event.target.value; this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                                <td className="border" colspan="4">
                                    <label className="border mb-0">Height</label>
                                    <input className="form-control" type="text" placeholder="390" value={this.context.embedSizeOembedArray[index][1].height} onChange={(event)=>{ this.context.embedSizeOembedArray[index][1].height = event.target.value; this.context.setEmbedSizeOembedArray(this.context.embedSizeOembedArray); }}></input>
                                    <label className="border mb-0">px</label>
                                </td>
                        </tr>
                        <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicOembedArray[index] = 1; this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicOembedArray[index] = 0; this.context.setConditionalLogicOembedArray(this.context.conditionalLogicOembedArray);}}}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" value={this.context.wrapperAttributesOembedArray[index][0].width} onChange={(event)=>{ this.context.wrapperAttributesOembedArray[index][0].width = event.target.value; this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesOembedArray[index][1].class} onChange={(event)=>{ this.context.wrapperAttributesOembedArray[index][1].class = event.target.value; this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" value={this.context.wrapperAttributesOembedArray[index][2].id} onChange={(event)=>{ this.context.wrapperAttributesOembedArray[index][2].id = event.target.value; this.context.setWrapperAttributesOembedArray(this.context.wrapperAttributesOembedArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                       </>

                       : (this.context.fieldTypeArray[index].label === "Select") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Choices</b></label><p><i>Enter each choice on a new line. For more control, you may specify both a value and label like this:</i></p> <p><i>red: Red</i></p></td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="selectTextarea2" rows="3" value={this.context.choicesSelectArray[index]} onChange={(event)=>{this.context.choicesSelectArray[index] = event.target.value; this.context.setChoicesSelectArray(this.context.choicesSelectArray);}}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p> </td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="selectTextarea3" rows="3" value={this.context.defaultValueSelectArray[index]} onChange={(event)=>{this.context.defaultValueSelectArray[index] = event.target.value; this.context.setDefaultValueSelectArray(this.context.defaultValueSelectArray); }}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkAllowNullSelect(index)} onClick={(event)=>{if(event.target.checked){this.setState({allowNull: "yes"}); this.context.allowNullSelectArray[index] = 1; this.context.setAllowNullSelectArray(this.context.allowNullSelectArray); } else {this.setState({allowNull: "no"}); this.context.allowNullSelectArray[index] = 0; this.context.setAllowNullSelectArray(this.context.allowNullSelectArray); }  }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNull == "yes") ? "left" : "right"}}>{this.state.allowNull}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Select multiple values?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkSelectMultipleValuesSelect(index)} onClick={(event)=>{if(event.target.checked){this.setState({selectMultipleValues: "yes"}); this.context.selectMultipleValuesSelectArray[index] = 1; this.context.setSelectMultipleValuesSelectArray(this.context.selectMultipleValuesSelectArray); } else {this.setState({selectMultipleValues: "no"}); this.context.selectMultipleValuesSelectArray[index] = 0; this.context.setSelectMultipleValuesSelectArray(this.context.selectMultipleValuesSelectArray); }  }}/>
                                        <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Stylised UI</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({stylisedUI: "yes"}); this.context.stylisedUiSelectArray[index] = 1; this.context.setStylisedUiSelectArray(this.context.stylisedUiSelectArray); } else {this.setState({stylisedUI: "no"}); this.context.stylisedUiSelectArray[index] = 0; this.context.setStylisedUiSelectArray(this.context.stylisedUiSelectArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>Specify the value returned</i></p></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.returnFormatSelectArray[index]} options={this.optionsReturnFormat} onChange={(value) => {this.context.returnFormatSelectArray[index] = value; this.context.setReturnFormatSelectArray(this.context.returnFormatSelectArray); }}></Select>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicSelectArray[index] = 1; this.context.setConditionalLogicSelectArray(this.context.conditionalLogicSelectArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicSelectArray[index] = 0; this.context.setConditionalLogicSelectArray(this.context.conditionalLogicSelectArray); }  }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesSelectArray[index] == "") { console.log("width"); this.context.wrapperAttributesSelectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesSelectArray[index][0] = width; this.context.setWrapperAttributesSelectArray(this.context.wrapperAttributesSelectArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesSelectArray[index] == "") { console.log("class"); this.context.wrapperAttributesSelectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesSelectArray[index][1] = classWrapper; this.context.setWrapperAttributesSelectArray(this.context.wrapperAttributesSelectArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesSelectArray[index] == "") { console.log("id"); this.context.wrapperAttributesSelectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesSelectArray[index][2] = id; this.context.setWrapperAttributesSelectArray(this.context.wrapperAttributesSelectArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>
                        </> : (this.context.fieldTypeArray[index].label === "Checkbox") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Choices</b></label><p><i>Enter each choice on a new line.</i></p><p><i>For more control, you may specify both a value and label like this:</i></p> <p><i>red: Red</i></p></td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="checkoxTextarea2" rows="3" value={this.context.choicesCheckBoxArray} onChange={(event)=>{this.context.choicesCheckBoxArray[index] = event.target.value; this.context.setChoicesCheckBoxArray(this.context.choicesCheckBoxArray)}}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Custom</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkedAllowCustomCheckBox(index)} onClick={(event)=>{if(event.target.checked){this.setState({allowCustom: "yes"}); this.context.allowCustomCheckBoxArray[index] = 1; this.context.setAllowCustomCheckBoxArray(this.context.allowCustomCheckBoxArray); } else {this.setState({allowCustom: "no"}); this.context.allowCustomCheckBoxArray[index] = 0; this.context.setAllowCustomCheckBoxArray(this.context.allowCustomCheckBoxArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowCustom == "yes") ? "left" : "right"}}>{this.state.allowCustom} </span>                                    
                                    </label>  
                                    <label> Allow 'custom' values to be added </label>                                  
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Enter each default value on a new line</i></p> </td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="checkboxTextarea3" rows="3" value={this.context.defaultValueCheckBoxArray[index]} onChange={(event) => {this.context.defaultValueCheckBoxArray[index] = event.target.value; this.context.setDefaultValueCheckBoxArray(this.context.defaultValueCheckBoxArray); }}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Layout</b></label></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="verticalcheckbox" value="verticalcheckbox" checked={(this.context.verticalCheckBoxArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.verticalCheckBoxArray[index] = 1; this.context.horizontalCheckBoxArray[index] = 0; this.context.setVerticalCheckBoxArray(this.context.verticalCheckBoxArray); this.context.setHorizontalCheckBoxArray(this.context.horizontalCheckBoxArray); this.context.layoutCheckBoxArray[index] = [ {"vertical": this.context.verticalCheckBoxArray[index]}, {"horizontal": this.context.horizontalCheckBoxArray[index]} ]; this.context.setLayoutCheckBoxArray(this.context.layoutCheckBoxArray); } }}/>
                                        <label for="verticalcheckbox">Vertical</label>
                                    </>
                                    <>
                                        <input type="radio" id="horizontalcheckbox" value="horizontalcheckbox" checked={(this.context.horizontalCheckBoxArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.horizontalCheckBoxArray[index] = 1; this.context.verticalCheckBoxArray[index] = 0; this.context.setHorizontalCheckBoxArray(this.context.horizontalCheckBoxArray);  this.context.setVerticalCheckBoxArray(this.context.verticalCheckBoxArray); this.context.layoutCheckBoxArray[index] = [ {"vertical": this.context.verticalCheckBoxArray[index]}, {"horizontal": this.context.horizontalCheckBoxArray[index]} ]; this.context.setLayoutCheckBoxArray(this.context.layoutCheckBoxArray); } }}/>
                                        <label for="horizontalcheckbox">Horizontal</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Toggle</b></label><p><i>Prepend an extra checkbox to toggle all choices</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkedToggleCheckBox(index)} onClick={(event)=>{if(event.target.checked){this.setState({toggle: "yes"}); this.context.toggleCheckBoxArray[index] = 1; this.context.setToggleCheckBoxArray(this.context.toggleCheckBoxArray);} else {this.setState({toggle: "no"}); this.context.toggleCheckBoxArray[index] = 0; this.context.setToggleCheckBoxArray(this.context.toggleCheckBoxArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.toggle == "yes") ? "left" : "right"}}>{this.state.toggle}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="valuecheckbox" value="valuecheckbox" checked={(this.context.valueCheckBoxArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.valueCheckBoxArray[index] = 1; this.context.labelCheckBoxArray[index] = 0; this.context.bothArrayCheckBoxArray[index] = 0; this.context.setValueCheckBoxArray(this.context.valueCheckBoxArray); this.context.setLabelCheckBoxArray(this.context.labelCheckBoxArray); this.context.setBothArrayCheckBoxArray(this.context.bothArrayCheckBoxArray); this.context.returnValueCheckBoxArray[index] = [{"value" : this.context.valueCheckBoxArray[index]}, {"label": this.context.labelCheckBoxArray[index]}, {"bothArray": this.context.bothArrayCheckBoxArray[index]} ]; this.context.setReturnValueCheckBoxArray(this.context.returnValueCheckBoxArray); } }}/>
                                        <label for="valuecheckbox">Value</label>
                                    </>
                                    <>
                                        <input type="radio" id="labelcheckbox" value="valuecheckbox" checked={(this.context.labelCheckBoxArray[index]) == 1 ? true : false} onClick={(event) => { if(event.target.checked) { this.context.labelCheckBoxArray[index] = 1; this.context.bothArrayCheckBoxArray[index] = 0; this.context.valueCheckBoxArray[index] = 0; this.context.setLabelCheckBoxArray(this.context.labelCheckBoxArray); this.context.setBothArrayCheckBoxArray(this.context.bothArrayCheckBoxArray); this.context.setValueCheckBoxArray(this.context.valueCheckBoxArray); this.context.returnValueCheckBoxArray[index] = [{"value" : this.context.valueCheckBoxArray[index]}, {"label": this.context.labelCheckBoxArray[index]}, {"bothArray": this.context.bothArrayCheckBoxArray[index]} ]; this.context.setReturnValueCheckBoxArray(this.context.returnValueCheckBoxArray); } }}/>
                                        <label for="labelcheckbox">Label</label>
                                    </>
                                    <>
                                        <input type="radio" id="botharraycheckbox" value="valuecheckbox" checked={(this.context.bothArrayCheckBoxArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.bothArrayCheckBoxArray[index] = 1; this.context.valueCheckBoxArray[index] = 0; this.context.labelCheckBoxArray[index] = 0; this.context.setBothArrayCheckBoxArray(this.context.bothArrayCheckBoxArray); this.context.setValueCheckBoxArray(this.context.valueCheckBoxArray); this.context.setLabelCheckBoxArray(this.context.labelCheckBoxArray); this.context.returnValueCheckBoxArray[index] = [{"value" : this.context.valueCheckBoxArray[index]}, {"label": this.context.labelCheckBoxArray[index]}, {"bothArray": this.context.bothArrayCheckBoxArray[index]} ]; this.context.setReturnValueCheckBoxArray(this.context.returnValueCheckBoxArray); } }} />
                                        <label for="botharraycheckbox">Both (Array)</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" checked={this.checkConditionalLogic(index)} onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicCheckBoxArray[index] = 1; this.context.setConditionalLogicCheckBoxArray(this.context.conditionalLogicCheckBoxArray);} else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicCheckBoxArray[index] = 0; this.context.setConditionalLogicCheckBoxArray(this.context.conditionalLogicCheckBoxArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesCheckBoxArray[index] == "") { console.log("width"); this.context.wrapperAttributesCheckBoxArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesCheckBoxArray[index][0] = width; this.context.setWrapperAttributesCheckBoxArray(this.context.wrapperAttributesCheckBoxArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesCheckBoxArray[index] == "") { console.log("class"); this.context.wrapperAttributesCheckBoxArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesCheckBoxArray[index][1] = classWrapper; this.context.setWrapperAttributesCheckBoxArray(this.context.wrapperAttributesCheckBoxArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesCheckBoxArray[index] == "") { console.log("id"); this.context.wrapperAttributesCheckBoxArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesCheckBoxArray[index][2] = id; this.context.setWrapperAttributesCheckBoxArray(this.context.wrapperAttributesCheckBoxArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}} >Add Field</button>
                                </td>
                            </tr>
                        </>
                        : (this.context.fieldTypeArray[index].label === "Radio Button") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Choices</b></label><p><i>Enter each choice on a new line.</i></p><p><i>For more control, you may specify both a value and label like this:</i></p> <p><i>red: Red</i></p></td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="radiobuttonTextarea" rows="3" onChange={(event)=>{this.context.choicesRadioButtonArray[index] = event.target.value; this.context.setChoicesRadioButtonArray(this.context.choicesRadioButtonArray); }}></textarea>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNullRadioButton: "yes"}); this.context.allowNullRadioButtonArray[index] = 1; this.context.setAllowNullRadioButtonArray(this.context.allowNullRadioButtonArray); } else {this.setState({allowNullRadioButton: "no"}); this.context.allowNullRadioButtonArray[index] = 0; this.context.setAllowNullRadioButtonArray(this.context.allowNullRadioButtonArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNullRadioButton == "yes") ? "left" : "right"}}>{this.state.allowNullRadioButton}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Other</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({other: "yes"}); this.context.otherRadioButtonArray[index] = 1; this.context.setOtherRadioButtonArray(this.context.otherRadioButtonArray); } else {this.setState({other: "no"}); this.context.otherRadioButtonArray[index] = 0; this.context.setOtherRadioButtonArray(this.context.otherRadioButtonArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.other == "yes") ? "left" : "right"}}>{this.state.other} </span>                                    
                                    </label>  
                                    <label> Add 'other' choice to allow for custom values </label>                                  
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="radiobuttondefaultvalue" onChange={(event) => {this.context.defaultValueRadioButtonArray[index] = event.target.value; this.context.setDefaultValueRadioButtonArray(this.context.defaultValueRadioButtonArray)}}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Layout</b></label></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="verticalradiobutton" value="vericalradiobutton" checked={(this.context.verticalRadioButtonArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.verticalRadioButtonArray[index] = 1; this.context.horizontalRadioButtonArray[index] = 0; this.context.setVerticalRadioButtonArray(this.context.verticalRadioButtonArray); this.context.setHorizontalRadioButtonArray(this.context.horizontalRadioButtonArray); this.context.layoutRadioButtonArray[index] = [ {"vertical": this.context.verticalRadioButtonArray[index]}, {"horizontal": this.context.horizontalRadioButtonArray[index]} ]; this.context.setLayoutRadioButtonArray(this.context.layoutRadioButtonArray); } }} />
                                        <label for="verticalradiobutton">Vertical</label>
                                    </>
                                    <>
                                        <input type="radio" id="horizontalradiobutton" value="horizontalradiobutton" checked={(this.context.horizontalRadioButtonArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.horizontalRadioButtonArray[index] = 1; this.context.verticalRadioButtonArray[index] = 0; this.context.setHorizontalRadioButtonArray(this.context.horizontalRadioButtonArray);  this.context.setVerticalRadioButtonArray(this.context.verticalRadioButtonArray); this.context.layoutRadioButtonArray[index] = [ {"vertical": this.context.verticalRadioButtonArray[index]}, {"horizontal": this.context.horizontalRadioButtonArray[index]} ]; this.context.setLayoutRadioButtonArray(this.context.layoutRadioButtonArray); } }} />
                                        <label for="horizontalradiobutton">Horizontal</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="valuereturnvalue"  value="valuereturnvalue" checked={(this.context.valueRadioButtonArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.valueRadioButtonArray[index] = 1; this.context.labelRadioButtonArray[index] = 0; this.context.bothArrayRadioButtonArray[index] = 0; this.context.setValueRadioButtonArray(this.context.valueRadioButtonArray); this.context.setLabelRadioButtonArray(this.context.labelRadioButtonArray); this.context.setBothArrayRadioButtonArray(this.context.bothArrayRadioButtonArray); this.context.returnValueRadioButtonArray[index] = [{"value" : this.context.valueRadioButtonArray[index]}, {"label": this.context.labelRadioButtonArray[index]}, {"bothArray": this.context.bothArrayRadioButtonArray[index]} ]; this.context.setReturnValueRadioButtonArray(this.context.returnValueRadioButtonArray); } }}/>
                                        <label for="valuereturnvalue">Value</label>
                                    </>
                                    <>
                                        <input type="radio" id="labelreturnvalue"  value="labelreturnvalue" checked={(this.context.labelRadioButtonArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.labelRadioButtonArray[index] = 1; this.context.bothArrayRadioButtonArray[index] = 0; this.context.valueRadioButtonArray[index] = 0; this.context.setLabelRadioButtonArray(this.context.labelRadioButtonArray); this.context.setBothArrayRadioButtonArray(this.context.bothArrayRadioButtonArray); this.context.setValueRadioButtonArray(this.context.valueRadioButtonArray); this.context.returnValueRadioButtonArray[index] = [{"value" : this.context.valueRadioButtonArray[index]}, {"label": this.context.labelRadioButtonArray[index]}, {"bothArray": this.context.bothArrayRadioButtonArray[index]} ]; this.context.setReturnValueRadioButtonArray(this.context.returnValueRadioButtonArray); } }} />
                                        <label for="labelreturnvalue">Label</label>
                                    </>
                                    <>
                                        <input type="radio" id="botharrayreturnvalue" value="botharrayreturnvalue" checked={(this.context.bothArrayRadioButtonArray[index] == 1)  ? true : false} onClick={(event) => { if(event.target.checked) { this.context.bothArrayRadioButtonArray[index] = 1; this.context.valueRadioButtonArray[index] = 0; this.context.labelRadioButtonArray[index] = 0; this.context.setBothArrayRadioButtonArray(this.context.bothArrayRadioButtonArray); this.context.setValueRadioButtonArray(this.context.valueRadioButtonArray); this.context.setLabelRadioButtonArray(this.context.labelRadioButtonArray); this.context.returnValueRadioButtonArray[index] = [{"value" : this.context.valueRadioButtonArray[index]}, {"label": this.context.labelRadioButtonArray[index]}, {"bothArray": this.context.bothArrayRadioButtonArray[index]} ]; this.context.setReturnValueRadioButtonArray(this.context.returnValueRadioButtonArray); } }} />
                                        <label for="botharrayreturnvalue">Both (Array)</label>
                                    </>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicRadioButtonArray[index] = 1; this.context.setConditionalLogicRadioButtonArray(this.context.conditionalLogicRadioButtonArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicRadioButtonArray[index] = 0; this.context.setConditionalLogicRadioButtonArray(this.context.conditionalLogicRadioButtonArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesRadioButtonArray[index] == "") { console.log("width"); this.context.wrapperAttributesRadioButtonArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesRadioButtonArray[index][0] = width; this.context.setWrapperAttributesRadioButtonArray(this.context.wrapperAttributesRadioButtonArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesRadioButtonArray[index] == "") { console.log("class"); this.context.wrapperAttributesRadioButtonArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesRadioButtonArray[index][1] = classWrapper; this.context.setWrapperAttributesRadioButtonArray(this.context.wrapperAttributesRadioButtonArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesRadioButtonArray[index] == "") { console.log("id"); this.context.wrapperAttributesRadioButtonArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesRadioButtonArray[index][2] = id; this.context.setWrapperAttributesRadioButtonArray(this.context.wrapperAttributesRadioButtonArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }} >Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index);}}>Add Field</button>
                                </td>
                            </tr>                          
                        </>
                        : (this.context.fieldTypeArray[index].label === "Button Group") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Choices</b></label><p><i>Enter each choice on a new line.</i></p><p><i>For more control, you may specify both a value and label like this:</i></p> <p><i>red: Red</i></p></td>
                                <td className="border" colspan="9">
                                <textarea class="form-control rounded-0" id="buttongroupTextarea" rows="3" onChange={(event)=>{this.context.choicesButtonGroupArray[index] = event.target.value; this.context.setChoicesButtonGroupArray(this.context.choicesButtonGroupArray); }}></textarea>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNullButtonGroup: "yes"}); this.context.allowNullButtonGroupArray[index] = 1; this.context.setAllowNullButtonGroupArray(this.context.allowNullButtonGroupArray); } else {this.setState({allowNullButtonGroup: "no"}); this.context.allowNullButtonGroupArray[index] = 0; this.context.setAllowNullButtonGroupArray(this.context.allowNullButtonGroupArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNullButtonGroup == "yes") ? "left" : "right"}}>{this.state.allowNullButtonGroup}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label><p><i>Appears when creating a new post</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="defaultvalue" onChange={(event) => {this.context.defaultValueButtonGroupArray[index] = event.target.value; this.context.setDefaultValueButtonGroupArray(this.context.defaultValueButtonGroupArray)}}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Layout</b></label></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="horizontalbuttongroup"  value="horizontalbuttongroup" value={(this.context.horizontalButtonGroupArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.horizontalButtonGroupArray[index] = 1; this.context.verticalButtonGroupArray[index] = 0; this.context.setHorizontalButtonGroupArray(this.context.horizontalButtonGroupArray);  this.context.setVerticalButtonGroupArray(this.context.verticalButtonGroupArray); this.context.layoutButtonGroupArray[index] = [ {"vertical": this.context.verticalButtonGroupArray[index]}, {"horizontal": this.context.horizontalButtonGroupArray[index]} ]; this.context.setLayoutButtonGroupArray(this.context.layoutButtonGroupArray); } }}  />
                                        <label for="horizontalbuttongroup">Horizontal</label>
                                    </>
                                    <>
                                        <input type="radio" id="verticalbuttongroup"  value="verticalbuttongroup" value={(this.context.verticalButtonGroupArray[index] == 1) ? true : false} onClick={(event)=>{if(event.target.checked){ this.context.verticalButtonGroupArray[index] = 1; this.context.horizontalButtonGroupArray[index] = 0; this.context.setVerticalButtonGroupArray(this.context.verticalButtonGroupArray); this.context.setHorizontalButtonGroupArray(this.context.horizontalButtonGroupArray); this.context.layoutButtonGroupArray[index] = [ {"vertical": this.context.verticalButtonGroupArray[index]}, {"horizontal": this.context.horizontalButtonGroupArray[index]} ]; this.context.setLayoutButtonGroupArray(this.context.layoutButtonGroupArray); } }} />
                                        <label for="verticalbuttongroup">Vertical</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                <>
                                    <input type="radio" id="valuebuttongroup"  value="valuebuttongroup" checked={(this.context.valueButtonGroupArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.valueButtonGroupArray[index] = 1; this.context.labelButtonGroupArray[index] = 0; this.context.bothArrayButtonGroupArray[index] = 0; this.context.setValueButtonGroupArray(this.context.valueButtonGroupArray); this.context.setLabelButtonGroupArray(this.context.labelButtonGroupArray); this.context.setBothArrayButtonGroupArray(this.context.bothArrayButtonGroupArray); this.context.returnValueButtonGroupArray[index] = [{"value" : this.context.valueButtonGroupArray[index]}, {"label": this.context.labelButtonGroupArray[index]}, {"bothArray": this.context.bothArrayButtonGroupArray[index]} ]; this.context.setReturnValueButtonGroupArray(this.context.returnValueButtonGroupArray); } }} />
                                    <label for="valuebuttongroup">Value</label>
                                </>
                                <>
                                    <input type="radio" id="idbuttongroup"  value="idbuttongroup" checked={(this.context.labelButtonGroupArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.labelButtonGroupArray[index] = 1; this.context.bothArrayButtonGroupArray[index] = 0; this.context.valueButtonGroupArray[index] = 0; this.context.setLabelButtonGroupArray(this.context.labelButtonGroupArray); this.context.setBothArrayButtonGroupArray(this.context.bothArrayButtonGroupArray); this.context.setValueButtonGroupArray(this.context.valueButtonGroupArray); this.context.returnValueButtonGroupArray[index] = [{"value" : this.context.valueButtonGroupArray[index]}, {"label": this.context.labelButtonGroupArray[index]}, {"bothArray": this.context.bothArrayButtonGroupArray[index]} ]; this.context.setReturnValueButtonGroupArray(this.context.returnValueButtonGroupArray); } }}/>
                                    <label for="idbuttongroup">Label</label>
                                </>
                                <>
                                    <input type="radio" id="botharraybuttongroup"  value="botharraybuttongroup"  checked={(this.context.bothArrayButtonGroupArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.bothArrayButtonGroupArray[index] = 1; this.context.valueButtonGroupArray[index] = 0; this.context.labelButtonGroupArray[index] = 0; this.context.setBothArrayButtonGroupArray(this.context.bothArrayButtonGroupArray); this.context.setValueButtonGroupArray(this.context.valueButtonGroupArray); this.context.setLabelButtonGroupArray(this.context.labelButtonGroupArray); this.context.returnValueButtonGroupArray[index] = [{"value" : this.context.valueButtonGroupArray[index]}, {"label": this.context.labelButtonGroupArray[index]}, {"bothArray": this.context.bothArrayButtonGroupArray[index]} ]; this.context.setReturnValueButtonGroupArray(this.context.returnValueButtonGroupArray); } }} />
                                    <label for="botharraybuttongroup">Both (Array)</label>
                                </>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicButtonGroupArray[index] = 1; this.context.setConditionalLogicButtonGroupArray(this.context.conditionalLogicButtonGroupArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicButtonGroupArray[index] = 0; this.context.setConditionalLogicButtonGroupArray(this.context.conditionalLogicButtonGroupArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesButtonGroupArray[index] == "") { console.log("width"); this.context.wrapperAttributesButtonGroupArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesButtonGroupArray[index][0] = width; this.context.setWrapperAttributesButtonGroupArray(this.context.wrapperAttributesButtonGroupArray); }} ></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesButtonGroupArray[index] == "") { console.log("class"); this.context.wrapperAttributesButtonGroupArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesButtonGroupArray[index][1] = classWrapper; this.context.setWrapperAttributesButtonGroupArray(this.context.wrapperAttributesButtonGroupArray); }} ></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesButtonGroupArray[index] == "") { console.log("id"); this.context.wrapperAttributesButtonGroupArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesButtonGroupArray[index][2] = id; this.context.setWrapperAttributesButtonGroupArray(this.context.wrapperAttributesButtonGroupArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>       
                        </>
                        : (this.context.fieldTypeArray[index].label === "True/False") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Message</b></label><p><i>Displays text alongside the checkbox</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="textdefaultvalue" onChange={(event) => {this.context.messageTrueFalseArray[index] = event.target.value; this.context.setMessageTrueFalseArray(this.context.messageTrueFalseArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Default</b></label></td>
                                <td className="border" colspan="9">
                                    <input type="checkbox" id="default" name="default" value="default" onClick={(event)=>{ if(event.target.checked) { this.context.defaultTrueFalseArray[index] = 1; this.context.setDefaultTrueFalseArray(this.context.defaultTrueFalseArray); } else{ this.context.defaultTrueFalseArray[index] = 0; this.context.setDefaultTrueFalseArray(this.context.defaultTrueFalseArray);}} }/>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Stylised UI</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({stylisedUI: "yes"}); this.context.stylisedUiTrueFalseArray[index] = 1; this.context.setStylisedUiTrueFalseArray(this.context.stylisedUiTrueFalseArray); } else { this.setState({stylisedUI: "no"}); this.context.stylisedUiTrueFalseArray[index] = 0; this.context.setStylisedUiTrueFalseArray(this.context.stylisedUiTrueFalseArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.stylisedUI == "yes") ? "left" : "right"}}>{this.state.stylisedUI}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicTrueFalseArray[index] = 1; this.context.setConditionalLogicTrueFalseArray(this.context.conditionalLogicTrueFalseArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicTrueFalseArray[index] = 0; this.context.setConditionalLogicTrueFalseArray(this.context.conditionalLogicTrueFalseArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesTrueFalseArray[index] == "") { console.log("width"); this.context.wrapperAttributesTrueFalseArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesTrueFalseArray[index][0] = width; this.context.setWrapperAttributesTrueFalseArray(this.context.wrapperAttributesTrueFalseArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTrueFalseArray[index] == "") { console.log("class"); this.context.wrapperAttributesTrueFalseArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesTrueFalseArray[index][1] = classWrapper; this.context.setWrapperAttributesTrueFalseArray(this.context.wrapperAttributesTrueFalseArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTrueFalseArray[index] == "") { console.log("id"); this.context.wrapperAttributesTrueFalseArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesTrueFalseArray[index][2] = id; this.context.setWrapperAttributesTrueFalseArray(this.context.wrapperAttributesTrueFalseArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>       
                        </>
                        : (this.context.fieldTypeArray[index].label === "Link") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                    <>
                                        <input type="radio" id="linkarray"  value="linkarray" checked={(this.context.linkArrayLinkArray[index] == 1) ? true : false} onClick={(event) => {if(event.target.checked){ this.context.linkArrayLinkArray[index] = 1; this.context.linkUrlLinkArray[index] = 0; this.context.setLinkArrayLinkArray(this.context.linkArrayLinkArray); this.context.setLinkUrlLinkArray(this.context.linkUrlLinkArray); this.context.returnValueLinkArray[index] = [ {"linkarray": this.context.linkArrayLinkArray[index]}, {"linkurl": this.context.linkUrlLinkArray[index]} ]; this.context.setReturnValueLinkArray(this.context.returnValueLinkArray);} }} />
                                        <label for="linkarray">Link Array</label>
                                    </>
                                    <>
                                        <input type="radio" id="linkurl"  value="linkurl" checked={(this.context.linkUrlLinkArray[index] == 1) ? true : false} onClick={(event) => {if(event.target.checked){ this.context.linkUrlLinkArray[index] = 1; this.context.linkArrayLinkArray[index] = 0; this.context.setLinkUrlLinkArray(this.context.linkUrlLinkArray); this.context.setLinkArrayLinkArray(this.context.linkArrayLinkArray); this.context.returnValueLinkArray[index] = [ {"linkarray": this.context.linkArrayLinkArray[index]}, {"linkurl": this.context.linkUrlLinkArray[index]} ]; this.context.setReturnValueLinkArray(this.context.returnValueLinkArray); } }} />
                                        <label for="linkurl">Link URL</label>
                                    </>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicLinkArray[index] = 1; this.context.setConditionalLogicLinkArray(this.context.conditionalLogicLinkArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicLinkArray[index] = 0; this.context.setConditionalLogicLinkArray(this.context.conditionalLogicLinkArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesLinkArray[index] == "") { console.log("width"); this.context.wrapperAttributesLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesLinkArray[index][0] = width; this.context.setWrapperAttributesLinkArray(this.context.wrapperAttributesLinkArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesLinkArray[index] == "") { console.log("class"); this.context.wrapperAttributesLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesLinkArray[index][1] = classWrapper; this.context.setWrapperAttributesLinkArray(this.context.wrapperAttributesLinkArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesLinkArray[index] == "") { console.log("id"); this.context.wrapperAttributesLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesLinkArray[index][2] = id; this.context.setWrapperAttributesLinkArray(this.context.wrapperAttributesLinkArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>       
                        </>
                        : (this.context.fieldTypeArray[index].label === "Post Object") ?
                         <>
                           <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Post Type</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypePostObject}
                                        onChange={(options) => { this.context.filterByPostTypePostObjectArray[index] = options; this.context.setFilterByPostTypePostObjectArray(this.context.filterByPostTypePostObjectArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Taxonomy</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All taxonomies"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByTaxonomyPostObject}
                                        onChange={(options) => {this.context.filterByTaxonomyPostObjectArray[index] = options; this.context.setFilterByTaxonomyPostObjectArray(this.context.filterByTaxonomyPostObjectArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNullPostObject: "yes"}); this.context.allowNullPostObjectArray[index] = 1; this.context.setAllowNullPostObjectArray(this.context.allowNullPostObjectArray); } else {this.setState({allowNullPostObject: "no"}); this.context.allowNullPostObjectArray[index] = 0; this.context.setAllowNullPostObjectArray(this.context.allowNullPostObjectArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Select multiple values?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({selectMultipleValues: "yes"}); this.context.selectMultipleValuesPostObjectArray[index] = 1; this.context.setSelectMultipleValuesPostObjectArray(this.context.selectMultipleValuesPostObjectArray); } else {this.setState({selectMultipleValues: "no"}); this.context.selectMultipleValuesPostObjectArray[index] = 0; this.context.setSelectMultipleValuesPostObjectArray(this.context.selectMultipleValuesPostObjectArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Format</b></label></td>
                                <td className="border" colspan="9">
                                    <input type="radio" id="postobjectpostobject" value="postobjectpostobject" checked={(this.context.postObjectPostObjectArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) {this.context.postObjectPostObjectArray[index] = 1; this.context.postIdPostObjectArray[index] = 0; this.context.setPostObjectPostObjectArray(this.context.postObjectPostObjectArray); this.context.setPostIdPostObjectArray(this.context.postIdPostObjectArray); this.context.returnFormatPostObjectArray[index] = [{"postobject": this.context.postObjectPostObjectArray[index]}, {"postid": this.context.postIdPostObjectArray[index]} ]; this.context.setReturnFormatPostObjectArray(this.context.returnFormatPostObjectArray); } }} />
                                    <label for="postobjectpostobject">Post Object</label>
                                    <input type="radio" id="postobjectpostid" value="postobjectpostid" checked={(this.context.postIdPostObjectArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) {this.context.postIdPostObjectArray[index] = 1; this.context.postObjectPostObjectArray[index] = 0; this.context.setPostIdPostObjectArray(this.context.postIdPostObjectArray); this.context.setPostObjectPostObjectArray(this.context.postObjectPostObjectArray); this.context.returnFormatPostObjectArray[index] = [{"postobject": this.context.postObjectPostObjectArray[index]}, {"postid": this.context.postIdPostObjectArray[index]} ]; this.context.setReturnFormatPostObjectArray(this.context.returnFormatPostObjectArray); } }} />
                                    <label for="postobjectpostid">Post ID</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{ if(event.target.checked) { this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicPostObjectArray[index] = 1; this.context.setConditionalLogicPostObjectArray(this.context.conditionalLogicPostObjectArray); } else { this.setState({conditionalLogic: "no"}); this.context.conditionalLogicPostObjectArray[index] = 0; this.context.setConditionalLogicPostObjectArray(this.context.conditionalLogicPostObjectArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesPostObjectArray[index] == "") { console.log("width"); this.context.wrapperAttributesPostObjectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesPostObjectArray[index][0] = width; this.context.setWrapperAttributesPostObjectArray(this.context.wrapperAttributesPostObjectArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesPostObjectArray[index] == "") { console.log("class"); this.context.wrapperAttributesPostObjectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesPostObjectArray[index][1] = classWrapper; this.context.setWrapperAttributesPostObjectArray(this.context.wrapperAttributesPostObjectArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesPostObjectArray[index] == "") { console.log("id"); this.context.wrapperAttributesPostObjectArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesPostObjectArray[index][2] = id; this.context.setWrapperAttributesPostObjectArray(this.context.wrapperAttributesPostObjectArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>     
                         </> : (this.context.fieldTypeArray[index].label === "Page Link") ?
                         <> 
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Post Type</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypePageLink}
                                        onChange={(options) => { this.context.filterByPostTypePageLinkArray[index] = options; this.context.setFilterByPostTypePageLinkArray(this.context.filterByPostTypePageLinkArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Taxonomy</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All taxonomies"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByTaxonomyPageLink}
                                        onChange={(options) => {this.context.filterByTaxonomyPageLinkArray[index] = options; this.context.setFilterByTaxonomyPageLinkArray(this.context.filterByTaxonomyPageLinkArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowNullPostObject: "yes"}); this.context.allowNullPageLinkArray[index] = 1; this.context.setAllowNullPageLinkArray(this.context.allowNullPageLinkArray); } else {this.setState({allowNullPostObject: "no"}); this.context.allowNullPageLinkArray[index] = 0; this.context.setAllowNullPageLinkArray(this.context.allowNullPageLinkArray);} }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNullPostObject == "yes") ? "left" : "right"}}>{this.state.allowNullPostObject}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Archives URLs</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({allowArchivesUrls: "yes"}); this.context.allowArchivesUrlsPageLinkArray[index] = 1; this.context.setAllowArchivesUrlsPageLinkArray(this.context.allowArchivesUrlsPageLinkArray); } else {this.setState({allowArchivesUrls: "no"}); this.context.allowArchivesUrlsPageLinkArray[index] = 0; this.context.setAllowArchivesUrlsPageLinkArray(this.context.allowArchivesUrlsPageLinkArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowArchivesUrls == "yes") ? "left" : "right"}}>{this.state.allowArchivesUrls}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Select multiple values?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({selectMultipleValues: "yes"}); this.context.selectMultipleValuesPageLinkArray[index] = 1; this.context.setSelectMultipleValuesPageLinkArray(this.context.selectMultipleValuesPageLinkArray); } else {this.setState({selectMultipleValues: "no"}); this.context.selectMultipleValuesPageLinkArray[index] = 0; this.context.setSelectMultipleValuesPageLinkArray(this.context.selectMultipleValuesPageLinkArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.selectMultipleValues == "yes") ? "left" : "right"}}>{this.state.selectMultipleValues}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicPageLinkArray[index] = 1; this.context.setConditionalLogicPageLinkArray(this.context.conditionalLogicPageLinkArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicPageLinkArray[index] = 0; this.context.setConditionalLogicPageLinkArray(this.context.conditionalLogicPageLinkArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesPageLinkArray[index] == "") { console.log("width"); this.context.wrapperAttributesPageLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesPageLinkArray[index][0] = width; this.context.setWrapperAttributesPageLinkArray(this.context.wrapperAttributesPageLinkArray); }} ></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesPageLinkArray[index] == "") { console.log("class"); this.context.wrapperAttributesPageLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesPageLinkArray[index][1] = classWrapper; this.context.setWrapperAttributesPageLinkArray(this.context.wrapperAttributesPageLinkArray); }} ></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesPageLinkArray[index] == "") { console.log("id"); this.context.wrapperAttributesPageLinkArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesPageLinkArray[index][2] = id; this.context.setWrapperAttributesPageLinkArray(this.context.wrapperAttributesPageLinkArray); }} ></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }} >Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }} >Add Field</button>
                                </td>
                            </tr>     
                         </> : (this.context.fieldTypeArray[index].label === "Relationship") ? 
                         <>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Post Type</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All post types"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByPostTypeRelationship}
                                        onChange={(options) => { this.context.filterByPostTypeRelationshipArray[index] = options; this.context.setFilterByPostTypeRelationshipArray(this.context.filterByPostTypeRelationshipArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by Taxonomy</b></label></td>
                                <td className="border" colspan="9">
                                <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All taxonomies"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsFilterByTaxonomyRelationship}
                                        onChange={(options) => {this.context.filterByTaxonomyRelationshipArray[index] = options; this.context.setFilterByTaxonomyRelationshipArray(this.context.filterByTaxonomyRelationshipArray); }}
                                        // styles={colourStyles}
                                />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filters</b></label></td>
                                <td className="border" colspan="9">
                                    <input type="checkbox" id="relationshipsearch" name="search" value="relationshipsearch" onClick={(event) => { if(event.target.checked) { this.context.searchRelationshipArray[index] = 1; this.context.setSearchRelationshipArray(this.context.searchRelationshipArray); } else{ this.context.searchRelationshipArray[index] = 0; this.context.setSearchRelationshipArray(this.context.searchRelationshipArray); } this.context.filtersRelationshipArray[index] = [{"search": this.context.searchRelationshipArray[index]}, {"posttype": this.context.postTypeRelationshipArray[index]}, {"taxonomy": this.context.taxonomyRelationshipArray[index]} ]; this.context.setFiltersRelationshipArray(this.context.filtersRelationshipArray); }} />
                                    <label for="search"> Search</label><br></br>
                                    <input type="checkbox" id="relationshipposttype" name="posttype" value="relationshipposttype" onClick={(event) => { if(event.target.checked) { this.context.postTypeRelationshipArray[index] = 1; this.context.setPostTypeRelationshipArray(this.context.postTypeRelationshipArray); } else{ this.context.postTypeRelationshipArray[index] = 0; this.context.setPostTypeRelationshipArray(this.context.postTypeRelationshipArray); } this.context.filtersRelationshipArray[index] = [{"search": this.context.searchRelationshipArray[index]}, {"posttype": this.context.postTypeRelationshipArray[index]}, {"taxonomy": this.context.taxonomyRelationshipArray[index]} ]; this.context.setFiltersRelationshipArray(this.context.filtersRelationshipArray); }} />
                                    <label for="posttype"> Post Type</label><br></br>
                                    <input type="checkbox" id="relationshiptaxonomy" name="taxonomy" value="relationshiptaxonomy" onClick={(event) => { if(event.target.checked) { this.context.taxonomyRelationshipArray[index] = 1; this.context.setTaxonomyRelationshipArray(this.context.taxonomyRelationshipArray); } else{ this.context.taxonomyRelationshipArray[index] = 0; this.context.setTaxonomyRelationshipArray(this.context.taxonomyRelationshipArray); } this.context.filtersRelationshipArray[index] = [{"search": this.context.searchRelationshipArray[index]}, {"posttype": this.context.postTypeRelationshipArray[index]}, {"taxonomy": this.context.taxonomyRelationshipArray[index]} ]; this.context.setFiltersRelationshipArray(this.context.filtersRelationshipArray); }} />
                                    <label for="taxonomy"> Taxonomy</label><br></br>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Elements</b></label><p><i>Specify the returned value on front end</i></p></td>
                                <td className="border" colspan="9">
                                    <input type="checkbox" id="search" name="search" value="Search" onClick={(event) => { if(event.target.checked) { this.context.featuredImageRelationshipArray[index] = 1; this.context.setFeaturedImageRelationshipArray(this.context.featuredImageRelationshipArray); } this.context.elementsRelationshipArray[index] = [ {"featuredimage": this.context.featuredImageRelationshipArray[index]} ]; this.context.setElementsRelationshipArray(this.context.elementsRelationshipArray); }} />
                                    <label for="search">Featured Image</label><br></br>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Minimum posts</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="number" id="relationshipminimumposts" onChange={(event) => { this.context.minimumPostsRelationshipArray[index] = event.target.value; this.context.setMinimumPostsRelationshipArray(this.context.minimumPostsRelationshipArray); }} ></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Maximum posts</b></label></td>
                            <td className="border" colspan="9">
                                <input className="form-control" type="number" id="relationshipmaximumposts" onChange={(event) => { this.context.maximumPostsRelationshipArray[index] = event.target.value; this.context.setMaximumPostsRelationshipArray(this.context.maximumPostsRelationshipArray); }} ></input>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Format</b></label></td>
                                <td className="border" colspan="9">
                                    <input type="radio"  id="relationshippostobject" value="relationshippostobject" checked={(this.context.postObjectRelationshipArray[index] == 1) ? true : false} onClick ={(event) => { if(event.target.checked) { this.context.postObjectRelationshipArray[index] = 1; this.context.postIdRelationshipArray[index] = 0; this.context.setPostObjectRelationshipArray(this.context.postObjectRelationshipArray); this.context.setPostIdRelationshipArray(this.context.postIdRelationshipArray); this.context.returnFormatRelationshipArray[index] = [{"postobject": this.context.postObjectRelationshipArray[index]}, {"postid": this.context.postIdRelationshipArray[index]} ]; this.context.setReturnFormatRelationshipArray(this.context.returnFormatRelationshipArray); }  }} />
                                    <label for="relationshippostobject">Post Object</label>
                                    <input type="radio" id="relationsshippostid" value="relationsshippostid" checked={(this.context.postIdRelationshipArray[index] == 1) ? true : false} onClick ={(event) => { if(event.target.checked) { this.context.postIdRelationshipArray[index] = 1; this.context.setPostIdRelationshipArray(this.context.postIdRelationshipArray); this.context.postObjectRelationshipArray[index] = 0;  this.context.setPostObjectRelationshipArray(this.context.postObjectRelationshipArray); this.context.returnFormatRelationshipArray[index] = [{"postobject": this.context.postObjectRelationshipArray[index]}, {"postid": this.context.postIdRelationshipArray[index]} ]; this.context.setReturnFormatRelationshipArray(this.context.returnFormatRelationshipArray); }  }} />
                                    <label for="relationsshippostid">Post ID</label>
                                </td>
                        </tr> 
                        <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                            <td className="border" colspan="9">
                                <label className="switch">
                                    <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicRelationshipArray[index] = 1; this.context.setConditionalLogicRelationshipArray(this.context.conditionalLogicRelationshipArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicRelationshipArray[index] = 0; this.context.setConditionalLogicRelationshipArray(this.context.conditionalLogicRelationshipArray); }}}/>
                                    <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                    
                                </label>
                            </td>
                        </tr>
                        <tr className="border col-md-4">
                            <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">width</label>
                                <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesRelationshipArray[index] == "") { console.log("width"); this.context.wrapperAttributesRelationshipArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesRelationshipArray[index][0] = width; this.context.setWrapperAttributesRelationshipArray(this.context.wrapperAttributesRelationshipArray); }}></input>
                                <label className="border mb-0">%</label>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">class</label>
                                <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesRelationshipArray[index] == "") { console.log("class"); this.context.wrapperAttributesRelationshipArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesRelationshipArray[index][1] = classWrapper; this.context.setWrapperAttributesRelationshipArray(this.context.wrapperAttributesRelationshipArray); }}></input>
                            </td>
                            <td className="border" colspan="3">
                                <label className="border mb-0">id</label>
                                <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesRelationshipArray[index] == "") { console.log("id"); this.context.wrapperAttributesRelationshipArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesRelationshipArray[index][2] = id; this.context.setWrapperAttributesRelationshipArray(this.context.wrapperAttributesRelationshipArray); }} ></input>
                            </td>
                        </tr>
                            <tr className="border col-md-12">
                            <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                            <td className="border" colspan="9">
                                <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                            </td>
                        </tr>
                        <tr className="border col-md-12">
                            <td className="border" colspan="12">
                                <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{this.addTextFieldComponent(index); }}>Add Field</button>
                            </td>
                        </tr>                                     
                         </> : (this.context.fieldTypeArray[index].label === "Taxonomy") ?
                         <>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Taxonomy</b></label><p><i>Select the taxonomy to be displayed</i></p></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.taxonomyTaxonomyArray[index]} options={this.optionsRelationTaxonomy} onChange={(value) => {this.context.taxonomyTaxonomyArray[index] = value; this.context.setTaxonomyTaxonomyArray(this.context.taxonomyTaxonomyArray); }}></Select>
                                </td>
                            </tr>
                                                 
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Appearance</b></label><p><i>Select the appearance of this field</i></p></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.appearanceTaxonomyArray[index]} options={this.optionsRelationAppearance} onChange={(value) => { this.context.appearanceTaxonomyArray[index] = value; this.context.setAppearanceTaxonomyArray(this.context.appearanceTaxonomyArray); }}></Select>   
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Create Terms</b></label><p><i>Allow new terms to be created whilst editing</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({createTermsRelation: "yes"}); this.context.createTermsTaxonomyArray[index] = 1; this.context.setCreateTermsTaxonomyArray(this.context.createTermsTaxonomyArray); } else {this.setState({createTermsRelation: "no"}); this.context.createTermsTaxonomyArray[index] = 0; this.context.setCreateTermsTaxonomyArray(this.context.createTermsTaxonomyArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.createTermsRelation == "yes") ? "left" : "right"}}>{this.state.createTermsRelation}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Save Terms</b></label><p><i>Connect selected terms to the post</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({saveTermsRelation: "yes"}); this.context.saveTermsTaxonomyArray[index] = 1; this.context.setSaveTermsTaxonomyArray(this.context.saveTermsTaxonomyArray); } else {this.setState({saveTermsRelation: "no"}); this.context.saveTermsTaxonomyArray[index] = 0; this.context.setSaveTermsTaxonomyArray(this.context.saveTermsTaxonomyArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.saveTermsRelation == "yes") ? "left" : "right"}}>{this.state.saveTermsRelation}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Load Terms</b></label><p><i>Load value from posts terms</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({loadTermsRelation: "yes"}); this.context.loadTermsTaxonomyArray[index] = 1; this.context.setLoadTermsTaxonomyArray(this.context.loadTermsTaxonomyArray); } else {this.setState({loadTermsRelation: "no"}); this.context.loadTermsTaxonomyArray[index] = 0; this.context.setLoadTermsTaxonomyArray(this.context.loadTermsTaxonomyArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.loadTermsRelation == "yes") ? "left" : "right"}}>{this.state.loadTermsRelation}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Value</b></label></td>
                                <td className="border" colspan="9">
                                    <input type="radio" id="taxonomytermobject" value="taxonomytermobject" checked={(this.context.termObjectTaxonomyArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked){ this.context.termObjectTaxonomyArray[index] = 1; this.context.termIdTaxonomyArray[index] = 0; this.context.setTermObjectTaxonomyArray(this.context.termObjectTaxonomyArray); this.context.setTermIdTaxonomyArray(this.context.termIdTaxonomyArray); this.context.returnValueTaxonomyArray[index] = [{ "termobject": this.context.termObjectTaxonomyArray[index] }, {"termid": this.context.termIdTaxonomyArray[index]} ]; this.context.setReturnValueTaxonomyArray(this.context.returnValueTaxonomyArray); } }}/>
                                    <label for="taxonomytermobject">Term Object</label>
                                    <input type="radio" id="taxonomytermid" value="taxonomytermid" checked={(this.context.termIdTaxonomyArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked){ this.context.termIdTaxonomyArray[index] = 1; this.context.termObjectTaxonomyArray[index] = 0; this.context.setTermIdTaxonomyArray(this.context.termIdTaxonomyArray); this.context.setTermObjectTaxonomyArray(this.context.termObjectTaxonomyArray); this.context.returnValueTaxonomyArray[index] = [{ "termobject": this.context.termObjectTaxonomyArray[index] }, {"termid": this.context.termIdTaxonomyArray[index]} ]; this.context.setReturnValueTaxonomyArray(this.context.returnValueTaxonomyArray); } }}/>
                                    <label for="taxonomytermid">Term ID</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicTaxonomyArray[index] = 1; this.context.setConditionalLogicTaxonomyArray(this.context.conditionalLogicTaxonomyArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicTaxonomyArray[index] = 0; this.context.setConditionalLogicTaxonomyArray(this.context.conditionalLogicTaxonomyArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesTaxonomyArray[index] == "") { console.log("width"); this.context.wrapperAttributesTaxonomyArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesTaxonomyArray[index][0] = width; this.context.setWrapperAttributesTaxonomyArray(this.context.wrapperAttributesTaxonomyArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTaxonomyArray[index] == "") { console.log("class"); this.context.wrapperAttributesTaxonomyArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesTaxonomyArray[index][1] = classWrapper; this.context.setWrapperAttributesTaxonomyArray(this.context.wrapperAttributesTaxonomyArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTaxonomyArray[index] == "") { console.log("id"); this.context.wrapperAttributesTaxonomyArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesTaxonomyArray[index][2] = id; this.context.setWrapperAttributesTaxonomyArray(this.context.wrapperAttributesTaxonomyArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>                             
                         </> : (this.context.fieldTypeArray[index].label === "User") ?
                         <>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Filter by role</b></label></td>
                                <td className="border" colspan="9">
                                    <Select
                                        closeMenuOnSelect={false}
                                        placeholder="All user roles"
                                        // defaultValue={this.optionsFilterByPostType.options[0]}
                                        isMulti
                                        options={this.optionsUserRoles}
                                        onChange={(options) => { this.context.filterByRoleUserArray[index] = options; this.context.setFilterByRoleUserArray(this.context.filterByRoleUserArray); }}
                                        // styles={colourStyles}
                                    />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Allow Null?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){ this.setState({allowNullRelation: "yes"}); this.context.allowNullUserArray[index] = 1; this.context.setAllowNullUserArray(this.context.allowNullUserArray); } else { this.setState({allowNullRelation: "no"}); this.context.allowNullUserArray[index] = 0; this.context.setAllowNullUserArray(this.context.allowNullUserArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.allowNullRelation == "yes") ? "left" : "right"}}>{this.state.allowNullRelation}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Select multiple values?</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({userSelectMultipleValues: "yes"}); this.context.selectMultipleValuesUserArray[index] = 1; this.context.setSelectMultipleValuesUserArray(this.context.selectMultipleValuesUserArray); } else {this.setState({userSelectMultipleValues: "no"}); this.context.selectMultipleValuesUserArray[index] = 0; this.context.setSelectMultipleValuesUserArray(this.context.selectMultipleValuesUserArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.userSelectMultipleValues == "yes") ? "left" : "right"}}>{this.state.userSelectMultipleValues}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>Appears within the input</i></p></td>
                                <td className="border" colspan="9">
                                    <input type="radio" id="useruserarray" value="useruserarray" checked={(this.context.userArrayUserArray[index] == 1) ? true : false} onClick={(event) => {if(event.target.checked) { this.context.userArrayUserArray[index] = 1; this.context.userObjectUserArray[index] = 0; this.context.userIdUserArray[index] = 0; this.context.setUserArrayUserArray(this.context.userArrayUserArray); this.context.setUserObjectUserArray(this.context.userObjectUserArray); this.context.setUserIdUserArray(this.context.userIdUserArray); this.context.returnFormatUserArray[index] = [ {"userarray": this.context.userArrayUserArray[index]}, {"userobject": this.context.userObjectUserArray[index]}, {"userid": this.context.userIdUserArray[index]} ]; this.context.setReturnFormatUserArray(this.context.returnFormatUserArray); } }}/>
                                    <label for="male">User Array</label>
                                    <input type="radio" id="useruserobject" value="useruserobject" checked={(this.context.userObjectUserArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.userObjectUserArray[index] = 1; this.context.userIdUserArray[index] = 0; this.context.userArrayUserArray[index] = 0; this.context.setUserObjectUserArray(this.context.userObjectUserArray); this.context.setUserIdUserArray(this.context.userIdUserArray); this.context.setUserArrayUserArray(this.context.userArrayUserArray); this.context.returnFormatUserArray[index] = [ {"userarray": this.context.userArrayUserArray[index]}, {"userobject": this.context.userObjectUserArray[index]}, {"userid": this.context.userIdUserArray[index]} ]; this.context.setReturnFormatUserArray(this.context.returnFormatUserArray); } }} />
                                    <label for="female">User Object</label>
                                    <input type="radio" id="useruserid" value="useruserid" checked={(this.context.userIdUserArray[index] == 1) ? true : false} onClick={(event) => { if(event.target.checked) { this.context.userIdUserArray[index] = 1; this.context.userArrayUserArray[index] = 0; this.context.userObjectUserArray[index] = 0; this.context.setUserIdUserArray(this.context.userIdUserArray); this.context.setUserArrayUserArray(this.context.userArrayUserArray); this.context.setUserObjectUserArray(this.context.userObjectUserArray); this.context.returnFormatUserArray[index] = [ {"userarray": this.context.userArrayUserArray[index]}, {"userobject": this.context.userObjectUserArray[index]}, {"userid": this.context.userIdUserArray[index]} ]; this.context.setReturnFormatUserArray(this.context.returnFormatUserArray); } }} />
                                    <label for="other">User ID</label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicUserArray[index] = 1; this.context.setConditionalLogicUserArray(this.context.conditionalLogicUserArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicUserArray[index] = 0; this.context.setConditionalLogicUserArray(this.context.conditionalLogicUserArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{if(this.context.wrapperAttributesUserArray[index] == "") { console.log("width"); this.context.wrapperAttributesUserArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesUserArray[index][0] = width; this.context.setWrapperAttributesUserArray(this.context.wrapperAttributesUserArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesUserArray[index] == "") { console.log("class"); this.context.wrapperAttributesUserArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesUserArray[index][1] = classWrapper; this.context.setWrapperAttributesUserArray(this.context.wrapperAttributesUserArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesUserArray[index] == "") { console.log("id"); this.context.wrapperAttributesUserArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesUserArray[index][2] = id; this.context.setWrapperAttributesUserArray(this.context.wrapperAttributesUserArray); }} ></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                            
                         </> : (this.context.fieldTypeArray[index].label === "Google Map") ? 
                         <>  
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Center</b></label><p><i>Center the initial map</i></p></td>
                                <td className="border" colspan="5">
                                    <div className="d-flex">
                                    <label className="border mb-0">lat</label>
                                    <input className="form-control" type="text" placeholder="-37.81411" onChange={(event) => { this.context.latitudeGoogleMapArray[index] = event.target.value; this.context.setLatitudeGoogleMapArray(this.context.latitudeGoogleMapArray); this.context.centerGoogleMapArray[index] = [{"latitude": this.context.latitudeGoogleMapArray[index]}, {"longitude": this.context.longitudeGoogleMapArray[index]} ]; this.context.setCenterGoogleMapArray(this.context.centerGoogleMapArray); }}></input>
                                    </div>
                                </td>
                                <td className="border" colspan="4">
                                    <div className="d-flex">
                                    <label className="border mb-0">lan</label>
                                    <input className="form-control" type="text" placeholder="-144.96328" onChange={(event) => { this.context.longitudeGoogleMapArray[index] = event.target.value; this.context.setLongitudeGoogleMapArray(this.context.longitudeGoogleMapArray); this.context.centerGoogleMapArray[index] = [{"latitude": this.context.latitudeGoogleMapArray[index]}, {"longitude": this.context.longitudeGoogleMapArray[index]} ]; this.context.setCenterGoogleMapArray(this.context.centerGoogleMapArray); }}></input>
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Zoom</b></label><p><i>Set the initial zoom level</i></p></td>
                                <td className="border" colspan="9">
                                    <input className="form-control" type="text" id="zoom" placeholder="14" onChange={(event) => { this.context.zoomGoogleMapArray[index] = event.target.value; this.context.setZoomGoogleMapArray(this.context.zoomGoogleMapArray); }} />
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Height</b></label><p><i>Customize the map height</i></p></td>
                                <td className="border" colspan="9">
                                    <div className="d-flex">
                                        <input className="form-control" type="text" placeholder="400" onChange={(event) => { this.context.heightGoogleMapArray[index] = event.target.value; this.context.setHeightGoogleMapArray(this.context.heightGoogleMapArray); }}></input>
                                        <label className="border mb-0">px</label>
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicGoogleMapArray[index] = 1; this.context.setConditionalLogicGoogleMapArray(this.context.conditionalLogicGoogleMapArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicGoogleMapArray[index] = 0; this.context.setConditionalLogicGoogleMapArray(this.context.conditionalLogicGoogleMapArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesGoogleMapArray[index] == "") { console.log("width"); this.context.wrapperAttributesGoogleMapArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesGoogleMapArray[index][0] = width; this.context.setWrapperAttributesGoogleMapArray(this.context.wrapperAttributesGoogleMapArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesGoogleMapArray[index] == "") { console.log("class"); this.context.wrapperAttributesGoogleMapArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesGoogleMapArray[index][1] = classWrapper; this.context.setWrapperAttributesGoogleMapArray(this.context.wrapperAttributesGoogleMapArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesGoogleMapArray[index] == "") { console.log("id"); this.context.wrapperAttributesGoogleMapArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesGoogleMapArray[index][2] = id; this.context.setWrapperAttributesGoogleMapArray(this.context.wrapperAttributesGoogleMapArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                         </> : (this.context.fieldTypeArray[index].label === "Date Picker") ?
                         <>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Display Format</b></label><p><i>The format displayed when editing a post</i></p></td>
                                <td className="border" colspan="9">
                                    <div className="d-flex">
                                        <input type="radio" id="datepickerdmydisplayformat" value="datepickerdmydisplayformat" checked={this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearDisplayFormatDatePickerArray[index] = "d/m/y"; this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index] = true; this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index] = false; this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray); }}/>
                                        <label for="datepickerdmy">21/03/2020</label>
                                        <input type="text" id="datemonthyeardisplayformat" value="d/m/y" disabled={true}/>
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickermdydisplayformat" value="datepickermdydisplayformat" checked={this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index]} onClick={(event)=>{this.context.dateMonthYearDisplayFormatDatePickerArray[index] = "m/d/y"; this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index] = true; this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index] = false; this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray); }}/>
                                        <label for="female">03/21/2020</label>
                                        <input type="text" id="monthdateyeardisplayformat" value="m/d/y" disabled={true}/>
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickerfjydisplayformat" value="datepickerfjydisplayformat" checked={this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index]} onClick={(event)=>{this.context.dateMonthYearDisplayFormatDatePickerArray[index] = "F j, Y"; this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index] = true; this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray); }}/>
                                        <label for="other">March 21, 2020</label>
                                        <input type="text" id="fullmonthdayyeardisplayformat" value="F j, Y" disabled={true}/>
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickercustomdisplayformat" value="datepickercustomdisplayformat" checked={this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index] = event.target.checked; this.context.checkedDateMonthYearDisplayFormatDatePickerArray[index] = false; this.context.checkedMonthDateYearDisplayFormatDatePickerArray[index] = false; this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray[index] = false; this.context.setCheckedCustomDateMonthYearDisplayFormatDatePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDatePickerArray(this.context.checkedDateMonthYearDisplayFormatDatePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDatePickerArray(this.context.checkedMonthDateYearDisplayFormatDatePickerArray);this.context.setCheckedFullMonthDayYearDisplayFormatDatePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDatePickerArray); }}/>
                                        <label for="datepickercustomdisplayformat">Custom</label>
                                        <input type="text" id="datemonthyearcustomdisplayformat" placeholder={this.context.dateMonthYearDisplayFormatDatePickerArray[index]} value={(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index]) ? this.context.dateMonthYearDisplayFormatDatePickerArray[index] : ""} onChange={(event) => { if(this.context.checkedCustomDateMonthYearDisplayFormatDatePickerArray[index]) { this.context.dateMonthYearDisplayFormatDatePickerArray[index] = event.target.value; this.context.setDateMonthYearDisplayFormatDatePickerArray(this.context.dateMonthYearDisplayFormatDatePickerArray); } }} />
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>The format returned via template functions</i></p></td>
                                <td className="border" colspan="9">
                                    <div className="d-flex">
                                        <input type="radio" id="datepickerdmyreturnformat" value="datepickerdmyreturnformat" checked={this.context.checkedDateMonthYearReturnFormatDatePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDatePickerArray[index] = "d/m/y";  this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = true; this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray); this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray); this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray); }}/>
                                        <label for="datepickerdmyreturnformat">21/03/2020</label>
                                        <input type="text" id="datemonthyearreturnformat" value="d/m/y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickermdyreturnformat" value="datepickermdyreturnformat" checked={this.context.checkedMonthDateYearReturnFormatDatePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDatePickerArray[index] = "m/d/y";  this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = true; this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = false; this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray); this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray); this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray); this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray); }}/>
                                        <label for="datepickermdyreturnformat">03/21/2020</label>
                                        <input type="text" id="monthdateyearreturnformat" value="m/d/y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickerfjyreturnformat" value="datepickerfjyreturnformat" checked={this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDatePickerArray[index] = "F j, Y"; this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = true; this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = false; this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray); this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray); this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray); }}/>
                                        <label for="datepickerfjyreturnformat">March 21, 2020</label>
                                        <input type="text" id="fullmonthdayyearreturnformat" value="F j, Y" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickerymdreturnformat" value="datepickerymdreturnformat" checked={this.context.checkedYearMonthDateReturnFormatDatePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDatePickerArray[index] = "Ymd"; this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = true; this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray); this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray); this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray); }}/>
                                        <label for="datepickerymdreturnformat">20200321</label>
                                        <input type="text" id="yearmonthdatereturnformat" value="Ymd" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="datepickercustomreturnformat" value="datepickercustomreturnformat" checked={this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index] = event.target.checked; this.context.checkedDateMonthYearReturnFormatDatePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDatePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDatePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDatePickerArray[index] = false; this.context.setCheckedCustomDateMonthYearReturnFormatDatePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedDateMonthYearReturnFormatDatePickerArray(this.context.checkedDateMonthYearReturnFormatDatePickerArray); this.context.setCheckedMonthDateYearReturnFormatDatePickerArray(this.context.checkedMonthDateYearReturnFormatDatePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDatePickerArray(this.context.checkedFullMonthDayYearReturnFormatDatePickerArray); this.context.setCheckedYearMonthDateReturnFormatDatePickerArray(this.context.checkedYearMonthDateReturnFormatDatePickerArray); }}/>
                                        <label for="datepickercustomreturnformat">Custom</label>
                                        <input type="text" id="datemonthyearcustomreturnformat" placeholder={ this.context.dateMonthYearReturnFormatDatePickerArray[index] } value={ (this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index]) ? this.context.dateMonthYearReturnFormatDatePickerArray[index] : ""} onChange={ (event) => { if(this.context.checkedCustomDateMonthYearReturnFormatDatePickerArray[index]) { this.context.dateMonthYearReturnFormatDatePickerArray[index] = event.target.value; this.context.setDateMonthYearReturnFormatDatePickerArray(this.context.dateMonthYearReturnFormatDatePickerArray); } }}/>
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Week Starts On</b></label></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.weekStartsOnDatePickerArray[index]} options={this.optionsWeeks} onChange={ (value) => { this.context.weekStartsOnDatePickerArray[index] = value; this.context.setWeekStartsOnDatePickerArray(this.context.weekStartsOnDatePickerArray); }}></Select>   
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){ this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicDatePickerArray[index] = 1; this.context.setConditionalLogicDatePickerArray(this.context.conditionalLogicDatePickerArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicDatePickerArray[index] = 0; this.context.setConditionalLogicDatePickerArray(this.context.conditionalLogicDatePickerArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesDatePickerArray[index] == "") { console.log("width"); this.context.wrapperAttributesDatePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesDatePickerArray[index][0] = width; this.context.setWrapperAttributesDatePickerArray(this.context.wrapperAttributesDatePickerArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesDatePickerArray[index] == "") { console.log("class"); this.context.wrapperAttributesDatePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesDatePickerArray[index][1] = classWrapper; this.context.setWrapperAttributesDatePickerArray(this.context.wrapperAttributesDatePickerArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesDatePickerArray[index] == "") { console.log("id"); this.context.wrapperAttributesDatePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesDatePickerArray[index][2] = id; this.context.setWrapperAttributesDatePickerArray(this.context.wrapperAttributesDatePickerArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                         </> : (this.context.fieldTypeArray[index].label === "Date Time Picker") ?
                         <>
                             <tr className="border" colspan="12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Display Format</b></label><p><i>The format displayed when editing a post</i></p></td>
                                    <td className="border" colspan="9">
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerdmydisplayformat" value="datetimepickerdmydisplayformat" checked={this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = "d/m/y g:i a", this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = true; this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] =  false; this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray); this.context.setCheckedYearMonthDateDisplayFormatDateTimePickerArray(this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerdmydisplayformat">21/03/2020 1:51 pm</label>
                                            <input type="text" id="datemonthyeardatetimepickerdisplayformat" value="d/m/y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickermdydisplayformat" value="datetimepickermdydisplayformat" checked={this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = "m/d/y g:i a"; this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = true; this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index] = false; this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] =  false; this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray); this.context.setCheckedYearMonthDateDisplayFormatDateTimePickerArray(this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickermdydisplayformat">03/21/2020 1:51pm</label>
                                            <input type="text" id="monthdateyeardatetimepickerdisplayformat" value="m/d/y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerfjydisplayformat" value="datetimepickerfjydisplayformat" checked={this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = "F j, Y g:i a"; this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = true; this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index] = false; this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] =  false;  this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray); this.context.setCheckedYearMonthDateDisplayFormatDateTimePickerArray(this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerfjydisplayformat">March 21, 2020 1:51pm</label>
                                            <input type="text" id="fullmonthdayyeardatetimepickerdisplayformat" value="F j, Y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerymddisplayformat" value="datetimepickerymddisplayformat" checked={this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = "Y-m-d H:i s"; this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index] = true; this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] =  false; this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedYearMonthDateDisplayFormatDateTimePickerArray(this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerymddisplayformat">2020-03-21 13:51:48</label>
                                            <input type="text" id="yearmonthdaydatetimepickerdisplayformat" value="Y-m-d H:i s" disabled={true} />
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickercustomdisplayformat" value="datetimepickercustomdisplayformat" checked={this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index] =  event.target.checked; this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray[index] = false; this.context.setCheckedCustomDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedDateMonthYearDisplayFormatDateTimePickerArray(this.context.checkedDateMonthYearDisplayFormatDateTimePickerArray); this.context.setCheckedMonthDateYearDisplayFormatDateTimePickerArray(this.context.checkedMonthDateYearDisplayFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearDisplayFormatDateTimePickerArray(this.context.checkedFullMonthDayYearDisplayFormatDateTimePickerArray); this.context.setCheckedYearMonthDateDisplayFormatDateTimePickerArray(this.context.checkedYearMonthDateDisplayFormatDateTimePickerArray);}}/>
                                            <label for="datetimepickercustomdisplayformat">Custom</label>
                                            <input type="text" id="customdatemonthyeardatetimepickerdisplayformat" placeholder={this.context.dateMonthYearDisplayFormatDateTimePickerArray[index]} value={(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index]) ? this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] : ""}  onChange={(event) => { if(this.context.checkedCustomDateMonthYearDisplayFormatDateTimePickerArray[index]) { this.context.dateMonthYearDisplayFormatDateTimePickerArray[index] = event.target.value; this.context.setDateMonthYearDisplayFormatDateTimePickerArray(this.context.dateMonthYearDisplayFormatDateTimePickerArray); } }}/>
                                        </div>
                                    </td>
                                </tr>
                                <tr className="border" colspan="12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>The format returned via template functions</i></p></td>
                                    <td className="border" colspan="9">
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerdmyreturnformat" value="datetimepickerdmyreturnformat" checked={this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = "d/m/y g:i a", this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = true; this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] =  false; this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray); this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerdmyreturnformat">21/03/2020 1:51 pm</label>
                                            <input type="text" id="datemonthyeardatetimepickerreturnformat" value="d/m/y g:i a" disabled={true} />
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickermdyreturnformat" value="datetimepickermdyreturnformat" checked={this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = "m/d/y g:i a"; this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = true; this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = false; this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] =  false;  this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray); this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray); this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickermdyreturnformat">03/21/2020 1:51pm</label>
                                            <input type="text" id="monthdateyeardatetimepickerreturnformat" value="m/d/y g:i a" disabled={true}/>
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerfjyreturnformat" value="datetimepickerfjyreturnformat" checked={this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = "F j, Y g:i a"; this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = true; this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = false; this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] =  false;  this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray); this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray); this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerfjyreturnformat">March 21, 2020 1:51pm</label>
                                            <input type="text" id="fullmonthdayyeardatetimepickerreturnformat" value="F j, Y g:i a" disabled={true}/>
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickerymdreturnformat" value="datetimepickerymdreturnformat" checked={this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = "Y-m-d H:i s"; this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = true; this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] =  false; this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray); this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray); this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray); }}/>
                                            <label for="datetimepickerymdreturnformat">2020-03-21 13:51:48</label>
                                            <input type="text" id="yearmonthdaydatetimepickerreturnformat" value="Y-m-d H:i s" disabled={true}/>
                                        </div>
                                        <div className="d-flex">
                                            <input type="radio" id="datetimepickercustomreturnformat" value="datetimepickercustomreturnformat" checked={this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index] =  event.target.checked; this.context.checkedDateMonthYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedMonthDateYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray[index] = false; this.context.checkedYearMonthDateReturnFormatDateTimePickerArray[index] = false; this.context.setCheckedCustomDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedDateMonthYearReturnFormatDateTimePickerArray(this.context.checkedDateMonthYearReturnFormatDateTimePickerArray); this.context.setCheckedMonthDateYearReturnFormatDateTimePickerArray(this.context.checkedMonthDateYearReturnFormatDateTimePickerArray); this.context.setCheckedFullMonthDayYearReturnFormatDateTimePickerArray(this.context.checkedFullMonthDayYearReturnFormatDateTimePickerArray); this.context.setCheckedYearMonthDateReturnFormatDateTimePickerArray(this.context.checkedYearMonthDateReturnFormatDateTimePickerArray);}} />
                                            <label for="datetimepickercustomreturnformat">Custom</label>
                                            <input type="text" id="customdatemonthyeardatetimepickerreturnformat" placeholder={this.context.dateMonthYearReturnFormatDateTimePickerArray[index]} value={(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index]) ? this.context.dateMonthYearReturnFormatDateTimePickerArray[index] : ""} onChange={ (event) => { if(this.context.checkedCustomDateMonthYearReturnFormatDateTimePickerArray[index]) { this.context.dateMonthYearReturnFormatDateTimePickerArray[index] = event.target.value; this.context.setDateMonthYearReturnFormatDateTimePickerArray(this.context.dateMonthYearReturnFormatDateTimePickerArray); } }}/>
                                        </div>
                                    </td>
                                </tr>
                                <tr className="border col-md-12">
                                    <td  className="border" style={{width: "5%"}}> <label><b>Week Starts On</b></label></td>
                                    <td className="border" colspan="9">
                                        <Select value={this.context.weekStartsOnDateTimePickerArray[index]} options={this.optionsWeeks} onChange={ (value) => { this.context.weekStartsOnDateTimePickerArray[index] = value; this.context.setWeekStartsOnDateTimePickerArray(this.context.weekStartsOnDateTimePickerArray); }}></Select>   
                                    </td>
                                </tr>
                                <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){ this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicDateTimePickerArray[index] = 1; this.context.setConditionalLogicDateTimePickerArray(this.context.conditionalLogicDateTimePickerArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicDateTimePickerArray[index] = 0; this.context.setConditionalLogicDateTimePickerArray(this.context.conditionalLogicDateTimePickerArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesDateTimePickerArray[index] == "") { console.log("width"); this.context.wrapperAttributesDateTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesDateTimePickerArray[index][0] = width; this.context.setWrapperAttributesDateTimePickerArray(this.context.wrapperAttributesDateTimePickerArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesDateTimePickerArray[index] == "") { console.log("class"); this.context.wrapperAttributesDateTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesDateTimePickerArray[index][1] = classWrapper; this.context.setWrapperAttributesDateTimePickerArray(this.context.wrapperAttributesDateTimePickerArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesDateTimePickerArray[index] == "") { console.log("id"); this.context.wrapperAttributesDateTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesDateTimePickerArray[index][2] = id; this.context.setWrapperAttributesDateTimePickerArray(this.context.wrapperAttributesDateTimePickerArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>  
                         </> : (this.context.fieldTypeArray[index].label === "Time Picker") ?
                         <>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Display Format</b></label><p><i>The format displayed when editing a post</i></p></td>
                                <td className="border" colspan="9">
                                    <div className="d-flex">
                                        <input type="radio" id="timepickergiadisplayformat" value="timepickergiadisplayformat" checked={this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index]} onClick={(event)=>{ this.context.hourMinuteSecondDisplayFormatTimePickerArray[index] = "g:i a"; this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index] = true; this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index] = false; this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index] = false; this.context.setHourMinuteSecondDisplayFormatTimePickerArray(this.context.hourMinuteSecondDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray(this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray); this.context.setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray); }}/>
                                        <label for="timepickergiadisplayformat">4:27 pm</label>
                                        <input type="text" id="hourminutemeridiemtimepickerdisplayformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="timepickerhisdisplayformat" value="timepickerhisdisplayformat" checked={this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index]} onClick={(event)=>{ this.context.hourMinuteSecondDisplayFormatTimePickerArray[index] = "H:i:s"; this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index] = true; this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index] = false; this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index] = false; this.context.setHourMinuteSecondDisplayFormatTimePickerArray(this.context.hourMinuteSecondDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray(this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray); this.context.setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray); }}/>
                                        <label for="timepickerhisdisplayformat">16:27:21</label>
                                        <input type="text" id="hourminutesecondtimepickerdisplayformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="timepickercustomdisplayformat" value="timepickercustomdisplayformat" checked={this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index] = event.target.checked; this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray[index] = false; this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray[index] = false; this.context.setCheckedCustomHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemDisplayFormatTimePickerArray(this.context.checkedHourMinuteMeridiemDisplayFormatTimePickerArray); this.context.setCheckedHourMinuteSecondDisplayFormatTimePickerArray(this.context.checkedHourMinuteSecondDisplayFormatTimePickerArray); }}/>
                                        <label for="timepickercustomdisplayformat">Custom</label>
                                        <input type="text" id="customhourminutesecondtimepickerdisplayformat" placeholder={this.context.hourMinuteSecondDisplayFormatTimePickerArray[index]} value={(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index]) ? this.context.hourMinuteSecondDisplayFormatTimePickerArray[index] : ""} onChange={(event) => { if(this.context.checkedCustomHourMinuteSecondDisplayFormatTimePickerArray[index]) { this.context.hourMinuteSecondDisplayFormatTimePickerArray[index] = event.target.value; this.context.setHourMinuteSecondDisplayFormatTimePickerArray(this.context.hourMinuteSecondDisplayFormatTimePickerArray); } }} />
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td  className="border" style={{width: "5%"}}> <label><b>Return Format</b></label><p><i>The format returned via template functions</i></p></td>
                                <td className="border" colspan="9">
                                    <div className="d-flex">
                                        <input type="radio" id="timepickergiareturnformat" value="timepickergiareturnformat" checked={this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index]} onClick={(event)=>{ this.context.hourMinuteSecondReturnFormatTimePickerArray[index] = "g:i a"; this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index] = true; this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index] = false; this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index] = false; this.context.setHourMinuteSecondReturnFormatTimePickerArray(this.context.hourMinuteSecondReturnFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemReturnFormatTimePickerArray(this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray); this.context.setCheckedHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedHourMinuteSecondReturnFormatTimePickerArray); this.context.setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray); }}/>
                                        <label for="timepickergiareturnformat">4:27 pm</label>
                                        <input type="text" id="hourminutemeridiemtimepickerreturnformat" value="g:i a" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="timepickerhisreturnformat" value="timepickerhisreturnformat" checked={this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index]} onClick={(event)=>{ this.context.hourMinuteSecondReturnFormatTimePickerArray[index] = "H:i:s"; this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index] = true; this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index] = false; this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index] = false; this.context.setHourMinuteSecondReturnFormatTimePickerArray(this.context.hourMinuteSecondReturnFormatTimePickerArray); this.context.setCheckedHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedHourMinuteSecondReturnFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemReturnFormatTimePickerArray(this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray); this.context.setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray); }}/>
                                        <label for="timepickerhisreturnformat">16:27:21</label>
                                        <input type="text" id="hourminutesecondtimepickerreturnformat" value="H:i:s" disabled={true} />
                                    </div>
                                    <div className="d-flex">
                                        <input type="radio" id="timepickercustomreturnformat" value="timepickercustomreturnformat" checked={this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index]} onClick={(event)=>{ this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index] = event.target.checked; this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray[index] = false; this.context.checkedHourMinuteSecondReturnFormatTimePickerArray[index] = false; this.context.setCheckedCustomHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray); this.context.setCheckedHourMinuteMeridiemReturnFormatTimePickerArray(this.context.checkedHourMinuteMeridiemReturnFormatTimePickerArray); this.context.setCheckedHourMinuteSecondReturnFormatTimePickerArray(this.context.checkedHourMinuteSecondReturnFormatTimePickerArray); }}/>
                                        <label for="timepickercustomreturnformat">Custom</label>
                                        <input type="text" id="customhourminutesecondtimepickerreturnformat" placeholder={this.context.hourMinuteSecondReturnFormatTimePickerArray[index]} value={(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index]) ? this.context.hourMinuteSecondReturnFormatTimePickerArray[index] : ""} onChange={(event) => { if(this.context.checkedCustomHourMinuteSecondReturnFormatTimePickerArray[index]) { this.context.hourMinuteSecondReturnFormatTimePickerArray[index] = event.target.value; this.context.setHourMinuteSecondReturnFormatTimePickerArray(this.context.hourMinuteSecondReturnFormatTimePickerArray); } }} />
                                    </div>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{ if(event.target.checked) { this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicTimePickerArray[index] = 1; this.context.setConditionalLogicTimePickerArray(this.context.conditionalLogicTimePickerArray); } else { this.setState({conditionalLogic: "no"}); this.context.conditionalLogicTimePickerArray[index] = 0; this.context.setConditionalLogicTimePickerArray(this.context.conditionalLogicTimePickerArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesTimePickerArray[index] == "") { console.log("width"); this.context.wrapperAttributesTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesTimePickerArray[index][0] = width; this.context.setWrapperAttributesTimePickerArray(this.context.wrapperAttributesTimePickerArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTimePickerArray[index] == "") { console.log("class"); this.context.wrapperAttributesTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesTimePickerArray[index][1] = classWrapper; this.context.setWrapperAttributesTimePickerArray(this.context.wrapperAttributesTimePickerArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesTimePickerArray[index] == "") { console.log("id"); this.context.wrapperAttributesTimePickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesTimePickerArray[index][2] = id; this.context.setWrapperAttributesTimePickerArray(this.context.wrapperAttributesTimePickerArray); }}></input>
                                </td>
                            </tr>
                             <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                            </> : (this.context.fieldTypeArray[index].label === "Color Picker") ? 
                            <>
                                <tr className="border col-md-12">
                                    <td className="border" style={{width: "5%"}}> <label><b>Default Value</b></label></td>
                                    <td className="border" colspan="9">
                                        <input className="form-control" type="text" id="colorpickerdefaultvalue" placeholder="#FFFFFF" value={this.context.defaultValueColorPickerArray[index]} onChange={(event) => { this.context.defaultValueColorPickerArray[index] = event.target.value; this.context.setDefaultValueColorPickerArray(this.context.defaultValueColorPickerArray); }} />
                                    </td>
                                </tr>
                                <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicColorPickerArray[index] = 1; this.context.setConditionalLogicColorPickerArray(this.context.conditionalLogicColorPickerArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicColorPickerArray[index] = 0; this.context.setConditionalLogicColorPickerArray(this.context.conditionalLogicColorPickerArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesColorPickerArray[index] == "") { console.log("width"); this.context.wrapperAttributesColorPickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesColorPickerArray[index][0] = width; this.context.setWrapperAttributesColorPickerArray(this.context.wrapperAttributesColorPickerArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesColorPickerArray[index] == "") { console.log("class"); this.context.wrapperAttributesColorPickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesColorPickerArray[index][1] = classWrapper; this.context.setWrapperAttributesColorPickerArray(this.context.wrapperAttributesColorPickerArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesColorPickerArray[index] == "") { console.log("id"); this.context.wrapperAttributesColorPickerArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesColorPickerArray[index][2] = id; this.context.setWrapperAttributesColorPickerArray(this.context.wrapperAttributesColorPickerArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr> 
                        </> : (this.context.fieldTypeArray[index].label === "Message") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Message</b></label></td>
                                <td className="border" colspan="9">
                                    <textarea className="form-control rounded-0" id="textareamessage" rows="3" value={this.context.messageMessageArray[index]} onChange={(event) => { this.context.messageMessageArray[index] = event.target.value; this.context.setMessageMessageArray(this.context.messageMessageArray); }}></textarea>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}><label><b>New Lines</b></label><p><i>Controls how new lines are rendered</i></p></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.newLinesMessageArray[index]} options={this.optionsNewLine} onChange={(value) => { this.context.newLinesMessageArray[index] = value; this.context.setNewLinesMessageArray(this.context.newLinesMessageArray); }}></Select>   
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Escape HTML</b></label><p><i>Allow HTML markup to display as visible text instead of rendering</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({escapeHtml: "yes"}); this.context.escapeHtmlMessageArray[index] = 1; this.context.setEscapeHtmlMessageArray(this.context.escapeHtmlMessageArray); } else {this.setState({escapeHtml: "no"}); this.context.escapeHtmlMessageArray[index] = 0; this.context.setEscapeHtmlMessageArray(this.context.escapeHtmlMessageArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.escapeHtml == "yes") ? "left" : "right"}}>{this.state.escapeHtml}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){ this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicMessageArray[index] = 1; this.context.setConditionalLogicMessageArray(this.context.conditionalLogicMessageArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicMessageArray[index] = 0; this.context.setConditionalLogicMessageArray(this.context.conditionalLogicMessageArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-4">
                                <td className="border" style={{width: "5%"}}> <label><b>Wrapper Attributes</b></label></td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">width</label>
                                    <input className="form-control" type="number" onBlur={(event)=>{ if(this.context.wrapperAttributesMessageArray[index] == "") { console.log("width"); this.context.wrapperAttributesMessageArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var width = {"width" : event.target.value}; this.context.wrapperAttributesMessageArray[index][0] = width; this.context.setWrapperAttributesMessageArray(this.context.wrapperAttributesMessageArray); }}></input>
                                    <label className="border mb-0">%</label>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">class</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesMessageArray[index] == "") { console.log("class"); this.context.wrapperAttributesMessageArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var classWrapper = {"class" : event.target.value}; this.context.wrapperAttributesMessageArray[index][1] = classWrapper; this.context.setWrapperAttributesMessageArray(this.context.wrapperAttributesMessageArray); }}></input>
                                </td>
                                <td className="border" colspan="3">
                                    <label className="border mb-0">id</label>
                                    <input className="form-control" type="text" onBlur={(event)=>{ if(this.context.wrapperAttributesMessageArray[index] == "") { console.log("id"); this.context.wrapperAttributesMessageArray[index] = [{"width": ""}, {"class": ""}, {"id": ""}]; } var id = {"id" : event.target.value}; this.context.wrapperAttributesMessageArray[index][2] = id; this.context.setWrapperAttributesMessageArray(this.context.wrapperAttributesMessageArray); }}></input>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>                                 
                        </> : (this.context.fieldTypeArray[index].label === "Accordion") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Open</b></label><p><i>Display this accordion as open on page load.</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({openAccordion: "yes"}); this.context.openAccordionArray[index] = 1; this.context.setOpenAccordionArray(this.context.openAccordionArray);} else {this.setState({openAccordion: "no"}); this.context.openAccordionArray[index] = 0; this.context.setOpenAccordionArray(this.context.openAccordionArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.openAccordion == "yes") ? "left" : "right"}}>{this.state.openAccordion}</span>
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Multi-expand</b></label><p><i>Allow this accordion to open without closing others.</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({multiExpandAccordion: "yes"}); this.context.multiExpandAccordionArray[index] = 1; this.context.setMultiExpandAccordionArray(this.context.multiExpandAccordionArray);} else { this.setState({multiExpandAccordion: "no"}); this.context.multiExpandAccordionArray[index] = 0; this.context.setMultiExpandAccordionArray(this.context.multiExpandAccordionArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.multiExpandAccordion == "yes") ? "left" : "right"}}>{this.state.multiExpandAccordion}</span>
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Endpoint</b></label><p><i>Define an endpoint for the previous accordion to stop. This accordion will not be visible.</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({endPointAccordion: "yes"}); this.context.endPointAccordionArray[index] = 1; this.context.setEndPointAccordionArray(this.context.endPointAccordionArray); } else {this.setState({endPointAccordion: "no"}); this.context.endPointAccordionArray[index] = 0; this.context.setEndPointAccordionArray(this.context.endPointAccordionArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.endPointAccordion == "yes") ? "left" : "right"}}>{this.state.endPointAccordion}</span>
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicAccordionArray[index] = 1; this.context.setConditionalLogicAccordionArray(this.context.conditionalLogicAccordionArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicAccordionArray[index] = 0; this.context.setConditionalLogicAccordionArray(this.context.conditionalLogicAccordionArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr> 
                        </> : (this.context.fieldTypeArray[index].label === "Tab") ?
                        <>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Placement</b></label></td>
                                <td className="border" colspan="9">
                                    <Select value={this.context.placementTabArray[index]} options={this.optionsPlacement} onChange={ (value) => { this.context.placementTabArray[index] = value; this.context.setPlacementTabArray(this.context.placementTabArray); }}></Select>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Endpoint</b></label><p><i>Define an endpoint for the previous accordion to stop. This accordion will not be visible.</i></p></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({endPointTab: "yes"}); this.context.endPointTabArray[index] = 1; this.context.setEndPointTabArray(this.context.endPointTabArray); } else {this.setState({endPointTab: "no"}); this.context.endPointTabArray[index] = 0; this.context.setEndPointTabArray(this.context.endPointTabArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.endPointTab == "yes") ? "left" : "right"}}>{this.state.endPointTab}</span>
                                    </label>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b>Conditional Logic</b></label></td>
                                <td className="border" colspan="9">
                                    <label className="switch">
                                        <input type="checkbox" onClick={(event)=>{if(event.target.checked){this.setState({conditionalLogic: "yes"}); this.context.conditionalLogicTabArray[index] = 1; this.context.setConditionalLogicTabArray(this.context.conditionalLogicTabArray); } else {this.setState({conditionalLogic: "no"}); this.context.conditionalLogicTabArray[index] = 0; this.context.setConditionalLogicTabArray(this.context.conditionalLogicTabArray); } }}/>
                                        <span className="slider" style={{textAlign: (this.state.conditionalLogic == "yes") ? "left" : "right"}}>{this.state.conditionalLogic}</span>
                                        
                                    </label>
                                </td>
                            </tr> 
                            <tr className="border col-md-12">
                                <td className="border" style={{width: "5%"}}> <label><b></b></label></td>
                                <td className="border" colspan="9">
                                    <button type="button" className="btn btn-light btn-sm border float-left" onClick={(event)=>{ this.setState({showFieldDetails: true}); this.state.closedFieldComponents.push(index); this.setState({closedFieldComponents: this.state.closedFieldComponents}); }}>Close Field</button>
                                </td>
                            </tr>
                            <tr className="border col-md-12">
                                <td className="border" colspan="12">
                                    <button type="button" className="smack-btn smack-btn-primary btn-sm border float-right" onClick={(event)=>{ this.addTextFieldComponent(index); }}>Add Field</button>
                                </td>
                            </tr>
                                                               
                        </> : "" } 
                    </table>
                                   
                </>
                )})}
            </div> 
            : <Index/>
            )   
        
    }

}



