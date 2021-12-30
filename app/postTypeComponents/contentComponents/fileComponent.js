import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class FileComponent extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);
        this.state = {
            fileFieldData: JSON.parse(this.props.fileFieldParams),
        }  
    }

    fileRunUploader(event, test) {
        let fileFrame
        event.preventDefault()

        // If the media frame already exists, reopen it.
        if (fileFrame) {
            fileFrame.open()
            return
        }

        // Create a new media frame
        fileFrame = wp.media.frames.file_frame = wp.media({
            title: 'Select',
            button: {
                text: 'Select',
            },
            multiple: false, // Set to true to allow multiple files to be selected  
            library: {
                //type: test.state.fileFieldData.file_types
                type: test.state.fileFieldData.file_types.map((excludeTypes) => { return excludeTypes }),
                post__not_in: test.state.fileFieldData.file_sizes.map((excludeIds) => { return excludeIds }),
            },
        })

        fileFrame.on('select', function() {
            // console.log('custom uploader', frame.state().get('selection').toJSON());
            //attachment = frame.state().get('selection').first().toJSON();
            var attachment = fileFrame.state().get('selection').toJSON();
            test.state.fileFieldData.file_title = attachment[0].title;
            test.state.fileFieldData.file_name = attachment[0].filename;
            test.state.fileFieldData.file_link = attachment[0].url;
            test.state.fileFieldData.file_size = attachment[0].filesizeHumanReadable;
            test.state.fileFieldData.field_value = attachment[0].id;
            test.setState({fileFieldData: test.state.fileFieldData});
        });

        // Finally, open the modal on click
        fileFrame.open()
    }

    showFileComponent(){

        return (
            <div className="file-wrap">
                <button type="button" class="file-close file_close_btn" aria-label="Close" onClick={(event)=>{ this.closeFunction(); } }>
                    <span aria-hidden="true">&times;</span>
                </button>
                <div className="file-icon">
                    <i class="fa fa-file-text" aria-hidden="true" style={{fontSize: "75px"}}></i>
                </div>
                <div className="file-info">
                    <p><strong>{this.state.fileFieldData.file_title}</strong></p>
                    <p><strong>File Name: </strong>
                        <a href={this.state.fileFieldData.file_link} target="_blank">{this.state.fileFieldData.file_name}</a>
                    </p>
                    <p><strong>File Size: </strong>
                        <span>{this.state.fileFieldData.file_size}</span>
                    </p>
                </div>	
            </div>
        );
    }

    closeFunction(){
        this.state.fileFieldData.field_value = "";
        this.state.fileFieldData.file_title = "";
        this.state.fileFieldData.file_name = "";
        this.state.fileFieldData.file_link = "";
        this.state.fileFieldData.file_size = "";
        this.setState({fileFieldData: this.state.fileFieldData});
    }

    render() {

        return(

            (this.state.fileFieldData.field_pagetype ==="post") ?
                <div className="tools-engine mb-3" id="file">
                   <label style={{fontWeight: "bold"}} for="file">{this.state.fileFieldData.field_label}{(this.state.fileFieldData.field_required) === true ? <span style={{color: "red"}}> *</span> : ""}</label><br></br>         
               {(this.state.fileFieldData.field_required_alert) === true ? <div style={{borderLeft: '6px solid red',padding: '10px',backgroundColor: '#FDEDEC', /* Red */color: 'red',marginBottom: '15px',}}>{this.state.fileFieldData.field_label} value is required</div> : ""}              
                    {(this.state.fileFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.fileFieldData.field_instructions}</p> : ""}

                    <input type="hidden" id="file-hidden" name={this.state.fileFieldData.field_name}  value={this.state.fileFieldData.field_value} ></input> 
            
                    {this.state.fileFieldData.field_value === "" ?
                        <button className="file-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.fileRunUploader(event, this)}>Add File</button>               
                    :
                        <>{this.showFileComponent()}</>             
                    }
                
                </div>
            :
            (this.state.fileFieldData.field_pagetype ==="taxonomy") ?
                <div className="tools-engine mb-3" id="file">
                    <label style={{fontWeight: "bold"}} for="file">{this.state.fileFieldData.field_label}</label>
                    {(this.state.fileFieldData.field_instructions) !== "" ? <p style={{color: "gray"}}>{this.state.fileFieldData.field_instructions}</p> : ""}
                    
                    <input type="hidden" id="file-hidden" name={this.state.fileFieldData.field_name}  value={this.state.fileFieldData.field_value} ></input> 

                    {this.state.fileFieldData.field_value === "" ?
                        <button className="file-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.fileRunUploader(event, this)}>Add File</button>               
                    :
                        <>{this.showFileComponent()}</>             
                    }
                </div>
            :
            (this.state.fileFieldData.field_pagetype ==="user" || this.state.fileFieldData.field_pagetype ==="taxonomy-edit") ?
                <table className="form-table">
                    <tr>
                        <th style={{fontWeight: "bold"}} for="file">{this.state.fileFieldData.field_label}</th><br></br>                
                        {(this.state.fileFieldData.field_instructions) !== "" ? <td className="user_group_table_td"><p style={{color: "gray"}}>{this.state.fileFieldData.field_instructions}</p></td> : ""}
                        <td>
                            <input type="hidden" id="file-hidden" name={this.state.fileFieldData.field_name}  value={this.state.fileFieldData.field_value} ></input> 
                
                            {this.state.fileFieldData.field_value === "" ?
                                <button className="file-button" style={{backgroundColor: "#00a699",color: "white"}} type="button" onClick={(event) => this.fileRunUploader(event, this)}>Add File</button>               
                            :
                                <>{this.showFileComponent()}</>             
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