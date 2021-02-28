import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class ImageComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            imageFieldData: JSON.parse(this.props.imageFieldParams),
        }  
    }

    runUploader(event, test) {
        let frame
        event.preventDefault()

        // If the media frame already exists, reopen it.
        if (frame) {
            frame.open()
            return
        }

        // Create a new media frame
        frame = wp.media.frames.file_frame = wp.media({
            title: 'Select',
            button: {
                text: 'Select',
            },
            multiple: false, // Set to true to allow multiple files to be selected  
            library: {
                type: test.state.imageFieldData.file_types
            },
        })

        frame.on('select', function() {
            // console.log('custom uploader', frame.state().get('selection').toJSON());
            //attachment = frame.state().get('selection').first().toJSON();
            var attachment = frame.state().get('selection').toJSON();
            test.state.imageFieldData.field_value = attachment[0].url;
            test.state.imageFieldData.field_id = attachment[0].id;
            test.setState({imageFieldData: test.state.imageFieldData});
        });

        // Finally, open the modal on click
        frame.open()
    }

    render() {
        {console.log("Inside image Field", this.state.imageFieldData.field_value)}

        return(
            (this.state.imageFieldData.field_pagetype ==="post") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}</label><br></br>                
                    {(this.state.imageFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                    {this.state.imageFieldData.field_value === "" ?
                        <img type="image" src={this.state.imageFieldData.field_value}/>
                    :
                        <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_value}/>
                    }

                    {this.state.imageFieldData.field_value === "" ||  this.state.imageFieldData.field_value == null ?
                        <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                    :
                        <button className="image-close-button" type="button"
                            onClick={(event)=>{
                                this.state.imageFieldData.field_value = "";
                                this.state.imageFieldData.field_id = "";
                                this.setState({imageFieldData: this.state.imageFieldData});
                            }} 
                        >Clear Image</button>               
                    }
                
                </div>
            :
            (this.state.imageFieldData.field_pagetype ==="taxonomy") ?
                <div className="tools-engine mb-3" id="image">
                    <label style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}</label>
                    {(this.state.imageFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p> : ""}
                    
                    <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                    {this.state.imageFieldData.field_value === "" ?
                        <img type="image" src={this.state.imageFieldData.field_value}/>
                    :
                        <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_value}/>
                    }

                    {this.state.imageFieldData.field_value === "" ?
                        <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                    :
                        <button className="image-close-button" type="button"
                            onClick={(event)=>{
                                this.state.imageFieldData.field_value = "";
                                this.state.imageFieldData.field_id = "";
                                this.setState({imageFieldData: this.state.imageFieldData});
                            }} 
                        >Clear Image</button>               
                    }
                </div>
            :
            (this.state.imageFieldData.field_pagetype ==="user" || this.state.imageFieldData.field_pagetype ==="taxonomy-edit") ?
                <table className="form-table">
                    <tr>
                        <th style={{fontWeight: "bold"}} for="image">{this.state.imageFieldData.field_label}</th><br></br>                
                        {(this.state.imageFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.imageFieldData.field_instructions}</p> : ""}
                        <td>
                            <input type="hidden" id="image-hidden" name={this.state.imageFieldData.field_name}  value={this.state.imageFieldData.field_id} ></input> 
                
                            {this.state.imageFieldData.field_value === "" ?
                                <img type="image" src={this.state.imageFieldData.field_value}/>
                            :
                                <img type="image" style={{width: this.state.imageFieldData.field_width}, {height: this.state.imageFieldData.field_height}} src={this.state.imageFieldData.field_value}/>
                            }

                            {this.state.imageFieldData.field_value === "" ?
                                <button className="image-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.runUploader(event, this)}>Add Image</button>               
                            :
                                <button className="image-close-button" type="button"
                                    onClick={(event)=>{
                                        this.state.imageFieldData.field_value = "";
                                        this.state.imageFieldData.field_id = "";
                                        this.setState({imageFieldData: this.state.imageFieldData});
                                    }} 
                                >Clear Image</button>               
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