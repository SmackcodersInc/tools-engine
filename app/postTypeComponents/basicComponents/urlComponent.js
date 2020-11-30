import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class UrlComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            urlFieldLabel: this.props.urlFieldLabel,
            urlFieldName: this.props.urlFieldName,
            urlFieldValue: this.props.urlFieldValue,
            urlFieldPlaceholder: this.props.urlFieldPlaceholder              
        }    
    }

    render() {
        {console.log("Inside URL Field")}
        return(
            <div className="wp-ultimate-custom-fields" id="url">
                <label style={{fontWeight: "bold"}} for="url">{this.state.urlFieldLabel}</label><br></br>                
                <input 
                    className="form-control" 
                    type="url" 
                    id="url" 
                    name={this.state.urlFieldName} 
                    value={this.state.urlFieldValue} 
                    placeholder={this.state.urlFieldPlaceholder} 
                    onChange={(event)=>{this.setState({urlFieldValue: event.target.value}); }} 
                />                
            </div>
        )
    }
}