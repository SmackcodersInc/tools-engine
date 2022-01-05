import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class RangeComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            rangeFieldData: JSON.parse(this.props.rangeFieldParams),
            minimumRange: 0,
            maximumRange: 100,
        }    
        {(this.state.rangeFieldData.field_min == '') ? this.state.minimumRange = 0 : this.state.minimumRange = this.state.rangeFieldData.field_min}
        {(this.state.rangeFieldData.field_max == '') ? this.state.maximumRange = 100 : this.state.maximumRange = this.state.rangeFieldData.field_max}
    }

    componentDidUpdate(prevProps){
        if (prevProps.rangeFieldParams !== this.props.rangeFieldParams) {
            this.setState({rangeFieldData: JSON.parse(this.props.rangeFieldParams)})
        }
    }

    render() {
        
        return(
            (this.state.rangeFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="range">
               <label style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldData.field_label}{(this.state.rangeFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.rangeFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.rangeFieldData.field_label} value is required</div> : ""}           
                {(this.state.rangeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldData.field_instructions}</p> : ""}
                <div className="d-flex">
                    {(this.state.rangeFieldData.field_prepend) !== "" ?
                        <div className="mt-2 mr-2">{this.state.rangeFieldData.field_prepend}</div>
                    : ""
                    }
                    <input 
                        className="form-control range-width" 
                        type="range" 
                        id="range" 
                        min={this.state.minimumRange} 
                        max={this.state.maximumRange} 
                        step = {this.state.rangeFieldData.field_stepsize}
                        name={this.state.rangeFieldData.field_name} 
                        value={(this.state.rangeFieldData.field_value) !=''?this.state.rangeFieldData.field_value:0} 
                        onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                    />                
                    <input 
                        className="form-control number-width" 
                        type="number"
                        step={this.state.rangeFieldData.field_stepsize} 
                        min={this.state.minimumRange} 
                        max={this.state.maximumRange} 
                        value={(this.state.rangeFieldData.field_value) !=0?this.state.rangeFieldData.field_value:''}
                        onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                    />                
                    {(this.state.rangeFieldData.field_append) !== "" ?
                        <div className="mt-2 ml-2">{this.state.rangeFieldData.field_append}</div>
                    : ""
                    }
                </div>
            </div>
            :
            (this.state.rangeFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldData.field_label}</th>                
                    {(this.state.rangeFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.rangeFieldData.field_instructions}</p></td> : ""}
                    <td className="d-flex">
                        {(this.state.rangeFieldData.field_prepend) !== "" ?
                            <div className="mt-2 mr-2 form-control">{this.state.rangeFieldData.field_prepend}</div>
                        : ""
                        }
                        <input 
                            size="45"
                            type="range" 
                            id="range" 
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            step = {this.state.rangeFieldData.field_stepsize}
                            name={this.state.rangeFieldData.field_name} 
                            value={(this.state.rangeFieldData.field_value) !=''?this.state.rangeFieldData.field_value:0} 
                            onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                        />               
                        <input 
                            size="5"
                            className="ml-2"
                            type="number" 
                            step={this.state.rangeFieldData.field_stepsize}
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            value={(this.state.rangeFieldData.field_value) !=0?this.state.rangeFieldData.field_value:''} 
                            onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                        />
                        {(this.state.rangeFieldData.field_append) !== "" ?
                            <div className="mt-2 ml-2 form-control">{this.state.rangeFieldData.field_append}</div>
                        : ""
                        } 
                   </td>
                </tr>
            </table>
            :
            (this.state.rangeFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="range">
                <label style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldData.field_label}</label>               
                {(this.state.rangeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldData.field_instructions}</p> : ""}
                <div className="">
                    {(this.state.rangeFieldData.field_prepend) !== "" ?
                        <div className="form-control" style={{width:"100%",textAlign:"center",background:"#e9ecef"}}>{this.state.rangeFieldData.field_prepend}</div>
                    : ""
                    }
                    <div className="d-flex">
                    <input 
                        width="20" 
                        type="range" 
                        id="range" 
                        min={this.state.minimumRange} 
                        max={this.state.maximumRange} 
                        step={this.state.rangeFieldData.field_stepsize}
                        name={this.state.rangeFieldData.field_name} 
                        value={(this.state.rangeFieldData.field_value) !=''?this.state.rangeFieldData.field_value:0}  
                        onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                    />                
                    <input 
                        className="form-control ml-2" 
                        type="number" style={{width:"100%"}} 
                        step={this.state.rangeFieldData.field_stepsize}
                        min={this.state.minimumRange} 
                        max={this.state.maximumRange} 
                        value={(this.state.rangeFieldData.field_value) !=0?this.state.rangeFieldData.field_value:''}  
                        onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                    />
                    </div>
                    {(this.state.rangeFieldData.field_append) !== "" ?
                        <div className="form-control" style={{width:"100%",textAlign:"center",background:"#e9ecef"}}>{this.state.rangeFieldData.field_append}</div>
                    : ""
                    }
                </div>
            </div>
            :
            (this.state.rangeFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldData.field_label}</th>                
                    {(this.state.rangeFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldData.field_instructions}</p> : ""}
                    <td className="d-flex">
                        {(this.state.rangeFieldData.field_prepend) !== "" ?
                            <div className="mt-2 mr-2">{this.state.rangeFieldData.field_prepend}</div>
                        : ""
                        }
                        <input 
                            size="45"
                            type="range" 
                            id="range" 
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            step={this.state.rangeFieldData.field_stepsize}
                            name={this.state.rangeFieldData.field_name} 
                            value={(this.state.rangeFieldData.field_value) !=''?this.state.rangeFieldData.field_value:0}  
                            onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                        />               
                        <input 
                            style={{width:"3.9em"}}
                            className="ml-2"
                            type="number" 
                            step={this.state.rangeFieldData.field_stepsize}
                            min={this.state.minimumRange} 
                            max={this.state.maximumRange} 
                            value={(this.state.rangeFieldData.field_value) !=0?this.state.rangeFieldData.field_value:''}  
                            onChange={(event)=>{this.state.rangeFieldData.field_value = event.target.value; this.setState({rangeFieldData: this.state.rangeFieldData}); }} 
                        />
                        {(this.state.rangeFieldData.field_append) !== "" ?
                            <div className="mt-2 ml-2">{this.state.rangeFieldData.field_append}</div>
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