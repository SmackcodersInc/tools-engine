import React, { Component} from 'react';
import { AppContext } from '../context';
// import { AppContextFields } from '../context.js'
// import { AppContextLocation } from '../contextLocation';
// import { AppContextSettings } from '../contextSettings.js';
import Select from 'react-select';
import axios from 'axios';




export default class SettingsIndex extends Component {
    static contextType = AppContext;     

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            active: "yes",
            // styleOptionValue: { label: "Standard (WP metabox)", value: "Standard (WP metabox)"},
            // positionOptionValue: {label: "Normal (after content)", value: "Normal (after content)"},
            // labelPlacementValue: { label: "Top aligned", value: "Top aligned" },
            // instructionPlacementValue: { label: "Below labels", value: "Below labels" },
            firstData: [],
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
        this.hideOnScreen = [];
        this.count = 0;
    }

    componentDidMount() {
        
        this.state.firstData = this.context.addedFieldsComponentArray;
        // document.getElementById("publish").click(this.sendFieldGroupIds())

        // var publishElement = document.getElementById('publish'); // grab a reference to your element
        // publishElement.addEventListener('click', this.publish()); // associate the function above with the click event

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

    checkActiveSettings(index) {
        if(this.context.activeField == 1) {
            this.state.active = "yes";
            return true;
        }
        if(this.context.activeField == 0) {
            this.state.active = "no";
            return false;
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
     
     

    async publish() {
        console.log("Inside Settings Section");
        var ref = window.location.href;        
       // var page = this.parseQueryString("?", ref);
       // console.log("Reference1", ref);
      //  console.log("Reference1", page.action);
       // console.log(this.context.locationRuleArray);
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

        for(var i=0; i<this.context.locationRuleArray.length; i++) {
            this.groupKey = "group_"+i;
            for(var j=0; j<this.context.locationRuleArray[i].locationTableArray.length; j++) {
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
        var val=[];
        val.push(this.groupObj);
        this.locationObj[this.locationKey] = val;
        
        for(var i=0; i<this.context.displayComponents.length; i++) {
            if(this.context.displayComponents[i].field_name === "textfield") {
                console.log("Display Components during publish", this.context.displayComponents.textName);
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
                    //{"maxlength": (typeof this.context.displayComponents[i].textCharacterLimit !== "undefined") ? this.context.displayComponents[i].textCharacterLimit : ""},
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
                    //{"character_limit": (typeof this.context.displayComponents[i].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i].textAreaCharacterLimit : "" },
                    //{"rows": (typeof this.context.displayComponents[i].textAreaRows !== "undefined") ? this.context.displayComponents[i].textAreaRows : "" },
                    {"newlines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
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
            if(this.context.displayComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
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
                    {"label":(typeof this.context.displayComponents[i]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i].wysiwygLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i].wysiwygName: "" },
                    {"type": "wysiwyg"},
                    {"instructions": (typeof this.context.displayComponents[i]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i].wysiwygInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i].wysiwygRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i].wysiwygDefaultValue : "" },
                    {"toolbar": (typeof this.context.displayComponents[i]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i].wysiwygToolbar : "" },
                    {"tabs": (typeof this.context.displayComponents[i]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i].wysiwygTabs : "" },
                    {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i].wysiwygShowMediaUploadButtons : "" },
                    //{"delay_intialization": (typeof this.context.displayComponents[i]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i].wysiwygDelayInitialization : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].wysiwygConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].wysiwygWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;        
            }
        // for(var i =0; i<this.context.addedFieldsComponentArray.length; i++) {
        //     if(this.context.fieldTypeArray[i].value == "Text") {
        //         // console.log("Text", i);
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueArray[i]},
        //             {"placeholder": this.context.placeHolderTextArray[i]},
        //             {"prepend": this.context.prependArray[i]},
        //             {"append": this.context.appendArray[i]},
        //             {"maxlength": this.context.characterLimitArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicArray[i]},
        //             {"wrapper": this.context.wrapperAttributesArray[i]},
        //         ]

        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].value == "Text Area") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueTextAreaArray[i]},
        //             {"placeholder": this.context.placeHolderTextTextAreaArray[i]},
        //             {"character_limit": this.context.characterLimitTextAreaArray[i]},
        //             {"rows": this.context.rowsTextAreaArray[i]},
        //             {"newlines": this.context.newLinesTextAreaArray[i].value},
        //             {"conditional_logic": this.context.conditionalLogicTextAreaArray[i]},
        //             {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].value == "Number") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueNumberArray[i]},
        //             {"placeholder": this.context.placeHolderTextNumberArray[i]},
        //             {"prepend": this.context.prependNumberArray[i]},
        //             {"append": this.context.appendNumberArray[i]},
        //             {"minimum_value": this.context.minimumValueNumberArray[i]},
        //             {"maximum_value": this.context.maximumValueNumberArray[i]},
        //             {"step_size": this.context.stepSizeNumberArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicNumberArray[i]},
        //             {"wrapper": this.context.wrapperAttributesNumberArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Range") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueRangeArray[i]},
        //             {"minimum_value": this.context.minimumValueRangeArray[i]},
        //             {"maximum_value": this.context.maximumValueRangeArray[i]},
        //             {"step_size": this.context.stepSizeRangeArray[i]},
        //             {"prepend": this.context.prependRangeArray[i]},
        //             {"append": this.context.appendRangeArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicRangeArray[i]},
        //             {"wrapper": this.context.wrapperAttributesRangeArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Email") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueEmailArray[i]},
        //             {"placeholder": this.context.placeHolderTextEmailArray[i]},
        //             {"prepend": this.context.prependEmailArray[i]},
        //             {"append": this.context.appendEmailArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicEmailArray[i]},
        //             {"wrapper": this.context.wrapperAttributesEmailArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Url") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueUrlArray[i]},
        //             {"placeholder": this.context.placeHolderTextUrlArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicUrlArray[i]},
        //             {"wrapper": this.context.wrapperAttributesUrlArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Password") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"placeholder": this.context.placeHolderTextPasswordArray[i]},
        //             {"prepend": this.context.prependPasswordArray[i]},
        //             {"append": this.context.appendPasswordArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicPasswordArray[i]},
        //             {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Image") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"return_format": this.context.returnFormatImageArray[i]},
        //             {"preview_size": this.context.previewSizeImageArray[i]},
        //             {"library": this.context.libraryImageArray[i]},
        //             {"minimum": this.context.minimumImageArray[i]},
        //             {"maximum": this.context.maximumImageArray[i]},
        //             {"allowed_file_types": this.context.allowedFileTypesImageArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicImageArray[i]},
        //             {"wrapper": this.context.wrapperAttributesImageArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "File") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"return_value": this.context.returnValueFileArray[i]},
        //             {"library": this.context.libraryFileArray[i]},
        //             {"minimum": this.context.minimumFileArray[i]},
        //             {"maximum": this.context.maximumFileArray[i]},
        //             {"allowed_file_types": this.context.allowedFileTypesFileArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicFileArray[i]},
        //             {"wrapper": this.context.wrapperAttributesFileArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Wysiwyg Editor") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueWysiwygArray[i]},
        //             {"tabs": this.context.tabsWysiwygArray[i].value},
        //             {"toolbar": this.context.toolBarWysiwygArray[i].value},
        //             {"show_media_upload_buttons": this.context.showMediaUploadButtonsWysiwygArray[i]},
        //             {"delay_intialization": this.context.delayInitializationWysiwygArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicWysiwygArray[i]},
        //             {"wrapper": this.context.wrapperAttributesWysiwygArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "oEmbed") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"embed_size": this.context.embedSizeOembedArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicOembedArray[i]},
        //             {"wrapper": this.context.wrapperAttributesOembedArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].value == "Select") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"choices": this.context.choicesSelectArray[i]},
        //             {"default_value": this.context.defaultValueSelectArray[i]},
        //             {"allow_null": this.context.allowNullSelectArray[i]},
        //             {"select_multiple_values": this.context.selectMultipleValuesSelectArray[i]},
        //             {"stylish_ui": this.context.stylisedUiSelectArray[i]},
        //             {"return_format": this.context.returnFormatSelectArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicSelectArray[i]},
        //             {"wrapper": this.context.wrapperAttributesSelectArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;

        //     }
        //     if(this.context.fieldTypeArray[i].label === "Checkbox") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"choices": this.context.choicesCheckBoxArray[i]},
        //             {"allow_custom": this.context.allowCustomCheckBoxArray[i]},
        //             {"default_value": this.context.defaultValueCheckBoxArray[i]},
        //             {"layout": this.context.layoutCheckBoxArray[i]},
        //             {"toggle": this.context.toggleCheckBoxArray[i]},
        //             {"return_value": this.context.returnValueCheckBoxArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicCheckBoxArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesCheckBoxArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Radio Button") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"choices": this.context.choicesRadioButtonArray[i]},
        //             {"allow_null": this.context.allowNullRadioButtonArray[i]},
        //             {"other": this.context.otherRadioButtonArray[i]},
        //             {"default_value": this.context.defaultValueRadioButtonArray[i]},
        //             {"layout": this.context.layoutRadioButtonArray[i]},
        //             {"return_value": this.context.returnValueRadioButtonArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicRadioButtonArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesRadioButtonArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Button Group") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"choices": this.context.choicesButtonGroupArray[i]},
        //             {"allow_null": this.context.allowNullButtonGroupArray[i]},
        //             {"default_value": this.context.defaultValueButtonGroupArray[i]},
        //             {"layout": this.context.layoutButtonGroupArray[i]},
        //             {"return_value": this.context.returnValueButtonGroupArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicButtonGroupArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesButtonGroupArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "True/False") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"message": this.context.messageTrueFalseArray[i]},
        //             {"default": this.context.defaultTrueFalseArray[i]},
        //             {"stylised_ui": this.context.stylisedUiTrueFalseArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicTrueFalseArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesTrueFalseArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Link") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"return_value": this.context.returnValueLinkArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicLinkArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesLinkArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Post Object") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"filter_by_post_type":this.context.filterByPostTypePostObjectArray[i]},
        //             {"filter_by_taxonomy":this.context.filterByTaxonomyPostObjectArray[i]},
        //             {"allow_null": this.context.allowNullPostObjectArray[i]},
        //             {"select_multiple_values": this.context.selectMultipleValuesPostObjectArray[i]},
        //             {"return_format": this.context.returnFormatPostObjectArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicPostObjectArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesPostObjectArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Page Link") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"filter_by_post_type":this.context.filterByPostTypePageLinkArray[i]},
        //             {"filter_by_taxonomy":this.context.filterByTaxonomyPageLinkArray[i]},
        //             {"allow_null": this.context.allowNullPageLinkArray[i]},
        //             {"allow_archives_urls": this.context.allowArchivesUrlsPageLinkArray[i]},
        //             {"select_multiple_values": this.context.selectMultipleValuesPageLinkArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicPageLinkArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesPageLinkArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Relationship") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"filter_by_post_type":this.context.filterByPostTypeRelationshipArray[i]},
        //             {"filter_by_taxonomy":this.context.filterByTaxonomyRelationshipArray[i]},
        //             {"filters": this.context.filtersRelationshipArray[i]},
        //             {"elements": this.context.elementsRelationshipArray[i]},
        //             {"minimum_posts": this.context.minimumPostsRelationshipArray[i]},
        //             {"maximum_posts": this.context.maximumPostsRelationshipArray[i]},
        //             {"return_format": this.context.returnFormatRelationshipArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicRelationshipArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesRelationshipArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Taxonomy") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"taxonomy":this.context.taxonomyTaxonomyArray[i]},
        //             {"appearance":this.context.appearanceTaxonomyArray[i]},
        //             {"create_terms": this.context.createTermsTaxonomyArray[i]},
        //             {"save_terms": this.context.saveTermsTaxonomyArray[i]},
        //             {"load_terms": this.context.loadTermsTaxonomyArray[i]},
        //             {"return_value": this.context.returnValueTaxonomyArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicTaxonomyArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesTaxonomyArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "User") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"filter_by_role": this.context.filterByRoleUserArray[i]},
        //             {"allow_null": this.context.allowNullUserArray[i]},
        //             {"select_multiple_values": this.context.selectMultipleValuesUserArray[i]},
        //             {"return_format": this.context.returnFormatUserArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicUserArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesUserArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Google Map") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"center": this.context.centerGoogleMapArray[i]},
        //             {"zoom": this.context.zoomGoogleMapArray[i]},
        //             {"height": this.context.heightGoogleMapArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicGoogleMapArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesGoogleMapArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Date Picker") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"display_format": this.context.dateMonthYearDisplayFormatDatePickerArray[i]},
        //             {"return_format": this.context.dateMonthYearReturnFormatDatePickerArray[i]},
        //             {"week_starts_on": this.context.weekStartsOnDatePickerArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicDatePickerArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesDatePickerArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Date Time Picker") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"display_format": this.context.dateMonthYearDisplayFormatDateTimePickerArray[i]},
        //             {"return_format": this.context.dateMonthYearReturnFormatDateTimePickerArray[i]},
        //             {"week_starts_on": this.context.weekStartsOnDateTimePickerArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicDateTimePickerArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesDateTimePickerArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Time Picker") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"display_format": this.context.hourMinuteSecondDisplayFormatTimePickerArray[i]},
        //             {"return_format": this.context.hourMinuteSecondReturnFormatTimePickerArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicTimePickerArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesTimePickerArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Color Picker") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"name": this.context.fieldNameArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"required": this.context.requiredArray[i]},
        //             {"default_value": this.context.defaultValueColorPickerArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicColorPickerArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesColorPickerArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Message") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"message": this.context.messageMessageArray[i]},
        //             {"new_lines": this.context.newLinesMessageArray[i]},
        //             {"escape_html": this.context.escapeHtmlMessageArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicMessageArray[i]},
        //             {"wrapper_attributes": this.context.wrapperAttributesMessageArray[i]},             
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Accordion") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"instructions": this.context.instructionsArray[i]},
        //             {"open": this.context.openAccordionArray[i]},
        //             {"multi_expand": this.context.multiExpandAccordionArray[i]},
        //             {"endpoint": this.context.endPointAccordionArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicAccordionArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        //     if(this.context.fieldTypeArray[i].label === "Tab") {
        //         var val = [
        //             {"ID": this.context.fieldIdArray[i]},
        //             {"label": this.context.fieldLabelArray[i]},
        //             {"type": this.context.fieldTypeArray[i].value},
        //             {"placement": this.context.placementTabArray[i]},
        //             {"endpoint": this.context.endPointTabArray[i]},
        //             {"conditional_logic": this.context.conditionalLogicTabArray[i]},
        //         ]
        //         var obj = {};
        //         var createdID = this.makeid(5);
        //         obj[createdID] = val;
        //         this.state.firstData[i] = obj;
        //     }
        // }
            if(this.context.displayComponents[i].field_name === "select") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"label": (typeof this.context.displayComponents[i].selectLabel !== "undefined") ? this.context.displayComponents[i].selectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].selectName !== "undefined") ? this.context.displayComponents[i].selectName : "" },
                    {"type": "select"},
                    {"instructions": (typeof this.context.displayComponents[i].selectInstructions !== "undefined") ? this.context.displayComponents[i].selectInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].selectRequired !== "undefined") ? this.context.displayComponents[i].selectRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].selectChoices !== "undefined") ? this.context.displayComponents[i].selectChoices.replace(/\n/g, "<br />") : "" },
                    //{"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue : "" },
                    {"default_value": (typeof this.context.displayComponents[i].selectDefaultValue !== "undefined") ? this.context.displayComponents[i].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].selectAllowNull !== "undefined") ? this.context.displayComponents[i].selectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].selectMultipleValues !== "undefined") ? this.context.displayComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayComponents[i].selectStylisedUI !== "undefined") ? this.context.displayComponents[i].selectStylisedUI : "" },
                    {"return_format": (typeof this.context.displayComponents[i].selectReturnFormat !== "undefined") ? this.context.displayComponents[i].selectReturnFormat : "" },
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
                    {"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    {"return_value": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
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
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                   //{"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    //{"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    {"return_value": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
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
                    {"label": (typeof this.context.displayComponents[i].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i].buttonGroupLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].buttonGroupName !== "undefined") ? this.context.displayComponents[i].buttonGroupName : "" },
                    {"type": "buttongroup"},
                    {"instructions": (typeof this.context.displayComponents[i].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i].buttonGroupInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i].buttonGroupRequired : "" },
                    //{"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices : "" },
                    {"choices": (typeof this.context.displayComponents[i].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i].buttonGroupDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i].buttonGroupLayout : "" },
                    {"return_value": (typeof this.context.displayComponents[i].buttonGroupReturnValue !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnValue : "" },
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
                    {"label": (typeof this.context.displayComponents[i].postObjectLabel !== "undefined") ? this.context.displayComponents[i].postObjectLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].postObjectName !== "undefined") ? this.context.displayComponents[i].postObjectName : "" },
                    {"type": "postobject"},
                    {"instructions": (typeof this.context.displayComponents[i].postObjectInstructions !== "undefined") ? this.context.displayComponents[i].postObjectInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].postObjectRequired !== "undefined") ? this.context.displayComponents[i].postObjectRequired : "" },
                    {"filter_by_post_type":(typeof this.context.displayComponents[i].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i].postObjectFilterByPostType : "" },
                    {"filter_by_taxonomy":(typeof this.context.displayComponents[i].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i].postObjectFilterByTaxonomy : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i].postObjectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].postObjectSelectMultipleValues : "" },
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
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    {"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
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
                        {"label": (typeof this.context.displayComponents[i].userLabel !== "undefined") ? this.context.displayComponents[i].userLabel : "" },
                        {"name": (typeof this.context.displayComponents[i].userName !== "undefined") ? this.context.displayComponents[i].userName : "" },
                        {"type": "user"},
                        {"instructions": (typeof this.context.displayComponents[i].userInstructions !== "undefined") ? this.context.displayComponents[i].userInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i].userRequired !== "undefined") ? this.context.displayComponents[i].userRequired : "" },
                        {"filter_by_role": (typeof this.context.displayComponents[i].userAreaNewLines !== "undefined") ? this.context.displayComponents[i].userAreaNewLines : "" },
                        {"allow_null": (typeof this.context.displayComponents[i].userAllowNull !== "undefined") ? this.context.displayComponents[i].userAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i].userSelectMultipleValues : "" },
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
                    {"label": (typeof this.context.displayComponents[i].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i].dateTimePickerLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].dateTimePickerName !== "undefined") ? this.context.displayComponents[i].dateTimePickerName : "" },
                    {"type": "datetimepicker"},
                    {"instructions": (typeof this.context.displayComponents[i].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i].dateTimePickerInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i].dateTimePickerRequired : "" },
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
        }
      
       // console.log("Field Label", this.context.fieldLabelArray);
        // console.log("Field Name", this.context.fieldNameArray);
        // console.log("Field Type", this.context.fieldTypeArray);
         //console.log("Instructions", this.context.instructionsArray);
        //console.log("Required", this.context.requiredArray);
         //console.log("Default Value", this.context.defaultValueArray);
         //console.log("Placeholder Text", this.context.placeHolderTextArray);
         //console.log("Prepend", this.context.prependArray);
        // console.log("Append", this.context.appendArray);
         //console.log("Character Limit", this.context.characterLimitArray );
        //console.log("Conditional Logic", this.context.conditionalLogicArray);
        // console.log("Wrapper Attributes", this.context.wrapperAttributesArray);
         console.log("First Data", this.state.firstData);
         console.log("LOCation",this.locationObj);
         console.log("Toggle All", this.context.toggleAllField);
        var formData = new FormData();
        formData.set('action', 'saveFields');
        formData.set('field_group_name', this.context.addNewFieldGroupName);
        formData.set('ultimate_smack_fields', JSON.stringify(this.state.firstData));
        formData.set('ultimate_field_group', JSON.stringify(this.locationObj));
        formData.set('active', this.context.activeField);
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
            
            if(response.status === 200) {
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
                this.context.fieldGroupNameStatus = response.data.success;                
                this.context.setFieldGroupNameStatus(this.context.fieldGroupNameStatus);
                this.context.addNewFieldGroupName = response.data.field_group_name;
                this.context.setAddNewFieldGroupName(this.context.addNewFieldGroupName);                
            }
        }
        catch (e) {
            console.log(e)
        }            
    }

    render() {
        return(
            <>
                <div className="container">
                    <h1>Settings</h1>
                    <div className="border rounded">
                        <div className="row justify-content-sm-end">                    
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto"> <label><b>Active</b></label></div>
                                <div className="col-md-3 mx-auto my-auto">
                                    <label className="switch">
                                        <input 
                                            type="checkbox" 
                                            checked={this.checkActiveSettings()} 
                                            onClick={(event)=>{
                                                                if(event.target.checked){
                                                                    this.setState({active: "yes"}); 
                                                                    this.context.activeField = 1; 
                                                                    this.context.setActiveField(this.context.activeField);
                                                                } 
                                                                else {
                                                                    this.setState({active: "no"}); 
                                                                    this.context.activeField = 0; 
                                                                    this.context.setActiveField(this.context.activeField); 
                                                                }
                                                            }
                                                        }
                                        />
                                        <span className="slider" style={{textAlign: (this.state.active == "yes") ? "left" : "right"}}>{this.state.active}</span>
                                        
                                    </label>
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto"> <label><b>Style</b></label></div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <Select value={this.context.styleField} options={this.options} onChange={(value)=>{ this.context.styleField = value; this.context.setStyleField(this.context.styleField); }}> </Select>                                    
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Position</b></label></div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <Select value={this.context.positionField} options={this.options1} onChange={(value)=>{this.context.positionField = value; this.context.setPositionField(this.context.positionField);}}></Select>                                    
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Label placement</b></label></div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <Select value={this.context.labelPlacementField} options={this.options2} onChange={(value)=>{this.context.labelPlacementField = value; this.context.setLabelPlacementField(this.context.labelPlacementField);}}></Select>                                    
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto" style={{width: "5%"}}> <label><b>Instruction placement</b></label></div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <Select value={this.context.instructionPlacementField} options={this.options3} onChange={(value) => {this.context.instructionPlacementField = value; this.context.setInstructionPlacementField(this.context.instructionPlacementField);}}></Select>                                    
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto"> 
                                    <label><b>Order No.</b></label> 
                                        <p>
                                            <i>Field groups with a lower order will appear first</i>
                                        </p>
                                </div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <input className="form-control" type="number" id="orderno1" onChange={(event)=>{this.context.orderNumberField = event.target.value; this.context.setOrderNumberField(this.context.orderNumberField);}}></input>
                                </div>
                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto"> 
                                    <label><b>Description</b></label> 
                                        <p>
                                            <i>Shown in field group list</i>
                                        </p>
                                </div>
                                <div className="col-md-6 my-auto mx-auto">
                                    <input className="form-control" type="text" id="orderno" onChange={(event)=>{this.context.descriptionField = event.target.value; this.context.setDescriptionField(this.context.descriptionField);}}></input>
                                </div>

                            </div>
                            <div className="col-md-12 d-flex mt-3">
                                <div className="col-md-3 offset-md-1 my-auto"> 
                                    <label><b>Hide on screen</b></label> 
                                        <p>
                                            <i>Select items to hide them from the edit screen.</i>
                                        </p>
                                        <p>
                                            <i>If multiple field groups appear on an edit screen, the first field group's options will be used (the one with the lowest order number)</i>
                                        </p>
                                </div>
                                <div className="col-md-6 d-flex mx-auto">
                                    <div className="col-md-6 mt-1 mx-auto">
                                        <input type="checkbox" id="toggleall" name="toggleall" value="" onClick={(event)=>{this.context.toggleAllField = event.target.checked; this.context.setToggleAllField(this.context.toggleAllField); }} />
                                        <label for="vehicle1"> Toggle All</label><br></br>
                                        <input type="checkbox" id="permalink" name="permalink" value="" onClick={(event) =>{this.context.permalinkField = event.target.checked; this.context.setPermalinkField(this.context.permalinkField); }} />
                                        <label for="permalink"> Permalink</label><br></br>
                                        <input type="checkbox" id="contenteditor" name="contenteditor" value="" onClick={(event)=>{this.context.contentEditorField = event.target.checked; this.context.setContentEditorField(this.context.contentEditorField); }} />
                                        <label for="contenteditor"> Content Editor</label><br></br> 
                                        <input type="checkbox" id="excerp" name="excerp" value="" onClick={(event)=>{this.context.excerptField = event.target.checked; this.context.setExcerptField(this.context.excerptField);}} />
                                        <label for="excerp"> Excerpt</label><br></br>
                                        <input type="checkbox" id="discussion" name="discussion" value="" onClick={(event)=>{this.context.discussionField = event.target.checked; this.context.setDiscussionField(this.context.discussionField);}}/>
                                        <label for="discussion"> Discussion</label><br></br> 
                                        <input type="checkbox" id="comments" name="comments" value="" onClick={(event)=>{this.context.commentsField = event.target.checked; this.context.setCommentsField(this.context.commentsField);}} /> 
                                        <label for="comments"> Comments</label><br></br> 
                                        <input type="checkbox" id="revisions" name="revisions" value="" onClick={(event)=>{this.context.revisionsField = event.target.checked; this.context.setRevisionsField(this.context.revisionsField);}} /> 
                                        <label for="revisions"> Revisions</label><br></br>
                                        <input type="checkbox" id="slug" name="slug" value="" onClick={(event)=>{this.context.slugField = event.target.checked; this.context.setSlugField(this.context.slugField); }}/> 
                                        <label for="slug"> Slug</label><br></br> 
                                    </div>
                                    <div className="col-md-6 mt-1 mx-auto">
                                        <input type="checkbox" id="author" name="author" value="" onClick={(event) => {this.context.authorField = event.target.checked; this.context.setAuthorField(this.context.authorField);}} /> 
                                        <label for="author"> Author</label><br></br> 
                                        <input type="checkbox" id="format" name="format" value="" onClick={(event) => {this.context.formatField = event.target.checked; this.context.setFormatField(this.context.formatField); }} /> 
                                        <label for="format"> Format</label><br></br>
                                        <input type="checkbox" id="pageattributes" name="pageattributes" value="" onClick={(event) => {this.context.pageAttributesField = event.target.checked; this.context.setPageAttributesField(this.context.pageAttributesField);}} /> 
                                        <label for="format"> Page Attributes</label><br></br>
                                        <input type="checkbox" id="featuredimage" name="featturedimage" value="" onClick={(event) => {this.context.featuredImageField = event.target.checked; this.context.setFeaturedImageField(this.context.featuredImageField);}} /> 
                                        <label for="format"> Featured Image</label><br></br>
                                        <input type="checkbox" id="categories" name="categories" value="" onClick={(event) => {this.context.categoriesField = event.target.checked; this.context.setCategoriesField(this.context.categoriesField); }} /> 
                                        <label for="format"> Categories</label><br></br>
                                        <input type="checkbox" id="tags" name="tags" value="" onClick={(event) => {this.context.tagsField = event.target.checked; this.context.setTagsField(this.context.tagsField); }} /> 
                                        <label for="format"> Tags</label><br></br>
                                        <input type="checkbox" id="sendtrackbacks" name="sendtrackbacks" value="" onClick={(event) => {this.context.sendTrackbacksField = event.target.checked; this.context.setSendTrackbacksField(this.context.sendTrackbacksField);}} /> 
                                        <label for="format"> Send Trackbacks</label><br></br>
                                    </div>
                                </div>
                            </div>
                            <button type="button" class="smack-btn smack-btn-primary btn-sm float-right mr-3" onClick={(event)=>{ this.publish(); }}>{(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}</button> 
                        </div>
                        
                    </div>
                </div>
            </>
                            
        )
    }
}