import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TextAreaComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textareaFieldData: JSON.parse(this.props.textareaFieldParams),
        }    
    }

    componentDidUpdate(prevProps){
        if (prevProps.textareaFieldParams !== this.props.textareaFieldParams) {
            this.setState({textareaFieldData: JSON.parse(this.props.textareaFieldParams)})
        }
    }

    render() {
        {console.log("Inside Textarea Field", this.state.textareaFieldData)}
        return(
            (this.state.textareaFieldData.field_pagetype ==="post") ?
            <div className="tools-engine mb-3" id="textarea">
               <label style={{fontWeight: "bold"}} for="textarea">{this.state.textareaFieldData.field_label}{(this.state.textareaFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.textareaFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.textareaFieldData.field_label} value is required</div> : ""}           
                {(this.state.textareaFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldData.field_instructions}</p> : ""}
                <textarea 
                    className="form-control" 
                    //rows="10"
                    rows={(this.state.textareaFieldData.field_rows) !== "" ? this.state.textareaFieldData.field_rows : "8"} 
                    cols="50"  
                    id="textarea" 
                    name={this.state.textareaFieldData.field_name} 
                    value={this.state.textareaFieldData.field_value} 
                    placeholder={this.state.textareaFieldData.field_placeholder}
                    maxLength={this.state.textareaFieldData.field_limit}
                    onChange={(event)=>{this.state.textareaFieldData.field_value = event.target.value; this.setState({textareaFieldData: this.state.textareaFieldData}); }}  
                />                
            </div>
            :
            (this.state.textareaFieldData.field_pagetype ==="user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="textarea">{this.state.textareaFieldData.field_label}</th><br></br>                
                    {(this.state.textareaFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.textareaFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <textarea 
                            //rows="5" 
                            rows={(this.state.textareaFieldData.field_rows) !== "" ? this.state.textareaFieldData.field_rows : "5"} 
                            cols="30"  
                            id="textarea" 
                            name={this.state.textareaFieldData.field_name} 
                            value={this.state.textareaFieldData.field_value} 
                            placeholder={this.state.textareaFieldData.field_placeholder}
                            maxLength={this.state.textareaFieldData.field_limit}
                            onChange={(event)=>{this.state.textareaFieldData.field_value = event.target.value; this.setState({textareaFieldData: this.state.textareaFieldData}); }} 
                        />
                    </td>
                </tr>            
            </table>   
            :
            (this.state.textareaFieldData.field_pagetype ==="taxonomy") ?
            <div className="tools-engine mb-3" id="textarea">
                <label style={{fontWeight: "bold"}} for="textarea">{this.state.textareaFieldData.field_label}</label>               
                {(this.state.textareaFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldData.field_instructions}</p> : ""}
                <textarea 
                    //rows="3" 
                    rows={(this.state.textareaFieldData.field_rows) !== "" ? this.state.textareaFieldData.field_rows : "3"} 
                    cols="34"  
                    id="textarea" 
                    name={this.state.textareaFieldData.field_name} 
                    value={this.state.textareaFieldData.field_value} 
                    placeholder={this.state.textareaFieldData.field_placeholder}
                    maxLength={this.state.textareaFieldData.field_limit}                   
                    onChange={(event)=>{this.state.textareaFieldData.field_value = event.target.value; this.setState({textareaFieldData: this.state.textareaFieldData}); }}  
                />                
            </div> 
            :
            (this.state.textareaFieldData.field_pagetype ==="taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="textarea">{this.state.textareaFieldData.field_label}</th><br></br>                
                    {(this.state.textareaFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textareaFieldData.field_instructions}</p> : ""}
                    <td>
                        <textarea 
                            //rows="5"
                            rows={(this.state.textareaFieldData.field_rows) !== "" ? this.state.textareaFieldData.field_rows : "5"}  
                            cols="65"  
                            id="textarea" 
                            name={this.state.textareaFieldData.field_name} 
                            value={this.state.textareaFieldData.field_value} 
                            placeholder={this.state.textareaFieldData.field_placeholder}
                            maxLength={this.state.textareaFieldData.field_limit}                           
                            onChange={(event)=>{this.state.textareaFieldData.field_value = event.target.value; this.setState({textareaFieldData: this.state.textareaFieldData}); }} 
                        />
                    </td>
                </tr>            
            </table> 
            :
            <div>

            </div>            
        )
    }
}