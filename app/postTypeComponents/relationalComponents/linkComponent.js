import React, { useState, Component } from 'react';
import { AppContext } from '../../context.js';
import Select from "react-select";
import Modal from 'react-modal';

const customStyles = {
    content : {
        top  : '10%',
        left : '30%',
        width : '40%',
    //   right                 : 'auto',
    //   bottom                : 'auto',
    //   marginRight           : '-50%',
    //   transform             : 'translate(-50%, -50%)'
    }
  };

export default class LinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
	    	this.state = {
             //   selectedOption: JSON.parse(this.props.linkFieldValue),
                linkFieldValue: JSON.parse(this.props.linkFieldValue),
                linkField: JSON.parse(this.props.linkFieldOptions),
                linkFieldName: this.props.linkFieldName,
                linkFieldLabel: this.props.linkFieldLabel,
            
                showModal: false,

                linkUrl: 'https://gitlab.com/smackcoders/wordpress/wp-ultimate-custom-fields/-/issues',
                linkText: 'Chandini',
                linkChecked: true,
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
    }

    render() {
        {console.log("Inside link Field", this.state.linkFieldValue)}
        {console.log("Inside linkvalue", this.state.selectedLink)}
    
        return(
          <div className='form-group'>
            <label style={{fontWeight: "bold"}} for="link">{this.state.linkFieldLabel}</label><br></br>
            
            <input type="hidden" id="link-hidden" name={this.state.linkFieldName}  value={JSON.stringify(this.state.selectedLink)}></input>

            <button className="link-select-button" type="button" onClick={this.handleOpenModal}>Select Link</button>               

            <Modal 
                isOpen={this.state.showModal}
                contentLabel="Minimal Modal Example"
                style={customStyles}
            >
                <button onClick={this.handleCloseModal}>Close Modal</button>
            
                <p>Enter the destination URL</p>

                <div className="link-url-element">
                    <label>
                        <span>URL</span>
                        <input className="link-url" type="text" value={this.state.linkUrl} onChange={(event)=>{this.setState({linkUrl: event.target.value}); this.state.selectedLink[0].url = event.target.value; this.setState({selectedLink: this.state.selectedLink});}} />
                    </label><br></br>
                </div>

                <div className="link-text-element">
                    <label>
                        <span>Link Text</span>
                        <input className="link-text" type="text" value={this.state.linkText} onChange={(event)=>{this.setState({linkText: event.target.value}); this.state.selectedLink[1].title = event.target.value; this.setState({selectedLink: this.state.selectedLink});}} />
                    </label><br></br>
                </div>

                <div className="link-checkbox-element">
                    <input type='checkbox' value="_blank" checked={this.state.linkChecked} onChange={(event)=>{if(!event.target.checked){this.setState({linkChecked: false});}else{this.setState({linkChecked: true}); this.state.selectedLink[2].target = '_blank'; this.setState({selectedLink: this.state.selectedLink});}}}/><label>Open link in a new tab</label>
                </div>

                <p>Or link to existing content</p>

                <Select
                    onChange={(value) => {console.log('valueee', value.label); 
                                          //  this.setState({selectedOption: value});  
                                            this.setState({linkUrl: value.value}); 
                                            this.setState({linkText: value.label});
                                            this.state.selectedLink[0].url = value.value;
                                            this.state.selectedLink[1].title = value.label;
                                            this.setState({selectedLink: this.state.selectedLink});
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
        )
    }
}