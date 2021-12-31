import React, { Component } from 'react';
import { AppContext } from '../../context.js';
import { SketchPicker } from 'react-color';


export default class ColorPickerComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            showColorPicker: false,    
            color: 'red' ,
            colorFieldData: JSON.parse(this.props.colorFieldParams),        
        }
        this.handleChange = this.handleChange.bind(this);   
    }

    componentDidUpdate(prevProps){
        if (prevProps.colorFieldParams !== this.props.colorFieldParams) {
            this.setState({colorFieldData: JSON.parse(this.props.colorFieldParams)})
        }
    }

    handleChange(color, c) {
        //this.setState({ colorFieldValue: color.hex });
        this.state.colorFieldData.field_value = color.hex;
        this.setState({ colorFieldData: this.state.colorFieldData });
    }

    render() {
        {console.log("Inside colorPicker Field")}
        return(
            (this.state.colorFieldData.field_pagetype === "post") ?
            <div className="tools-engine mb-3" id="colorpicker">
               <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}{(this.state.colorFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.colorFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.colorFieldData.field_label} value is required</div> : ""}             
                {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldData.field_value}}/>
                    <button className="colorpicker-select-button" type="button" onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               
                    <input type="hidden" id="color-hidden" name={this.state.colorFieldData.field_name}  value={this.state.colorFieldData.field_value}></input>

                    { (this.state.showColorPicker) ? 
                        <>
                         {console.log('finally', this.state.colorFieldData)}
                            <input className="colorpicker-text ml-2" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/><br></br>
                            <SketchPicker
                                id="colorpicker"
                                className="colorpicker-wrap"
                                name={this.state.colorFieldData.field_name} 
                                value={this.state.colorFieldData.field_value}
                                color={this.state.colorFieldData.field_value}
                                onChange={this.handleChange}
                                onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                            />
                            <button className="mt-2 close_color_picker" type="button" style={{width:'100px',height:'28px'}}  onClick={(event)=>{this.setState({showColorPicker:false});}}>Close Field</button>
                        </>
                    : ""}
                </div>
            </div>
            :
            (this.state.colorFieldData.field_pagetype === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</th>                
                    {(this.state.colorFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p></td> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldData.field_value, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{height:'30px'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                        <input type="hidden" id="color-hidden" name={this.state.colorFieldData.field_name}  value={this.state.colorFieldData.field_value}></input>
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/> */}
                                <input className="ml-2" style={{width: "10%"}} type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                                <SketchPicker
                                    id="colorpicker"
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldData.field_name} 
                                    value={this.state.colorFieldData.field_value}
                                    color={this.state.colorFieldData.field_value}
                                    onChange={this.handleChange}
                                    onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                                />
                                <button className="mt-2 close_color_picker" type="button" style={{width:'100px',height:'28px'}}  onClick={(event)=>{this.setState({showColorPicker:false});}}>Close Field</button>
                            </>
                        : ""}
                    </td>
                </tr>
            </table>
            :
            (this.state.colorFieldData.field_pagetype === "taxonomy") ?
            <div className="tools-engine mb-3" id="colorpicker">
                <label style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</label>               
                {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                <div>
                    <input type="text" className="colorpicker-color" style={{backgroundColor: this.state.colorFieldData.field_value,height:'25px'}}/>
                    <button className="colorpicker-select-button" type="button" style={{marginLeft:'50px'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>               
                    <input type="hidden" id="color-hidden" name={this.state.colorFieldData.field_name}  value={this.state.colorFieldData.field_value}></input>

                { (this.state.showColorPicker) ? 
                    <>
                        <input className="colorpicker-text ml-2" type="text" style={{height:'25px',width:'8%'}} name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/><br></br>
                        <button className="float-right close_color_picker" type="button" style={{width:'100px',height:'28px'}}  onClick={(event)=>{this.setState({showColorPicker:false});}}>Close Field</button>
                        <SketchPicker
                            id="colorpicker"
                            className="colorpicker-wrap"
                            name={this.state.colorFieldData.field_name} 
                            value={this.state.colorFieldData.field_value}
                            color={this.state.colorFieldData.field_value}
                            onChange={this.handleChange}
                            onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                        />
                     </>
                : ""}
                </div> 
            </div>
            :
            (this.state.colorFieldData.field_pagetype === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="colorpicker">{this.state.colorFieldData.field_label}</th>                
                    {(this.state.colorFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.colorFieldData.field_instructions}</p> : ""}
                    <td>
                        <input type="text" style={{backgroundColor: this.state.colorFieldData.field_value, position: 'inherit', width:'5%'}}/>
                        <button className="colorpicker-select-button ml-2" type="button" style={{marginLeft: 'inherit'}} onClick={(event)=>{this.setState({showColorPicker: true}); }}>Select Color</button>                
                        <input type="hidden" id="color-hidden" name={this.state.colorFieldData.field_name}  value={this.state.colorFieldData.field_value}></input>
                  
                        { (this.state.showColorPicker) ? 
                            <>
                                {/* <input className="colorpicker-text ml-5" type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/> */}
                                <input className="ml-2" style={{width: "14%"}} type="text" name={this.state.colorFieldData.field_name} value={this.state.colorFieldData.field_value}/>
                                <SketchPicker
                                    id="colorpicker"
                                    styles={{height:'30px'}}
                                    className="colorpicker-wrap mt-2"
                                    name={this.state.colorFieldData.field_name} 
                                    value={this.state.colorFieldData.field_value}
                                    color={this.state.colorFieldData.field_value}
                                    onChange={this.handleChange}
                                    onMouseDown={(event) => {this.setState({showColorPicker: false}); }}
                                />
                                <button className="mt-2 close_color_picker" type="button" style={{width:'100px',height:'28px'}}  onClick={(event)=>{this.setState({showColorPicker:false});}}>Close Field</button>
                            </>
                        : ""}
                    </td>
                </tr>
            </table>
            :
            <div>

            </div>
        )
    }
}