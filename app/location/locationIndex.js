import React, { Component} from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import axios from 'axios';

export default class LocationIndex extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            locationRule: { label: "Post Type", value: "Post Type" },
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
                      { label: "Attachment", value: "Post Object" },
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
        }        
        
        this.data = 
            {"location" : [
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
            }       
    }

    componentDidMount() {
        console.log('test', document.getElementById('publish'));
        document.getElementById('publish').onclick = this.onPublish;
    }

    onPublish() {
        var myHeaders = new Headers();
        myHeaders.append("Content-Type", "multipart/form-data");

        var formdata = new FormData();
        formdata.append("action", "save_post");
        formdata.append("ultimate_field_group", this.data);
        var requestOptions = {
        method: 'POST',
        headers: myHeaders,
        body: formdata,
        redirect: 'follow'
        };

        fetch("http://192.168.1.47/wordpresstest1/wp-admin/admin-ajax.php", requestOptions)
        .then(response => response.text())
        .then(result => console.log(result))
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
    handleLocationRule(selectedValue) {
        console.log("selected value", selectedValue);
        this.setState({locationRule: selectedValue});
        if(selectedValue === "Post Type") {
            this.getPostTypeRule();
        }
    }

    async getPostTypeRule() {
        var formData = new FormData();
        formData.set('action', 'getPostTypeRule');

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            console.log("Response Post Type Rule", response);
            if(response.status === 200) {
                // for(i = 0; i < response.data.length; i++) {
                //     arrayObj[i].stroke = arrayObj[i]['key1'];
                //     delete arrayObj[i].key1;
                // }
                var responseData = response.data;
                var equateOptions = responseData.map((equateoptions) => {
                    console.log(equateoptions);
                    ({label: equateoptions.label, value: equateoptions.name})
                    
                });
                console.log("Equate Options", equateOptions);
                this.setState({equateOptions: equateOptions});
            }
        }
         
        
        catch (e) {
            console.log(e)
        }

    }

    
    render() {
        return(
            <>
            {console.log("Data Send", this.data)}
            <div className="container">
                <div className="">
                    <table className="border">
                        <tr className="border col-md-12">
                            <td className="border col-md-3" style={{width: "5%"}}> 
                                <label><b>Rules</b></label> 
                                    <p>
                                        <i>Create a set of rules to determine which edit screens will use these advanced custom fields</i>
                                    </p>
                            </td>
                            
                                <h6>Show this field group if</h6> 
                            <table className="border">
                                <tr className="border col-md-9">
                                    <td colspan="2"><Select value={this.state.locationRule} options={this.state.locationRuleOptions} onChange={(event)=>{console.log(event); this.handleLocationRule(event.value);}}></Select></td>
                                    <td colspan="2"><Select options={this.state.equateOptions} ></Select></td>
                                    <td colspan="2"><Select options={this.state.typeOptions}></Select></td>
                                    <td colspan="2"><button type="button" className="btn btn-primary btn-sm border" onClick={(event)=>{}} colspan="2">and</button></td>
                                    <td><i className="fa fa-minus-square-o" aria-hidden="true" colspan="2"></i></td>
                                </tr>
                            </table>  
                                <h6>or</h6>
                                <button type="button" className="btn btn-light btn-sm border" onClick={(event)=>{}} colspan="2">Add rule group</button>                   
                        </tr>
                    </table>
                </div>
            </div>
            </>
        )
    }
}