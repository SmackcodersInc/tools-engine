import React, { Component } from 'react';
import { AppContext } from '../../context.js';

export default class PageLinkComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showPageLinkComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="pagelink">Page Link</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.pageLinkIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showPageLinkComponentFields) ? this.setState({showPageLinkComponentFields: false}) : this.setState({showPageLinkComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.pageLinkIndex, 0, {"field_name": "pagelink"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="pagelink" name="pagelink" style={{display: (this.state.showPageLinkComponentFields) ? "none" : "block"}} />
                {(this.state.showPageLinkComponentFields) ?
                <>
                    <label for="pagelinklabel">Field Label</label>
                    <input type="text" id="pagelinklabel" name="pagelinklabel" onChange={(event) => {this.context.displayComponents[this.props.pageLinkIndex]["pagelinklabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="pagelinkname">Field Name</label>
                    <input type="text" id="pagelinkname" name="pagelinkname" onChange={(event) => {this.context.displayComponents[this.props.pageLinkIndex]["pagelinkname"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="pagelinkrequired">Required</label>
                    <input type="checkbox" id="pagelinkrequired" name="pagelinkrequired" onClick={(event)=>{ this.context.displayComponents[this.props.postObjectIndex]["pagelinkrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}