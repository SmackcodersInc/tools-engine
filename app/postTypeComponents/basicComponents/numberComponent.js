import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class NumberComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        console.log("Before This State",this.props.numberFieldParams)
        this.state = {
            numberFieldData: JSON.parse(this.props.numberFieldParams),             
        } 
    }
    
    componentDidUpdate(prevProps){
        if (prevProps.numberFieldParams !== this.props.numberFieldParams) {
            this.setState({numberFieldData: JSON.parse(this.props.numberFieldParams)})
        }
    }

    calculatePrependWidth(){ 
        return (this.state.numberFieldData.field_prepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.numberFieldData.field_append.length + 1) * 14;
    }

    getClassName(){
        if(this.state.numberFieldData.field_prepend !== "" || this.state.numberFieldData.field_append !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        /** For Test we can add {console.log} here */
        return(
            (this.state.numberFieldData.field_pagetype === "post") ?
            
            <div className="tools-engine mb-3" id="number">
               <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldData.field_label}{(this.state.numberFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.numberFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.numberFieldData.field_label} value is required</div> : ""}               
                {(this.state.numberFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldData.field_instructions}</p> : ""} 
                <div className={this.getClassName()}>
                    
                    {(this.state.numberFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                    <input 
                        className="form-control" 
                        type="number" 
                        id="number" 
                        name={this.state.numberFieldData.field_name} 
                        value={this.state.numberFieldData.field_value} 
                        min = {this.state.numberFieldData.field_min}
                        max = {this.state.numberFieldData.field_max}
                        step = {this.state.numberFieldData.field_stepsize}
                        placeholder={this.state.numberFieldData.field_placeholder} 
                        onChange={(event)=>{this.state.numberFieldData.field_value = event.target.value; this.setState({numberFieldData: this.state.numberFieldData}); }} 
                    /> 
                    
                    {(this.state.numberFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>            
            </div>
            :
            (this.state.numberFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="number">{this.state.numberFieldData.field_label}</th>                
                    {(this.state.numberFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldData.field_instructions}</p> : ""} 
                    <td className={this.getClassName()}>
                    
                        {(this.state.numberFieldData.field_prepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input
                            size={(this.state.numberFieldData.field_prepend !== "" && this.state.numberFieldData.field_append !== "") ? "27":(this.state.numberFieldData.field_prepend !== "" || this.state.numberFieldData.field_append !== "")?"34": "40"} 
                            type="number" 
                            id="number" 
                            name={this.state.numberFieldData.field_name} 
                            value={this.state.numberFieldData.field_value} 
                            min = {this.state.numberFieldData.field_min}
                            max = {this.state.numberFieldData.field_max}
                            step = {this.state.numberFieldData.field_stepsize}  
                            placeholder={this.state.numberFieldData.field_placeholder} 
                            onChange={(event)=>{this.state.numberFieldData.field_value = event.target.value; this.setState({numberFieldData: this.state.numberFieldData}); }} 
                        /> 
                        {(this.state.numberFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }    
                    </td>
                </tr>
            </table>
            :
            (this.state.numberFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="number">
                <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldData.field_label}</label>               
                {(this.state.numberFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldData.field_instructions}</p> : ""}             
                <div className={this.getClassName()}>
                    
                    {(this.state.numberFieldData.field_prepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }   
                    <input 
                        size={(this.state.numberFieldData.field_prepend !== "" && this.state.numberFieldData.field_append !== "") ? "23":(this.state.numberFieldData.field_prepend !== "" || this.state.numberFieldData.field_append !== "")?"29": "35"} 
                        type="number" 
                        id="number" 
                        name={this.state.numberFieldData.field_name} 
                        value={this.state.numberFieldData.field_value} 
                        min = {this.state.numberFieldData.field_min}
                        max = {this.state.numberFieldData.field_max}
                        step = {this.state.numberFieldData.field_stepsize}
                        placeholder={this.state.numberFieldData.field_placeholder} 
                        onChange={(event)=>{this.state.numberFieldData.field_value = event.target.value; this.setState({numberFieldData: this.state.numberFieldData}); }} 
                    />  
                    
                    {(this.state.numberFieldData.field_append) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_append} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>              
            </div>
            :
            (this.state.numberFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="number">{this.state.numberFieldData.field_label}</th><br></br>                
                    {(this.state.numberFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldData.field_instructions}</p> : ""} 
                    <td className={this.getClassName()}>
                    
                        {(this.state.numberFieldData.field_prepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_prepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input
                            size={(this.state.numberFieldData.field_prepend !== "" && this.state.numberFieldData.field_append !== "") ? "52":(this.state.numberFieldData.field_prepend !== "" || this.state.numberFieldData.field_append !== "")?"59": "65"} 
                            type="number" 
                            id="number" 
                            name={this.state.numberFieldData.field_name} 
                            value={this.state.numberFieldData.field_value} 
                            min = {this.state.numberFieldData.field_min}
                            max = {this.state.numberFieldData.field_max}
                            step = {this.state.numberFieldData.field_stepsize}
                            placeholder={this.state.numberFieldData.field_placeholder} 
                            onChange={(event)=>{this.state.numberFieldData.field_value = event.target.value; this.setState({numberFieldData: this.state.numberFieldData}); }} 
                        />  
                        {(this.state.numberFieldData.field_append) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.numberFieldData.field_placeholder} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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