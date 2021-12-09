import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class EmailComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            emailFieldData: JSON.parse(this.props.emailFieldParams),
        }    
    }

    componentDidUpdate(prevProps){
        if (prevProps.emailFieldParams !== this.props.emailFieldParams) {
            this.setState({emailFieldData: JSON.parse(this.props.emailFieldParams)})
        }
    }

    calculatePrependWidth(){ 
        return (this.state.emailFieldData.field_prepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.emailFieldData.field_append.length + 1) * 14;
    }

    getClassName(){
        if(this.state.emailFieldData.field_prepend !== "" || this.state.emailFieldData.field_append !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Email Field");
        console.log(this.state.emailFieldData);}
        return(
            (this.state.emailFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="email">
               <label style={{fontWeight: "bold"}} for="email">{this.state.emailFieldData.field_label}{(this.state.emailFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.emailFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.emailFieldData.field_label} value is required</div> : ""}               
                {(this.state.emailFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldData.field_instructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    {(this.state.emailFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="email" 
                        id="email" 
                        name={this.state.emailFieldData.field_name} 
                        value={this.state.emailFieldData.field_value} 
                        placeholder={this.state.emailFieldData.field_placeholder} 
                        onChange={(event)=>{this.state.emailFieldData.field_value = event.target.value; this.setState({emailFieldData: this.state.emailFieldData}); }} 
                    />    

                    {(this.state.emailFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.emailFieldData.field_pagetype === "user") ?
            <table className="form-table ">
                <tr>
                    <th style={{fontWeight: "bold"}} for="email">{this.state.emailFieldData.field_label}</th>                
                    {(this.state.emailFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldData.field_instructions}</p> : ""}
                    <td className={this.getClassName()}>
                        
                        {(this.state.emailFieldData.field_prepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.emailFieldData.field_prepend !== "" && this.state.emailFieldData.field_append !== "") ? "27":(this.state.emailFieldData.field_prepend !== "" || this.state.emailFieldData.field_append !== "")?"34": "40"}
                            type="email" 
                            id="email" 
                            name={this.state.emailFieldData.field_name} 
                            value={this.state.emailFieldData.field_value} 
                            placeholder={this.state.emailFieldData.field_placeholder} 
                            onChange={(event)=>{this.state.emailFieldData.field_value = event.target.value; this.setState({emailFieldData: this.state.emailFieldData}); }} 
                        /> 
                        {(this.state.emailFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }          
                    </td>
                </tr>
            </table>
            :
            (this.state.emailFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="email">
                <label style={{fontWeight: "bold"}} for="email">{this.state.emailFieldData.field_label}</label>               
                {(this.state.emailFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldData.field_instructions}</p> : ""}
                <div className={this.getClassName()}>
                    
                    {(this.state.emailFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        size={(this.state.emailFieldData.field_prepend !== "" && this.state.emailFieldData.field_append !== "") ? "23":(this.state.emailFieldData.field_prepend !== "" || this.state.emailFieldData.field_append !== "")?"29": "35"}
                        type="email" 
                        id="email" 
                        name={this.state.emailFieldData.field_name} 
                        value={this.state.emailFieldData.field_value} 
                        placeholder={this.state.emailFieldData.field_placeholder} 
                        onChange={(event)=>{this.state.emailFieldData.field_value = event.target.value; this.setState({emailFieldData: this.state.emailFieldData}); }} 
                    /> 
                     {(this.state.emailFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.emailFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="email">{this.state.emailFieldData.field_label}</th>                
                    {(this.state.emailFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.emailFieldData.field_instructions}</p> : ""}
                        <td className={this.getClassName()}>
                        
                            {(this.state.emailFieldData.field_prepend) !== "" ?
                                <div>
                                    <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                                </div>
                            : ""
                            }
                            <input 
                                size={(this.state.emailFieldData.field_prepend !== "" && this.state.emailFieldData.field_append !== "") ? "52":(this.state.emailFieldData.field_prepend !== "" || this.state.emailFieldData.field_append !== "")?"59": "65"}
                                type="email" 
                                id="email" 
                                name={this.state.emailFieldData.field_name} 
                                value={this.state.emailFieldData.field_value} 
                                placeholder={this.state.emailFieldData.field_placeholder} 
                                onChange={(event)=>{this.state.emailFieldData.field_value = event.target.value; this.setState({emailFieldData: this.state.emailFieldData}); }} 
                            /> 
                            {(this.state.emailFieldData.field_append) !== "" ?
                                <div>
                                    <input className="form-control" type="text" placeholder={this.state.emailFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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