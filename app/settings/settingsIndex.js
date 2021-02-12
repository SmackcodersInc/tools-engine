import React, { Component} from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import { toast } from 'react-toastify';
import axios from 'axios';

export default class SettingsIndex extends Component {
    static contextType = AppContext;     

    constructor(props) {
        super(props);

        this.state = {
            showActiveInactiveButton: this.props.showActiveInactiveButton,
            showUpdateButtonTop: this.props.showUpdateButtonTop,
            showUpdateButtonBottom: this.props.showUpdateButtonBottom,
            loading: false,
            showFieldDetails: false,
            //active: "yes",
            // styleOptionValue: { label: "Standard (WP metabox)", value: "Standard (WP metabox)"},
            // positionOptionValue: {label: "Normal (after content)", value: "Normal (after content)"},
            // labelPlacementValue: { label: "Top aligned", value: "Top aligned" },
            // instructionPlacementValue: { label: "Below labels", value: "Below labels" },
            firstData: [],
            groupData: [],
            repeaterData: [],
        }
        this.options = [
            {
                options: [
                    { label: "Standard (WP metabox)", value: "Standard (WP metabox)"},
                    {label: "Seamless (no metabox)", value: "Seamless (no metabox)"}
                ]
            },
        ];
        this.options1 = [
            {
                options: [
                    { label: "High (after title)", value: "High (after title)"},
                    {label: "Normal (after content)", value: "Normal (after content)"},
                    {label: "side", value: "side"}
                ]
            },
        ];
        this.options2 = [
            {
                options: [
                    { label: "Top aligned", value: "Top aligned"},
                    {label: "Left aligned", value: "Left aligned"},
                ]
            },
        ];
        this.options3 = [
            {
                options: [
                    { label: "Below labels", value: "Below labels"},
                    {label: "Below fields", value: "Below fields"},
                ]
            },
        ]; 
        this.groupKey = "";
        this.groupObj = {};
        this.ruleKey = "";
        this.ruleObj = {};
        this.locationKey = "location";
        this.locationObj = {};
        this.basicRule = []
        this.hideOnScreen = [];
        this.count = 0;
        this.publish = this.publish.bind(this);
    }

    componentDidMount() {        
        var publishElement = document.getElementById('publish'); // grab a reference to your element       
        publishElement.addEventListener("click", this.handleDocumentClick);
    }

    handleDocumentClick = e =>  {
        e.preventDefault();
        e.stopPropagation();
        this.publish();
    }


