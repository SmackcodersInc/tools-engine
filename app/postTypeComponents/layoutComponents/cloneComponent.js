import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class CloneComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = { 
            cloneFieldData: JSON.parse(this.props.cloneFieldParams),     
        }    
    }
    render() {
        {console.log("Inside Text Fieldclone", this.state.cloneFieldData)}
        return(
            <div>
                </div>

        )
    }

}