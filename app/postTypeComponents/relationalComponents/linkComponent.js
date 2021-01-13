import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import Modal from 'react-modal';

const customStyles = {
    content : {
        top  : '10%',
        left : '30%',
        width : '40%',
    }
  };

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
                linkFieldValue: JSON.parse(this.props.linkFieldValue),
                linkField: JSON.parse(this.props.linkFieldOptions),
                linkFieldName: this.props.linkFieldName,
                linkFieldLabel: this.props.linkFieldLabel,
                linkFieldInstructions: this.props.linkFieldInstructions, 
                linkFieldPageType: this.props.linkFieldPageType, 
            
                showModal: false,
                showLink: (JSON.parse(this.props.linkFieldValue)[0].url !== "") ? false : true,

                linkUrl: JSON.parse(this.props.linkFieldValue)[0].url,
                linkText: JSON.parse(this.props.linkFieldValue)[1].title,
                linkChecked: (JSON.parse(this.props.linkFieldValue)[2].target === "_blank") ? true : false,
                selectedLink: [ 
                                {"url": ""},
                                {"title": ""},
                                {"target": ""}                      
                              ] 

            }

            this.handleOpenModal = this.handleOpenModal.bind(this);
            this.handleCloseModal = this.handleCloseModal.bind(this);
    }

    handleOpenModal () {
        this.setState({ showModal: true });
    }
      
    handleCloseModal () {
        this.setState({ showModal: false });
        (this.state.linkFieldValue[0].url !== "") ? this.setState({ showLink: false }) : this.setState({ showLink: true });
    }

    render() {
        {console.log("Inside link Field", this.state.linkFieldValue)}
        {console.log("Inside linkvalue", this.state.selectedLink)}
    
        return(
            (this.state.linkFieldPageType === "post") ?
            <div className='form-group mb-3'>
                <label style={{fontWeight: "bold"}} for="link">{this.state.linkFieldLabel}</label><br></br>
                {(this.state.linkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.linkFieldInstructions}</p> : ""}
                <input type="hidden" id="link-hidden" name={this.state.linkFieldName}  value={JSON.stringify(this.state.linkFieldValue)}></input>

                {(this.state.showLink) ? 
                    <button className="link-select-button" type="button" onClick={this.handleOpenModal}>Select Link</button>               
                    : 

                    <div class="link-close-wrap">
                
                    <span class="link-close-title mx-2 mb-2">{this.state.linkFieldValue[1].title}</span>
                    <a class="link-close-url" href="" target="_blank">{this.state.linkFieldValue[0].url}</a>
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showLink: true});
                                                                                                        this.state.linkFieldValue = this.state.selectedLink; 
                                                                                                        this.setState({linkFieldValue: this.state.linkFieldValue});
                                                                                                        this.setState({linkUrl: ""});
                                                                                                        this.setState({linkText: ""});
                                                                                                        this.setState({linkChecked: false});
                                                                                                    }}></i>
                    <i class="fa fa-pencil float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showModal: true});}}></i>  
                    </div>
            
                }

                <Modal 
                    isOpen={this.state.showModal}
                    contentLabel="Minimal Modal Example"
                    style={customStyles}
                >
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                
                    <p>Enter the destination URL</p>

                    <div className="link-url-element">
                        <label>
                            <span>URL</span>
                            <input className="link-url" type="text" value={this.state.linkUrl} onChange={(event)=>{this.setState({linkUrl: event.target.value}); this.state.linkFieldValue[0].url = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                        </label><br></br>
                    </div>

                    <div className="link-text-element">
                        <label>
                            <span>Link Text</span>
                            <input className="link-text" type="text" value={this.state.linkText} onChange={(event)=>{this.setState({linkText: event.target.value}); this.state.linkFieldValue[1].title = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                        </label><br></br>
                    </div>

                    <div className="link-checkbox-element">
                        <input type='checkbox' value="_blank" checked={this.state.linkChecked} onChange={(event)=>{if(!event.target.checked){this.setState({linkChecked: false}); this.state.linkFieldValue[2].target = ""; this.setState({linkFieldValue: this.state.linkFieldValue});}else{this.setState({linkChecked: true}); this.state.linkFieldValue[2].target = '_blank'; this.setState({linkFieldValue: this.state.linkFieldValue});}}}/><label>Open link in a new tab</label>
                    </div>

                    <p>Or link to existing content</p>

                    <Select
                        onChange={(value) => {console.log('valueee', value.label); 
                                            //  this.setState({selectedOption: value});  
                                                this.setState({linkUrl: value.value}); 
                                                this.setState({linkText: value.label});
                                                this.state.linkFieldValue[0].url = value.value;
                                                this.state.linkFieldValue[1].title = value.label;
                                                this.setState({linkFieldValue: this.state.linkFieldValue});
                                            }}
                        isMulti = {false}
                        name={this.state.linkFieldName}
                        options={this.state.linkField}
                    // value = {this.state.selectedOption}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        menuIsOpen={true}
                        maxMenuHeight={230}
                    />

                </Modal>
            </div>
            :
            (this.state.linkFieldPageType === "user") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="link">{this.state.linkFieldLabel}</th>
                    {(this.state.linkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.linkFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="link-hidden" name={this.state.linkFieldName}  value={JSON.stringify(this.state.linkFieldValue)}></input>

                        {(this.state.showLink) ? 
                            <button className="link-select-button" type="button" onClick={this.handleOpenModal}>Select Link</button>               
                            : 

                            <div class="link-close-wrap">
                        
                            <span class="link-close-title mx-2 mb-2">{this.state.linkFieldValue[1].title}</span>
                            <a class="link-close-url" href="" target="_blank">{this.state.linkFieldValue[0].url}</a>
                            <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showLink: true});
                                                                                                                this.state.linkFieldValue = this.state.selectedLink; 
                                                                                                                this.setState({linkFieldValue: this.state.linkFieldValue});
                                                                                                                this.setState({linkUrl: ""});
                                                                                                                this.setState({linkText: ""});
                                                                                                                this.setState({linkChecked: false});
                                                                                                            }}></i>
                            <i class="fa fa-pencil float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showModal: true});}}></i>  
                            </div>
                    
                        }

                        <Modal 
                            isOpen={this.state.showModal}
                            contentLabel="Minimal Modal Example"
                            style={customStyles}
                        >
                            <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                        
                            <p>Enter the destination URL</p>

                            <div className="link-url-element">
                                <label>
                                    <span>URL</span>
                                    <input className="link-url" type="text" value={this.state.linkUrl} onChange={(event)=>{this.setState({linkUrl: event.target.value}); this.state.linkFieldValue[0].url = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                                </label><br></br>
                            </div>

                            <div className="link-text-element">
                                <label>
                                    <span>Link Text</span>
                                    <input className="link-text" type="text" value={this.state.linkText} onChange={(event)=>{this.setState({linkText: event.target.value}); this.state.linkFieldValue[1].title = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                                </label><br></br>
                            </div>

                            <div className="link-checkbox-element">
                                <input type='checkbox' value="_blank" checked={this.state.linkChecked} onChange={(event)=>{if(!event.target.checked){this.setState({linkChecked: false}); this.state.linkFieldValue[2].target = ""; this.setState({linkFieldValue: this.state.linkFieldValue});}else{this.setState({linkChecked: true}); this.state.linkFieldValue[2].target = '_blank'; this.setState({linkFieldValue: this.state.linkFieldValue});}}}/><label>Open link in a new tab</label>
                            </div>

                            <p>Or link to existing content</p>

                            <Select
                                onChange={(value) => {console.log('valueee', value.label); 
                                                    //  this.setState({selectedOption: value});  
                                                        this.setState({linkUrl: value.value}); 
                                                        this.setState({linkText: value.label});
                                                        this.state.linkFieldValue[0].url = value.value;
                                                        this.state.linkFieldValue[1].title = value.label;
                                                        this.setState({linkFieldValue: this.state.linkFieldValue});
                                                    }}
                                isMulti = {false}
                                name={this.state.linkFieldName}
                                options={this.state.linkField}
                            // value = {this.state.selectedOption}
                                className="basic-multi-select"
                                classNamePrefix="select"
                                menuIsOpen={true}
                                maxMenuHeight={230}
                            />

                        </Modal>
                    </td>
                </tr>
            </table> 
            :
            (this.state.linkFieldPageType === "taxonomy") ?
            <div className='form-group mb-3'>
                <label style={{fontWeight: "bold"}} for="link">{this.state.linkFieldLabel}</label>
                {(this.state.linkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.linkFieldInstructions}</p> : ""}
                <input type="hidden" id="link-hidden" name={this.state.linkFieldName}  value={JSON.stringify(this.state.linkFieldValue)}></input>

                {(this.state.showLink) ? 
                    <button className="link-select-button" type="button" onClick={this.handleOpenModal}>Select Link</button>               
                    : 

                    <div class="link-close-wrap">
                
                    <span class="link-close-title mx-2 mb-2">{this.state.linkFieldValue[1].title}</span>
                    <a class="link-close-url" href="" target="_blank">{this.state.linkFieldValue[0].url}</a>
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showLink: true});
                                                                                                        this.state.linkFieldValue = this.state.selectedLink; 
                                                                                                        this.setState({linkFieldValue: this.state.linkFieldValue});
                                                                                                        this.setState({linkUrl: ""});
                                                                                                        this.setState({linkText: ""});
                                                                                                        this.setState({linkChecked: false});
                                                                                                    }}></i>
                    <i class="fa fa-pencil float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showModal: true});}}></i>  
                    </div>
            
                }

                <Modal 
                    isOpen={this.state.showModal}
                    contentLabel="Minimal Modal Example"
                    style={customStyles}
                >
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                
                    <p>Enter the destination URL</p>

                    <div className="link-url-element">
                        <label>
                            <span>URL</span>
                            <input className="link-url" type="text" value={this.state.linkUrl} onChange={(event)=>{this.setState({linkUrl: event.target.value}); this.state.linkFieldValue[0].url = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                        </label><br></br>
                    </div>

                    <div className="link-text-element">
                        <label>
                            <span>Link Text</span>
                            <input className="link-text" type="text" value={this.state.linkText} onChange={(event)=>{this.setState({linkText: event.target.value}); this.state.linkFieldValue[1].title = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                        </label><br></br>
                    </div>

                    <div className="link-checkbox-element">
                        <input type='checkbox' value="_blank" checked={this.state.linkChecked} onChange={(event)=>{if(!event.target.checked){this.setState({linkChecked: false}); this.state.linkFieldValue[2].target = ""; this.setState({linkFieldValue: this.state.linkFieldValue});}else{this.setState({linkChecked: true}); this.state.linkFieldValue[2].target = '_blank'; this.setState({linkFieldValue: this.state.linkFieldValue});}}}/><label>Open link in a new tab</label>
                    </div>

                    <p>Or link to existing content</p>

                    <Select
                        onChange={(value) => {console.log('valueee', value.label); 
                                            //  this.setState({selectedOption: value});  
                                                this.setState({linkUrl: value.value}); 
                                                this.setState({linkText: value.label});
                                                this.state.linkFieldValue[0].url = value.value;
                                                this.state.linkFieldValue[1].title = value.label;
                                                this.setState({linkFieldValue: this.state.linkFieldValue});
                                            }}
                        isMulti = {false}
                        name={this.state.linkFieldName}
                        options={this.state.linkField}
                    // value = {this.state.selectedOption}
                        className="basic-multi-select"
                        classNamePrefix="select"
                        menuIsOpen={true}
                        maxMenuHeight={230}
                    />

                </Modal>
            </div>
            :
            (this.state.linkFieldPageType === "taxonomy-edit") ?
            <table className="form-table">
                <tr>
                    <th style={{fontWeight: "bold"}} for="link">{this.state.linkFieldLabel}</th>
                    {(this.state.linkFieldInstructions) !== "" ? <p style={{color: "gray"}}>{this.state.linkFieldInstructions}</p> : ""}
                    <td>
                        <input type="hidden" id="link-hidden" name={this.state.linkFieldName}  value={JSON.stringify(this.state.linkFieldValue)}></input>

                        {(this.state.showLink) ? 
                            <button className="link-select-button" type="button" onClick={this.handleOpenModal}>Select Link</button>               
                            : 

                            <div class="link-close-wrap">
                        
                            <span class="link-close-title mx-2 mb-2">{this.state.linkFieldValue[1].title}</span>
                            <a class="link-close-url" href="" target="_blank">{this.state.linkFieldValue[0].url}</a>
                            <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showLink: true});
                                                                                                                this.state.linkFieldValue = this.state.selectedLink; 
                                                                                                                this.setState({linkFieldValue: this.state.linkFieldValue});
                                                                                                                this.setState({linkUrl: ""});
                                                                                                                this.setState({linkText: ""});
                                                                                                                this.setState({linkChecked: false});
                                                                                                            }}></i>
                            <i class="fa fa-pencil float-right fa-lg p-1" aria-hidden="true" onClick={(event) => {this.setState({showModal: true});}}></i>  
                            </div>
                    
                        }

                        <Modal 
                            isOpen={this.state.showModal}
                            contentLabel="Minimal Modal Example"
                            style={customStyles}
                        >
                            <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                        
                            <p>Enter the destination URL</p>

                            <div className="link-url-element">
                                <label>
                                    <span>URL</span>
                                    <input className="link-url" type="text" value={this.state.linkUrl} onChange={(event)=>{this.setState({linkUrl: event.target.value}); this.state.linkFieldValue[0].url = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                                </label><br></br>
                            </div>

                            <div className="link-text-element">
                                <label>
                                    <span>Link Text</span>
                                    <input className="link-text" type="text" value={this.state.linkText} onChange={(event)=>{this.setState({linkText: event.target.value}); this.state.linkFieldValue[1].title = event.target.value; this.setState({linkFieldValue: this.state.linkFieldValue});}} />
                                </label><br></br>
                            </div>

                            <div className="link-checkbox-element">
                                <input type='checkbox' value="_blank" checked={this.state.linkChecked} onChange={(event)=>{if(!event.target.checked){this.setState({linkChecked: false}); this.state.linkFieldValue[2].target = ""; this.setState({linkFieldValue: this.state.linkFieldValue});}else{this.setState({linkChecked: true}); this.state.linkFieldValue[2].target = '_blank'; this.setState({linkFieldValue: this.state.linkFieldValue});}}}/><label>Open link in a new tab</label>
                            </div>

                            <p>Or link to existing content</p>

                            <Select
                                onChange={(value) => {console.log('valueee', value.label); 
                                                    //  this.setState({selectedOption: value});  
                                                        this.setState({linkUrl: value.value}); 
                                                        this.setState({linkText: value.label});
                                                        this.state.linkFieldValue[0].url = value.value;
                                                        this.state.linkFieldValue[1].title = value.label;
                                                        this.setState({linkFieldValue: this.state.linkFieldValue});
                                                    }}
                                isMulti = {false}
                                name={this.state.linkFieldName}
                                options={this.state.linkField}
                            // value = {this.state.selectedOption}
                                className="basic-multi-select"
                                classNamePrefix="select"
                                menuIsOpen={true}
                                maxMenuHeight={230}
                            />

                        </Modal>
                    </td>
                </tr>
            </table> 
            :
            <div>

            </div>
        )
    }
}