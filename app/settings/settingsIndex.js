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
            subGroupData: [],
            subRepeaterData: [],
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

     assignSubGroupData(i) {  
        this.state.subGroupData = [];  
        if(this.context.displayComponents[i]["groupSubGroups"] !== undefined) {
            for(var j=0; j<this.context.displayComponents[i]["groupSubGroups"].length; j++) {
                this.state.subGroupData.push(0);
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "textfield") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textName: "" },
                        {"type": "textfield"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textPrepend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAppend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAppend : "" },
                        {"maxlength": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textCharacterLimit !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textCharacterLimit : ""},
                        // {"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textConditionalLogic : ""},
                        // {"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textWrapperAttributes : ""}
                    ] 
            
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "textarea") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaName: "" },
                        {"type": "textarea"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaPlaceholderText : "" },
                        {"character_limit": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaCharacterLimit : "" },
                        {"rows": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaRows !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaRows : "" },
                        {"textAreaNewLines": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaNewLines !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaNewLines : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].textAreaConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "number") {
                        var val = [
                            {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                            {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                            {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                            {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                            {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                            {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberLabel : "" },
                            {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberName: "" },
                            {"type": "number"},
                            {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberInstructions : "" },
                            {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberRequired : "" },
                            {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberDefaultValue : "" },
                            {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberPlaceholderText : "" },
                            {"prepend": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberPrepend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberPrepend : "" },
                            {"append": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberAppend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberAppend : "" },
                            {"minimum_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberMinimumValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberMinimumValue : "" },
                            {"maximum_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberMaximumValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberMaximumValue : "" },
                            {"step_size": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberStepSize !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberStepSize : "" },
                            // {"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].numberConditionalLogic : "" },
                            // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                        ]
                        var obj = {};
                        var createdID = this.makeid(5);
                        obj[createdID] = val;
                        this.state.subGroupData[j] = obj;        
                }            
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "range") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeName: "" },
                        {"type": "range" },
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeDefaultValue : "" },
                        {"minimum_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeMinimumValue : "" },
                        {"maximum_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeMaximumValue : "" },
                        {"step_size": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeStepSize !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeStepSize : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangePrepend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangePrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeAppend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeAppend : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].rangeConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj; 
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "email") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailName: "" },
                        {"type": "email"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailPrepend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailAppend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailAppend : "" },
                        {"condition_text": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_text !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_text : "" },
                        {"condition_field": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_field !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_field : "" },
                        {"condition_condition": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_condition !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailcondition_condition : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].emailConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "url") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlName: "" },
                        {"type": "url"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlPlaceholderText : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].urlConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].urlConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "password") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordName: "" },
                        {"type": "password"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordRequired : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordPlaceholderText !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordPrepend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordAppend !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordAppend : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].passwordConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].passwordConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "image") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["groupSubGroups"][j].imageLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageName: "" },
                        {"type": "image"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageReturnFormat : "" },
                        {"preview_size": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imagePreviewSize !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imagePreviewSize : ""},
                        {"library": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageLibrary !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageLibrary : "" },
                        //{"minimum": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageMinimum !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageMinimum : "" },
                        //{"maximum": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageMaximum !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageMaximum : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageFileType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageFileType : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].imageWrapperAttributes!== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].imageWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "gallery") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryName: "" },
                        {"type": "gallery"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryReturnFormat : "" },
                        {"preview_size": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryPreviewSize !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryPreviewSize : ""},
                        //{"library": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryLibrary !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryLibrary : "" },
                        //{"minimum": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryMinimum !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryMinimum : "" },
                        //{"maximum": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryMaximum !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryMaximum : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["groupSubGroups"][j].galleryFileType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].galleryFileType : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "file") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileLabel"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileName"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileName: "" },
                        {"type": "file"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileRequired"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileReturnFormat : "" },
                        {"library": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileLibrary : "" },
                        {"minimum": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileMinimumSize"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileMinimumSize : "" },
                        {"maximum": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileMaximumSize"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileMaximumSize : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileFileType"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileFileType : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].fileWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;        
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name ==="oEmbed") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].oEmbedLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].oEmbedLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].oEmbedName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].oEmbedName : "" },
                        {"type": "oEmbed"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].oembedInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].oembedInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].oEmbedRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].oEmbedRequired : "" },
                        {"embed_size": (typeof this.context.displayComponents[i]["groupSubGroups"][j].embedSize !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].embedSize : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].oembedConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].oembedConditionalLogic : "" },
                        //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "wysiwyg") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygName: "" },
                        {"type": "wysiwyg"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygDefaultValue : "" },
                        {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygShowMediaUploadButtons : "" },
                        // {"toolbar": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygToolbar : "" },
                        // {"tabs": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygTabs : "" },
                        //{"delay_intialization": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygDelayInitialization : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].wysiwygWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;        
                }
            
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "select") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectName : "" },
                        {"type": "select"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectRequired : "" },
                        //{"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectChoices : "" },
                        {"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectChoices.replace(/\n/g, "<br />") : "" },
                        //{"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectDefaultValue : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectAllowNull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectMultipleValues !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectMultipleValues : "" },
                        //{"stylish_ui": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectStylisedUI !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectStylisedUI : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].selectWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].selectWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "checkbox") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxName : "" },
                        {"type": "checkbox"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxRequired : "" },
                        {"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_custom": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxAllowCustom : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxDefaultValue : "" },
                        {"layout": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxLayout !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxLayout : "" },
                        {"toggle": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxToggle !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxToggle : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].checkboxWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "radiobutton") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonName : "" },
                        {"type": "radiobutton"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonRequired : "" },
                        {"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonAllownull : "" },
                        {"other": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonOther !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonOther : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonDefault : "" },
                        {"layout": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonLayout : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].radiobuttonWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "buttongroup") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupName : "" },
                        {"type": "buttongroup"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupRequired : "" },
                        //{"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupChoices : "" },
                        {"choices": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupAllowNull : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupDefaultValue : "" },
                        {"layout": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupLayout : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].buttonGroupWrapperAttributes : "" },            
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "truefalse") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseName : "" },
                        {"type": "truefalse"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseRequired : "" },
                        {"message": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseMessage !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseMessage : "" },
                        {"default": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseDefault !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseDefault : "" },
                        //{"stylised_ui": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseStylisedUi !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseStylisedUi : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].trueFalseWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].trueFalseWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "link") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkName : "" },
                        {"type": "link"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkRequired : "" },
                        {"return_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkReturnValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkReturnValue : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].linkWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].linkWrapperAttributes : "" },            
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "postobject") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectName : "" },
                        {"type": "postobject"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectFilterByTaxonomy : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].postObjectAreaWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "pagelink") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkName : "" },
                        {"type": "pagelink"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkFilterByPostType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkFilterByTaxonomy : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkAllowNull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkAllowNull : "" },
                        //{"allow_archives_urls": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkAllowArchives !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkAllowArchives : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkSelectMultipleValues : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].pageLinkareaWrapperAttributes : "" },          
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "relationship") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipName : "" },
                        {"type": "relationship"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilterByPostType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilterByTaxonomy : "" },
                        //{"filters": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilters !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipFilters : "" },
                        //{"elements": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipElements !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipElements : "" },
                        {"minimum_posts":(typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipMinimumPosts !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipMinimumPosts : "" },
                        {"maximum_posts": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipMaximumPosts !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipMaximumPosts : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipConditionalLogic : "" },
                        //{"wrapper":(typeof this.context.displayComponents[i]["groupSubGroups"][j].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].relationshipAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "taxonomy") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyName : "" },
                        {"type":"taxonomy" },
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyRequired : "" },
                        {"taxonomy":(typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyTaxonomy : "" },
                        {"appearance":(typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyAppearance : "" },
                        {"create_terms": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyCreateTerms : "" },
                        //{"save_terms": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomySaveTerms !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomySaveTerms : "" },
                        //{"load_terms": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyLoadTerms !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyLoadTerms : "" },
                        {"return_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyObject !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyObject : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].taxonomyAreaWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "user") {
                        var val = [
                            {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                            {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                            {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                            {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                            {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                            {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userLabel : "" },
                            {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userName : "" },
                            {"type": "user"},
                            {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userInstructions : "" },
                            {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userRequired : "" },
                            {"filter_by_role": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userAreaNewLines !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userAreaNewLines : "" },
                            {"allow_null": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userAllowNull !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userAllowNull : "" },
                            {"select_multiple_values": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userSelectMultipleValues : "" },
                            {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userRadioButtonReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userRadioButtonReturnFormat : "" },
                            //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userAreaConditionalLogic : "" },
                            //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].userAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].userAreaWrapperAttributes : "" },             
                        ]
                        var obj = {};
                        var createdID = this.makeid(5);
                        obj[createdID] = val;
                        this.state.subGroupData[j] = obj;
                    }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "googlemap") { 
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapName : "" },
                        {"type": "googlemap"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapRequired : "" },
                        {"center": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapCenter !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapCenter : "" },
                        {"zoom": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapZoom !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapZoom : "" },
                        {"height": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapHeight !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapHeight : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].googleMapWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].googleMapWrapperAttiributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "datepicker") { 
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerName : "" },
                        {"type": "datepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerRequired : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerDateMonthYearDisplayFormat : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerDateMonthYearReturnFormat : "" },
                        //{"week_starts_on": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerWeekStartsOn : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].datePickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].datePickerWrapperAttributes : "" },              
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "datetimepicker") {     
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerName : "" },
                        {"type": "datetimepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerRequired : "" },
                        {"display_type": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDisplayType !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDisplayType : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDateMonthYearDisplayFormat : "" },
                        {"return_format":(typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerDateMonthYearReturnFormat : "" },
                        //{"week_starts_on": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerWeekStartsOn : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].dateTimePickerWrapperAttiributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }  
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "timepicker") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerName : "" },
                        {"type": "timepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerRequired : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerHourMinuteDisplayFormat : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerHourMinuteReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].timePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].timePickerWrapperAttiributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "colorpicker") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerName : "" },
                        {"type": "colorpicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerDefaultValue !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerDefaultValue : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerConditional !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerConditional : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].colorPickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].colorPickerWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "message") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageLabel : "" },
                        // {"name" :(typeof this.context.displayComponents[i]["groupSubGroups"][j].messageName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageName : "" },
                        {"type": "message"},
                    // {"required" :(typeof this.context.displayComponents[i]["groupSubGroups"][j].messageRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageRequired : "" },
                        {"message": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageArea !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageArea.replace(/\n/g, "<br />") : "" },
                        {"new_lines": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageNewLines !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageNewLines : "" },
                        {"escape_html": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageAreaEscapeHtml !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageAreaEscapeHtml : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["groupSubGroups"][j].messageAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].messageAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "accordion") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionName : "" },
                        {"type": "accordion"},
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionRequired : ""},
                        {"instructions": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionInstructions !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionInstructions : "" },
                        {"open": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionOpen !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionOpen : "" },
                        {"multi_expand": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionMultiExpand !=="undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionMultiExpand : ""},
                        {"endpoint": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionEndPoint !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].accordionEndPoint : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].accordionConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabConditionalLogic : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
                
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "tab") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].tabLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["groupSubGroups"][j].tabName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabName : "" },
                        {"type": "tab"},
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].tabRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabRequired : ""},
                        {"placement": (typeof this.context.displayComponents[i]["groupSubGroups"][j].tabPlacement !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabPlacement : "" },
                        {"endpoint": (typeof this.context.displayComponents[i]["groupSubGroups"][j].tabEndPoint !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabEndPoint : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["groupSubGroups"][j].tabConditionalLogic !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].tabConditionalLogic : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
            
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "group") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].groupLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].groupLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["groupSubGroups"][j].groupName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].groupName : "" },
                        {"type": "group"},
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].groupRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].groupRequired : ""},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
            
                if(this.context.displayComponents[i]["groupSubGroups"][j].field_name === "repeater") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["groupSubGroups"][j].ID !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_index !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i]["groupSubGroups"][j].flagclone !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["groupSubGroups"][j].field_name !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["groupSubGroups"][j].repeaterLabel !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].repeaterLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["groupSubGroups"][j].repeaterName !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].repeaterName : "" },
                        {"type": "repeater"},
                        {"required":(typeof this.context.displayComponents[i]["groupSubGroups"][j].repeaterRequired !== "undefined") ? this.context.displayComponents[i]["groupSubGroups"][j].repeaterRequired : ""},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subGroupData[j] = obj;
                }
            }
        }              
        return this.state.subGroupData;
    }

    assignSubRepeaterData(i) {
        this.state.subRepeaterData = [];  
        if(this.context.displayComponents[i]["repeaterSubFields"] !== undefined) {
            for(var j=0; j<this.context.displayComponents[i]["repeaterSubFields"].length; j++) {
                this.state.subRepeaterData.push(0);
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "textfield") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textName: "" },
                        {"type": "textfield"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textPrepend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAppend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAppend : "" },
                        {"maxlength": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textCharacterLimit !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textCharacterLimit : ""},
                        // {"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textConditionalLogic : ""},
                        // {"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textWrapperAttributes : ""}
                    ] 
            
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "textarea") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaName: "" },
                        {"type": "textarea"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaPlaceholderText : "" },
                        {"character_limit": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaCharacterLimit !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaCharacterLimit : "" },
                        {"rows": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaRows !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaRows : "" },
                        {"textAreaNewLines": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaNewLines !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaNewLines : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].textAreaConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "number") {
                        var val = [
                            {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                            {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                            {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                            {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberLabel : "" },
                            {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberName: "" },
                            {"type": "number"},
                            {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberInstructions : "" },
                            {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberRequired : "" },
                            {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberDefaultValue : "" },
                            {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberPlaceholderText : "" },
                            {"prepend": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberPrepend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberPrepend : "" },
                            {"append": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberAppend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberAppend : "" },
                            {"minimum_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberMinimumValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberMinimumValue : "" },
                            {"maximum_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberMaximumValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberMaximumValue : "" },
                            {"step_size": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberStepSize !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberStepSize : "" },
                            // {"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].numberConditionalLogic : "" },
                            // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                        ]
                        var obj = {};
                        var createdID = this.makeid(5);
                        obj[createdID] = val;
                        this.state.subRepeaterData[j] = obj;        
                }            
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "range") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeName: "" },
                        {"type": "range" },
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeDefaultValue : "" },
                        {"minimum_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeMinimumValue : "" },
                        {"maximum_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeMaximumValue : "" },
                        {"step_size": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeStepSize !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeStepSize : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangePrepend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangePrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeAppend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeAppend : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].rangeConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj; 
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "email") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailName: "" },
                        {"type": "email"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailPrepend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailAppend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailAppend : "" },
                        {"condition_text": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_text !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_text: "" },
                        {"condition_field": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_field !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_field : "" },
                        {"condition_condition": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_condition !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailcondition_condition : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].emailConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "url") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlName: "" },
                        {"type": "url"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlDefaultValue : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlPlaceholderText : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].urlConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].urlConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesUrlArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "password") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordName: "" },
                        {"type": "password"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordRequired : "" },
                        {"placeholder": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordPlaceholderText !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordPlaceholderText : "" },
                        {"prepend": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordPrepend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordPrepend : "" },
                        {"append": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordAppend !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordAppend : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].passwordConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].passwordConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesPasswordArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "image") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageName: "" },
                        {"type": "image"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageReturnFormat : "" },
                        {"preview_size": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imagePreviewSize !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imagePreviewSize : ""},
                        {"library": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageLibrary !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageLibrary : "" },
                        //{"minimum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageMinimum !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageMinimum : "" },
                        //{"maximum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageMaximum !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageMaximum : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageFileType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageFileType : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].imageWrapperAttributes!== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].imageWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "gallery") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryName: "" },
                        {"type": "gallery"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryReturnFormat : "" },
                        {"preview_size": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryPreviewSize !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryPreviewSize : ""},
                        //{"library": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryLibrary !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryLibrary : "" },
                        //{"minimum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryMinimum !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryMinimum : "" },
                        //{"maximum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryMaximum !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryMaximum : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].galleryFileType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].galleryFileType : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "file") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileLabel"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileName"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileName: "" },
                        {"type": "file"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileRequired"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileRequired : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileReturnFormat : "" },
                        {"library": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileLibrary : "" },
                        {"minimum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileMinimumSize"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileMinimumSize : "" },
                        {"maximum": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileMaximumSize"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileMaximumSize : "" },
                        {"allowed_file_types": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileFileType"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileFileType : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].fileWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;        
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name ==="oEmbed") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedName : "" },
                        {"type": "oEmbed"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].oembedInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].oembedInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].oEmbedRequired : "" },
                        {"embed_size": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].embedSize !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].embedSize : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].oembedConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].oembedConditionalLogic : "" },
                        //{"wrapper": this.context.wrapperAttributesOembedArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "wysiwyg") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label":(typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygLabel"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygName"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygName: "" },
                        {"type": "wysiwyg"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygInstructions"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygRequired"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygDefaultValue"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygDefaultValue : "" },
                        {"show_media_upload_buttons": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygShowMediaUploadButtons"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygShowMediaUploadButtons : "" },
                        // {"toolbar": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygToolbar"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygToolbar : "" },
                        // {"tabs": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygTabs"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygTabs : "" },
                        //{"delay_intialization": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygDelayInitialization"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygDelayInitialization : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygConditionalLogic"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j]["wysiwygWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].wysiwygWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;        
                }
            
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "select") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectName : "" },
                        {"type": "select"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectRequired : "" },
                        //{"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectChoices : "" },
                        {"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectChoices.replace(/\n/g, "<br />") : "" },
                        //{"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectDefaultValue : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectDefaultValue.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectAllowNull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectMultipleValues !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectMultipleValues : "" },
                        //{"stylish_ui": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectStylisedUI !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectStylisedUI : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].selectWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].selectWrapperAttributes : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
            
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "checkbox") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxName : "" },
                        {"type": "checkbox"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxRequired : "" },
                        {"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_custom": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxAllowCustom : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxDefaultValue : "" },
                        {"layout": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxLayout !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxLayout : "" },
                        {"toggle": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxToggle !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxToggle : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].checkboxWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "radiobutton") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonName : "" },
                        {"type": "radiobutton"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonRequired : "" },
                        {"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonAllownull : "" },
                        {"other": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonOther !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonOther : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonDefault : "" },
                        {"layout": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonLayout : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].radiobuttonWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "buttongroup") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupName : "" },
                        {"type": "buttongroup"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupRequired : "" },
                        //{"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupChoices : "" },
                        {"choices": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupChoices !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupChoices.replace(/\n/g, "<br />") : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupAllowNull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupAllowNull : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupDefaultValue : "" },
                        {"layout": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupLayout !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupLayout : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].buttonGroupWrapperAttributes : "" },            
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "truefalse") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseName : "" },
                        {"type": "truefalse"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseRequired : "" },
                        {"message": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseMessage !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseMessage : "" },
                        {"default": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseDefault !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseDefault : "" },
                        //{"stylised_ui": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseStylisedUi !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseStylisedUi : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].trueFalseWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "link") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkName : "" },
                        {"type": "link"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkRequired : "" },
                        {"return_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkReturnValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkReturnValue : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].linkWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].linkWrapperAttributes : "" },            
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "postobject") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectName : "" },
                        {"type": "postobject"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectFilterByPostType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectFilterByTaxonomy : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectAllowNull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].postObjectAreaWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "pagelink") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkName : "" },
                        {"type": "pagelink"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkFilterByPostType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkFilterByTaxonomy : "" },
                        {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkAllowNull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkAllowNull : "" },
                        //{"allow_archives_urls": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkAllowArchives !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkAllowArchives : "" },
                        {"select_multiple_values": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkSelectMultipleValues : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkareaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].pageLinkareaWrapperAttributes : "" },          
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "relationship") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipName : "" },
                        {"type": "relationship"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipRequired : "" },
                        {"filter_by_post_type":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilterByPostType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilterByPostType : "" },
                        {"filter_by_taxonomy":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilterByTaxonomy !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilterByTaxonomy : "" },
                        //{"filters": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilters !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipFilters : "" },
                        //{"elements": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipElements !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipElements : "" },
                        {"minimum_posts":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipMinimumPosts !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipMinimumPosts : "" },
                        {"maximum_posts": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipMaximumPosts !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipMaximumPosts : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipConditionalLogic : "" },
                        //{"wrapper":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].relationshipAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].relationshipAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "taxonomy") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyName : "" },
                        {"type":"taxonomy" },
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyRequired : "" },
                        {"taxonomy":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyTaxonomy : "" },
                        {"appearance":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyAppearance : "" },
                        {"create_terms": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyCreateTerms : "" },
                        //{"save_terms": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomySaveTerms !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomySaveTerms : "" },
                        //{"load_terms": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyLoadTerms !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyLoadTerms : "" },
                        {"return_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyObject !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyObject : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].taxonomyAreaWrapperAttributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "user") {
                        var val = [
                            {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                            {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                            {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                            {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userLabel : "" },
                            {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userName : "" },
                            {"type": "user"},
                            {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userInstructions : "" },
                            {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userRequired : "" },
                            {"filter_by_role": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userAreaNewLines !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userAreaNewLines : "" },
                            {"allow_null": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userAllowNull !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userAllowNull : "" },
                            {"select_multiple_values": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userSelectMultipleValues !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userSelectMultipleValues : "" },
                            {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userRadioButtonReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userRadioButtonReturnFormat : "" },
                            //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userAreaConditionalLogic : "" },
                            //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].userAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].userAreaWrapperAttributes : "" },             
                        ]
                        var obj = {};
                        var createdID = this.makeid(5);
                        obj[createdID] = val;
                        this.state.subRepeaterData[j] = obj;
                    }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "googlemap") { 
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapName : "" },
                        {"type": "googlemap"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapRequired : "" },
                        {"center": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapCenter !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapCenter : "" },
                        {"zoom": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapZoom !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapZoom : "" },
                        {"height": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapHeight !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapHeight : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].googleMapWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].googleMapWrapperAttiributes : "" },           
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "datepicker") { 
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerName : "" },
                        {"type": "datepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerRequired : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerDateMonthYearDisplayFormat : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerDateMonthYearReturnFormat : "" },
                        //{"week_starts_on": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerWeekStartsOn : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].datePickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].datePickerWrapperAttributes : "" },              
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "datetimepicker") {     
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerName : "" },
                        {"type": "datetimepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerInstructions : "" },
                        {"required": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerRequired : "" },
                        {"display_type": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDisplayType !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDisplayType : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDateMonthYearDisplayFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDateMonthYearDisplayFormat : "" },
                        {"return_format":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDateMonthYearReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerDateMonthYearReturnFormat : "" },
                        //{"week_starts_on": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerWeekStartsOn !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerWeekStartsOn : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].dateTimePickerWrapperAttiributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }  
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "timepicker") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerName : "" },
                        {"type": "timepicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerRequired : "" },
                        {"display_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerHourMinuteDisplayFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerHourMinuteDisplayFormat : "" },
                        {"return_format": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerHourMinuteReturnFormat !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerHourMinuteReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].timePickerWrapperAttiributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].timePickerWrapperAttiributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "colorpicker") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerLabel : "" },
                        {"name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerName : "" },
                        {"type": "colorpicker"},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerInstructions : "" },
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerRequired : "" },
                        {"default_value": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerDefaultValue !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerDefaultValue : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerConditional !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerConditional : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].colorPickerWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "message") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageLabel : "" },
                        // {"name" :(typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageName : "" },
                        {"type": "message"},
                    // {"required" :(typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageRequired : "" },
                        {"message": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageArea !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageArea.replace(/\n/g, "<br />") : "" },
                        {"new_lines": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageNewLines !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageNewLines : "" },
                        {"escape_html": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaEscapeHtml !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaEscapeHtml : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaWrapperAttributes !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].messageAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "accordion") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionName : "" },
                        {"type": "accordion"},
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionRequired : ""},
                        {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionInstructions : "" },
                        {"open": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionOpen !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionOpen : "" },
                        {"multi_expand": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionMultiExpand !=="undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionMultiExpand : ""},
                        {"endpoint": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionEndPoint !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionEndPoint : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabConditionalLogic : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
                
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "tab") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabName : "" },
                        {"type": "tab"},
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabRequired : ""},
                        {"placement": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabPlacement !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabPlacement : "" },
                        {"endpoint": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabEndPoint !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabEndPoint : "" },
                        //{"conditional_logic": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].tabConditionalLogic !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].tabConditionalLogic : "" },
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
            
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "group") {           
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].groupLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].groupLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].groupName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].groupName : "" },
                        {"type": "group"},
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].groupRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].groupRequired : ""},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
            
                if(this.context.displayComponents[i]["repeaterSubFields"][j].field_name === "repeater") {
                    var val = [
                        {"ID":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].ID !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_index !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_index : "" },
                        {"field_name": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].field_name !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].field_name : "" },
                        {"label": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].repeaterLabel !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].repeaterLabel : "" },
                        {"name":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].repeaterName !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].repeaterName : "" },
                        {"type": "repeater"},
                        {"required":(typeof this.context.displayComponents[i]["repeaterSubFields"][j].repeaterRequired !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].repeaterRequired : ""},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.subRepeaterData[j] = obj;
                }
            }
        }              
        return this.state.subRepeaterData;
    }
    
     
    async publish() {
        this.setState({ loading : true });
        var ref = window.location.href;        
        
       // var page = this.parseQueryString("?", ref);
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
        var val=[];
        val.push(this.groupObj);
        this.locationObj[this.locationKey] = val;

        // for(var i=0; i<this.context.displayComponents.length; i++) {            
        //     if(this.context.displayComponents[i].field_name === "group") {
        //         if(this.context.displayComponents[i]["groupSubGroups"] !== undefined) {
                    
        this.state.firstData = [];
        for(var i=0; i<this.context.displayRepeaterComponents.length; i++) {            
            if(this.context.displayRepeaterComponents[i].field_name === "textfield") {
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
        
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-textfieldsss",this.state.firstData);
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
                    {"textAreaNewLines": (typeof this.context.displayRepeaterComponents[i].textAreaNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-textaresss",this.state.firstData);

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
                        {"minimum_value": (typeof this.context.displayRepeaterComponents[i].numberMinimumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMinimumValue : "" },
                        {"maximum_value": (typeof this.context.displayRepeaterComponents[i].numberMaximumValue !== "undefined") ? this.context.displayRepeaterComponents[i].numberMaximumValue : "" },
                        {"step_size": (typeof this.context.displayRepeaterComponents[i].numberStepSize !== "undefined") ? this.context.displayRepeaterComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayRepeaterComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;   
                console.log("obj-password_number",this.state.firstData);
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
                console.log("obj-password_range",this.state.firstData);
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
                    {"condition_text": (typeof this.context.displayRepeaterComponents[i].emailcondition_text !== "undefined") ? this.context.displayRepeaterComponents[i].emailcondition_text : "" },
                    {"condition_field": (typeof this.context.displayRepeaterComponents[i].emailcondition_field !== "undefined") ? this.context.displayRepeaterComponents[i].emailcondition_field : "" },
                    {"condition_condition": (typeof this.context.displayRepeaterComponents[i].emailcondition_condition !== "undefined") ? this.context.displayRepeaterComponents[i].emailcondition_condition : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-password_emails",this.state.firstData);

        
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
                console.log("obj-urlss",this.state.firstData);

        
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
                console.log("obj-passwordss",this.state.firstData);

        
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
                console.log("obj-image",this.state.firstData);
        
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
                console.log("obj-gallery",this.state.firstData);
        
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
                console.log("obj-file",this.state.firstData);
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
                console.log("obj-OEmbed",this.state.firstData);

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
                console.log("obj-wysuwyg",this.state.firstData);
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
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].selectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].selectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].selectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].selectMultipleValues : "" },
                    //{"stylish_ui": (typeof this.context.displayRepeaterComponents[i].selectStylisedUI !== "undefined") ? this.context.displayRepeaterComponents[i].selectStylisedUI : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].selectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].selectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].selectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].selectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].selectWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].selectWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-select",this.state.firstData);
        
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
                    {"choices": (typeof this.context.displayRepeaterComponents[i].checkboxChoices !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_custom": (typeof this.context.displayRepeaterComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].checkboxLayout !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxLayout : "" },
                    {"toggle": (typeof this.context.displayRepeaterComponents[i].checkboxToggle !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxToggle : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-checkbox",this.state.firstData);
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
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonAllownull : "" },
                    {"other": (typeof this.context.displayRepeaterComponents[i].radiobuttonOther !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonLayout : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-radiobutton",this.state.firstData);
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
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].buttonGroupAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupAllowNull : "" },
                    {"default_value": (typeof this.context.displayRepeaterComponents[i].buttonGroupDefaultValue !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupDefaultValue : "" },
                    {"layout": (typeof this.context.displayRepeaterComponents[i].buttonGroupLayout !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupLayout : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].buttonGroupReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].buttonGroupWrapperAttributes : "" },            
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-buttongroup",this.state.firstData);
            }
            if(this.context.displayRepeaterComponents[i].field_name === "truefalse") {
                var val = [
                    {"ID": (typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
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
                console.log("obj-trueorfalse",this.state.firstData);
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
                console.log("obj-link",this.state.firstData);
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
                    {"allow_null": (typeof this.context.displayRepeaterComponents[i].postObjectAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAllowNull : "" },
                    {"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectSelectMultipleValues : "" },
                    {"return_format": (typeof this.context.displayRepeaterComponents[i].postObjectReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].postObjectConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].postObjectAreaWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-postobject",this.state.firstData);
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
                console.log("obj-pagelink",this.state.firstData);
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
                console.log("obj-relationship",this.state.firstData);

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
                    {"appearance":(typeof this.context.displayRepeaterComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyAppearance : "" },
                    {"create_terms": (typeof this.context.displayRepeaterComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayRepeaterComponents[i].taxonomyCreateTerms : "" },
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
                console.log("obj-taxonomy",this.state.firstData);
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
                        {"allow_null": (typeof this.context.displayRepeaterComponents[i].userAllowNull !== "undefined") ? this.context.displayRepeaterComponents[i].userAllowNull : "" },
                        {"select_multiple_values": (typeof this.context.displayRepeaterComponents[i].userSelectMultipleValues !== "undefined") ? this.context.displayRepeaterComponents[i].userSelectMultipleValues : "" },
                        {"return_format": (typeof this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat !== "undefined") ? this.context.displayRepeaterComponents[i].userRadioButtonReturnFormat : "" },
                        //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].userAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaConditionalLogic : "" },
                        //{"wrapper": (typeof this.context.displayRepeaterComponents[i].userAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].userAreaWrapperAttributes : "" },             
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.repeaterData[i] = obj;
                console.log("obj-user",this.state.firstData);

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
                console.log("obj-googlemap",this.state.firstData);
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
                console.log("obj-datepicker",this.state.firstData);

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
                console.log("obj-datetimepicker",this.state.firstData);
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
                console.log("obj-timepicker",this.state.firstData);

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
                console.log("obj-colorpicker",this.state.firstData);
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
                    {"message": (typeof this.context.displayRepeaterComponents[i].messageArea !== "undefined") ? this.context.displayRepeaterComponents[i].messageArea.replace(/\n/g, "<br />") : "" },
                    {"new_lines": (typeof this.context.displayRepeaterComponents[i].messageNewLines !== "undefined") ? this.context.displayRepeaterComponents[i].messageNewLines : "" },
                    {"escape_html": (typeof this.context.displayRepeaterComponents[i].messageAreaEscapeHtml !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaEscapeHtml : "" },
                    //{"conditional_logic": (typeof this.context.displayRepeaterComponents[i].messageAreaConditionalLogic !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes !== "undefined") ? this.context.displayRepeaterComponents[i].messageAreaWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-message",this.state.firstData);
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
                console.log("obj-according",this.state.firstData);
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
                console.log("obj-tab",this.state.firstData);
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
                console.log("obj-group",this.state.firstData);

            }
        
            if(this.context.displayRepeaterComponents[i].field_name === "repeater") {
                var val = [
                    {"ID":(typeof this.context.displayRepeaterComponents[i].ID !== "undefined") ? this.context.displayRepeaterComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayRepeaterComponents[i].field_index !== "undefined") ? this.context.displayRepeaterComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayRepeaterComponents[i].field_name !== "undefined") ? this.context.displayRepeaterComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayRepeaterComponents[i].repeaterLabel !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterLabel : "" },
                    {"name":(typeof this.context.displayRepeaterComponents[i].repeaterName !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterName : "" },
                    // {"instructions": (typeof this.context.displayComponents[i]["repeaterSubFields"][j].accordionInstructions !== "undefined") ? this.context.displayComponents[i]["repeaterSubFields"][j].accordionInstructions : "" },
                    {"type": "repeater"},
                    {"required":(typeof this.context.displayRepeaterComponents[i].repeaterRequired !== "undefined") ? this.context.displayRepeaterComponents[i].repeaterRequired : ""},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.repeaterData[i] = obj;
                console.log("obj-repeater",this.state.firstData);

            }
        }
        for(var i=0; i<this.context.displayComponents.length; i++) {   
            if(this.context.displayComponents[i].field_name === "textfield") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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

                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
                console.log("obj-textfields",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "textarea") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"textAreaNewLines": (typeof this.context.displayComponents[i].textAreaNewLines !== "undefined") ? this.context.displayComponents[i].textAreaNewLines : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].textAreaConditionalLogic !== "undefined") ? this.context.displayComponents[i].textAreaConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesTextAreaArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
                console.log("obj-textarea",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "number") {
                    var val = [
                        {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                        {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                        {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                        {"minimum_value": (typeof this.context.displayComponents[i].numberMinimumValue !== "undefined") ? this.context.displayComponents[i].numberMinimumValue : "" },
                        {"maximum_value": (typeof this.context.displayComponents[i].numberMaximumValue !== "undefined") ? this.context.displayComponents[i].numberMaximumValue : "" },
                        {"step_size": (typeof this.context.displayComponents[i].numberStepSize !== "undefined") ? this.context.displayComponents[i].numberStepSize : "" },
                        // {"conditional_logic": (typeof this.context.displayComponents[i].numberConditionalLogic !== "undefined") ? this.context.displayComponents[i].numberConditionalLogic : "" },
                        // {"wrapper": this.context.wrapperAttributesNumberArray[i]},
                    ]
                    var obj = {};
                    var createdID = this.makeid(5);
                    obj[createdID] = val;
                    this.state.firstData[i] = obj;   
                console.log("obj-number",this.state.firstData);

            }            
            if(this.context.displayComponents[i].field_name === "range") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].rangeLabel !== "undefined") ? this.context.displayComponents[i].rangeLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].rangeName !== "undefined") ? this.context.displayComponents[i].rangeName: "" },
                    {"type": "range" },
                    {"instructions": (typeof this.context.displayComponents[i].rangeInstructions !== "undefined") ? this.context.displayComponents[i].rangeInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].rangeRequired !== "undefined") ? this.context.displayComponents[i].numberRequired : "" },
                    {"default_value": (typeof this.context.displayComponents[i].rangeDefaultValue !== "undefined") ? this.context.displayComponents[i].rangeDefaultValue : "" },
                    {"minimum_value": (typeof this.context.displayComponents[i].rangeMinimumValue !== "undefined") ? this.context.displayComponents[i].rangeMinimumValue : "" },
                    {"maximum_value": (typeof this.context.displayComponents[i].rangeMaximumValue !== "undefined") ? this.context.displayComponents[i].rangeMaximumValue : "" },
                    {"step_size": (typeof this.context.displayComponents[i].rangeStepSize !== "undefined") ? this.context.displayComponents[i].rangeStepSize : "" },
                    {"prepend": (typeof this.context.displayComponents[i].rangePrepend !== "undefined") ? this.context.displayComponents[i].rangePrepend : "" },
                    {"append": (typeof this.context.displayComponents[i].rangeAppend !== "undefined") ? this.context.displayComponents[i].rangeAppend : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].rangeConditionalLogic !== "undefined") ? this.context.displayComponents[i].rangeConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesRangeArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;   
                console.log("obj-range",this.state.firstData);
            }
            if(this.context.displayComponents[i].field_name === "email") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"condition_text": (typeof this.context.displayComponents[i].emailcondition_text !== "undefined") ? this.context.displayComponents[i].emailcondition_text : "" },
                    {"condition_field": (typeof this.context.displayComponents[i].emailcondition_field !== "undefined") ? this.context.displayComponents[i].emailcondition_field : "" },
                    {"condition_condition": (typeof this.context.displayComponents[i].emailcondition_condition !== "undefined") ? this.context.displayComponents[i].emailcondition_condition : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].emailConditionalLogic !== "undefined") ? this.context.displayComponents[i].emailConditionalLogic : "" },
                    // {"wrapper": this.context.wrapperAttributesEmailArray[i]},
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
                console.log("obj-email",this.state.firstData);


            }
            if(this.context.displayComponents[i].field_name === "url") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-url",this.state.firstData);


            }
            if(this.context.displayComponents[i].field_name === "password") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-password",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "image") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i].imageLabel !== "undefined") ? this.context.displayComponents[i].imageLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].imageName !== "undefined") ? this.context.displayComponents[i].imageName: "" },
                    {"type": "image"},
                    {"instructions": (typeof this.context.displayComponents[i].imageInstructions !== "undefined") ? this.context.displayComponents[i].imageInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].imageRequired !== "undefined") ? this.context.displayComponents[i].imageRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i].imageReturnFormat !== "undefined") ? this.context.displayComponents[i].imageReturnFormat : "" },
                    {"preview_size": (typeof this.context.displayComponents[i].imagePreviewSize !== "undefined") ? this.context.displayComponents[i].imagePreviewSize : ""},
                    {"library": (typeof this.context.displayComponents[i].imageLibrary !== "undefined") ? this.context.displayComponents[i].imageLibrary : "" },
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
                console.log("obj-image",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "gallery") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-gallery",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "file") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label":(typeof this.context.displayComponents[i]["fileLabel"] !== "undefined") ? this.context.displayComponents[i].fileLabel : "" },
                    {"name": (typeof this.context.displayComponents[i]["fileName"] !== "undefined") ? this.context.displayComponents[i].fileName: "" },
                    {"type": "file"},
                    {"instructions": (typeof this.context.displayComponents[i]["fileInstructions"] !== "undefined") ? this.context.displayComponents[i].fileInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i]["fileRequired"] !== "undefined") ? this.context.displayComponents[i].fileRequired : "" },
                    {"return_format": (typeof this.context.displayComponents[i]["fileReturnFormat"] !== "undefined") ? this.context.displayComponents[i].fileReturnFormat : "" },
                    {"library": (typeof this.context.displayComponents[i]["fileLibrary"] !== "undefined") ? this.context.displayComponents[i].fileLibrary : "" },
                    {"minimum": (typeof this.context.displayComponents[i]["fileMinimumSize"] !== "undefined") ? this.context.displayComponents[i].fileMinimumSize : "" },
                    {"maximum": (typeof this.context.displayComponents[i]["fileMaximumSize"] !== "undefined") ? this.context.displayComponents[i].fileMaximumSize : "" },
                    {"allowed_file_types": (typeof this.context.displayComponents[i]["fileFileType"] !== "undefined") ? this.context.displayComponents[i].fileFileType : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i]["fileConditionalLogic"] !== "undefined") ? this.context.displayComponents[i].fileConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i]["fileWrapperAttributes"] !== "undefined") ? this.context.displayComponents[i].fileWrapperAttributes : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;  
                console.log("obj-file",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name ==="oEmbed") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-oEmbed",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "wysiwyg") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-wysiwyg",this.state.firstData);

            }
        
            if(this.context.displayComponents[i].field_name === "select") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                console.log("obj-select",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "checkbox") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"label": (typeof this.context.displayComponents[i].checkboxLabel !== "undefined") ? this.context.displayComponents[i].checkboxLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].checkboxName !== "undefined") ? this.context.displayComponents[i].checkboxName : "" },
                    {"type": "checkbox"},
                    {"instructions": (typeof this.context.displayComponents[i].checkboxInstructions !== "undefined") ? this.context.displayComponents[i].checkboxInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].checkboxRequired !== "undefined") ? this.context.displayComponents[i].checkboxRequired : "" },
                    {"choices": (typeof this.context.displayComponents[i].checkboxChoices !== "undefined") ? this.context.displayComponents[i].checkboxChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_custom": (typeof this.context.displayComponents[i].checkboxAllowCustom !== "undefined") ? this.context.displayComponents[i].checkboxAllowCustom : "" },
                    {"default_value": (typeof this.context.displayComponents[i].checkboxDefaultValue !== "undefined") ? this.context.displayComponents[i].checkboxDefaultValue : "" },
                    {"layout": (typeof this.context.displayComponents[i].checkboxLayout !== "undefined") ? this.context.displayComponents[i].checkboxLayout : "" },
                    {"toggle": (typeof this.context.displayComponents[i].checkboxToggle !== "undefined") ? this.context.displayComponents[i].checkboxToggle : "" },
                    {"return_format": (typeof this.context.displayComponents[i].checkboxReturnFormat !== "undefined") ? this.context.displayComponents[i].checkboxReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].checkboxConditionalLogic !== "undefined") ? this.context.displayComponents[i].checkboxConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].checkboxWrapperAttributes !== "undefined") ? this.context.displayComponents[i].checkboxWrapperAttributes : "" },           
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
                console.log("obj-checkbox",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "radiobutton") {
                var val = [
                    {"ID": (typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"label": (typeof this.context.displayComponents[i].radiobuttonLabel !== "undefined") ? this.context.displayComponents[i].radiobuttonLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].radiobuttonName !== "undefined") ? this.context.displayComponents[i].radiobuttonName : "" },
                    {"type": "radiobutton"},
                    {"instructions": (typeof this.context.displayComponents[i].radiobuttonInstructions !== "undefined") ? this.context.displayComponents[i].radiobuttonInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].radiobuttonRequired !== "undefined") ? this.context.displayComponents[i].radiobuttonRequired : "" },
                    {"choices": (typeof this.context.displayComponents[i].radiobuttonChoices !== "undefined") ? this.context.displayComponents[i].radiobuttonChoices.replace(/\n/g, "<br />") : "" },
                    {"allow_null": (typeof this.context.displayComponents[i].radiobuttonAllownull !== "undefined") ? this.context.displayComponents[i].radiobuttonAllownull : "" },
                    {"other": (typeof this.context.displayComponents[i].radiobuttonOther !== "undefined") ? this.context.displayComponents[i].radiobuttonOther : "" },
                    {"default_value": (typeof this.context.displayComponents[i].radiobuttonDefault !== "undefined") ? this.context.displayComponents[i].radiobuttonDefault : "" },
                    {"layout": (typeof this.context.displayComponents[i].radiobuttonLayout !== "undefined") ? this.context.displayComponents[i].radiobuttonLayout : "" },
                    {"return_format": (typeof this.context.displayComponents[i].radiobuttonReturnFormat !== "undefined") ? this.context.displayComponents[i].radiobuttonReturnFormat : "" },
                    //{"conditional_logic": (typeof this.context.displayComponents[i].radiobuttonConditionalLogic !== "undefined") ? this.context.displayComponents[i].radiobuttonConditionalLogic : "" },
                    //{"wrapper": (typeof this.context.displayComponents[i].radiobuttonWrapperAttributes !== "undefined") ? this.context.displayComponents[i].radiobuttonWrapperAttributes : "" },             
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
                console.log("obj-radio",this.state.firstData);

            }
            if(this.context.displayComponents[i].field_name === "buttongroup") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"return_format": (typeof this.context.displayComponents[i].buttonGroupReturnFormat !== "undefined") ? this.context.displayComponents[i].buttonGroupReturnFormat : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].taxonomyLabel !== "undefined") ? this.context.displayComponents[i].taxonomyLabel : "" },
                    {"name": (typeof this.context.displayComponents[i].taxonomyName !== "undefined") ? this.context.displayComponents[i].taxonomyName : "" },
                    {"type":"taxonomy" },
                    {"instructions": (typeof this.context.displayComponents[i].taxonomyInstructions !== "undefined") ? this.context.displayComponents[i].taxonomyInstructions : "" },
                    {"required": (typeof this.context.displayComponents[i].taxonomyRequired !== "undefined") ? this.context.displayComponents[i].taxonomyRequired : "" },
                    {"taxonomy":(typeof this.context.displayComponents[i].taxonomyTaxonomy !== "undefined") ? this.context.displayComponents[i].taxonomyTaxonomy : "" },
                    {"appearance":(typeof this.context.displayComponents[i].taxonomyAppearance !== "undefined") ? this.context.displayComponents[i].taxonomyAppearance : "" },
                    {"create_terms": (typeof this.context.displayComponents[i].taxonomyCreateTerms !== "undefined") ? this.context.displayComponents[i].taxonomyCreateTerms : "" },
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
                        {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                        {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                        {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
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
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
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
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].messageLabel !== "undefined") ? this.context.displayComponents[i].messageLabel : "" },
                    // {"name" :(typeof this.context.displayComponents[i].messageName !== "undefined") ? this.context.displayComponents[i].messageName : "" },
                    {"type": "message"},
                // {"required" :(typeof this.context.displayComponents[i].messageRequired !== "undefined") ? this.context.displayComponents[i].messageRequired : "" },
                    {"message": (typeof this.context.displayComponents[i].messageArea !== "undefined") ? this.context.displayComponents[i].messageArea.replace(/\n/g, "<br />") : "" },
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
                    {"sub_fields": (this.context.displayComponents[i]["groupSubGroups"] !== "undefined") ? this.assignSubGroupData(i) : ""}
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
                    {"instructions": (typeof this.context.displayComponents[i].repeaterInstructions !== "undefined") ? this.context.displayComponents[i].repeaterInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].repeaterRequired !== "undefined") ? this.context.displayComponents[i].repeaterRequired : ""},
                    {"sub_fields": (this.context.displayComponents[i]["repeaterSubGroups"] !== "undefined") ? this.assignSubRepeaterData(i) : ""}
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
            if(this.context.displayComponents[i].field_name === "clone") {
                var val = [
                    {"ID":(typeof this.context.displayComponents[i].ID !== "undefined") ? this.context.displayComponents[i].ID : i},
                    {"field_index": (typeof this.context.displayComponents[i].field_index !== "undefined") ? this.context.displayComponents[i].field_index : "" },
                    {"flagclone":(typeof this.context.displayComponents[i].flagclone !== "undefined") ? this.context.displayComponents[i].flagclone : "" },
                    {"cloneIndex":(typeof this.context.displayComponents[i].cloneIndex !== "undefined") ? this.context.displayComponents[i].cloneIndex : "" },
                    {"field_name": (typeof this.context.displayComponents[i].field_name !== "undefined") ? this.context.displayComponents[i].field_name : "" },
                    {"label": (typeof this.context.displayComponents[i].cloneLabel !== "undefined") ? this.context.displayComponents[i].cloneLabel : "" },
                    {"name":(typeof this.context.displayComponents[i].cloneName !== "undefined") ? this.context.displayComponents[i].cloneName : "" },
                    {"type": "clone"},
                    {"instructions": (typeof this.context.displayComponents[i].cloneInstructions !== "undefined") ? this.context.displayComponents[i].cloneInstructions : "" },
                    {"required":(typeof this.context.displayComponents[i].cloneRequired !== "undefined") ? this.context.displayComponents[i].cloneRequired : ""},
                    {"display": (typeof this.context.displayComponents[i].cloneDisplay !== "undefined") ? this.context.displayComponents[i].cloneDisplay : "" },                    {"fields": (typeof this.context.displayComponents[i].cloneFields !== "undefined") ? this.context.displayComponents[i].cloneFields : "" },
                ]
                var obj = {};
                var createdID = this.makeid(5);
                obj[createdID] = val;
                this.state.firstData[i] = obj;
            }
        }
                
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
        formData.set("securekey", window.smack_tools_engine_object.nonce);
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
                for(var i=0; i<response.data.fields.length; i++) {
                    this.context.fieldIdArray[i] = response.data.fields[i].ID
                }
                this.context.url = response.data.url;
                this.context.setUrl(this.context.url);
                window.open(this.context.url,"_self");
                // if(!this.context.fieldGroupNameStatus) {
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
               <div className="d-flex-row-reverse" >
                    <button 
                        type="button"
                        id="update-top" 
                        className="smack-btn smack-btn-primary btn-sm float-right ml-3" 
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
                                {(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}&nbsp;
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
            <div className="setting_index_page">
                <Select
                    options={this.context.activeOptions}
                    value={this.context.activeField}
                    onChange={(value)=>{
                                        this.context.activeField = value;
                                        this.context.setActiveField(this.context.activeField);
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
                    className="smack-btn smack-btn-primary btn-sm float-right " 
                    id="update-bottom"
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
                            {(!this.context.fieldGroupNameStatus) ? "Publish" : "Update"}&nbsp;
                        </div>
                    </div>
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
        //                     } 
                            
        //                 }
        //             >
        //                 Active
        //             </button>
        //     </div> 
           

        // </div>                  
      