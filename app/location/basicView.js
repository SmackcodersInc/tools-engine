import React, { Component} from 'react';
import { AppContext } from '../context';
import Select from 'react-select';
import axios from 'axios';


export default class BasicView extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false, 
            postTypes: [
                            { label: "Posts", checked: "true" },
                            { label: "Pages", checked: "true" }
                        ]       
        }  
    }   

    render() {
        return(
            <div className="d-flex mt-2">
                <div className = "col-md-4 nopadding">
                    <ul className="nav nav-pills flex-column pl-2">
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showPostTypes) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(true); this.context.setShowUsers(false); this.context.setShowTaxonomies(false); }}>Post Types</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showUsers) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(false); this.context.setShowUsers(true); this.context.setShowTaxonomies(false); }}>Users</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showTaxonomies) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(false); this.context.setShowUsers(false); this.context.setShowTaxonomies(true);  }}>Taxonomies</a>
                        </li>
                    </ul>
                </div>
                <div className="col-md-8 d-flex flex-wrap scroll-assign-to nopadding ram">
                    {(this.context.showPostTypes && this.context.postTypesFields.length > 0) ? 
                        this.context.postTypesFields.map((postTypes, indexPostTypes) => {
                            return(
                                <div className="col-md-6">
                                    <input 
                                        type="checkbox" 
                                        id={`${postTypes.label}-${indexPostTypes}`} 
                                        checked={postTypes.selected} 
                                        onClick={(event)=>{ 
                                            if(postTypes.selected) {
                                                this.context.postTypesFields[indexPostTypes].selected = false
                                                this.context.setPostTypesFields(this.context.postTypesFields);
                                            }
                                            else {
                                                this.context.postTypesFields[indexPostTypes].selected = true
                                                this.context.setPostTypesFields(this.context.postTypesFields);
                                            }
                                        }}
                                    />
                                    <label for={postTypes.label} className="mt-2">{postTypes.label}</label>
                                </div>
                            )
                        })
                    :
                    (this.context.showUsers && this.context.users.length > 0)  ?
                        this.context.users.map((users, indexUsers) => {
                            return(
                                <div className="col-md-6">
                                    <input 
                                        type="checkbox" 
                                        id={`${users.label}-${indexUsers}`} 
                                        checked={users.selected} 
                                        onClick={(event)=>{ 
                                            if(users.selected) {
                                                this.context.users[indexUsers].selected = false
                                                this.context.setUsers(this.context.users);
                                            }
                                            else {
                                                this.context.users[indexUsers].selected = true
                                                this.context.setUsers(this.context.users);
                                            }
                                        }}
                                    />
                                    <label for={users.label} className="mt-2">{users.label}</label>
                                </div>
                            )
                        })
                    :
                    (this.context.showTaxonomies && this.context.taxonomies.length > 0)  ?
                        this.context.taxonomies.map((taxonomies, indexTaxonomies) => {
                            return(
                                <div className="col-md-6">
                                    <input 
                                        type="checkbox" 
                                        id={`${taxonomies.label}-${indexTaxonomies}`} 
                                        checked={taxonomies.selected}
                                        onClick={(event)=>{ 
                                            if(taxonomies.selected) {
                                                this.context.taxonomies[indexTaxonomies].selected = false
                                                this.context.setTaxonomies(this.context.taxonomies);
                                            }
                                            else {
                                                this.context.taxonomies[indexTaxonomies].selected = true
                                                this.context.setTaxonomies(this.context.taxonomies);
                                            }
                                        }} 
                                    />
                                    <label for={taxonomies.label} className="mt-2">{taxonomies.label}</label>
                                </div>
                            )
                        })
                    :
                    "" }
                </div>
            </div>      

        )
    }
}