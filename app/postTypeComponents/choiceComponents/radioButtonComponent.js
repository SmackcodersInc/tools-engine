import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import { toast } from 'react-toastify';
import axios from 'axios';


export default class RadioButtonComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            radioButtonFieldData: JSON.parse(this.props.radioButtonFieldParams),    
            customvalue: '',
        }    
        
    }

    componentDidUpdate(prevProps){
        if (prevProps.radioButtonFieldParams !== this.props.radioButtonFieldParams) {
            this.setState({radioButtonFieldData: JSON.parse(this.props.radioButtonFieldParams)})
        }
    }

    checkSelectedOptions(field,index) {
        if(this.state.radioButtonFieldData.field_value != '') {
          if(field === this.state.radioButtonFieldData.field_value) {
                return true;
          }else{
                return false;
            }
        }
        if(this.state.radioButtonFieldData.field_value == '' && this.state.radioButtonFieldData.checked == 'Yes'){
            if(field === this.state.radioButtonFieldData.field_value) {
                return true;
          }else{
                return false;
            }
        }
        if(this.state.radioButtonFieldData.field_value == '' && this.state.radioButtonFieldData.checked == 'No')
        {
            if(index == 0) {
                return true;
            }
        }
    }

    DynamicOptions() {
        var returndata = 
        <div className="radio_btn_text">
        <input type = "text" id = 'customradio_options' name = 'customradio_options'
        value = {this.state.customvalue}
        onChange={(event)=>{this.state.customvalue = event.target.value; this.setState({customvalue: this.state.customvalue}); }} 
        ></input>
        <button style={{backgroundColor: "#00a699",color: "white",marginLeft: "20px"}} type = 'button' name = "createOptions" 
        className="btn btn-dark"
        onClick = {(event) => this.createNewOptions(event)}>{'Add'}</button>
        </div>
    return returndata;
    }

    async createNewOptions() {      
        if(this.state.customvalue != '') {
            if(!this.state.radioButtonFieldData.field_params.includes(this.state.customvalue)) {
            var formData = new FormData();
            formData.set('action', 'UpdatePostContent');
            formData.set('new_option', this.state.customvalue);
            formData.set('name',this.state.radioButtonFieldData.field_name);
            formData.set("securekey", window.smack_tools_engine_object.nonce);
            
            try {
                const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
                });
                if(response.data.message == "Added") {
                        this.state.radioButtonFieldData.field_params.push(this.state.customvalue);
                        this.setState({radioButtonFieldData:this.state.radioButtonFieldData});
                        this.setState({customvalue:''});    
                    }
                }
            catch(e) {
                console.log("Exception",e)
            }
        }
            else {
                toast.info("Choice is already added.Enter new choice.")
            }
        }
    }

    render() {
        return(
            (this.state.radioButtonFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="radioButton">
               <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}{(this.state.radioButtonFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.radioButtonFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.radioButtonFieldData.field_label} value is required</div> : ""}              
                {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`} style={(this.state.radioButtonFieldData.field_layout) == "true" ? {height: '45px'} : {}}>
                    {this.state.radioButtonFieldData.field_params.map(
                        (field, index) => {
                            return (
                                (field !== '') ?
                                <div className="post_page_radio_btn">
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                        name={this.state.radioButtonFieldData.field_name}
                                        value={this.state.radioButtonFieldData.field_value}  
                                        onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                        checked = {this.checkSelectedOptions(field,index)} 
                                    />
                                    <label>{field}</label>
                                </div>
                                :
                                ''
                            );
                        })
                    }
                    {this.state.radioButtonFieldData.create_options ? this.DynamicOptions() : ''}
                </div>
            </div>
            :
            (this.state.radioButtonFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</th>                
                    {(this.state.radioButtonFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldData.field_params.map(
                                (field, index) => {
                                    return (
                                        (field !== '') ?
                                        <div className="row user_radio_btn">
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": "",marginTop:"3px"}}  
                                                name={this.state.radioButtonFieldData.field_name}
                                                value={this.state.radioButtonFieldData.field_value}  
                                                onChange={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                                checked = {this.checkSelectedOptions(field,index)} 
                                            />
                                            <label>{field}</label>
                                        </div>
                                        : ''
                                    );
                                })
                            }
                            {this.state.radioButtonFieldData.create_options ? this.DynamicOptions() : ''}
                        </div>
                    </td>
                </tr>
            </table>
            :
            (this.state.radioButtonFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="radioButton">
                <label style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</label>                
                {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                    {this.state.radioButtonFieldData.field_params.map(
                        (field, index) => {
                            return (
                                (field !== '') ?
                                <div className="row">
                                    <input
                                        type='radio'
                                        id='radioButton'
                                        style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": "",marginTop:"5px"}}  
                                        name={this.state.radioButtonFieldData.field_name}
                                        value={this.state.radioButtonFieldData.field_value} 
                                        onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                        checked = {this.checkSelectedOptions(field,index)} 
                                    />
                                    <label>{field}</label>
                                </div>
                                : ''
                            );
                        })
                    }
                    {this.state.radioButtonFieldData.create_options ? this.DynamicOptions() : ''}
                </div>
            </div>
            :
            (this.state.radioButtonFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="radioButton">{this.state.radioButtonFieldData.field_label}</th>                
                    {(this.state.radioButtonFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.radioButtonFieldData.field_instructions}</p> : ""}
                    <td>
                        <div className={`${(this.state.radioButtonFieldData.field_layout) == "true" ? "d-flex" : "radiobutton-layout"}`}>
                            {this.state.radioButtonFieldData.field_params.map(
                                (field, index) => {
                                    return (
                                        (field !== '') ?
                                        <div className="row">
                                            <input
                                                type='radio'
                                                id='radioButton'
                                                style= {{marginLeft: (this.state.radioButtonFieldData.field_layout) ? "10px": ""}}  
                                                name={this.state.radioButtonFieldData.field_name}
                                                value={this.state.radioButtonFieldData.field_value}                                                
                                                onClick={(event)=>{this.state.radioButtonFieldData.field_value = field; this.setState({radioButtonFieldData: this.state.radioButtonFieldData}); }} 
                                                checked = {this.checkSelectedOptions(field)} 
                                            />
                                            <label>{field}</label>
                                        </div>
                                        : ''
                                    );
                                })
                            }
                            {this.state.radioButtonFieldData.create_options ? this.DynamicOptions() : ''}
                        </div>
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}