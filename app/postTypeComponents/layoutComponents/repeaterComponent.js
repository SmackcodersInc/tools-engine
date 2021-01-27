import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class RepeaterComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            repeatFieldLabel: this.props.repeatFieldLabel,
            repeatFieldInstructions: this.props.repeatFieldInstructions,              
            repeatFieldPageType: this.props.repeatFieldPageType,  
            repeatFieldFields: JSON.parse(this.props.repeatFieldFields),              
        }    
    }

    render() {
        {console.log("Inside repeater Field")}
        return(
            (this.state.repeatFieldPageType === "post") ?
            // <div className="tools-engine mb-3" id="text">
            //     <label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</label><br></br>                
            //     {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
            //        {/* <div style={{border: "1px solid blue", width: "200px", height: "80px"}}></div>       */}   
            // </div>

            <table className="form-table">
            <tr>
            <th className="border" style={{fontWeight: "bold"}} for="text">First</th> 
            <th className="border" style={{fontWeight: "bold"}} for="text">second</th> 
            </tr>
            </table>

            // <div className="d-flex flex-row flex-wrap bd-highlight mb-3">
            //     <div className="border p-2 bd-highlight">Flex item 1</div>
            //     <div className="border p-2 bd-highlight">Flex item 2</div>
            //     <div className="p-2 bd-highlight">Flex item 3</div>
            // </div>

            :
            (this.state.repeatFieldPageType === "taxonomy") ?
            <div className="tools-engine mb-3" id="text">
                <label style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</label>               
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}     
            </div>
            :
            (this.state.repeatFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th>                
                    {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <td>
                        
                    </td>
                </tr>
            </table>
            :
            (this.state.repeatFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                <th style={{fontWeight: "bold"}} for="text">{this.props.repeatFieldLabel}</th> 
                {(this.state.repeatFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.repeatFieldInstructions}</p> : ""}
                    <td>
                        
                    </td>
                </tr>
            </table>
            :
            <div>
                
            </div>
        )
    }
}