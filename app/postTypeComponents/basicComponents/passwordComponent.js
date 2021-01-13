import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class PasswordComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            passwordFieldLabel: this.props.passwordFieldLabel,
            passwordFieldName: this.props.passwordFieldName,
            passwordFieldValue: this.props.passwordFieldValue,
            passwordFieldPlaceholder: this.props.passwordFieldPlaceholder,
            passwordFieldInstructions: this.props.passwordFieldInstructions,              
            passwordFieldPrepend: (this.props.passwordFieldPrepend == null || this.props.passwordFieldPrepend == '<empty string>') ? "" : this.props.passwordFieldPrepend, 
            passwordFieldAppend: (this.props.passwordFieldAppend == null || this.props.passwordFieldAppend == '<empty string>') ? "" : this.props.passwordFieldAppend, 
            passwordFieldPageType: this.props.passwordFieldPageType,           
        }    
    }

    calculatePrependWidth(){ 
        return (this.state.passwordFieldPrepend.length + 1) * 12;
    }

    calculateAppendWidth(){
        return (this.state.passwordFieldAppend.length + 1) * 14;
    }

    getClassName(){
        if(this.state.passwordFieldPrepend !== "" || this.state.passwordFieldAppend !== ""){
            return "d-flex";
        }
        else{
            return "";
        }
    }

    render() {
        {console.log("Inside Password Field")}
        return(
            (this.state.passwordFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="password">
                <label style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</label><br></br>                
                {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                
                <div className={this.getClassName()}>
                    
                    {(this.state.passwordFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }

                    <input 
                        className="form-control" 
                        type="password" 
                        id="password" 
                        name={this.state.passwordFieldName} 
                        value={this.state.passwordFieldValue} 
                        placeholder={this.state.passwordFieldPlaceholder} 
                        onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                    />     

                    {(this.state.passwordFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>              
            </div>
            :
            (this.state.passwordFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</th>                
                    {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                    <td className={this.getClassName()}>
                    
                        {(this.state.passwordFieldPrepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.passwordFieldPrepend !== "" && this.state.passwordFieldAppend !== "") ? "27":(this.state.passwordFieldPrepend !== "" || this.state.passwordFieldAppend !== "")?"34": "40"} 
                            type="password" 
                            id="password" 
                            name={this.state.passwordFieldName} 
                            value={this.state.passwordFieldValue} 
                            placeholder={this.state.passwordFieldPlaceholder} 
                            onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                        />  
                        {(this.state.passwordFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }        
                    </td>
                </tr>
            </table>
            :
            (this.state.passwordFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="password">
                <label style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</label>              
                {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                <div className={this.getClassName()}>
                    
                    {(this.state.passwordFieldPrepend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    } 
                    <input 
                        size={(this.state.passwordFieldPrepend !== "" && this.state.passwordFieldAppend !== "") ? "23":(this.state.passwordFieldPrepend !== "" || this.state.passwordFieldAppend !== "")?"29": "35"} 
                        type="password" 
                        id="password" 
                        name={this.state.passwordFieldName} 
                        value={this.state.passwordFieldValue} 
                        placeholder={this.state.passwordFieldPlaceholder} 
                        onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                    />  
                    {(this.state.passwordFieldAppend) !== "" ?
                        <div>
                            <input className="form-control" type="text" placeholder={this.state.passwordFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
                        </div>
                    : ""
                    }
                </div>                
            </div>
            :
            (this.state.passwordFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="password">{this.state.passwordFieldLabel}</th>                
                    {(this.state.passwordFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.passwordFieldInstructions}</p> : ""}
                    <td className={this.getClassName()}>
                    
                        {(this.state.passwordFieldPrepend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldPrepend} style={{width: this.calculatePrependWidth(), textAlign: "center"}} disabled={true}/>
                            </div>
                        : ""
                        }
                        <input 
                            size={(this.state.passwordFieldPrepend !== "" && this.state.passwordFieldAppend !== "") ? "52":(this.state.passwordFieldPrepend !== "" || this.state.passwordFieldAppend !== "")?"59": "65"} 
                            type="password" 
                            id="password" 
                            name={this.state.passwordFieldName} 
                            value={this.state.passwordFieldValue} 
                            placeholder={this.state.passwordFieldPlaceholder} 
                            onChange={(event)=>{this.setState({passwordFieldValue: event.target.value}); }} 
                        />  
                        {(this.state.passwordFieldAppend) !== "" ?
                            <div>
                                <input className="form-control" type="text" placeholder={this.state.passwordFieldAppend} style={{width: this.calculateAppendWidth(), textAlign: "center"}} disabled={true}/>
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