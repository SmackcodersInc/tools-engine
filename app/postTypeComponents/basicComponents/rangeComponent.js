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
        }    
    }

    render() {
        {console.log("Inside Range Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="range">
                <label style={{fontWeight: "bold"}} for="range">{this.state.rangeFieldLabel}</label><br></br>                
                {(this.state.rangeFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.rangeFieldInstructions}</p> : ""}
                <div className="d-flex">
                    <input className="form-control range-width" type="range" id="range" min={this.state.minimumRange} max={this.state.maximumRange} name={this.state.rangeFieldName} value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }} />                
                    <input className="form-control number-width" type="number" value={this.state.rangeFieldValue} onChange={(event)=>{this.setState({rangeFieldValue: event.target.value}); }}/>
                </div>
            </div>
        )
    }
}