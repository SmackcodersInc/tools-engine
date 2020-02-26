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
        }
        this.options = [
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
        ];
        this.options1 = [
            {
                options: [
                    { label: "is equal to", value: "is equal to"},
                    {label: "is not equal to", value: "is not equal to"}
                ]
            },
        ];
        this.options2 = [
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
        ];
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
        console.log("Publish");
        var formData = new FormData();
        formData.append('action', 'save_action');
        formData.append('ultimate_field_group', this.data);

        fetch({
                method: 'post',
                url: ajaxurl,
                body: formData,
            })
            .then(resData => {
                console.log("Res Data", resData);

            });
            // this.setState({
            //     loading: false
            // });
    }
    
    render() {
        return(
            <>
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
                                    <td colspan="2"><Select options={this.options} ></Select></td>
                                    <td colspan="2"><Select options={this.options1} ></Select></td>
                                    <td colspan="2"><Select options={this.options2}></Select></td>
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