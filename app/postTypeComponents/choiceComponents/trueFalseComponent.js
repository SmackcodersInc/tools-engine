import React, { Component } from 'react';
import { AppContext } from '../../context.js';


export default class TrueFalseComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            trueFalseFieldLabel: this.props.trueFalseFieldLabel,
            trueFalseFieldName: this.props.trueFalseFieldName,
            trueFalseFieldValue: this.props.trueFalseFieldValue, 
            trueFalseFieldInstructions: this.props.trueFalseFieldInstructions,
            trueFalseFieldMessage: this.props.trueFalseFieldMessage, 
            truefalseCheck: (this.props.trueFalseFieldValue == 1) ? true : false,
            postType:"user"           
        }   
    }

    render() {
        {console.log("Inside true/false Field")}

        return(
            (this.state.postType === "post") ?
            <div className="checkbox" id="checkbox">
                <label style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldLabel}</label><br></br>                
                {(this.state.trueFalseFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldInstructions}</p> : ""}
                <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldName}  value={this.state.trueFalseFieldValue} ></input> 
                    <div>
                        <input
                            type='checkbox'
                            id='checkbox'
                            name={this.state.trueFalseFieldName}
                            value={this.state.trueFalseFieldValue} 
                            checked = {this.state.truefalseCheck}               
                            onChange={(event)=>{if(!event.target.checked) {this.setState({trueFalseFieldValue: 0}); this.setState({truefalseCheck: false});} else{this.setState({trueFalseFieldValue: 1}); this.setState({truefalseCheck: true});}}}
                        />
                        <span>{this.state.trueFalseFieldMessage}</span>
                       
                    </div>   
            </div>
            :
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="checkbox">{this.state.trueFalseFieldLabel}</th>               
                    {(this.state.trueFalseFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.trueFalseFieldInstructions}</p> : ""}
                    <td>                        
                        <input type="hidden" id="true-false-hidden" name={this.state.trueFalseFieldName}  value={this.state.trueFalseFieldValue} ></input> 
                        <div>
                            <input
                                className="ml-2"
                                type='checkbox'
                                id='checkbox'
                                name={this.state.trueFalseFieldName}
                                value={this.state.trueFalseFieldValue} 
                                checked = {this.state.truefalseCheck}               
                                onChange={(event)=>{if(!event.target.checked) {this.setState({trueFalseFieldValue: 0}); this.setState({truefalseCheck: false});} else{this.setState({trueFalseFieldValue: 1}); this.setState({truefalseCheck: true});}}}
                            />
                            <span>{this.state.trueFalseFieldMessage}</span>
                        </div> 
                    </td>
                </tr>  
            </table>    
        )
    }
}