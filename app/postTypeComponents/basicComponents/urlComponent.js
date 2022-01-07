import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class UrlComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            urlFieldData: JSON.parse(this.props.urlFieldParams),
            alert : false,
            warnMessage : ""
        }   
        console.log("URL",this.state); 
    }

    static getDerivedStateFromProps(props,state){

        var expression =  '(https?://)?([\\da-z.-]+)\\.([a-z.]{2,6})[/\\w .-]*/?';
        var regex = new RegExp(expression);

        if (state.urlFieldData.field_value != "" && !(regex.test(state.urlFieldData.field_value))){
            return {
                alert : true,
                warnMessage : "Enter a Valid URL",
            }
        }
        else if (state.urlFieldData.field_required_alert){
            return {
                alert : true,
                warnMessage : `${state.urlFieldData.field_label} value is required`,
            }
        }
        else{
            return {
                alert : false,
            }
        }
    }

    componentDidUpdate(prevProps){
        if (prevProps.urlFieldParams !== this.props.urlFieldParams) {
            this.setState({urlFieldData: JSON.parse(this.props.urlFieldParams)})
        }
    }

    render() {
        {console.log("Inside URL Field")}
        return(
            (this.state.urlFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="url">
               <label style={{fontWeight: "bold"}} for="url">{this.state.urlFieldData.field_label}{(this.state.urlFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               { (this.state.alert) ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.warnMessage}</div> : ""}            
                {(this.state.urlFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldData.field_instructions}</p> : ""}
                <input 
                    className="form-control" 
                    type="url" 
                    id="url" 
                    name={this.state.urlFieldData.field_name} 
                    value={this.state.urlFieldData.field_value} 
                    placeholder={this.state.urlFieldData.field_placeholder}                     
                    onChange={(event)=>{this.state.urlFieldData.field_value = event.target.value; this.setState({urlFieldData: this.state.urlFieldData}); }} 
                />                
            </div>
            :
            (this.state.urlFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.urlFieldData.field_label}</th>                
                    {(this.state.urlFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.urlFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input 
                            className="regular-text" 
                            type="url" 
                            id="url" 
                            name={this.state.urlFieldData.field_name} 
                            value={this.state.urlFieldData.field_value} 
                            placeholder={this.state.urlFieldData.field_placeholder}                          
                            onChange={(event)=>{this.state.urlFieldData.field_value = event.target.value; this.setState({urlFieldData: this.state.urlFieldData}); }} 
                        />     
                    </td>
                </tr>
            </table>
            :
            (this.state.urlFieldData.field_pagetype === "taxonomy") ?
            <>
            <label style={{fontWeight: "bold"}} for="url">{this.state.urlFieldData.field_label}</label>               
            <div className="tools-engine mb-3" id="url">
                {(this.state.urlFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldData.field_instructions}</p> : ""}
                <input 
                    size="35"
                    type="url" 
                    id="url" 
                    name={this.state.urlFieldData.field_name} 
                    value={this.state.urlFieldData.field_value} 
                    placeholder={this.state.urlFieldData.field_placeholder}                   
                    onChange={(event)=>{this.state.urlFieldData.field_value = event.target.value; this.setState({urlFieldData: this.state.urlFieldData}); }} 
                />                
            </div>
            </>
            :
            (this.state.urlFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr className="float-left">
                    <th style={{fontWeight: "bold"}} for="url">{this.state.urlFieldData.field_label}</th>                
                    {(this.state.urlFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.urlFieldData.field_instructions}</p> : ""}
                    <td>
                        <input 
                            size="65" 
                            type="url" 
                            id="url" 
                            name={this.state.urlFieldData.field_name} 
                            value={this.state.urlFieldData.field_value} 
                            placeholder={this.state.urlFieldData.field_placeholder}                            
                            onChange={(event)=>{this.state.urlFieldData.field_value = event.target.value; this.setState({urlFieldData: this.state.urlFieldData}); }} 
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