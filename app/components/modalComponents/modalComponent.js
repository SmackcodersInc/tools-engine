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
                    <i class="fa fa-times float-right fa-lg p-1" aria-hidden="true" onClick={this.handleCloseModal}></i>
                    </Modal>

                 : ""
                }

            </div>
        )
    }
}