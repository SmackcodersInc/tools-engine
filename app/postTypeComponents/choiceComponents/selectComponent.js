import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class SelectComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            selectFieldLabel: this.props.selectFieldLabel,
            selectFieldName: this.props.selectFieldName,
            selectFieldValue: this.props.selectFieldValue,
            selectFieldInstructions: this.props.selectFieldInstructions, 
            selectFieldOptions: JSON.parse(this.props.selectFieldOptions)           
        }   
    }

    render() {
        {console.log("Inside select Field")}
        {console.log("select array", this.state.selectFieldOptions)}
        return(
            <div className="wp-ultimate-custom-fields" id="select">
                <label style={{fontWeight: "bold"}} for="select">{this.state.selectFieldLabel}</label><br></br>                
                {(this.state.selectFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.selectFieldInstructions}</p> : ""}
                <select
                    className='select form-control'
                    name={this.state.selectFieldName}
                    value={this.state.selectFieldValue}
                    onChange={(event)=>{this.setState({selectFieldValue: event.target.value}); }}>
                    {this.state.selectFieldOptions.length != 0
                        ? this.state.selectFieldOptions.map(
                                (field, index) => {
                                    return (
                                        <option value={field}> 
                                            {field}
                                        </option>
                                    );
                                }
                            )
                        : undefined}
                </select>
            </div>
        )
    }
}