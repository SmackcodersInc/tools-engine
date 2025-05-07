import React, { Component} from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import axios from 'axios';
import SettingsIndex from '../settings/settingsIndex.js';
import BasicView from '../location/basicView.js';

export default class LocationIndex extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,        
        }  
        this.selectedOption = "";      
    }

    componentDidMount() {
        var ref = window.location.href;        
        var page = this.parseQueryString("?", ref);
        if((page.post == "") && (page.action !== "edit")) {
            // this.sendPostIdAction(page.post, page.action);
            // this.getLocationTypes();
        }
        if (page && typeof page.post_type !== 'undefined' && page.post_type === 'tools-engine') {
            this.getOptionsTypeRule();
        }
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

    async getLocationTypes() {
        var indexRuleArray = 0;
        var indexTableArray = 0;
        var formData = new FormData();
        formData.set('action','getPostTypeRule');
        formData.set("securekey", window.smack_tools_engine_object.nonce);
        
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            if(response.status === 200) {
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

    handleLocationRule(selectedValue, indexRuleArray, indexTableArray) {
        this.setState({locationRule: selectedValue});
        this.selectedOption = selectedValue;
        this.getOptionsTypeRule(indexRuleArray, indexTableArray);        
    }

    async getOptionsTypeRule(indexRuleArray, indexTableArray) {

        if (!this.selectedOption || typeof this.selectedOption !== 'string') {
            this.selectedOption = "Post Type";
            indexRuleArray = 0;
            indexTableArray = 0;
        }
    
        const formData = new FormData();
    
        const actionMap = {
            "Post Type": "getPostTypeRule",
            "Post Template": "getPostTemplateRule",
            "Post Status": "getPostStatusRule",
            "Post Format": "getPostFormatRule",
            "Post": "getallPosts",
            "Post Category": "getPostCategoryRule",
            "Post Taxonomy": "getPostTaxonomy",
            "Page Template": "getPageTemplate",
            "Page Type": "getPageTypeRule",
            "Page Parent": "getparentPages",
            "Page": "getPages",
            "Current User": "getCurrentUsers",
            "Current User Role": "getCurrentUserRole",
            "User Form": "getUserForm",
            "User Role": "getUserRole",
            "Taxonomy": "getTaxonomy",
            "Attachment": "getAttachmentRules",
            "Widget": "getWidget",
            "Menu": "getMenu",
            "Comment": "getComment",
            "Menu Item": "getMenuItem"
        };
    
        const action = actionMap[this.selectedOption] || "";
    
        formData.set("action", action);
        formData.set("securekey", window.smack_tools_engine_object.nonce);
    
        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
    
            if (response.status === 200) {
                const newLocationRuleArray = [...this.context.locationRuleArray];
    
                // Validate that indices exist
                if (
                    newLocationRuleArray[indexRuleArray] &&
                    newLocationRuleArray[indexRuleArray].typeOptions &&
                    newLocationRuleArray[indexRuleArray].typeOptions[indexTableArray]
                ) {
                    const updatedTypeOptions = {
                        ...newLocationRuleArray[indexRuleArray].typeOptions[indexTableArray],
                        options: response.data
                    };
    
                    newLocationRuleArray[indexRuleArray].typeOptions[indexTableArray] = updatedTypeOptions;
    
                    // Optionally update the typeRule too
                    if (Array.isArray(newLocationRuleArray[indexRuleArray].typeRule)) {
                        newLocationRuleArray[indexRuleArray].typeRule[indexTableArray] = response.data[0];
                    }
    
                    this.context.setLocationRuleArray(newLocationRuleArray);
                } else {
                    console.warn("Invalid indices for typeOptions or typeRule.");
                }
            }
        } catch (e) {
            console.error("Error in getOptionsTypeRule:", e);
        }
    }
    

    // async getOptionsTypeRule(indexRuleArray, indexTableArray) {
    //     console.log('getOptionsTypeRule' , 'callled');
    //     var formData = new FormData();
    //     console.log('indexRuleArray' , indexRuleArray);
    //     console.log('indexTableArray' , indexTableArray);
    //     console.log('selectedOption' , this.selectedOption );
    //     if (!selectedOption) {
    //         this.selectedOption = "Post Type";
    //         indexRuleArray = 0;
    //         indexTableArray = 0;
    //     }
    //     console.log('selectedOption_after' , this.selectedOption );
    //     formData.set('action', (this.selectedOption === "Post Type") ? 'getPostTypeRule' :
    //     (this.selectedOption === "Post Template") ? 'getPostTemplateRule' :
    //     (this.selectedOption === 'Post Status') ? 'getPostStatusRule' :
    //     (this.selectedOption === 'Post Format') ? 'getPostFormatRule' :
    //     (this.selectedOption === 'Post') ? 'getallPosts' :
    //     (this.selectedOption === 'Post Category') ? 'getPostCategoryRule' :
    //     (this.selectedOption === 'Post Taxonomy') ? 'getPostTaxonomy' : 
    //     (this.selectedOption === 'Page Template') ? 'getPageTemplate' : 
    //     (this.selectedOption === 'Page Type') ? 'getPageTypeRule' : 
    //     (this.selectedOption === 'Page Parent') ? 'getparentPages' : 
    //     (this.selectedOption === 'Page') ? 'getPages' : 
    //     (this.selectedOption === 'Current User') ? 'getCurrentUsers' :
    //     (this.selectedOption === 'Current User Role') ? 'getCurrentUserRole' :
    //     (this.selectedOption === 'User Form') ? 'getUserForm' :
    //     (this.selectedOption === 'User Role') ?  'getUserRole' :
    //     (this.selectedOption === 'Taxonomy') ?  'getTaxonomy' :
    //     (this.selectedOption === 'Attachment') ? 'getAttachmentRules' : 
    //     (this.selectedOption === 'Widget') ? 'getWidget' :
    //     (this.selectedOption === 'Menu') ? 'getMenu' :
    //     (this.selectedOption === 'Comment') ? 'getComment' : 
    //     (this.selectedOption === 'Menu Item') ? 'getMenuItem' : "");
             
    //     formData.set("securekey", window.smack_tools_engine_object.nonce);

    //     try {
    //         const response = await axios({
    //             method: 'post',
    //             url: ajaxurl,
    //             data: formData,
    //             config: { headers: { 'Content-Type': 'multipart/form-data' } }
    //         });
            
    //         if(response.status === 200) {
    //             const newLocationRuleArray = [...this.context.locationRuleArray];

    //             // Assuming indexRuleArray and indexTableArray are valid indices within the arrays
                
    //             // Create a copy of the target typeOptions
    //             const updatedTypeOptions = { ...newLocationRuleArray[indexRuleArray].typeOptions[indexTableArray] };
                
    //             // Update the options of the copied typeOptions
    //             updatedTypeOptions.options = response.data;
                
    //             // Update the typeOptions at the specified index
    //             newLocationRuleArray[indexRuleArray].typeOptions[indexTableArray] = updatedTypeOptions;
                
    //             // Optionally, update other properties if needed
    //             newLocationRuleArray[indexRuleArray].typeRule[indexTableArray] = response.data[0];
                
    //             // Set the updated array in the context
    //             this.context.setLocationRuleArray(newLocationRuleArray);    
    //         }
    //     }        
    //     catch (e) {
    //         console.log(e)
    //     }
    // }    

    
    render() {
        return(                                                
            <div className="col-md-12 border rounded nopadding">           
                {/* <div className="row justify-content-center">
                    <h1>Location</h1>
                </div> */}
                <h5 className="text-center header_title_style">Assign to</h5>
                    <div className="row d-flex justify-content-end">                    
                        <div className="col-md-4 mr-4">
                            <div className="btn-group" role="group" aria-label="Basic example" style={{height: "35px",float:"inline-end"}}>
                                <button 
                                    type="button" 
                                    class="btn btn-secondary py-1"
                                    style={{backgroundColor: (this.context.showBasicLocationComponent) ? "#00a699" : "rgb(121, 115, 115)", color: "white"}}
                                    value={ this.context.showBasicLocationComponent }
                                    onClick={(event)=>{
                                                    this.context.showBasicLocationComponent = true;
                                                    this.context.showAdvancedLocationComponent = false;
                                                    this.context.setShowBasicLocationComponent(this.context.showBasicLocationComponent);
                                                    this.context.setShowAdvancedLocationComponent(this.context.showAdvancedLocationComponent);
                                                }                                    
                                            }
                                >
                                    Basic
                                </button>
                                <button 
                                    type="button" 
                                    className="btn btn-secondary py-1"
                                    style={{backgroundColor: (!this.context.showAdvancedLocationComponent) ? "rgb(121, 115, 115)" : "#00a699", color: "white"}}
                                    onClick={(event)=>{
                                                    this.context.showAdvancedLocationComponent = true;
                                                    this.context.showBasicLocationComponent = false;
                                                    this.context.setShowAdvancedLocationComponent(this.context.showAdvancedLocationComponent);
                                                    this.context.setShowBasicLocationComponent(this.context.showBasicLocationComponent);
                                                }                                                 
                                            }
                                >
                                    Advanced
                                </button>
                            </div>
                        </div>
                    </div>

                    { (this.context.showBasicLocationComponent) ? <BasicView /> :                 
                    <>
                    {console.log("this.context.locationRuleArray-ram",this.context.locationRuleArray)}
                    {this.context.locationRuleArray.map((locationrulearray, indexRuleArray) => {
                    return(
                    <div className="row flex-column mt-2 mb-2 mr-2" key={indexRuleArray}>
                            {locationrulearray.locationTableArray.map((locationTableArray, indexTableArray) => {
                            return(
                            <div className="row col-md-12 d-flex mt-2 mb-2 ml-2 mr-2" key={indexTableArray}>
                                <div className="col-md-4 pl-0">
                                    <Select
                                            // style={{borderRadius: "5px", backgroundColor: "white"}} 
                                            // components={{
                                            //     IndicatorSeparator: () => null
                                            // }}
                                            className="select"
                                            value={this.context.locationRuleArray[indexRuleArray].locationRule[indexTableArray]} 
                                            options={this.context.locationRuleArray[indexRuleArray].locationRuleOptions} 
                                            onChange={(event)=>{    
                                                this.handleLocationRule(event.value, indexRuleArray, indexTableArray); 
                                                this.context.locationRuleArray[indexRuleArray].locationRule[indexTableArray]=event; 
                                                this.context.setLocationRuleArray(this.context.locationRuleArray);
                                            }}
                                    ></Select>
                                </div>
                                <div className="col-md-3 pl-0">
                                    <Select 
                                            className="select" 
                                            value={this.context.locationRuleArray[indexRuleArray].equateRule[indexTableArray]} 
                                            options={this.context.locationRuleArray[indexRuleArray].equateOptions[indexTableArray].options} 
                                            onChange={(event) => {  
                                                this.context.locationRuleArray[indexRuleArray].equateRule[indexTableArray]=event; 
                                                this.context.setLocationRuleArray(this.context.locationRuleArray); 
                                            }}
                                    ></Select>
                                </div>
                                <div className="col-md-3 pl-0">
                                    <Select 
                                            className="select"
                                            value={this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray]} 
                                            options={this.context.locationRuleArray[indexRuleArray].typeOptions[indexTableArray].options} 
                                            onChange={(event) => {  
                                                this.context.locationRuleArray[indexRuleArray].typeRule[indexTableArray]=event; 
                                                this.context.setLocationRuleArray(this.context.locationRuleArray);
                                            }}
                                    ></Select>
                                </div>
                                <div className="col-md-2 p-0">
                                 <div className=" my-auto d-flex justify-content-around">
                                    <button type="button"
                                            style={{}}   
                                            className="smack-btn smack-btn-secondary btn-sm border and_button" 
                                            onClick={(event)=>{
                                                    this.context.locationRuleArray[indexRuleArray].locationTableArray.push(0); 
                                                    this.context.locationRuleArray[indexRuleArray].equateOptions.push(this.context.locationRuleArray[indexRuleArray].equateOptions[0]); 
                                                    this.context.locationRuleArray[indexRuleArray].typeOptions.push(this.context.locationRuleArray[indexRuleArray].typeOptions[0]); 
                                                    this.context.locationRuleArray[indexRuleArray].locationRule.push(this.context.locationRuleArray[indexRuleArray].locationRule[0]); 
                                                    this.context.locationRuleArray[indexRuleArray].equateRule.push(this.context.locationRuleArray[indexRuleArray].equateRule[0]); 
                                                    this.context.locationRuleArray[indexRuleArray].typeRule.push(this.context.locationRuleArray[indexRuleArray].typeRule[0]); 
                                                    this.context.setLocationRuleArray(this.context.locationRuleArray);
                                            }}
                                    >  
                                        and
                                    </button>
                                    {(indexRuleArray == 0 && indexTableArray == 0) ? 
                                    <div></div> 
                                    : 
                                    <div className="ml-4 my-auto">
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
                                                this.context.setLocationRuleArray(this.context.locationRuleArray);
                                            }}
                                        >
                                        </i>
                                    </div>}
                                 </div>
                                </div>
                            </div>                                
                            )})}                                                          
                        <h6 className="ml-4" style={{visibility: ""}}>or</h6>  
                        <button type="button"
                            style={{visibility: ""}} 
                            className="btn btn-light btn-sm border mb-2 ml-4" 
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
                )})}
                </> }
            </div>                
        )
    }
}