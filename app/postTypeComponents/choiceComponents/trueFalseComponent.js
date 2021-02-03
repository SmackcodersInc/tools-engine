import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TrueFalseComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            trueFalseFieldData: JSON.parse(this.props.trueFalseFieldParams),
            // trueFalseFieldLabel: this.props.trueFalseFieldLabel,
            // trueFalseFieldName: this.props.trueFalseFieldName,
            // trueFalseFieldValue: this.props.trueFalseFieldValue, 
            // trueFalseFieldInstructions: this.props.trueFalseFieldInstructions,
            // trueFalseFieldMessage: this.props.trueFalseFieldMessage, 
            // trueFalseCheck: (this.props.trueFalseFieldValue == 1) ? true : false,
            // trueFalseFieldPageType: this.props.trueFalseFieldPageType,               
        }   
    }

    render() {
        {console.log("Inside true/false Field")}

        return(
            (this.state.trueFalseFieldData.field_pagetype === "post") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldData.field_label}</label><br></br>                
                {(this.state.trueFalseFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldData.field_name}  value={this.state.trueFalseFieldData.field_value} ></input> 
                    <div>
                        <input
                            type='checkbox'
                            id='checkbox'
                            name={this.state.trueFalseFieldData.field_name}
                            value={this.state.trueFalseFieldData.field_value} 
                            checked = {this.state.trueFalseFieldData.field_check}               
                            onChange={(event)=>{
                                if(!event.target.checked) {
                                    // this.setState({trueFalseFieldValue: 0}); 
                                    // this.setState({trueFalseCheck: false});
                                    this.state.trueFalseFieldData.field_value = 0;
                                    this.state.trueFalseFieldData.field_check = false;
                                    this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                } else{
                                    // this.setState({trueFalseFieldValue: 1}); 
                                    // this.setState({trueFalseCheck: true});
                                    this.state.trueFalseFieldData.field_value = 1; 
                                    this.state.trueFalseFieldData.field_check = true;
                                    this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                }}}
                        />
                        <span>{this.state.trueFalseFieldData.field_message}</span>
                       
                    </div>   
            </div>
            :
            (this.state.trueFalseFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldData.field_label}</th>               
                    {(this.state.trueFalseFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldData.field_instructions}</p> : ""}
                    <td>                        
                        <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldData.field_name}  value={this.state.trueFalseFieldData.field_value} ></input> 
                        <div>
                            <input
                                className="ml-2"
                                type='checkbox'
                                id='checkbox'
                                name={this.state.trueFalseFieldData.field_name}
                                value={this.state.trueFalseFieldData.field_value} 
                                checked = {this.state.trueFalseFieldData.field_check}               
                                onChange={(event)=>{
                                    if(!event.target.checked) {
                                        // this.setState({trueFalseFieldValue: 0}); 
                                        // this.setState({trueFalseCheck: false});
                                        this.state.trueFalseFieldData.field_value = 0;
                                        this.state.trueFalseFieldData.field_check = false;
                                        this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                    } else{
                                        // this.setState({trueFalseFieldValue: 1}); 
                                        // this.setState({trueFalseCheck: true});
                                        this.state.trueFalseFieldData.field_value = 1;
                                        this.state.trueFalseFieldData.field_check = true;
                                        this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                    }}}
                            />
                            <span>{this.state.trueFalseFieldData.field_message}</span>
                        </div> 
                    </td>
                </tr>  
            </table>  
            :
            (this.state.trueFalseFieldData.field_pagetype === "taxonomy") ?
            <div className="checkbox mb-3" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldData.field_label}</label>               
                {(this.state.trueFalseFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldData.field_instructions}</p> : ""}
                <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldData.field_name}  value={this.state.trueFalseFieldData.field_value} ></input> 
                    <div>
                        <input
                            type='checkbox'
                            id='checkbox'
                            style= {{marginLeft: "10px"}}  
                            name={this.state.trueFalseFieldData.field_name}
                            value={this.state.trueFalseFieldData.field_value} 
                            checked = {this.state.trueFalseFieldData.field_check}               
                            onChange={(event)=>{
                                if(!event.target.checked) {
                                    // this.setState({trueFalseFieldValue: 0}); 
                                    // this.setState({trueFalseCheck: false});
                                    this.state.trueFalseFieldData.field_value = 0;
                                    this.state.trueFalseFieldData.field_check = false;
                                    this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                } else{
                                    // this.setState({trueFalseFieldValue: 1}); 
                                    // this.setState({trueFalseCheck: true});
                                    this.state.trueFalseFieldData.field_value = 1;
                                    this.state.trueFalseFieldData.field_check = true;
                                    this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                }}}
                        />
                        <span>{this.state.trueFalseFieldData.field_message}</span>
                       
                    </div>   
            </div>
            :
            (this.state.trueFalseFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldData.field_label}</th>               
                    {(this.state.trueFalseFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldData.field_instructions}</p> : ""}
                    <td>                        
                        <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldData.field_name}  value={this.state.trueFalseFieldData.field_value} ></input> 
                        <div>
                            <input
                                className="ml-2"
                                type='checkbox'
                                id='checkbox'
                                name={this.state.trueFalseFieldData.field_name}
                                value={this.state.trueFalseFieldData.field_value} 
                                checked = {this.state.trueFalseFieldData.field_check}               
                                onChange={(event)=>{
                                    if(!event.target.checked) {
                                        // this.setState({trueFalseFieldValue: 0}); 
                                        // this.setState({trueFalseCheck: false});
                                        this.state.trueFalseFieldData.field_value = 0;
                                        this.state.trueFalseFieldData.field_check = false;
                                        this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                    } else{
                                        // this.setState({trueFalseFieldValue: 1}); 
                                        // this.setState({trueFalseCheck: true});
                                        this.state.trueFalseFieldData.field_value = 1;
                                        this.state.trueFalseFieldData.field_check = true;
                                        this.setState({trueFalseFieldData: this.state.trueFalseFieldData});
                                    }}}
                            />
                            <span>{this.state.trueFalseFieldData.field_message}</span>
                        </div> 
                    </td>
                </tr>  
            </table> 
            :
            <div>

            </div>  
        )
    }
}