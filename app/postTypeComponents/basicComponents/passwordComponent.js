import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class PasswordComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            passwordFieldData: JSON.parse(this.props.passwordFieldParams),
        }    
    }

    componentDidUpdate(prevProps){
        if (prevProps.passwordFieldParams !== this.props.passwordFieldParams) {
            this.setState({passwordFieldData: JSON.parse(this.props.passwordFieldParams)})
        }
    }

    calculatePrependWidth(){ 
        return (this.state.passwordFieldData.field_prepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.passwordFieldData.field_append.length + 1) * 14;
    }

    getClassName(){
        if(this.state.passwordFieldData.field_prepend !== "" || this.state.passwordFieldData.field_append !== "" && this.state.passwordFieldData.prevProps ==""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Password Field")}
        return(
            (this.state.passwordFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="password">
               <label style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldData.field_label}{(this.state.passwordFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.passwordFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.passwordFieldData.field_label} value is required</div> : ""}            
                {(this.state.passwordFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldData.field_instructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    {(this.state.passwordFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="password" 
                        id="password" 
                        name={this.state.passwordFieldData.field_name} 
                        value={this.state.passwordFieldData.field_value} 
                        placeholder={this.state.passwordFieldData.field_placeholder} 
                       onChange={(event)=>{this.state.passwordFieldData.field_value = event.target.value; this.setState({passwordFieldData: this.state.passwordFieldData}); }} 
                    />     

                    {(this.state.passwordFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>              
            </div>
            :
            (this.state.passwordFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldData.field_label}</th>                
                    {(this.state.passwordFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.passwordFieldData.field_instructions}</p></td> : ""}
                    <td className={this.getClassName()}>
                    
                        {(this.state.passwordFieldData.field_prepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.passwordFieldData.field_prepend !== "" && this.state.passwordFieldData.field_append !== "") ? "27":(this.state.passwordFieldData.field_prepend !== "" || this.state.passwordFieldData.field_append !== "")?"34": "40"} 
                            type="password" 
                            id="password" 
                            name={this.state.passwordFieldData.field_name} 
                            value={this.state.passwordFieldData.field_value} 
                            placeholder={this.state.passwordFieldData.field_placeholder} 
                           onChange={(event)=>{this.state.passwordFieldData.field_value = event.target.value; this.setState({passwordFieldData: this.state.passwordFieldData}); }} 
                        />  
                        {(this.state.passwordFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }        
                    </td>
                </tr>
            </table>
            :
            (this.state.passwordFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="password">
                <label style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldData.field_label}</label>              
                {(this.state.passwordFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldData.field_instructions}</p> : ""}
                <div className="ramachandiran">
                    
                    {(this.state.passwordFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_prepend} style={{width: "100%", textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    } 
                    <input 
                        size={(this.state.passwordFieldData.field_prepend !== "" && this.state.passwordFieldData.field_append !== "") ? "23":(this.state.passwordFieldData.field_prepend !== "" || this.state.passwordFieldData.field_append !== "")?"29": "35"} 
                        type="password" 
                        id="password" 
                        name={this.state.passwordFieldData.field_name} 
                        value={this.state.passwordFieldData.field_value} 
                        placeholder={this.state.passwordFieldData.field_placeholder} 
                        onChange={(event)=>{this.state.passwordFieldData.field_value = event.target.value; this.setState({passwordFieldData: this.state.passwordFieldData}); }} 
                    />  
                    {(this.state.passwordFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_append} style={{width: "100%", textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.passwordFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldData.field_label}</th>                
                    {(this.state.passwordFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldData.field_instructions}</p> : ""}
                    <td className={this.getClassName()}>
                    
                        {(this.state.passwordFieldData.field_prepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.passwordFieldData.field_prepend !== "" && this.state.passwordFieldData.field_append !== "") ? "52":(this.state.passwordFieldData.field_prepend !== "" || this.state.passwordFieldData.field_append !== "")?"59": "65"} 
                            type="password" 
                            id="password" 
                            name={this.state.passwordFieldData.field_name} 
                            value={this.state.passwordFieldData.field_value} 
                            placeholder={this.state.passwordFieldData.field_placeholder} 
                            onChange={(event)=>{this.state.passwordFieldData.field_value = event.target.value; this.setState({passwordFieldData: this.state.passwordFieldData}); }} 
                        />  
                        {(this.state.passwordFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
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