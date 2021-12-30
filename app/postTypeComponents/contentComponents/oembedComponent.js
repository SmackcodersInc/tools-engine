import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import axios from 'axios';

export default class OembedComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            oembedFieldData: JSON.parse(this.props.oembedFieldParams),
        }    
    }

    async embedFunction(url){
        var formData = new FormData();
        formData.set('action', 'smack_get_oembed_link');
        formData.set('embedUrl', url);
        formData.set('embedWidth', this.state.oembedFieldData.embed_width);
        formData.set('embedHeight', this.state.oembedFieldData.embed_height);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });

            if(response.status === 200) {
                console.log("oembed data", JSON.stringify(response.data.embedLink));
                this.state.oembedFieldData.field_frame = response.data.embedLink;
                this.setState({oembedFieldData: this.state.oembedFieldData});
            }
        }        
        catch(e) {
            console.log("Exception", e);
        }
    }

    returnFrameHtml(){
        if(this.state.oembedFieldData.field_frame === ''){
            return "";
        }
        else{
            return <p dangerouslySetInnerHTML={{__html: this.state.oembedFieldData.field_frame}}></p>;
        }
    }

    render() {
        return(
            (this.state.oembedFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="url">
               <label style={{fontWeight: "bold"}} for="url">{this.state.oembedFieldData.field_label}{(this.state.oembedFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.oembedFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.oembedFieldData.field_label} value is required</div> : ""}               
                {(this.state.oembedFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.oembedFieldData.field_instructions}</p> : ""}
                
                <input 
                    className="form-control" 
                    type="text" 
                    placeholder="Enter Url.." 
                    name={this.state.oembedFieldData.field_name} 
                    value={this.state.oembedFieldData.field_value}
                    onChange={(event)=>{
                        this.state.oembedFieldData.field_value = event.target.value;
                        this.setState({oembedFieldData: this.state.oembedFieldData});
                        this.embedFunction(event.target.value);
                    }}  
                /> 
                
                {(this.state.oembedFieldData.field_value) !== "" ?
                    <div>{this.returnFrameHtml()}</div> :

                    <div className="border" style={{textAlign: "center", height: "100px", lineHeight: "120px"}}>
                        <i class="fa fa-file-video-o" aria-hidden="true" style={{fontSize: "40px", opacity: "0.5"}}></i>
                    </div>
                }
            </div>
            :
            (this.state.oembedFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.oembedFieldData.field_label}</th>                
                    {(this.state.oembedFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.oembedFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="text" 
                            placeholder="Enter Url.." 
                            name={this.state.oembedFieldData.field_name} 
                            value={this.state.oembedFieldData.field_value}
                            onChange={(event)=>{
                                this.state.oembedFieldData.field_value = event.target.value;
                                this.setState({oembedFieldData: this.state.oembedFieldData});
                                this.embedFunction(event.target.value);
                            }}  
                        /> 
                        
                        {(this.state.oembedFieldData.field_value) !== "" ?
                            <div>{this.returnFrameHtml()}</div> :

                            <div className="border" style={{textAlign: "center", height: "100px", lineHeight: "120px"}}>
                                <i class="fa fa-file-video-o" aria-hidden="true" style={{fontSize: "40px", opacity: "0.5"}}></i>
                            </div>
                        }

                    </td>
                </tr>
            </table>
            :
            (this.state.oembedFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="url">
                <label style={{fontWeight: "bold"}} for="url">{this.state.oembedFieldData.field_label}</label>               
                {(this.state.oembedFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.oembedFieldData.field_instructions}</p> : ""}

                <input 
                    size="35"
                    type="text" 
                    placeholder="Enter Url.." 
                    name={this.state.oembedFieldData.field_name} 
                    value={this.state.oembedFieldData.field_value}
                    onChange={(event)=>{
                        this.state.oembedFieldData.field_value = event.target.value;
                        this.setState({oembedFieldData: this.state.oembedFieldData});
                        this.embedFunction(event.target.value);
                    }}  
                /> 
                
                {(this.state.oembedFieldData.field_value) !== "" ?
                    <div>{this.returnFrameHtml()}</div> :

                    <div className="border" style={{textAlign: "center", height: "100px", lineHeight: "120px"}}>
                        <i class="fa fa-file-video-o" aria-hidden="true" style={{fontSize: "40px", opacity: "0.5"}}></i>
                    </div>
                }

            </div>
            :
            (this.state.oembedFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.oembedFieldData.field_label}</th>                
                    {(this.state.oembedFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.oembedFieldData.field_instructions}</p> : ""}
                    <td>
                        <input 
                            size="65"
                            type="text" 
                            placeholder="Enter Url.." 
                            name={this.state.oembedFieldData.field_name} 
                            value={this.state.oembedFieldData.field_value}
                            onChange={(event)=>{
                                this.state.oembedFieldData.field_value = event.target.value;
                                this.setState({oembedFieldData: this.state.oembedFieldData});
                                this.embedFunction(event.target.value);
                            }}  
                        /> 
                        
                        {(this.state.oembedFieldData.field_value) !== "" ?
                            <div>{this.returnFrameHtml()}</div> :

                            <div className="border" style={{textAlign: "center", height: "100px", lineHeight: "120px"}}>
                                <i class="fa fa-file-video-o" aria-hidden="true" style={{fontSize: "40px", opacity: "0.5"}}></i>
                            </div>
                        }     
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}