    async sendFieldGroupIds() {
        var formData = new FormData();       
        formData.set('action', 'saveFieldGroupIds');
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            if(response.status === 200) {
                console.log("Ajax Response for Field Id and GroupID", response.data);
            }
        }        
        catch (e) {
            console.log(e)
        } 
    }

    // checkActiveSettings(index) {
    //     if(this.context.activeField == 1) {
    //         this.state.active = "yes";
    //         return true;
    //     }
    //     if(this.context.activeField == 0) {
    //         this.state.active = "no";
    //         return false;
    //     }
    // }

    makeid(length) {
        var result           = '';
        var characters       = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
        var charactersLength = characters.length;
        for ( var i = 0; i < length; i++ ) {
           result += characters.charAt(Math.floor(Math.random() * charactersLength));
        }
        return result;
     }
     
    async publish() {
        console.log("Inside Settings Section");
        this.setState({ loading : true });
        var ref = window.location.href;        
       // var page = this.parseQueryString("?", ref);
       // console.log("Reference1", ref);
      //  console.log("Reference1", page.action);
    //    console.log("Location Rule Array", this.context.locationRuleArray);
        // console.log(this.context.addedFieldsComponentArray);
        
        // console.log(this.makeid(5));
        this.hideOnScreen = [
            {"toggleAll" : this.context.toggleAllField}, 
            {"permalink": this.context.permalinkField}, 
            {"contentEditor": this.context.contentEditorField}, 
            {"excerpt": this.context.excerptField}, 
            {"discussion": this.context.discussionField}, 
            {"comments": this.context.commentsField},
            {"revisions": this.context.revisionsField},
            {"slug": this.context.slugField},
            {"author": this.context.authorField},
            {"format": this.context.formatField},
            {"pageAttributes": this.context.pageAttributesField},
            {"featuredImage": this.context.featuredImageField},
            {"categories": this.context.categoriesField},
            {"tags": this.context.tagsField},
            {"sendTrackBacks": this.context.sendTrackbacksField},
        ];
        
        if(this.context.showBasicLocationComponent) {
            this.basicRule = [   { "postTypes": this.context.postTypesFields },
                            { "users": this.context.users },
                            { "taxonomies": this.context.taxonomies}
                        ]
        }
        else {
            for(var i=0; i<this.context.locationRuleArray.length; i++) {
                this.groupKey = "group_"+i;
                for(var j=0; j<this.context.locationRuleArray[i].locationTableArray.length; j++) {
                    console.log("index j", j)
                    var val =[
                        {"param": this.context.locationRuleArray[i].locationRule[j].value},
                        {"operator": this.context.locationRuleArray[i].equateRule[j].value},
                        {"value": this.context.locationRuleArray[i].typeRule[j].value}
                    ];
                    this.ruleKey = "rule_"+j;
                    this.ruleObj[this.ruleKey] = val;
                }
                var val = [];
                val.push(this.ruleObj);            
                this.groupObj[this.groupKey] = val;
                this.ruleObj={};
            } 
        }      
        console.log("Basic Rule", this.basicRule);
        var val=[];
        val.push(this.groupObj);
        this.locationObj[this.locationKey] = val;

        for(var i=0; i<this.context.displayGroupComponents.length; i++) {
            
            if(this.context.displayGroupComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayGroupComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].textLabel !== "undefined") ? this.context.displayGroupComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].textName !== "undefined") ? this.context.displayGroupComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].textInstructions !== "undefined") ? this.context.displayGroupComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].textRequired !== "undefined") ? this.context.displayGroupComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].textDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].textPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].textPrepend !== "undefined") ? this.context.displayGroupComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].textAppend !== "undefined") ? this.context.displayGroupComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayGroupComponents[i].textCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayGroupComponents[i].textConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayGroupComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].textWrapperAttributes : ""}
                ] 
        
                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].textAreaLabel !== "undefined") ? this.context.displayGroupComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].textAreaName !== "undefined") ? this.context.displayGroupComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].textAreaInstructions !== "undefined") ? this.context.displayGroupComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].textAreaRequired !== "undefined") ? this.context.displayGroupComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayGroupComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayGroupComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayGroupComponents[i].textAreaRows !== "undefined") ? this.context.displayGroupComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayGroupComponents[i].textAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayGroupComponents[i].numberLabel !== "undefined") ? this.context.displayGroupComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayGroupComponents[i].numberName !== "undefined") ? this.context.displayGroupComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayGroupComponents[i].numberInstructions !== "undefined") ? this.context.displayGroupComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayGroupComponents[i].numberRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayGroupComponents[i].numberDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayGroupComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayGroupComponents[i].numberPrepend !== "undefined") ? this.context.displayGroupComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayGroupComponents[i].numberAppend !== "undefined") ? this.context.displayGroupComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayGroupComponents[i].numberMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayGroupComponents[i].numberMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayGroupComponents[i].numberStepSize !== "undefined") ? this.context.displayGroupComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayGroupComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.groupData[i] = obj;        
            }            
            if(this.context.displayGroupComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].rangeLabel !== "undefined") ? this.context.displayGroupComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].rangeName !== "undefined") ? this.context.displayGroupComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayGroupComponents[i].rangeInstructions !== "undefined") ? this.context.displayGroupComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].rangeRequired !== "undefined") ? this.context.displayGroupComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayGroupComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayGroupComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayGroupComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayGroupComponents[i].rangeStepSize !== "undefined") ? this.context.displayGroupComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].rangePrepend !== "undefined") ? this.context.displayGroupComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].rangeAppend !== "undefined") ? this.context.displayGroupComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
            if(this.context.displayGroupComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].emailLabel !== "undefined") ? this.context.displayGroupComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].emailName !== "undefined") ? this.context.displayGroupComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].emailInstructions !== "undefined") ? this.context.displayGroupComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].emailRequired !== "undefined") ? this.context.displayGroupComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].emailDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].emailPrepend !== "undefined") ? this.context.displayGroupComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].emailAppend !== "undefined") ? this.context.displayGroupComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].urlLabel !== "undefined") ? this.context.displayGroupComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].urlName !== "undefined") ? this.context.displayGroupComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].urlInstructions !== "undefined") ? this.context.displayGroupComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].urlRequired !== "undefined") ? this.context.displayGroupComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].urlDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].passwordLabel !== "undefined") ? this.context.displayGroupComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].passwordName !== "undefined") ? this.context.displayGroupComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].passwordInstructions !== "undefined") ? this.context.displayGroupComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].passwordRequired !== "undefined") ? this.context.displayGroupComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayGroupComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayGroupComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayGroupComponents[i].passwordPrepend !== "undefined") ? this.context.displayGroupComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayGroupComponents[i].passwordAppend !== "undefined") ? this.context.displayGroupComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i].imageLabel !== "undefined") ? this.context.displayGroupComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].imageName !== "undefined") ? this.context.displayGroupComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].imageInstructions !== "undefined") ? this.context.displayGroupComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].imageRequired !== "undefined") ? this.context.displayGroupComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].imageReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayGroupComponents[i].imagePreviewSize !== "undefined") ? this.context.displayGroupComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayGroupComponents[i].imageLibrary !== "undefined") ? this.context.displayGroupComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i].imageMinimum !== "undefined") ? this.context.displayGroupComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i].imageMaximum !== "undefined") ? this.context.displayGroupComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i].imageFileType !== "undefined") ? this.context.displayGroupComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayGroupComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i].galleryLabel !== "undefined") ? this.context.displayGroupComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].galleryName !== "undefined") ? this.context.displayGroupComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].galleryInstructions !== "undefined") ? this.context.displayGroupComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].galleryRequired !== "undefined") ? this.context.displayGroupComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayGroupComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayGroupComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayGroupComponents[i].galleryLibrary !== "undefined") ? this.context.displayGroupComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i].galleryMinimum !== "undefined") ? this.context.displayGroupComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i].galleryMaximum !== "undefined") ? this.context.displayGroupComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i].galleryFileType !== "undefined") ? this.context.displayGroupComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i]["fileLabel"] !== "undefined") ? this.context.displayGroupComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i]["fileName"] !== "undefined") ? this.context.displayGroupComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayGroupComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i]["fileRequired"] !== "undefined") ? this.context.displayGroupComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayGroupComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayGroupComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayGroupComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayGroupComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayGroupComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayGroupComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayGroupComponents[i]["fileFileType"] !== "undefined") ? this.context.displayGroupComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
            if(this.context.displayGroupComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].oEmbedLabel !== "undefined") ? this.context.displayGroupComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].oEmbedName !== "undefined") ? this.context.displayGroupComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].oembedInstructions !== "undefined") ? this.context.displayGroupComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].oEmbedRequired !== "undefined") ? this.context.displayGroupComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayGroupComponents[i].embedSize !== "undefined") ? this.context.displayGroupComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayGroupComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayGroupComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayGroupComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayGroupComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayGroupComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayGroupComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayGroupComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;        
            }
        
            if(this.context.displayGroupComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].selectLabel !== "undefined") ? this.context.displayGroupComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].selectName !== "undefined") ? this.context.displayGroupComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].selectInstructions !== "undefined") ? this.context.displayGroupComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].selectRequired !== "undefined") ? this.context.displayGroupComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].selectChoices !== "undefined") ? this.context.displayGroupComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].selectDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].selectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].selectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayGroupComponents[i].selectStylisedUI !== "undefined") ? this.context.displayGroupComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayGroupComponents[i].selectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
        
            }
            if(this.context.displayGroupComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].checkboxLabel !== "undefined") ? this.context.displayGroupComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].checkboxName !== "undefined") ? this.context.displayGroupComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].checkboxInstructions !== "undefined") ? this.context.displayGroupComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].checkboxRequired !== "undefined") ? this.context.displayGroupComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].checkboxChoices !== "undefined") ? this.context.displayGroupComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayGroupComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayGroupComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayGroupComponents[i].checkboxLayout !== "undefined") ? this.context.displayGroupComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayGroupComponents[i].checkboxToggle !== "undefined") ? this.context.displayGroupComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].radiobuttonName !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayGroupComponents[i].radiobuttonOther !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayGroupComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].buttonGroupName !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayGroupComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayGroupComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayGroupComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"label": (typeof this.context.displayGroupComponents[i].trueFalseLabel !== "undefined") ? this.context.displayGroupComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].trueFalseName !== "undefined") ? this.context.displayGroupComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayGroupComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].trueFalseRequired !== "undefined") ? this.context.displayGroupComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayGroupComponents[i].trueFalseMessage !== "undefined") ? this.context.displayGroupComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayGroupComponents[i].trueFalseDefault !== "undefined") ? this.context.displayGroupComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayGroupComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayGroupComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].linkLabel !== "undefined") ? this.context.displayGroupComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].linkName !== "undefined") ? this.context.displayGroupComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].linkInstructions !== "undefined") ? this.context.displayGroupComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].linkRequired !== "undefined") ? this.context.displayGroupComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayGroupComponents[i].linkReturnValue !== "undefined") ? this.context.displayGroupComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].postObjectLabel !== "undefined") ? this.context.displayGroupComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].postObjectName !== "undefined") ? this.context.displayGroupComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].postObjectInstructions !== "undefined") ? this.context.displayGroupComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].postObjectRequired !== "undefined") ? this.context.displayGroupComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayGroupComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayGroupComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].pageLinkLabel !== "undefined") ? this.context.displayGroupComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].pageLinkName !== "undefined") ? this.context.displayGroupComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayGroupComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].pageLinkRequired !== "undefined") ? this.context.displayGroupComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayGroupComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayGroupComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayGroupComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayGroupComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].relationshipLabel !== "undefined") ? this.context.displayGroupComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].relationshipName !== "undefined") ? this.context.displayGroupComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].relationshipInstructions !== "undefined") ? this.context.displayGroupComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].relationshipRequired !== "undefined") ? this.context.displayGroupComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayGroupComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayGroupComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayGroupComponents[i].relationshipFilters !== "undefined") ? this.context.displayGroupComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayGroupComponents[i].relationshipElements !== "undefined") ? this.context.displayGroupComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayGroupComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayGroupComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayGroupComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].taxonomyLabel !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].taxonomyName !== "undefined") ? this.context.displayGroupComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayGroupComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayGroupComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].taxonomyRequired !== "undefined") ? this.context.displayGroupComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayGroupComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayGroupComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayGroupComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayGroupComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayGroupComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayGroupComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayGroupComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayGroupComponents[i].taxonomyObject !== "undefined") ? this.context.displayGroupComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayGroupComponents[i].userLabel !== "undefined") ? this.context.displayGroupComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayGroupComponents[i].userName !== "undefined") ? this.context.displayGroupComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayGroupComponents[i].userInstructions !== "undefined") ? this.context.displayGroupComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayGroupComponents[i].userRequired !== "undefined") ? this.context.displayGroupComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayGroupComponents[i].userAreaNewLines !== "undefined") ? this.context.displayGroupComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayGroupComponents[i].userAllowNull !== "undefined") ? this.context.displayGroupComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayGroupComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayGroupComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayGroupComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayGroupComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayGroupComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.groupData[i] = obj;
                }
            if(this.context.displayGroupComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].googleMapLabel !== "undefined") ? this.context.displayGroupComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].googleMapName !== "undefined") ? this.context.displayGroupComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].googleMapInstructions !== "undefined") ? this.context.displayGroupComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].googleMapRequired !== "undefined") ? this.context.displayGroupComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayGroupComponents[i].googleMapCenter !== "undefined") ? this.context.displayGroupComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayGroupComponents[i].googleMapZoom !== "undefined") ? this.context.displayGroupComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayGroupComponents[i].googleMapHeight !== "undefined") ? this.context.displayGroupComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].datePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].datePickerName !== "undefined") ? this.context.displayGroupComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].datePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].datePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayGroupComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].dateTimePickerName !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayGroupComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayGroupComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }  
            if(this.context.displayGroupComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].timePickerLabel !== "undefined") ? this.context.displayGroupComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].timePickerName !== "undefined") ? this.context.displayGroupComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].timePickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].timePickerRequired !== "undefined") ? this.context.displayGroupComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayGroupComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayGroupComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].colorPickerLabel !== "undefined") ? this.context.displayGroupComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayGroupComponents[i].colorPickerName !== "undefined") ? this.context.displayGroupComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayGroupComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayGroupComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayGroupComponents[i].colorPickerRequired !== "undefined") ? this.context.displayGroupComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayGroupComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayGroupComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].colorPickerConditional !== "undefined") ? this.context.displayGroupComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].messageLabel !== "undefined") ? this.context.displayGroupComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayGroupComponents[i].messageName !== "undefined") ? this.context.displayGroupComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayGroupComponents[i].messageRequired !== "undefined") ? this.context.displayGroupComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayGroupComponents[i].messageArea !== "undefined") ? this.context.displayGroupComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayGroupComponents[i].messageNewLines !== "undefined") ? this.context.displayGroupComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayGroupComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayGroupComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayGroupComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayGroupComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            if(this.context.displayGroupComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].accordionLabel !== "undefined") ? this.context.displayGroupComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].accordionName !== "undefined") ? this.context.displayGroupComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayGroupComponents[i].accordionRequired !== "undefined") ? this.context.displayGroupComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayGroupComponents[i].accordionInstructions !== "undefined") ? this.context.displayGroupComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayGroupComponents[i].accordionOpen !== "undefined") ? this.context.displayGroupComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayGroupComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayGroupComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayGroupComponents[i].accordionEndPoint !== "undefined") ? this.context.displayGroupComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
            
            if(this.context.displayGroupComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].tabLabel !== "undefined") ? this.context.displayGroupComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].tabName !== "undefined") ? this.context.displayGroupComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayGroupComponents[i].tabRequired !== "undefined") ? this.context.displayGroupComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayGroupComponents[i].tabPlacement !== "undefined") ? this.context.displayGroupComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayGroupComponents[i].tabEndPoint !== "undefined") ? this.context.displayGroupComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayGroupComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayGroupComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        
            if(this.context.displayGroupComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].groupLabel !== "undefined") ? this.context.displayGroupComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].groupName !== "undefined") ? this.context.displayGroupComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayGroupComponents[i].groupRequired !== "undefined") ? this.context.displayGroupComponents[i].groupRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        
            if(this.context.displayGroupComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayGroupComponents[i].ID !== "undefined") ? this.context.displayGroupComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayGroupComponents[i].field_index !== "undefined") ? this.context.displayGroupComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayGroupComponents[i].field_name !== "undefined") ? this.context.displayGroupComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayGroupComponents[i].repeaterLabel !== "undefined") ? this.context.displayGroupComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayGroupComponents[i].repeaterName !== "undefined") ? this.context.displayGroupComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayGroupComponents[i].repeaterRequired !== "undefined") ? this.context.displayGroupComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.groupData[i] = obj;
            }
        }

        for(var i=0; i<this.context.displayRepeaterComponents.length; i++) {
            
            if(this.context.displayRepeaterComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayRepeaterComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].textLabel !== "undefined") ? this.context.displayRepeaterComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].textName !== "undefined") ? this.context.displayRepeaterComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].textInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].textRequired !== "undefined") ? this.context.displayRepeaterComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].textDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].textPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].textPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].textAppend !== "undefined") ? this.context.displayRepeaterComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayRepeaterComponents[i].textCharacterLimit !== "undefined") ? this.context.displayRepeaterComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayRepeaterComponents[i].textConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayRepeaterComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].textWrapperAttributes : ""}
                ] 
        
                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].textAreaLabel !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].textAreaName !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].textAreaInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].textAreaRequired !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayRepeaterComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayRepeaterComponents[i].textAreaRows !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayRepeaterComponents[i].textAreaNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayRepeaterComponents[i].numberLabel !== "undefined") ? this.context.displayRepeaterComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayRepeaterComponents[i].numberName !== "undefined") ? this.context.displayRepeaterComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayRepeaterComponents[i].numberInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayRepeaterComponents[i].numberRequired !== "undefined") ? this.context.displayRepeaterComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayRepeaterComponents[i].numberDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayRepeaterComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayRepeaterComponents[i].numberPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayRepeaterComponents[i].numberAppend !== "undefined") ? this.context.displayRepeaterComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayRepeaterComponents[i].numberMinimumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayRepeaterComponents[i].numberMaximumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayRepeaterComponents[i].numberStepSize !== "undefined") ? this.context.displayRepeaterComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayRepeaterComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;        
            }            
            if(this.context.displayRepeaterComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].rangeLabel !== "undefined") ? this.context.displayRepeaterComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].rangeName !== "undefined") ? this.context.displayRepeaterComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].rangeInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].rangeRequired !== "undefined") ? this.context.displayRepeaterComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayRepeaterComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayRepeaterComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayRepeaterComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayRepeaterComponents[i].rangeStepSize !== "undefined") ? this.context.displayRepeaterComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].rangePrepend !== "undefined") ? this.context.displayRepeaterComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].rangeAppend !== "undefined") ? this.context.displayRepeaterComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].emailLabel !== "undefined") ? this.context.displayRepeaterComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].emailName !== "undefined") ? this.context.displayRepeaterComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].emailInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].emailRequired !== "undefined") ? this.context.displayRepeaterComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].emailDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].emailPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].emailAppend !== "undefined") ? this.context.displayRepeaterComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].urlLabel !== "undefined") ? this.context.displayRepeaterComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].urlName !== "undefined") ? this.context.displayRepeaterComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].urlInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].urlRequired !== "undefined") ? this.context.displayRepeaterComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].urlDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].passwordLabel !== "undefined") ? this.context.displayRepeaterComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].passwordName !== "undefined") ? this.context.displayRepeaterComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].passwordInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].passwordRequired !== "undefined") ? this.context.displayRepeaterComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayRepeaterComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayRepeaterComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayRepeaterComponents[i].passwordPrepend !== "undefined") ? this.context.displayRepeaterComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayRepeaterComponents[i].passwordAppend !== "undefined") ? this.context.displayRepeaterComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i].imageLabel !== "undefined") ? this.context.displayRepeaterComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].imageName !== "undefined") ? this.context.displayRepeaterComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].imageInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].imageRequired !== "undefined") ? this.context.displayRepeaterComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].imageReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayRepeaterComponents[i].imagePreviewSize !== "undefined") ? this.context.displayRepeaterComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayRepeaterComponents[i].imageLibrary !== "undefined") ? this.context.displayRepeaterComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i].imageMinimum !== "undefined") ? this.context.displayRepeaterComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i].imageMaximum !== "undefined") ? this.context.displayRepeaterComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i].imageFileType !== "undefined") ? this.context.displayRepeaterComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayRepeaterComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i].galleryLabel !== "undefined") ? this.context.displayRepeaterComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].galleryName !== "undefined") ? this.context.displayRepeaterComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].galleryInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].galleryRequired !== "undefined") ? this.context.displayRepeaterComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayRepeaterComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayRepeaterComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayRepeaterComponents[i].galleryLibrary !== "undefined") ? this.context.displayRepeaterComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i].galleryMinimum !== "undefined") ? this.context.displayRepeaterComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i].galleryMaximum !== "undefined") ? this.context.displayRepeaterComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i].galleryFileType !== "undefined") ? this.context.displayRepeaterComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i]["fileLabel"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i]["fileName"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i]["fileRequired"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayRepeaterComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayRepeaterComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayRepeaterComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayRepeaterComponents[i]["fileFileType"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayRepeaterComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
            if(this.context.displayRepeaterComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].oEmbedLabel !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].oEmbedName !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].oembedInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].oEmbedRequired !== "undefined") ? this.context.displayRepeaterComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayRepeaterComponents[i].embedSize !== "undefined") ? this.context.displayRepeaterComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayRepeaterComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayRepeaterComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayRepeaterComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayRepeaterComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayRepeaterComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayRepeaterComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;        
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].selectLabel !== "undefined") ? this.context.displayRepeaterComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].selectName !== "undefined") ? this.context.displayRepeaterComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].selectInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].selectRequired !== "undefined") ? this.context.displayRepeaterComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].selectChoices !== "undefined") ? this.context.displayRepeaterComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].selectChoices !== "undefined") ? this.context.displayRepeaterComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayRepeaterComponents[i].selectDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].selectDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].selectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].selectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayRepeaterComponents[i].selectStylisedUI !== "undefined") ? this.context.displayRepeaterComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayRepeaterComponents[i].selectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
        
            }
            if(this.context.displayRepeaterComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].checkboxLabel !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].checkboxName !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].checkboxInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].checkboxRequired !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].checkboxChoices !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].checkboxChoices !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayRepeaterComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].checkboxLayout !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayRepeaterComponents[i].checkboxToggle !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].radiobuttonName !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayRepeaterComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayRepeaterComponents[i].radiobuttonOther !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].buttonGroupName !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayRepeaterComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayRepeaterComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayRepeaterComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayRepeaterComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"label": (typeof this.context.displayRepeaterComponents[i].trueFalseLabel !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].trueFalseName !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].trueFalseRequired !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayRepeaterComponents[i].trueFalseMessage !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayRepeaterComponents[i].trueFalseDefault !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayRepeaterComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].linkLabel !== "undefined") ? this.context.displayRepeaterComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].linkName !== "undefined") ? this.context.displayRepeaterComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].linkInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].linkRequired !== "undefined") ? this.context.displayRepeaterComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayRepeaterComponents[i].linkReturnValue !== "undefined") ? this.context.displayRepeaterComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].postObjectLabel !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].postObjectName !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].postObjectInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].postObjectRequired !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayRepeaterComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].pageLinkLabel !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].pageLinkName !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].pageLinkRequired !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayRepeaterComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].relationshipLabel !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].relationshipName !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].relationshipInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].relationshipRequired !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayRepeaterComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayRepeaterComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayRepeaterComponents[i].relationshipFilters !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayRepeaterComponents[i].relationshipElements !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayRepeaterComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayRepeaterComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayRepeaterComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].taxonomyLabel !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].taxonomyName !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].taxonomyRequired !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayRepeaterComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayRepeaterComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayRepeaterComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayRepeaterComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayRepeaterComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayRepeaterComponents[i].taxonomyObject !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayRepeaterComponents[i].userLabel !== "undefined") ? this.context.displayRepeaterComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayRepeaterComponents[i].userName !== "undefined") ? this.context.displayRepeaterComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayRepeaterComponents[i].userInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayRepeaterComponents[i].userRequired !== "undefined") ? this.context.displayRepeaterComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayRepeaterComponents[i].userAreaNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayRepeaterComponents[i].userAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayRepeaterComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;
                }
            if(this.context.displayRepeaterComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].googleMapLabel !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].googleMapName !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].googleMapInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].googleMapRequired !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayRepeaterComponents[i].googleMapCenter !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayRepeaterComponents[i].googleMapZoom !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayRepeaterComponents[i].googleMapHeight !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].datePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].datePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].datePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].datePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayRepeaterComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].dateTimePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayRepeaterComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayRepeaterComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayRepeaterComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }  
            if(this.context.displayRepeaterComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].timePickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].timePickerName !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].timePickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].timePickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayRepeaterComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayRepeaterComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].colorPickerLabel !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayRepeaterComponents[i].colorPickerName !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayRepeaterComponents[i].colorPickerRequired !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].colorPickerConditional !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].messageLabel !== "undefined") ? this.context.displayRepeaterComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayRepeaterComponents[i].messageName !== "undefined") ? this.context.displayRepeaterComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayRepeaterComponents[i].messageRequired !== "undefined") ? this.context.displayRepeaterComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayRepeaterComponents[i].messageArea !== "undefined") ? this.context.displayRepeaterComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayRepeaterComponents[i].messageNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayRepeaterComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            if(this.context.displayRepeaterComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].accordionLabel !== "undefined") ? this.context.displayRepeaterComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].accordionName !== "undefined") ? this.context.displayRepeaterComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].accordionRequired !== "undefined") ? this.context.displayRepeaterComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayRepeaterComponents[i].accordionInstructions !== "undefined") ? this.context.displayRepeaterComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayRepeaterComponents[i].accordionOpen !== "undefined") ? this.context.displayRepeaterComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayRepeaterComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayRepeaterComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayRepeaterComponents[i].accordionEndPoint !== "undefined") ? this.context.displayRepeaterComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
            
            if(this.context.displayRepeaterComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].tabLabel !== "undefined") ? this.context.displayRepeaterComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].tabName !== "undefined") ? this.context.displayRepeaterComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].tabRequired !== "undefined") ? this.context.displayRepeaterComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayRepeaterComponents[i].tabPlacement !== "undefined") ? this.context.displayRepeaterComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayRepeaterComponents[i].tabEndPoint !== "undefined") ? this.context.displayRepeaterComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].groupLabel !== "undefined") ? this.context.displayRepeaterComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].groupName !== "undefined") ? this.context.displayRepeaterComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].groupRequired !== "undefined") ? this.context.displayRepeaterComponents[i].groupRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].repeaterLabel !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].repeaterName !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].repeaterRequired !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
            }
        }
                
        for(var i=0; i<this.context.displayComponents.length; i++) {
            
            if(this.context.displayComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textLabel !== "undefined") ? this.context.displayComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textName !== "undefined") ? this.context.displayComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayComponents[i].textInstructions !== "undefined") ? this.context.displayComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textRequired !== "undefined") ? this.context.displayComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textDefaultValue !== "undefined") ? this.context.displayComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textPlaceholderText !== "undefined") ? this.context.displayComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].textPrepend !== "undefined") ? this.context.displayComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].textAppend !== "undefined") ? this.context.displayComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayComponents[i].textCharacterLimit !== "undefined") ? this.context.displayComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayComponents[i].textConditionalLogic !== "undefined") ? this.context.displayComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayComponents[i].textWrapperAttributes : ""}
                ] 

                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textAreaLabel !== "undefined") ? this.context.displayComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textAreaName !== "undefined") ? this.context.displayComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayComponents[i].textAreaInstructions !== "undefined") ? this.context.displayComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textAreaRequired !== "undefined") ? this.context.displayComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayComponents[i].textAreaRows !== "undefined") ? this.context.displayComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].numberLabel !== "undefined") ? this.context.displayComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].numberName !== "undefined") ? this.context.displayComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayComponents[i].numberInstructions !== "undefined") ? this.context.displayComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].numberRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i].numberDefaultValue !== "undefined") ? this.context.displayComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i].numberPrepend !== "undefined") ? this.context.displayComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i].numberAppend !== "undefined") ? this.context.displayComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayComponents[i].numberMinimumValue !== "undefined") ? this.context.displayComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayComponents[i].numberMaximumValue !== "undefined") ? this.context.displayComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayComponents[i].numberStepSize !== "undefined") ? this.context.displayComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;        
            }            
            if(this.context.displayComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].rangeLabel !== "undefined") ? this.context.displayComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].rangeName !== "undefined") ? this.context.displayComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayComponents[i].rangeInstructions !== "undefined") ? this.context.displayComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].rangeRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayComponents[i].rangeStepSize !== "undefined") ? this.context.displayComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayComponents[i].rangePrepend !== "undefined") ? this.context.displayComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].rangeAppend !== "undefined") ? this.context.displayComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].emailLabel !== "undefined") ? this.context.displayComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].emailName !== "undefined") ? this.context.displayComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayComponents[i].emailInstructions !== "undefined") ? this.context.displayComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].emailRequired !== "undefined") ? this.context.displayComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].emailDefaultValue !== "undefined") ? this.context.displayComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].emailPrepend !== "undefined") ? this.context.displayComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].emailAppend !== "undefined") ? this.context.displayComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].urlLabel !== "undefined") ? this.context.displayComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].urlName !== "undefined") ? this.context.displayComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayComponents[i].urlInstructions !== "undefined") ? this.context.displayComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].urlRequired !== "undefined") ? this.context.displayComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].urlDefaultValue !== "undefined") ? this.context.displayComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].passwordLabel !== "undefined") ? this.context.displayComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].passwordName !== "undefined") ? this.context.displayComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayComponents[i].passwordInstructions !== "undefined") ? this.context.displayComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].passwordRequired !== "undefined") ? this.context.displayComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].passwordPrepend !== "undefined") ? this.context.displayComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].passwordAppend !== "undefined") ? this.context.displayComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].imageLabel !== "undefined") ? this.context.displayComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].imageName !== "undefined") ? this.context.displayComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayComponents[i].imageInstructions !== "undefined") ? this.context.displayComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].imageRequired !== "undefined") ? this.context.displayComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].imageReturnFormat !== "undefined") ? this.context.displayComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].imagePreviewSize !== "undefined") ? this.context.displayComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].imageLibrary !== "undefined") ? this.context.displayComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].imageMinimum !== "undefined") ? this.context.displayComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].imageMaximum !== "undefined") ? this.context.displayComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].imageFileType !== "undefined") ? this.context.displayComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].galleryLabel !== "undefined") ? this.context.displayComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].galleryName !== "undefined") ? this.context.displayComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayComponents[i].galleryInstructions !== "undefined") ? this.context.displayComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].galleryRequired !== "undefined") ? this.context.displayComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].galleryLibrary !== "undefined") ? this.context.displayComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].galleryMinimum !== "undefined") ? this.context.displayComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].galleryMaximum !== "undefined") ? this.context.displayComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].galleryFileType !== "undefined") ? this.context.displayComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["fileLabel"] !== "undefined") ? this.context.displayComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["fileName"] !== "undefined") ? this.context.displayComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["fileRequired"] !== "undefined") ? this.context.displayComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i]["fileFileType"] !== "undefined") ? this.context.displayComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].oEmbedLabel !== "undefined") ? this.context.displayComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].oEmbedName !== "undefined") ? this.context.displayComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayComponents[i].oembedInstructions !== "undefined") ? this.context.displayComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].oEmbedRequired !== "undefined") ? this.context.displayComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayComponents[i].embedSize !== "undefined") ? this.context.displayComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
        
            if(this.context.displayComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].selectLabel !== "undefined") ? this.context.displayComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].selectName !== "undefined") ? this.context.displayComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayComponents[i].selectInstructions !== "undefined") ? this.context.displayComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].selectRequired !== "undefined") ? this.context.displayComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].selectAllowNull !== "undefined") ? this.context.displayComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayComponents[i].selectMultipleValues !== "undefined") ? this.context.displayComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayComponents[i].selectStylisedUI !== "undefined") ? this.context.displayComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayComponents[i].selectReturnFormat !== "undefined") ? this.context.displayComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].checkboxLabel !== "undefined") ? this.context.displayComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].checkboxName !== "undefined") ? this.context.displayComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayComponents[i].checkboxInstructions !== "undefined") ? this.context.displayComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].checkboxRequired !== "undefined") ? this.context.displayComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].checkboxLayout !== "undefined") ? this.context.displayComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].buttonGroupName !== "undefined") ? this.context.displayComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].trueFalseLabel !== "undefined") ? this.context.displayComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].trueFalseName !== "undefined") ? this.context.displayComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].trueFalseRequired !== "undefined") ? this.context.displayComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].trueFalseMessage !== "undefined") ? this.context.displayComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayComponents[i].trueFalseDefault !== "undefined") ? this.context.displayComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].linkLabel !== "undefined") ? this.context.displayComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].linkName !== "undefined") ? this.context.displayComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayComponents[i].linkInstructions !== "undefined") ? this.context.displayComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].linkRequired !== "undefined") ? this.context.displayComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayComponents[i].linkReturnValue !== "undefined") ? this.context.displayComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].postObjectLabel !== "undefined") ? this.context.displayComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].postObjectName !== "undefined") ? this.context.displayComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayComponents[i].postObjectInstructions !== "undefined") ? this.context.displayComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].postObjectRequired !== "undefined") ? this.context.displayComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].pageLinkLabel !== "undefined") ? this.context.displayComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].pageLinkName !== "undefined") ? this.context.displayComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].pageLinkRequired !== "undefined") ? this.context.displayComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].relationshipLabel !== "undefined") ? this.context.displayComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].relationshipName !== "undefined") ? this.context.displayComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayComponents[i].relationshipInstructions !== "undefined") ? this.context.displayComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].relationshipRequired !== "undefined") ? this.context.displayComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayComponents[i].relationshipFilters !== "undefined") ? this.context.displayComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayComponents[i].relationshipElements !== "undefined") ? this.context.displayComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayComponents[i].taxonomyObject !== "undefined") ? this.context.displayComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].userLabel !== "undefined") ? this.context.displayComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].userName !== "undefined") ? this.context.displayComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayComponents[i].userInstructions !== "undefined") ? this.context.displayComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].userRequired !== "undefined") ? this.context.displayComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayComponents[i].userAreaNewLines !== "undefined") ? this.context.displayComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayComponents[i].userAllowNull !== "undefined") ? this.context.displayComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;
                }
            if(this.context.displayComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].googleMapLabel !== "undefined") ? this.context.displayComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].googleMapName !== "undefined") ? this.context.displayComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayComponents[i].googleMapInstructions !== "undefined") ? this.context.displayComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].googleMapRequired !== "undefined") ? this.context.displayComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayComponents[i].googleMapCenter !== "undefined") ? this.context.displayComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayComponents[i].googleMapZoom !== "undefined") ? this.context.displayComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayComponents[i].googleMapHeight !== "undefined") ? this.context.displayComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].datePickerLabel !== "undefined") ? this.context.displayComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].datePickerName !== "undefined") ? this.context.displayComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].datePickerInstructions !== "undefined") ? this.context.displayComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].datePickerRequired !== "undefined") ? this.context.displayComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].dateTimePickerName !== "undefined") ? this.context.displayComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }  
            if(this.context.displayComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].timePickerLabel !== "undefined") ? this.context.displayComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].timePickerName !== "undefined") ? this.context.displayComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].timePickerInstructions !== "undefined") ? this.context.displayComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].timePickerRequired !== "undefined") ? this.context.displayComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].colorPickerLabel !== "undefined") ? this.context.displayComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].colorPickerName !== "undefined") ? this.context.displayComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].colorPickerRequired !== "undefined") ? this.context.displayComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].colorPickerConditional !== "undefined") ? this.context.displayComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].messageLabel !== "undefined") ? this.context.displayComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayComponents[i].messageName !== "undefined") ? this.context.displayComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayComponents[i].messageRequired !== "undefined") ? this.context.displayComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].messageArea !== "undefined") ? this.context.displayComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayComponents[i].messageNewLines !== "undefined") ? this.context.displayComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].accordionLabel !== "undefined") ? this.context.displayComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].accordionName !== "undefined") ? this.context.displayComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayComponents[i].accordionRequired !== "undefined") ? this.context.displayComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayComponents[i].accordionInstructions !== "undefined") ? this.context.displayComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayComponents[i].accordionOpen !== "undefined") ? this.context.displayComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayComponents[i].accordionEndPoint !== "undefined") ? this.context.displayComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            
            if(this.context.displayComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].tabLabel !== "undefined") ? this.context.displayComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].tabName !== "undefined") ? this.context.displayComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayComponents[i].tabRequired !== "undefined") ? this.context.displayComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayComponents[i].tabPlacement !== "undefined") ? this.context.displayComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayComponents[i].tabEndPoint !== "undefined") ? this.context.displayComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].groupLabel !== "undefined") ? this.context.displayComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].groupName !== "undefined") ? this.context.displayComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayComponents[i].groupRequired !== "undefined") ? this.context.displayComponents[i].groupRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].repeaterLabel !== "undefined") ? this.context.displayComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].repeaterName !== "undefined") ? this.context.displayComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayComponents[i].repeaterRequired !== "undefined") ? this.context.displayComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
        }


        for(var i=0; i<this.context.displayComponents.length; i++) {
            
            if(this.context.displayComponents[i].field_name === "textfield") {
                // // console.log("Display Components during publish", this.context.displayComponents.textName);
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textLabel !== "undefined") ? this.context.displayComponents[i].textLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textName !== "undefined") ? this.context.displayComponents[i].textName: "" },
                    {"type": "textfield"},
                    {"instructions": (typeof this.context.displayComponents[i].textInstructions !== "undefined") ? this.context.displayComponents[i].textInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textRequired !== "undefined") ? this.context.displayComponents[i].textRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textDefaultValue !== "undefined") ? this.context.displayComponents[i].textDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textPlaceholderText !== "undefined") ? this.context.displayComponents[i].textPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].textPrepend !== "undefined") ? this.context.displayComponents[i].textPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].textAppend !== "undefined") ? this.context.displayComponents[i].textAppend : "" },
                    {"maxlength": (typeof this.context.displayComponents[i].textCharacterLimit !== "undefined") ? this.context.displayComponents[i].textCharacterLimit : ""},
                    // {"conditional_logic": (typeof this.context.displayComponents[i].textConditionalLogic !== "undefined") ? this.context.displayComponents[i].textConditionalLogic : ""},
                    // {"wrapper": (typeof this.context.displayComponents[i].textWrapperAttributes !== "undefined") ? this.context.displayComponents[i].textWrapperAttributes : ""}
                ] 

                console.log("Value Inside in Publish", val);
                                
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].textAreaLabel !== "undefined") ? this.context.displayComponents[i].textAreaLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].textAreaName !== "undefined") ? this.context.displayComponents[i].textAreaName: "" },
                    {"type": "textarea"},
                    {"instructions": (typeof this.context.displayComponents[i].textAreaInstructions !== "undefined") ? this.context.displayComponents[i].textAreaInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].textAreaRequired !== "undefined") ? this.context.displayComponents[i].textAreaRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].textAreaDefaultValue !== "undefined") ? this.context.displayComponents[i].textAreaDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].textAreaPlaceholderText !== "undefined") ? this.context.displayComponents[i].textAreaPlaceholderText : "" },
                    {"character_limit": (typeof this.context.displayComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i].textAreaCharacterLimit : "" },
                    {"rows": (typeof this.context.displayComponents[i].textAreaRows !== "undefined") ? this.context.displayComponents[i].textAreaRows : "" },
                    //{"newlines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].numberLabel !== "undefined") ? this.context.displayComponents[i].numberLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].numberName !== "undefined") ? this.context.displayComponents[i].numberName: "" },
                        {"type": "number"},
                        {"instructions": (typeof this.context.displayComponents[i].numberInstructions !== "undefined") ? this.context.displayComponents[i].numberInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].numberRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i].numberDefaultValue !== "undefined") ? this.context.displayComponents[i].numberDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i].numberPlaceholderText !== "undefined") ? this.context.displayComponents[i].numberPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i].numberPrepend !== "undefined") ? this.context.displayComponents[i].numberPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i].numberAppend !== "undefined") ? this.context.displayComponents[i].numberAppend : "" },
                        // {"minimum_value": (typeof this.context.displayComponents[i].numberMinimumValue !== "undefined") ? this.context.displayComponents[i].numberMinimumValue : "" },
                        // {"maximum_value": (typeof this.context.displayComponents[i].numberMaximumValue !== "undefined") ? this.context.displayComponents[i].numberMaximumValue : "" },
                        // {"step_size": (typeof this.context.displayComponents[i].numberStepSize !== "undefined") ? this.context.displayComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;        
            }            
            if(this.context.displayComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].rangeLabel !== "undefined") ? this.context.displayComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].rangeName !== "undefined") ? this.context.displayComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayComponents[i].rangeInstructions !== "undefined") ? this.context.displayComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].rangeRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i].rangeDefaultValue : "" },
                    // {"minimum_value": (typeof this.context.displayComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i].rangeMinimumValue : "" },
                    // {"maximum_value": (typeof this.context.displayComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i].rangeMaximumValue : "" },
                    // {"step_size": (typeof this.context.displayComponents[i].rangeStepSize !== "undefined") ? this.context.displayComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayComponents[i].rangePrepend !== "undefined") ? this.context.displayComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].rangeAppend !== "undefined") ? this.context.displayComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].emailLabel !== "undefined") ? this.context.displayComponents[i].emailLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].emailName !== "undefined") ? this.context.displayComponents[i].emailName: "" },
                    {"type": "email"},
                    {"instructions": (typeof this.context.displayComponents[i].emailInstructions !== "undefined") ? this.context.displayComponents[i].emailInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].emailRequired !== "undefined") ? this.context.displayComponents[i].emailRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].emailDefaultValue !== "undefined") ? this.context.displayComponents[i].emailDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].emailPlaceholderText !== "undefined") ? this.context.displayComponents[i].emailPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].emailPrepend !== "undefined") ? this.context.displayComponents[i].emailPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].emailAppend !== "undefined") ? this.context.displayComponents[i].emailAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].urlLabel !== "undefined") ? this.context.displayComponents[i].urlLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].urlName !== "undefined") ? this.context.displayComponents[i].urlName: "" },
                    {"type": "url"},
                    {"instructions": (typeof this.context.displayComponents[i].urlInstructions !== "undefined") ? this.context.displayComponents[i].urlInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].urlRequired !== "undefined") ? this.context.displayComponents[i].urlRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].urlDefaultValue !== "undefined") ? this.context.displayComponents[i].urlDefaultValue : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].urlPlaceholderText !== "undefined") ? this.context.displayComponents[i].urlPlaceholderText : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].urlConditionalLogic !== "undefined") ? this.context.displayComponents[i].urlConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].passwordLabel !== "undefined") ? this.context.displayComponents[i].passwordLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].passwordName !== "undefined") ? this.context.displayComponents[i].passwordName: "" },
                    {"type": "password"},
                    {"instructions": (typeof this.context.displayComponents[i].passwordInstructions !== "undefined") ? this.context.displayComponents[i].passwordInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].passwordRequired !== "undefined") ? this.context.displayComponents[i].passwordRequired : "" },
                    {"placeholder": (typeof this.context.displayComponents[i].passwordPlaceholderText !== "undefined") ? this.context.displayComponents[i].passwordPlaceholderText : "" },
                    {"prepend": (typeof this.context.displayComponents[i].passwordPrepend !== "undefined") ? this.context.displayComponents[i].passwordPrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].passwordAppend !== "undefined") ? this.context.displayComponents[i].passwordAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].passwordConditionalLogic !== "undefined") ? this.context.displayComponents[i].passwordConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].imageLabel !== "undefined") ? this.context.displayComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].imageName !== "undefined") ? this.context.displayComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayComponents[i].imageInstructions !== "undefined") ? this.context.displayComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].imageRequired !== "undefined") ? this.context.displayComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].imageReturnFormat !== "undefined") ? this.context.displayComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].imagePreviewSize !== "undefined") ? this.context.displayComponents[i].imagePreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].imageLibrary !== "undefined") ? this.context.displayComponents[i].imageLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].imageMinimum !== "undefined") ? this.context.displayComponents[i].imageMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].imageMaximum !== "undefined") ? this.context.displayComponents[i].imageMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].imageFileType !== "undefined") ? this.context.displayComponents[i].imageFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].imageConditionalLogic !== "undefined") ? this.context.displayComponents[i].imageConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].imageWrapperAttributes!== "undefined") ? this.context.displayComponents[i].imageWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].galleryLabel !== "undefined") ? this.context.displayComponents[i].galleryLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].galleryName !== "undefined") ? this.context.displayComponents[i].galleryName: "" },
                    {"type": "gallery"},
                    {"instructions": (typeof this.context.displayComponents[i].galleryInstructions !== "undefined") ? this.context.displayComponents[i].galleryInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].galleryRequired !== "undefined") ? this.context.displayComponents[i].galleryRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].galleryReturnFormat !== "undefined") ? this.context.displayComponents[i].galleryReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].galleryPreviewSize !== "undefined") ? this.context.displayComponents[i].galleryPreviewSize : ""},
                    //{"library": (typeof this.context.displayComponents[i].galleryLibrary !== "undefined") ? this.context.displayComponents[i].galleryLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i].galleryMinimum !== "undefined") ? this.context.displayComponents[i].galleryMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i].galleryMaximum !== "undefined") ? this.context.displayComponents[i].galleryMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i].galleryFileType !== "undefined") ? this.context.displayComponents[i].galleryFileType : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["fileLabel"] !== "undefined") ? this.context.displayComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["fileName"] !== "undefined") ? this.context.displayComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["fileRequired"] !== "undefined") ? this.context.displayComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i].fileReturnFormat : "" },
                    //{"library": (typeof this.context.displayComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i].fileLibrary : "" },
                    //{"minimum": (typeof this.context.displayComponents[i]["fileMinimum"] !== "undefined") ? this.context.displayComponents[i].fileMinimum : "" },
                    //{"maximum": (typeof this.context.displayComponents[i]["fileMaximum"] !== "undefined") ? this.context.displayComponents[i].fileMaximum : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i]["fileFileType"] !== "undefined") ? this.context.displayComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
            if(this.context.displayComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].oEmbedLabel !== "undefined") ? this.context.displayComponents[i].oEmbedLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].oEmbedName !== "undefined") ? this.context.displayComponents[i].oEmbedName : "" },
                    {"type": "oEmbed"},
                    {"instructions": (typeof this.context.displayComponents[i].oembedInstructions !== "undefined") ? this.context.displayComponents[i].oembedInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].oEmbedRequired !== "undefined") ? this.context.displayComponents[i].oEmbedRequired : "" },
                    {"embed_size": (typeof this.context.displayComponents[i].embedSize !== "undefined") ? this.context.displayComponents[i].embedSize : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].oembedConditionalLogic !== "undefined") ? this.context.displayComponents[i].oembedConditionalLogic : "" },
                    //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i].wysiwygDefaultValue : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i].wysiwygShowMediaUploadButtons : "" },
                    // {"toolbar": (typeof this.context.displayComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i].wysiwygToolbar : "" },
                    // {"tabs": (typeof this.context.displayComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i].wysiwygTabs : "" },
                    //{"delay_intialization": (typeof this.context.displayComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
        
            if(this.context.displayComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].selectLabel !== "undefined") ? this.context.displayComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].selectName !== "undefined") ? this.context.displayComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayComponents[i].selectInstructions !== "undefined") ? this.context.displayComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].selectRequired !== "undefined") ? this.context.displayComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].selectAllowNull !== "undefined") ? this.context.displayComponents[i].selectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayComponents[i].selectMultipleValues !== "undefined") ? this.context.displayComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayComponents[i].selectStylisedUI !== "undefined") ? this.context.displayComponents[i].selectStylisedUI : "" },
                    //{"return_format": (typeof this.context.displayComponents[i].selectReturnFormat !== "undefined") ? this.context.displayComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;

            }
            if(this.context.displayComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].checkboxLabel !== "undefined") ? this.context.displayComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].checkboxName !== "undefined") ? this.context.displayComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayComponents[i].checkboxInstructions !== "undefined") ? this.context.displayComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].checkboxRequired !== "undefined") ? this.context.displayComponents[i].checkboxRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_custom": (typeof this.context.displayComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].checkboxLayout !== "undefined") ? this.context.displayComponents[i].checkboxLayout : "" },
                    //{"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].buttonGroupName !== "undefined") ? this.context.displayComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i].buttonGroupDefaultValue : "" },
                    //{"layout": (typeof this.context.displayComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i].buttonGroupLayout : "" },
                    //{"return_value": (typeof this.context.displayComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].trueFalseLabel !== "undefined") ? this.context.displayComponents[i].trueFalseLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].trueFalseName !== "undefined") ? this.context.displayComponents[i].trueFalseName : "" },
                    {"type": "truefalse"},
                    {"instructions": (typeof this.context.displayComponents[i].trueFalseInstructions !== "undefined") ? this.context.displayComponents[i].trueFalseInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].trueFalseRequired !== "undefined") ? this.context.displayComponents[i].trueFalseRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].trueFalseMessage !== "undefined") ? this.context.displayComponents[i].trueFalseMessage : "" },
                    {"default": (typeof this.context.displayComponents[i].trueFalseDefault !== "undefined") ? this.context.displayComponents[i].trueFalseDefault : "" },
                    //{"stylised_ui": (typeof this.context.displayComponents[i].trueFalseStylisedUi !== "undefined") ? this.context.displayComponents[i].trueFalseStylisedUi : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].trueFalseConditionalLogic !== "undefined") ? this.context.displayComponents[i].trueFalseConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].trueFalseWrapperAttributes !== "undefined") ? this.context.displayComponents[i].trueFalseWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "link") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].linkLabel !== "undefined") ? this.context.displayComponents[i].linkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].linkName !== "undefined") ? this.context.displayComponents[i].linkName : "" },
                    {"type": "link"},
                    {"instructions": (typeof this.context.displayComponents[i].linkInstructions !== "undefined") ? this.context.displayComponents[i].linkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].linkRequired !== "undefined") ? this.context.displayComponents[i].linkRequired : "" },
                    {"return_value": (typeof this.context.displayComponents[i].linkReturnValue !== "undefined") ? this.context.displayComponents[i].linkReturnValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].linkConditionalLogic !== "undefined") ? this.context.displayComponents[i].linkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].linkWrapperAttributes !== "undefined") ? this.context.displayComponents[i].linkWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "postobject") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].postObjectLabel !== "undefined") ? this.context.displayComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].postObjectName !== "undefined") ? this.context.displayComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayComponents[i].postObjectInstructions !== "undefined") ? this.context.displayComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].postObjectRequired !== "undefined") ? this.context.displayComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].postObjectFilterByTaxonomy : "" },
                    //{"allow_null": (typeof this.context.displayComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i].postObjectAllowNull : "" },
                    //{"select_multiple_values": (typeof this.context.displayComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "pagelink") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].pageLinkLabel !== "undefined") ? this.context.displayComponents[i].pageLinkLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].pageLinkName !== "undefined") ? this.context.displayComponents[i].pageLinkName : "" },
                    {"type": "pagelink"},
                    {"instructions": (typeof this.context.displayComponents[i].pageLinkInstructions !== "undefined") ? this.context.displayComponents[i].pageLinkInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].pageLinkRequired !== "undefined") ? this.context.displayComponents[i].pageLinkRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].pageLinkFilterByPostType !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].pageLinkFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].pageLinkAllowNull !== "undefined") ? this.context.displayComponents[i].pageLinkAllowNull : "" },
                    //{"allow_archives_urls": (typeof this.context.displayComponents[i].pageLinkAllowArchives !== "undefined") ? this.context.displayComponents[i].pageLinkAllowArchives : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].pageLinkSelectMultipleValues : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].pageLinkConditionalLogic !== "undefined") ? this.context.displayComponents[i].pageLinkConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].pageLinkareaWrapperAttributes : "" },          
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "relationship") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].relationshipLabel !== "undefined") ? this.context.displayComponents[i].relationshipLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].relationshipName !== "undefined") ? this.context.displayComponents[i].relationshipName : "" },
                    {"type": "relationship"},
                    {"instructions": (typeof this.context.displayComponents[i].relationshipInstructions !== "undefined") ? this.context.displayComponents[i].relationshipInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].relationshipRequired !== "undefined") ? this.context.displayComponents[i].relationshipRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].relationshipFilterByPostType !== "undefined") ? this.context.displayComponents[i].relationshipFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].relationshipFilterByTaxonomy : "" },
                    //{"filters": (typeof this.context.displayComponents[i].relationshipFilters !== "undefined") ? this.context.displayComponents[i].relationshipFilters : "" },
                    //{"elements": (typeof this.context.displayComponents[i].relationshipElements !== "undefined") ? this.context.displayComponents[i].relationshipElements : "" },
                    {"minimum_posts":(typeof this.context.displayComponents[i].relationshipMinimumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMinimumPosts : "" },
                    {"maximum_posts": (typeof this.context.displayComponents[i].relationshipMaximumPosts !== "undefined") ? this.context.displayComponents[i].relationshipMaximumPosts : "" },
                    {"return_format": (typeof this.context.displayComponents[i].relationshipReturnFormat !== "undefined") ? this.context.displayComponents[i].relationshipReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].relationshipConditionalLogic !== "undefined") ? this.context.displayComponents[i].relationshipConditionalLogic : "" },
                    //{"wrapper":(typeof this.context.displayComponents[i].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].relationshipAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "taxonomy") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    //{"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
                    //{"create_terms": (typeof this.context.displayComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i].taxonomyCreateTerms : "" },
                    //{"save_terms": (typeof this.context.displayComponents[i].taxonomySaveTerms !== "undefined") ? this.context.displayComponents[i].taxonomySaveTerms : "" },
                    //{"load_terms": (typeof this.context.displayComponents[i].taxonomyLoadTerms !== "undefined") ? this.context.displayComponents[i].taxonomyLoadTerms : "" },
                    {"return_value": (typeof this.context.displayComponents[i].taxonomyObject !== "undefined") ? this.context.displayComponents[i].taxonomyObject : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].taxonomyConditionalLogic !== "undefined") ? this.context.displayComponents[i].taxonomyConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].taxonomyAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "user") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i].userLabel !== "undefined") ? this.context.displayComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].userName !== "undefined") ? this.context.displayComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayComponents[i].userInstructions !== "undefined") ? this.context.displayComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].userRequired !== "undefined") ? this.context.displayComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayComponents[i].userAreaNewLines !== "undefined") ? this.context.displayComponents[i].userAreaNewLines : "" },
                        //{"allow_null": (typeof this.context.displayComponents[i].userAllowNull !== "undefined") ? this.context.displayComponents[i].userAllowNull : "" },
                        //{"select_multiple_values": (typeof this.context.displayComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;
                }
            if(this.context.displayComponents[i].field_name === "googlemap") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].googleMapLabel !== "undefined") ? this.context.displayComponents[i].googleMapLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].googleMapName !== "undefined") ? this.context.displayComponents[i].googleMapName : "" },
                    {"type": "googlemap"},
                    {"instructions": (typeof this.context.displayComponents[i].googleMapInstructions !== "undefined") ? this.context.displayComponents[i].googleMapInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].googleMapRequired !== "undefined") ? this.context.displayComponents[i].googleMapRequired : "" },
                    {"center": (typeof this.context.displayComponents[i].googleMapCenter !== "undefined") ? this.context.displayComponents[i].googleMapCenter : "" },
                    {"zoom": (typeof this.context.displayComponents[i].googleMapZoom !== "undefined") ? this.context.displayComponents[i].googleMapZoom : "" },
                    {"height": (typeof this.context.displayComponents[i].googleMapHeight !== "undefined") ? this.context.displayComponents[i].googleMapHeight : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].googleMapConditionalLogic !== "undefined") ? this.context.displayComponents[i].googleMapConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].googleMapWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].googleMapWrapperAttiributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datepicker") { 
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].datePickerLabel !== "undefined") ? this.context.displayComponents[i].datePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].datePickerName !== "undefined") ? this.context.displayComponents[i].datePickerName : "" },
                    {"type": "datepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].datePickerInstructions !== "undefined") ? this.context.displayComponents[i].datePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].datePickerRequired !== "undefined") ? this.context.displayComponents[i].datePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].datePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].datePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].datePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].datePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].datePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].datePickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].datePickerWrapperAttributes : "" },              
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "datetimepicker") {     
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].dateTimePickerName !== "undefined") ? this.context.displayComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i].dateTimePickerRequired : "" },
                    {"display_type": (typeof this.context.displayComponents[i].dateTimePickerDisplayType !== "undefined") ? this.context.displayComponents[i].dateTimePickerDisplayType : "" },
                    {"display_format": (typeof this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearDisplayFormat : "" },
                    {"return_format":(typeof this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i].dateTimePickerDateMonthYearReturnFormat : "" },
                    //{"week_starts_on": (typeof this.context.displayComponents[i].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i].dateTimePickerWeekStartsOn : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].dateTimePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].dateTimePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }  
            if(this.context.displayComponents[i].field_name === "timepicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].timePickerLabel !== "undefined") ? this.context.displayComponents[i].timePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].timePickerName !== "undefined") ? this.context.displayComponents[i].timePickerName : "" },
                    {"type": "timepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].timePickerInstructions !== "undefined") ? this.context.displayComponents[i].timePickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].timePickerRequired !== "undefined") ? this.context.displayComponents[i].timePickerRequired : "" },
                    {"display_format": (typeof this.context.displayComponents[i].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteDisplayFormat : "" },
                    {"return_format": (typeof this.context.displayComponents[i].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayComponents[i].timePickerHourMinuteReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].timePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i].timePickerConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].timePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i].timePickerWrapperAttiributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "colorpicker") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].colorPickerLabel !== "undefined") ? this.context.displayComponents[i].colorPickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].colorPickerName !== "undefined") ? this.context.displayComponents[i].colorPickerName : "" },
                    {"type": "colorpicker"},
                    {"instructions": (typeof this.context.displayComponents[i].colorPickerInstructions !== "undefined") ? this.context.displayComponents[i].colorPickerInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].colorPickerRequired !== "undefined") ? this.context.displayComponents[i].colorPickerRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].colorPickerDefaultValue !== "undefined") ? this.context.displayComponents[i].colorPickerDefaultValue : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].colorPickerConditional !== "undefined") ? this.context.displayComponents[i].colorPickerConditional : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].colorPickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i].colorPickerWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "message") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].messageLabel !== "undefined") ? this.context.displayComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayComponents[i].messageName !== "undefined") ? this.context.displayComponents[i].messageName : "" },
                    {"type": "message"},
                   // {"required" :(typeof this.context.displayComponents[i].messageRequired !== "undefined") ? this.context.displayComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].messageArea !== "undefined") ? this.context.displayComponents[i].messageArea : "" },
                    {"new_lines": (typeof this.context.displayComponents[i].messageNewLines !== "undefined") ? this.context.displayComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "accordion") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].accordionLabel !== "undefined") ? this.context.displayComponents[i].accordionLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].accordionName !== "undefined") ? this.context.displayComponents[i].accordionName : "" },
                    {"type": "accordion"},
                    {"required":(typeof this.context.displayComponents[i].accordionRequired !== "undefined") ? this.context.displayComponents[i].accordionRequired : ""},
                    {"instructions": (typeof this.context.displayComponents[i].accordionInstructions !== "undefined") ? this.context.displayComponents[i].accordionInstructions : "" },
                    {"open": (typeof this.context.displayComponents[i].accordionOpen !== "undefined") ? this.context.displayComponents[i].accordionOpen : "" },
                    {"multi_expand": (typeof this.context.displayComponents[i].accordionMultiExpand !=="undefined") ? this.context.displayComponents[i].accordionMultiExpand : ""},
                    {"endpoint": (typeof this.context.displayComponents[i].accordionEndPoint !== "undefined") ? this.context.displayComponents[i].accordionEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].accordionConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            
            if(this.context.displayComponents[i].field_name === "tab") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].tabLabel !== "undefined") ? this.context.displayComponents[i].tabLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].tabName !== "undefined") ? this.context.displayComponents[i].tabName : "" },
                    {"type": "tab"},
                    {"required":(typeof this.context.displayComponents[i].tabRequired !== "undefined") ? this.context.displayComponents[i].tabRequired : ""},
                    {"placement": (typeof this.context.displayComponents[i].tabPlacement !== "undefined") ? this.context.displayComponents[i].tabPlacement : "" },
                    {"endpoint": (typeof this.context.displayComponents[i].tabEndPoint !== "undefined") ? this.context.displayComponents[i].tabEndPoint : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].tabConditionalLogic !== "undefined") ? this.context.displayComponents[i].tabConditionalLogic : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "group") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].groupLabel !== "undefined") ? this.context.displayComponents[i].groupLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].groupName !== "undefined") ? this.context.displayComponents[i].groupName : "" },
                    {"type": "group"},
                    {"required":(typeof this.context.displayComponents[i].groupRequired !== "undefined") ? this.context.displayComponents[i].groupRequired : ""},
                    {"sub_fields": (this.context.displayGroupComponents.length > 0) ? this.state.groupData : ""}
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }

            if(this.context.displayComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].repeaterLabel !== "undefined") ? this.context.displayComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].repeaterName !== "undefined") ? this.context.displayComponents[i].repeaterName : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayComponents[i].repeaterRequired !== "undefined") ? this.context.displayComponents[i].repeaterRequired : ""},
                    {"sub_fields": (this.context.displayRepeaterComponents.length > 0) ? JSON.stringify(this.state.repeaterData) : ""}
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
        }

        
        
        console.log("First Data", this.state.firstData);
        console.log("Second Data", this.state.groupData);
        console.log("repeater Data", this.state.repeaterData);
        console.log("LOCation",this.locationObj);
        console.log("Toggle All", this.context.toggleAllField);
        console.log("Add New Field Group", this.context.addNewFieldGroupName);
        var formData = new FormData();
        formData.set('action', 'saveFields');
        formData.set('field_group_name', this.context.addNewFieldGroupName);
        formData.set('ultimate_smack_fields', JSON.stringify(this.state.firstData));
        formData.set('type_rule', (this.context.showBasicLocationComponent) ? "basic" : (this.context.showAdvancedLocationComponent) ? "advanced" : "" );
        formData.set('ultimate_field_group', (this.context.showBasicLocationComponent) ? JSON.stringify(this.basicRule) : (this.context.showAdvancedLocationComponent) ? JSON.stringify(this.locationObj) : "");
        formData.set('active',(this.context.activeField.value === "Draft" ? "Draft":  this.context.activeField.value === "Delete" ? "Delete" : "Publish"));
        formData.set('style', JSON.stringify(this.context.styleField));
        formData.set('position', JSON.stringify(this.context.positionField));
        formData.set('label_placement', JSON.stringify(this.context.labelPlacementField));
        formData.set('instruction_placement', JSON.stringify(this.context.instructionPlacementField));
        formData.set('menu_order',this.context.orderNumberField);
        formData.set('description', this.context.descriptionField);
        formData.set('hide_on_screen', JSON.stringify(this.hideOnScreen));
        formData.set('key', this.makeid(5));
        formData.set('url',ref);
       // formData.set('postaction',page.action);
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            this.setState({ loading : false });
            if(response.status === 200 && response.data.success) {
                console.log("Ajax Settings Response", response.data);
                for(var i=0; i<response.data.fields.length; i++) {
                    this.context.fieldIdArray[i] = response.data.fields[i].ID
                }
                this.context.url = response.data.url;
                this.context.setUrl(this.context.url);
                window.open(this.context.url,"_self");
                // if(!this.context.fieldGroupNameStatus) {
                //     console.log("Inside Url Opening");
                //     window.open(this.context.url,"_self");
                // }
                ((this.context.fieldGroupNameStatus) ? toast.info("Field Group Updated") : toast.info("Field Group Published"))
                this.context.fieldGroupNameStatus = response.data.success;                
                this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                this.context.addNewFieldGroupName = response.data.field_group_name;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);                
            }
            else {
                this.context.url = response.data.url;
                this.context.setUrl(this.context.url);
                ((this.context.url) ? window.open(this.context.url,"_self") : toast.error(response.data.message));
            }
        }
        catch (e) {
            console.log(e)
        }            
    }

    render() {
        return(
            (this.state.showUpdateButtonTop) ?
               <div className="d-flex-row-reverse" style={{width:'90px'}}>
                    <button 
                        type="button"
                        id="update-top" 
                        className="smack-btn smack-btn-primary btn-sm float-right" 
                        onClick={(event)=>{ 
                            this.publish(); 
                        }}>
                        <div className= "d-flex">
                            <div className="mr-1">
                                {(this.state.loading) && 
                                    <i
                                        className="fa fa-spinner fa-spin"
                                    />
                                }
                            </div>
                            <div>
                                {(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}
                            </div>
                        </div>
                    </button> 
                    {/* <p className="float-right mt-2 mb-2 pt-1 pb-1 mr-3"
                        id="update-top" 
                        style={{display: (this.context.fieldGroupNameStatus) ? "block" : "none"}}
                    >
                        Field Group Published 
                        <i class="fa fa-times-circle-o ml-2" 
                            aria-hidden="true"
                            id="update-top" 
                            onClick={(event)=>{ this.context.setFieldGroupNameStatus(false); }}>
                        </i> 
                    </p>                     */}
                </div>    
            : 
            (this.state.showActiveInactiveButton) ?            
            <div style={{width:'160px'}}>
                <Select
                    options={this.context.activeOptions}
                    value={this.context.activeField}
                    onChange={(value)=>{
                                        this.context.activeField = value;
                                        this.context.setActiveField(this.context.activeField);
                                        console.log("Display inside active", this.context.activeField);
                                    } 
                            }
                >
                </Select>
                {/* <div className="btn-group" role="group" aria-label="Basic example" style={{height: "30px"}}>
                    <button 
                        type="button" 
                        class="btn btn-secondary py-1"
                        style={{backgroundColor: (this.context.activeField) ? "rgb(185, 15, 15)" : "lightgray", color: "white"}}
                        value={ this.context.activeField }
                        onClick={(event)=>{
                                        this.context.setActiveField(true);
                                        console.log("Display inside active", this.context.activeField);
                                    }                                    
                                }
                    >
                        Active
                    </button>
                    <button 
                        type="button" 
                        className="btn btn-secondary py-1"
                        style={{backgroundColor: (!this.context.activeField) ? "rgb(185, 15, 15)" : "lightgray", color: "white"}}
                        onClick={(event)=>{
                                        this.context.setActiveField(false);
                                        console.log("Display inside active", this.context.activeField);
                                    } 
                                    
                                }
                    >
                        Inactive
                    </button>
                </div> */}
            </div>
            : 
            (this.state.showUpdateButtonBottom) ?
            <div className="col-md-12 mt-2">           
                <button 
                    type="button" 
                    className="smack-btn smack-btn-primary btn-sm float-right mr-3" 
                    id="update-bottom"
                    onClick={(event)=>{
                        this.publish(); 
                    }}>
                        {(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}
                </button>        
            </div> 
            : ""        
        )
    }
}
           
                // <div className="container">
                //     <h1>Settings</h1>
                //     <div>
                //         <div className="row justify-content-sm-end">                    
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto"> <label><b>Active</b></label></div>
                //                 <div className="col-md-3 mx-auto my-auto">
                //                     <label className="switch">
                //                         <input 
                //                             type="checkbox" 
                //                             checked={this.checkActiveSettings()} 
                //                             onClick={(event)=>{
                //                                                 if(event.target.checked){
                //                                                     this.setState({active: "yes"}); 
                //                                                     this.context.activeField = 1; 
                //                                                     this.context.setActiveField(this.context.activeField);
                //                                                 } 
                //                                                 else {
                //                                                     this.setState({active: "no"}); 
                //                                                     this.context.activeField = 0; 
                //                                                     this.context.setActiveField(this.context.activeField); 
                //                                                 }
                //                                             }
                //                                         }
                //                         />
                //                         <span className="slider" style={{textAlign: (this.state.active == "yes") ? "left" : "right"}}>{this.state.active}</span>
                                        
                //                     </label>
                //                 </div>
                //             </div> 
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto"> <label><b>Style</b></label></div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <Select value={this.context.styleField} options={this.options} onChange={(value)=>{ this.context.styleField = value; this.context.setStyleField(this.context.styleField); }}> </Select>                                    
                //                 </div>
                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Position</b></label></div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <Select value={this.context.positionField} options={this.options1} onChange={(value)=>{this.context.positionField = value; this.context.setPositionField(this.context.positionField);}}></Select>                                    
                //                 </div>
                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Label placement</b></label></div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <Select value={this.context.labelPlacementField} options={this.options2} onChange={(value)=>{this.context.labelPlacementField = value; this.context.setLabelPlacementField(this.context.labelPlacementField);}}></Select>                                    
                //                 </div>
                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Instruction placement</b></label></div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <Select value={this.context.instructionPlacementField} options={this.options3} onChange={(value) => {this.context.instructionPlacementField = value; this.context.setInstructionPlacementField(this.context.instructionPlacementField);}}></Select>                                    
                //                 </div>
                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto"> 
                //                     <label><b>Order No.</b></label> 
                //                         <p>
                //                             <i>Field groups with a lower order will appear first</i>
                //                         </p>
                //                 </div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <input className="form-control" type="number" id="orderno1" onChange={(event)=>{this.context.orderNumberField = event.target.value; this.context.setOrderNumberField(this.context.orderNumberField);}}></input>
                //                 </div>
                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto"> 
                //                     <label><b>Description</b></label> 
                //                         <p>
                //                             <i>Shown in field group list</i>
                //                         </p>
                //                 </div>
                //                 <div className="col-md-6 my-auto mx-auto">
                //                     <input className="form-control" type="text" id="orderno" onChange={(event)=>{this.context.descriptionField = event.target.value; this.context.setDescriptionField(this.context.descriptionField);}}></input>
                //                 </div>

                //             </div>
                //             <div className="col-md-12 d-flex mt-3">
                //                 <div className="col-md-3 offset-md-1 my-auto"> 
                //                     <label><b>Hide on screen</b></label> 
                //                         <p>
                //                             <i>Select items to hide them from the edit screen.</i>
                //                         </p>
                //                         <p>
                //                             <i>If multiple field groups appear on an edit screen, the first field group's options will be used (the one with the lowest order number)</i>
                //                         </p>
                //                 </div>
                //                 <div className="col-md-6 d-flex mx-auto">
                //                     <div className="col-md-6 mt-1 mx-auto">
                //                         <input type="checkbox" id="toggleall" name="toggleall" value="" onClick={(event)=>{this.context.toggleAllField = event.target.checked; this.context.setToggleAllField(this.context.toggleAllField); }} />
                //                         <label for="vehicle1"> Toggle All</label><br></br>
                //                         <input type="checkbox" id="permalink" name="permalink" value="" onClick={(event) =>{this.context.permalinkField = event.target.checked; this.context.setPermalinkField(this.context.permalinkField); }} />
                //                         <label for="permalink"> Permalink</label><br></br>
                //                         <input type="checkbox" id="contenteditor" name="contenteditor" value="" onClick={(event)=>{this.context.contentEditorField = event.target.checked; this.context.setContentEditorField(this.context.contentEditorField); }} />
                //                         <label for="contenteditor"> Content Editor</label><br></br> 
                //                         <input type="checkbox" id="excerp" name="excerp" value="" onClick={(event)=>{this.context.excerptField = event.target.checked; this.context.setExcerptField(this.context.excerptField);}} />
                //                         <label for="excerp"> Excerpt</label><br></br>
                //                         <input type="checkbox" id="discussion" name="discussion" value="" onClick={(event)=>{this.context.discussionField = event.target.checked; this.context.setDiscussionField(this.context.discussionField);}}/>
                //                         <label for="discussion"> Discussion</label><br></br> 
                //                         <input type="checkbox" id="comments" name="comments" value="" onClick={(event)=>{this.context.commentsField = event.target.checked; this.context.setCommentsField(this.context.commentsField);}} /> 
                //                         <label for="comments"> Comments</label><br></br> 
                //                         <input type="checkbox" id="revisions" name="revisions" value="" onClick={(event)=>{this.context.revisionsField = event.target.checked; this.context.setRevisionsField(this.context.revisionsField);}} /> 
                //                         <label for="revisions"> Revisions</label><br></br>
                //                         <input type="checkbox" id="slug" name="slug" value="" onClick={(event)=>{this.context.slugField = event.target.checked; this.context.setSlugField(this.context.slugField); }}/> 
                //                         <label for="slug"> Slug</label><br></br> 
                //                     </div>
                //                     <div className="col-md-6 mt-1 mx-auto">
                //                         <input type="checkbox" id="author" name="author" value="" onClick={(event) => {this.context.authorField = event.target.checked; this.context.setAuthorField(this.context.authorField);}} /> 
                //                         <label for="author"> Author</label><br></br> 
                //                         <input type="checkbox" id="format" name="format" value="" onClick={(event) => {this.context.formatField = event.target.checked; this.context.setFormatField(this.context.formatField); }} /> 
                //                         <label for="format"> Format</label><br></br>
                //                         <input type="checkbox" id="pageattributes" name="pageattributes" value="" onClick={(event) => {this.context.pageAttributesField = event.target.checked; this.context.setPageAttributesField(this.context.pageAttributesField);}} /> 
                //                         <label for="format"> Page Attributes</label><br></br>
                //                         <input type="checkbox" id="featuredimage" name="featturedimage" value="" onClick={(event) => {this.context.featuredImageField = event.target.checked; this.context.setFeaturedImageField(this.context.featuredImageField);}} /> 
                //                         <label for="format"> Featured Image</label><br></br>
                //                         <input type="checkbox" id="categories" name="categories" value="" onClick={(event) => {this.context.categoriesField = event.target.checked; this.context.setCategoriesField(this.context.categoriesField); }} /> 
                //                         <label for="format"> Categories</label><br></br>
                //                         <input type="checkbox" id="tags" name="tags" value="" onClick={(event) => {this.context.tagsField = event.target.checked; this.context.setTagsField(this.context.tagsField); }} /> 
                //                         <label for="format"> Tags</label><br></br>
                //                         <input type="checkbox" id="sendtrackbacks" name="sendtrackbacks" value="" onClick={(event) => {this.context.sendTrackbacksField = event.target.checked; this.context.setSendTrackbacksField(this.context.sendTrackbacksField);}} /> 
                //                         <label for="format"> Send Trackbacks</label><br></br>
                //                     </div>
                //                 </div>
                //             </div>
                //             <button type="button" class="smack-btn smack-btn-primary btn-sm float-right mr-3" onClick={(event)=>{ this.publish(); }}>{(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}</button>                           
                //             <button type="button" class="smack-btn smack-btn-primary btn-sm float-right mr-3" onClick={(event)=>{ this.publish(); }}>{(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}</button> 
                            
                //          </div>
                        
                //     </div>
                        
                // </div> 
            
            
        //          <div class="col-md-12 text-right">
        //             <button 
        //                 style={{backgroundColor: (this.state.active === "no") ? "#00a699" : "lightgray",color: "white"}}
        //                 type="button" 
        //                 className="btn btn-light btn-sm border float-right text-center" 
        //                 onClick={(event)=>{
        //                     this.setState({active: "no"}); 
        //                     this.context.activeField = 0; 
        //                     this.context.setActiveField(this.context.activeField);
        //                     console.log("Display inside active", this.context.activeField);
        //                 } 
                        
        //             } 
        //             >
        //                 Inactive
        //             </button>
        //             <button 
        //                 style={{backgroundColor: (this.state.active === "yes") ? "#00a699" : "lightgray",color: "white"}}
        //                 type="button" 
        //                 className="btn btn-light btn-sm border float-right text-center" 
        //                 onClick={(event)=>{
        //                         this.setState({active: "yes"}); 
        //                         this.context.activeField = 1; 
        //                         this.context.setActiveField(this.context.activeField);
        //                         console.log("Display inside active", this.context.activeField);
        //                     } 
                            
        //                 }
        //             >
        //                 Active
        //             </button>
        //     </div> 
           

        // </div>                  
      