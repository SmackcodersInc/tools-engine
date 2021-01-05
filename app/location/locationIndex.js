import React, { Component} from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import axios from 'axios';
import SettingsIndex from '../settings/settingsIndex.js';

export default class LocationIndex extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            rules: {
                locationTableArray: [0],
                locationRule: [{ label: "Post Type", value: "Post Type" }],
                equateRule: [{ label: "is equal to", value: "is equal to"}],
                typeRule: [{ label: "All", value: "All"}],
                locationRuleOptions: [
                    {
                      label: "Post",
                      options: [
                        { label: "Post Type", value: "Post Type" },
                        { label: "Post Template", value: "Post Template" },
                        { label: "Post Status", value: "Post Status" },
                        { label: "Post Format", value: "Post Format" },
                        { label: "Post Category", value: "Post Category" },
                        { label: "Post Taxonomy", value: "Post Taxonomy" },
                        { label: "Post", value: "Post" },
                     ]
                    },
                    {
                        label: "Page",
                        options: [                
                          { label: "Page Template", value: "Page Template" },
                          { label: "Page Type", value: "Page Type" },
                          { label: "Page Parent", value: "Page Parent" },
                          { label: "Page", value: "Page" }
                        
                        ]
                    },
                    {
                        label: "User",
                        options: [                
                          { label: "Current User", value: "Current User" },
                          { label: "Current User Role", value: "Current User Role" },
                          { label: "User Form,", value: "User Form" },
                          { label: "User Role", value: "User Role" }
                        
                        ]
                    }, 
                    {
                        label: "Forms",
                        options: [                
                          { label: "Taxonomy", value: "Taxonomy" },
                          { label: "Attachment", value: "Attachment" },
                          { label: "Comment", value: "Comment" },
                          { label: "Widget", value: "Widget" },
                          { label: "Menu", value: "Menu" },
                          { label: "Menu Item", value: "Menu Item" }                
                        ]
                    },
                ],
                equateOptions: [
                    {
                        options: [
                            { label: "is equal to", value: "is equal to"},
                            {label: "is not equal to", value: "is not equal to"}
                        ]
                    },
                ],
                typeOptions: [
                    {
                        options: [
                            { label: "All", value: "All"},
                            {label: "Post", value: "Post"},
                            {label: "Page", value: "Page"},
                            {label: "Media", value: "Media"},
                            {label: "Field Group", value: "Field Group"},
                            {label: "Field", value: "Field"}
                        ]
                    },
                ],
            },
            
            locationRuleArray: [
                {
                    locationTableArray: [0],
                    locationRule: [{ label: "Post Type", value: "Post Type" }],
                    equateRule: [{ label: "is equal to", value: "is equal to"}],
                    typeRule: [{ label: "All", value: "All"}],
                    locationRuleOptions: [
                        {
                          label: "Post",
                          options: [
                            { label: "Post Type", value: "Post Type" },
                            { label: "Post Template", value: "Post Template" },
                            { label: "Post Status", value: "Post Status" },
                            { label: "Post Format", value: "Post Format" },
                            { label: "Post Category", value: "Post Category" },
                            { label: "Post Taxonomy", value: "Post Taxonomy" },
                            { label: "Post", value: "Post" },
                         ]
                        },
                        {
                            label: "Page",
                            options: [                
                              { label: "Page Template", value: "Page Template" },
                              { label: "Page Type", value: "Page Type" },
                              { label: "Page Parent", value: "Page Parent" },
                              { label: "Page", value: "Page" }
                            
                            ]
                        },
                        {
                            label: "User",
                            options: [                
                              { label: "Current User", value: "Current User" },
                              { label: "Current User Role", value: "Current User Role" },
                              { label: "User Form,", value: "User Form" },
                              { label: "User Role", value: "User Role" }
                            
                            ]
                        }, 
                        {
                            label: "Forms",
                            options: [                
                              { label: "Taxonomy", value: "Taxonomy" },
                              { label: "Attachment", value: "Attachment" },
                              { label: "Comment", value: "Comment" },
                              { label: "Widget", value: "Widget" },
                              { label: "Menu", value: "Menu" },
                              { label: "Menu Item", value: "Menu Item" }                
                            ]
                        },
                    ],
                    equateOptions: [
                        {
                            options: [
                                { label: "is equal to", value: "is equal to"},
                                {label: "is not equal to", value: "is not equal to"}
                            ]
                        },
                    ],
                    typeOptions: [
                        {
                            options: [
                                { label: "All", value: "All"},
                                {label: "Post", value: "Post"},
                                {label: "Page", value: "Page"},
                                {label: "Media", value: "Media"},
                                {label: "Field Group", value: "Field Group"},
                                {label: "Field", value: "Field"}
                            ]
                        },
                    ],
                },
            ],
            dataFirst: [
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
                },
            ],    
            dataSecond: [
                { "location" : [
                        {"group_0" : [
                            {"rule_0" : [
                                {"param" : "post_type"},
                                {"operator" : "=="},
                                {"value": "post"}
                            ]
                            }
                        ]
                        },
                    ]
                },
    
                {"active": 1},
                {"style": "default"},
                {"position": "smack_after_title"},
                {"label_placement": "top"},
                {"instruction_placement": "label"},
                {"menu_order": 0},
                {"description": "settingsDescription"},
                {"hide_on_screen": "yes"},               
                {"key": "group_5e4f661093610"}
            ],
            
            
        }  
        this.selectedOption = "";      
    }

    componentDidMount() {
        // console.log('test', document.getElementById('publish'));
        // document.getElementById('publish').onclick = this.onPublish();
        // this.getLocationTypes(0, 0);
    }

    async getLocationTypes() {
        var indexRuleArray = 0;
        var indexTableArray = 0;
        var formData = new FormData();
        formData.set('action','getPostTypeRule');
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            if(response.status === 200) {
                console.log("Location Start Response", response.data);
                    this.context.locationRuleArray[indexRuleArray].typeOptions[indexTableArray].options = response.data;
                    this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray] = response.data[0];
                    this.context.setLocationRuleArray(this.context.locationRuleArray);
                // this.setState({typeOptions: response.data, typeRule: response.data[0]});
            }
        }        
        catch (e) {
            console.log(e)
        }
    }    


    

    onPublish() {
        // console.log("Data Sent To Bacck End", this.state.dataFirst);
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "multipart/form-data");

        var formdata = new FormData();
        formdata.set("action", "save_post");
        formdata.set("ultimate_smack_fields", this.state.dataFirst);
        formdata.set("ultimate_field_group", this.state.dataSecond);
        formdata.set("post_name", "jj");
        formdata.set("post_mime_type", "jj");
        formdata.set("ID", 1314);
        formdata.set("comment_status", "closed");
        formdata.set("ping_status", "closed");
        var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow'
        };

        fetch("http://192.168.1.3/wordpresstest1/wp-admin/admin-ajax.php", requestOptions)
        .then(response => response.text())
        .then(result => console.log("Result", result))
        .catch(error => console.log('error', error));
    }

    // onPublish() {
        
    //     console.log("Publish");
    //     var formData = new FormData();
    //     formData.append('action', 'save_post');
    //     formData.append('ultimate_field_group', this.data);

    //     fetch("http://192.168.1.47/wordpresstest1/wp-admin/admin-ajax.php",{
    //             method: 'POST',
    //             body: formData,
    //         })
    //         .then(result => {
    //             console.log("Result", result);

    //         })
    //         .catch((error) => {
    //             console.error('Error:', error);
    //         });            
    // }

    // onPublish() {
    //     // var XMLHttpRequest=require('xmlhttprequest').XMLHttpRequest ;
    //     // var FormData = require('form-data');
    //     var xhr = new XMLHttpRequest();
    //     var formData = new FormData();
    //     formData.set('action', 'save_post');
    //     formData.set('ultimate_field_group', this.data);
    //     // var options = {
    //     //                 method: 'POST',
    //     //                 url: ajaxurl,
    //     //                 state: false,
    //     // }; 
        
    //     xhr.open("POST", "http://192.168.1.47/wordpresstest1/wp-admin/admin-ajax.php", false);
    //     xhr.setRequestHeader("Content-Type", "application/x-www-form-urlencoded");
    //     xhr.send(formData);
    // }

    // onPublish() {
        
    //     console.log("Publish");
    //     var formData = new FormData();
    //     formData.append('action', 'save_post');
    //     formData.append('ultimate_field_group', this.data);
    //     try {
    //         const response = axios({
    //             method: 'post',
    //             url: ajaxurl,
    //             data: formData,
    //             config: { headers: { 'Content-Type': 'multipart/form-data' } }
    //         });
    //         console.log(response);
    //     }
    //     catch (e) {
    //         console.log(e);
    //     }
    // }
    handleLocationRule(selectedValue, indexRuleArray, indexTableArray) {
        // console.log("selected value", selectedValue);
        this.setState({locationRule: selectedValue});
        this.selectedOption = selectedValue;
        this.getOptionsTypeRule(indexRuleArray, indexTableArray);        
    }

    async getOptionsTypeRule(indexRuleArray, indexTableArray) {
        var formData = new FormData();
        
        formData.set('action', (this.selectedOption === "Post Type") ? 'getPostTypeRule' :
        (this.selectedOption === "Post Template") ? 'getPostTemplateRule' :
        (this.selectedOption === 'Post Status') ? 'getPostStatusRule' :
        (this.selectedOption === 'Post Format') ? 'getPostFormatRule' :
        (this.selectedOption === 'Post') ? 'getallPosts' :
        (this.selectedOption === 'Post Category') ? 'getPostCategoryRule' :
        (this.selectedOption === 'Post Taxonomy') ? 'getPostTaxonomy' : 
        (this.selectedOption === 'Page Template') ? 'getPageTemplate' : 
        (this.selectedOption === 'Page Type') ? 'getPageTypeRule' : 
        (this.selectedOption === 'Page Parent') ? 'getparentPages' : 
        (this.selectedOption === 'Page') ? 'getPages' : 
        (this.selectedOption === 'Current User') ? 'getCurrentUsers' :
        (this.selectedOption === 'Current User Role') ? 'getCurrentUserRole' :
        (this.selectedOption === 'User Form') ? 'getUserForm' :
        (this.selectedOption === 'User Role') ?  'getUserRole' :
        (this.selectedOption === 'Taxonomy') ?  'getTaxonomy' :
        (this.selectedOption === 'Attachment') ? 'getAttachmentRules' : 
        (this.selectedOption === 'Widget') ? 'getWidget' :
        (this.selectedOption === 'Menu') ? 'getMenu' :
        (this.selectedOption === 'Comment') ? 'getComment' : 
        (this.selectedOption === 'Menu Item') ? 'getMenuItem' : "");
             
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Location Response", response.data);
                    this.context.locationRuleArray[indexRuleArray].typeOptions[indexTableArray].options = response.data;
                    this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray] = response.data[0];
                    this.context.setLocationRuleArray(this.context.locationRuleArray);
                // this.setState({typeOptions: response.data, typeRule: response.data[0]});
            }
        }        
        catch (e) {
            console.log(e)
        }
    }    

    
    render() {
        return(
            <div className="container"> 
                                                 
                    <div className="border rounded row d-flex">          
                        <div className="row border rounded col-md-8 ">
                            <div className="row ml-1">
                                <h1>Location</h1>
                            </div>
                            <div className="row d-flex">
                                <div className="col-md-3 mt-2"> 
                                    <label><b>Rules</b></label> 
                                        <p>
                                            <i>Create a set of rules to determine which edit screens will use these advanced custom fields</i>
                                        </p>
                                </div>
                                <div className="col-md-9 mt-2">
                                        <h6>Show this field group if</h6>
                                    {this.context.locationRuleArray.map((locationrulearray, indexRuleArray) => {
                                    return(
                                    <div>
                                        
                                
                                            {locationrulearray.locationTableArray.map((locationTableArray, indexTableArray) => {
                                            return(
                                            <div className="col-md-12 d-flex">
                                                <div className="col-md-3">
                                                    <Select className="mt-2 mb-2" 
                                                            Style={{borderRadius: "20px"}} 
                                                            value={this.context.locationRuleArray[indexRuleArray].locationRule[indexTableArray]} 
                                                            options={this.context.locationRuleArray[indexRuleArray].locationRuleOptions} 
                                                            onChange={(event)=>{    
                                                                console.log(event); 
                                                                this.handleLocationRule(event.value, indexRuleArray, indexTableArray); 
                                                                this.context.locationRuleArray[indexRuleArray].locationRule[indexTableArray]=event; 
                                                                this.context.setLocationRuleArray(this.state.locationRuleArray);
                                                            }}
                                                    ></Select>
                                                </div>
                                                <div className="col-md-3">
                                                    <Select className="mt-2 mb-2" 
                                                            value={this.context.locationRuleArray[indexRuleArray].equateRule[indexTableArray]} 
                                                            options={this.context.locationRuleArray[indexRuleArray].equateOptions[indexTableArray].options} 
                                                            onChange={(event) => {  
                                                                console.log(event); 
                                                                this.context.locationRuleArray[indexRuleArray].equateRule[indexTableArray]=event; 
                                                                this.context.setLocationRuleArray(this.context.locationRuleArray); 
                                                            }}
                                                    ></Select>
                                                </div>
                                                <div className="col-md-3">
                                                    <Select className="mt-2 mb-2" 
                                                            value={this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray]} 
                                                            options={this.context.locationRuleArray[indexRuleArray].typeOptions[indexTableArray].options} 
                                                            onChange={(event) => {  
                                                                this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray]=event; 
                                                                this.context.setLocationRuleArray(this.context.locationRuleArray);
                                                            }}
                                                    ></Select>
                                                </div>
                                                <div className="col-md-2 mx-auto my-auto">
                                                    <button type="button"   
                                                            className="smack-btn smack-btn-primary btn-sm border" 
                                                            onClick={(event)=>{
                                                                    console.log("And Click Location Rule Array", this.context.locationRuleArray);
                                                                    // this.context.setLocationRuleArray(this.state.locationRuleArray);
                                                                    this.context.locationRuleArray[indexRuleArray].locationTableArray.push(0); 
                                                                    this.context.locationRuleArray[indexRuleArray].equateOptions.push(this.context.locationRuleArray[indexRuleArray].equateOptions[0]); 
                                                                    this.context.locationRuleArray[indexRuleArray].typeOptions.push(this.context.locationRuleArray[indexRuleArray].typeOptions[0]); 
                                                                    this.context.locationRuleArray[indexRuleArray].locationRule.push(this.context.locationRuleArray[indexRuleArray].locationRule[0]); 
                                                                    this.context.locationRuleArray[indexRuleArray].equateRule.push(this.context.locationRuleArray[indexRuleArray].equateRule[0]); 
                                                                    this.context.locationRuleArray[indexRuleArray].typeRule.push(this.context.locationRuleArray[indexRuleArray].typeRule[0]); 
                                                                    // this.setState({locationTableArray: this.state.locationTableArray}); 
                                                                    this.context.setLocationRuleArray(this.state.locationRuleArray);
                                                            }}
                                                    >  
                                                        and
                                                    </button>
                                                </div>
                                                {(indexRuleArray == 0 && indexTableArray == 0) ? 
                                                    <div className="col-md-1"></div> 
                                                    : 
                                                    <div className="col-md-1 mx-auto my-auto">
                                                        <i  className="fa fa-trash-o fa-lg" 
                                                            aria-hidden="true" 
                                                            onClick={(event)=>{
                                                                this.context.locationRuleArray[indexRuleArray].locationTableArray.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].locationRuleOptions.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].equateOptions.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].typeOptions.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].locationRule.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].equateRule.splice(indexTableArray,1); 
                                                                this.context.locationRuleArray[indexRuleArray].typeRule.splice(indexTableArray,1); 
                                                                if(this.context.locationRuleArray[indexRuleArray].locationTableArray.length == 0) {
                                                                    this.context.locationRuleArray.splice(indexRuleArray,1)
                                                                }
                                                                // this.setState({locationTableArray: this.state.locationTableArray}); 
                                                                this.context.setLocationRuleArray(this.context.locationRuleArray);
                                                            }}
                                                        >
                                                        </i>
                                                    </div>}
                                            </div>                                
                                            )})}                                                          
                                                                
                                        
                                        <h6>or</h6>                               
                                    
                                    </div>
                                    
                                    
                                    )})}
                                        <button type="button" 
                                                className="btn btn-light btn-sm border mb-2" 
                                                colspan="2" 
                                                onClick={(event)=>{
                                                    let tempRulesObj = JSON.parse(JSON.stringify(this.context.rules)); 
                                                    this.context.locationRuleArray.push(tempRulesObj); 
                                                    this.context.setLocationRuleArray(this.context.locationRuleArray);  
                                                }}
                                        >
                                            Add rule group
                                        </button>                   
                                </div>
                            </div>
                        </div>
                        <div className="col-md-4">
                            <SettingsIndex />
                        </div>
                    </div>
                </div>                 
        )
    }
}