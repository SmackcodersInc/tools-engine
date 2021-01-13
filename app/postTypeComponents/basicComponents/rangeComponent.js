import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class RangeComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            rangeFieldLabel: this.props.rangeFieldLabel,
            rangeFieldName: this.props.rangeFieldName,
            rangeFieldValue: this.props.rangeFieldValue,
            minimumRange: 0,
            maximumRange: 100,
            rangeFieldInstructions: this.props.rangeFieldInstructions,                
            rangeFieldPrepend: (this.props.rangeFieldPrepend == null || this.props.rangeFieldPrepend == '<empty string>') ? "" : this.props.rangeFieldPrepend,
            rangeFieldAppend: (this.props.rangeFieldAppend == null || this.props.rangeFieldAppend == '<empty string>') ? "" : this.props.rangeFieldAppend, 
            rangeFieldPageType: this.props.rangeFieldPageType,               
        }    
    }

    render() {
        {console.log("Inside Range Field")}
        return(
            (this.state.rangeFieldPageType === "post") ?
            <div className="wp-ultimate-custom-fields mb-3" id="range">
                <label style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldLabel}</label><br></br>                
                {(this.state.rangeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldInstructions}</p> : ""}
                <div className="d-flex">
                    {(this.state.rangeFieldPrepend) !== "" ?
                        <div className="mt-2 mr-2">{this.state.rangeFieldPrepend}</div>
                    : ""
                    }
                    <input className="form-control range-width" type="range" id="range" min={this.state.minimumRange} max={this.state.maximumRange} name={this.state.rangeFieldName} value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }} />                
                    <input className="form-control number-width" type="number" value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }}/>                
                    {(this.state.rangeFieldAppend) !== "" ?
                        <div className="mt-2 ml-2">{this.state.rangeFieldAppend}</div>
                    : ""
                    }
                </div>
            </div>
            :
            (this.state.rangeFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldLabel}</th>                
                    {(this.state.rangeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldInstructions}</p> : ""}
                    <td className="d-flex">
                        {(this.state.rangeFieldPrepend) !== "" ?
                            <div className="mt-2 mr-2">{this.state.rangeFieldPrepend}</div>
                        : ""
                        }
                        <input 
                            size="45"
                            type="range" 
                            id="range" 
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            name={this.state.rangeFieldName} 
                            value={this.state.rangeFieldValue} 
                            onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }} 
                        />               
                        <input 
                            size="5"
                            className="ml-2"
                            type="number" 
                            value={this.state.rangeFieldValue} 
                            onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }}
                        />
                        {(this.state.rangeFieldAppend) !== "" ?
                            <div className="mt-2 ml-2">{this.state.rangeFieldAppend}</div>
                        : ""
                        } 
                   </td>
                </tr>
            </table>
            :
            (this.state.rangeFieldPageType === "taxonomy") ?
            <div className="wp-ultimate-custom-fields mb-3" id="range">
                <label style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldLabel}</label>               
                {(this.state.rangeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldInstructions}</p> : ""}
                <div className="d-flex">
                    {(this.state.rangeFieldPrepend) !== "" ?
                        <div className="mt-2 mr-2">{this.state.rangeFieldPrepend}</div>
                    : ""
                    }
                    <input width="20" type="range" id="range" min={this.state.minimumRange} max={this.state.maximumRange} name={this.state.rangeFieldName} value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }} />                
                    <input className="form-control ml-2" type="number" style={{width:"3.9em"}} value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }}/>
                    {(this.state.rangeFieldAppend) !== "" ?
                        <div className="mt-2 ml-2">{this.state.rangeFieldAppend}</div>
                    : ""
                    }
                </div>
            </div>
            :
            (this.state.rangeFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldLabel}</th>                
                    {(this.state.rangeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldInstructions}</p> : ""}
                    <td className="d-flex">
                        {(this.state.rangeFieldPrepend) !== "" ?
                            <div className="mt-2 mr-2">{this.state.rangeFieldPrepend}</div>
                        : ""
                        }
                        <input 
                            size="45"
                            type="range" 
                            id="range" 
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            name={this.state.rangeFieldName} 
                            value={this.state.rangeFieldValue} 
                            onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }} 
                        />               
                        <input 
                            style={{width:"3.9em"}}
                            className="ml-2"
                            type="number" 
                            value={this.state.rangeFieldValue} 
                            onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }}
                        />
                        {(this.state.rangeFieldAppend) !== "" ?
                            <div className="mt-2 ml-2">{this.state.rangeFieldAppend}</div>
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