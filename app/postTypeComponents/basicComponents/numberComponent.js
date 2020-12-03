import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class NumberComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            numberFieldLabel: this.props.numberFieldLabel,
            numberFieldName: this.props.numberFieldName,
            numberFieldValue: this.props.numberFieldValue,
            numberFieldPlaceholder: this.props.numberFieldPlaceholder,
            numberFieldInstructions: this.props.numberFieldInstructions,               
        }    
    }

    render() {
        {console.log("Inside Number Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="number">
                <label style={{fontWeight: "bold"}} for="number">{this.state.numberFieldLabel}</label><br></br>                
                {(this.state.numberFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.numberFieldInstructions}</p> : ""} 
                <input 
                    className="form-control" 
                    type="number" 
                    id="number" 
                    name={this.state.numberFieldName} 
                    value={this.state.numberFieldValue} 
                    placeholder={this.state.numberFieldPlaceholder} 
                    onChange={(event)=>{this.setState({numberFieldValue: event.target.value}); }} 
                />                
            </div>
        )
    }
}