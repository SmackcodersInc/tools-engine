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
                showModal: false,
            }

            this.handleOpenModal = this.handleOpenModal.bind(this);
            this.handleCloseModal = this.handleCloseModal.bind(this);
    }

    handleOpenModal () {
        this.setState({ showModal: true });
    }
      
    handleCloseModal () {
        this.setState({ showModal: false });
    }

    render() {
        {console.log("Inside modal Field")}
        
        return(
            
            <div className='form-group'>
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ 
                                        this.setState({ showModal: true}); 
                                    }
                            } 
                >
                    Add Field
                </button>
                
                <button 
                    type="button" 
                    style={{backgroundColor: "#00a699",color: "white"}}
                    className="btn btn-light btn-sm border float-right text-center" 
                    onClick={(event)=>{ 
                                
                                    }
                            } 
                >
                    Add Group
                </button>
                
                <br></br>

                {(this.state.showModal) ? 
                    <Modal 
                        isOpen={this.state.showModal}
                        contentLabel="Minimal Modal Example"
                        style={customStyles}  
                    >
                        <h2>Fields</h2>
                        <ul className="nav nav-pills flex-column">
                            <li class="nav-item">
                                <a className={`nav-link ${(this.state.showBasicFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: true, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false }); this.setState({ selected: getItems(["Text", "TextArea", "Wysiwyg", "Number", "Email", "Image"]) }); }}>Basic</a>
                            </li>
                            <li class="nav-item">
                                <a className={`nav-link ${(this.state.showAdvancedFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: true, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Google Map", "File", "oEmbed", "Color Picker", "Date Time Picker", "Range", "Password"])}); }}>Advanced</a>
                            </li>
                            <li class="nav-item">
                                <a className={`nav-link ${(this.state.showOptionsFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: true, showRelationshipFields: false, showLayoutFields: false}); this.setState({selected: getItems(["Select", "Checkbox", "Radio Button", "Button Group", "True/False"])}); }} >Options</a>
                            </li>
                            <li class="nav-item">
                                <a className={`nav-link ${(this.state.showRelationshipFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: true, showLayoutFields: false}); this.setState({selected: getItems(["Link", "Post Object", "Url", "Relationship", "Taxonomy", "User"])}); }}>Relationship</a>
                            </li>
                            <li class="nav-item">
                                <a className={`nav-link ${(this.state.showLayoutFields) ? "active" : "" }`} href="#" onClick={(event) => { this.setState({showBasicFields: false, showAdvancedFields: false, showOptionsFields: false, showRelationshipFields: false, showLayoutFields: true}); this.setState({selected: getItems(["Message", "Accordion", "Tab", "Group"])}); }}>Layout</a>
                            </li>
                        </ul>
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                    </Modal>

                 : ""
                }

            </div>
        )
    }
}