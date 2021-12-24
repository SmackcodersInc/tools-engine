import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class TextComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            textFieldData: JSON.parse(this.props.textFieldParams),
        }    
        
    }

    componentDidUpdate(prevProps){
        if (prevProps.textFieldParams !== this.props.textFieldParams) {
            this.setState({textFieldData: JSON.parse(this.props.textFieldParams)})
        }
    }

    calculatePrependWidth(){ 
        return (this.state.textFieldData.field_prepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.textFieldData.field_append.length + 1) * 14;
    }

    getClassName(){
        if(this.state.textFieldData.field_prepend !== "" || this.state.textFieldData.field_append !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        console.log("Text_Field",this.state.textFieldData)
        return(
            (this.state.textFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="text">
               <label style={{fontWeight: "bold"}} for="text">{this.state.textFieldData.field_label}{(this.state.textFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.textFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.textFieldData.field_label} value is required</div> : ""}      
                {/* {(this.state.textFieldData.field_required_alert) === "true" ? <div style={{color: "red"}}>This field is required</div> : ""} */}
                {(this.state.textFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldData.field_instructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    { (this.state.textFieldData.field_prepend !== "")   ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="text" 
                        id="text" 
                        name={this.state.textFieldData.field_name} 
                        value={this.state.textFieldData.field_value} 
                        placeholder={this.state.textFieldData.field_placeholder} 
                        maxLength={this.state.textFieldData.field_limit}
                        onChange={(event)=>{this.state.textFieldData.field_value = event.target.value; this.setState({textFieldData: this.state.textFieldData}); }} 
                    />  

                    {(this.state.textFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.textFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.state.textFieldData.field_label}</label>               
                {(this.state.textFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldData.field_instructions}</p> : ""}
                <div className={this.getClassName()}>
                    
                    { (this.state.textFieldData.field_prepend !== "")   ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        size={(this.state.textFieldData.field_prepend !== "" && this.state.textFieldData.field_append !== "") ? "23":(this.state.textFieldData.field_append !== "" || this.state.textFieldData.field_append !== "")?"29": "35"}
                        className="mb-2"
                        type="text" 
                        id="text" 
                        name={this.state.textFieldData.field_name} 
                        value={this.state.textFieldData.field_value} 
                        placeholder={this.state.textFieldData.field_placeholder} 
                        maxLength={this.state.textFieldData.field_limit}                      
                        onChange={(event)=>{this.state.textFieldData.field_value = event.target.value; this.setState({textFieldData: this.state.textFieldData}); }} 
                    />  
                    {(this.state.textFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.textFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>               
            </div>
            :
            (this.state.textFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.state.textFieldData.field_label}</th>                
                    {(this.state.textFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldData.field_instructions}</p> : ""}
                    <td className={this.getClassName()}>
                        { (this.state.textFieldData.field_prepend !== "")   ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.textFieldData.field_prepend !== "" && this.state.textFieldData.field_append !== "") ? "27":(this.state.textFieldData.field_prepend !== "" || this.state.textFieldData.field_append !== "")?"34": "40"}
                            type="text" 
                            id="text" 
                            name={this.state.textFieldData.field_name} 
                            value={this.state.textFieldData.field_value} 
                            placeholder={this.state.textFieldData.field_placeholder} 
                            maxLength={this.state.textFieldData.field_limit}                          
                           onChange={(event)=>{this.state.textFieldData.field_value = event.target.value; this.setState({textFieldData: this.state.textFieldData}); }} 
                        />   
                        {(this.state.textFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                    </td>
                </tr>
            </table>
            :
            (this.state.textFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.state.textFieldData.field_label}</th> 
                {(this.state.textFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.textFieldData.field_instructions}</p> : ""}
                    <td className={this.getClassName()}>
                        
                        
                        { (this.state.textFieldData.field_prepend !== "")   ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        } 
                        <input 
                            size={(this.state.textFieldData.field_prepend !== "" && this.state.textFieldData.field_append !== "") ? "52":(this.state.textFieldData.field_prepend !== "" || this.state.textFieldData.field_append !== "")?"59": "65"}
                            type="text" 
                            id="text" 
                            name={this.state.textFieldData.field_name} 
                            value={this.state.textFieldData.field_value} 
                            placeholder={this.state.textFieldData.field_placeholder} 
                            maxLength={this.state.textFieldData.field_limit}                           
                            onChange={(event)=>{this.state.textFieldData.field_value = event.target.value; this.setState({textFieldData: this.state.textFieldData}); }} 
                        /> 
                        {(this.state.textFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.textFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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