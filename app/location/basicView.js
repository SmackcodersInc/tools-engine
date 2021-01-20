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

    componentDidMount() {

    }

    async getPostTypes() {
        var formData = new FormData();        
        formData.set("action", "basicRulePosttype");
        formData.set("group_name", this.context.addNewFieldGroupName);

        try {
            const response = await axios({
                method: 'post',
                url: ajaxurl,
                data: formData,
                config: { headers: { 'Content-Type': 'multipart/form-data' } }
            });
            
            if(response.status === 200) {
                console.log("Post Types Response", response);
            }
        }        
        catch (e) {
            console.log(e)
        }

    }

    render() {
        return(
            <div className="row">
                <div className = "col-md-4">
                    <ul className="nav nav-pills flex-column">
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showPostTypes) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(true); this.context.setShowUsers(false); this.context.setShowTaxonomies(false); this.getPostTypes(); }}>Post Types</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showUsers) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(false); this.context.setShowUsers(true); this.context.setShowTaxonomies(false); }}>Users</a>
                        </li>
                        <li className="nav-item">
                            <a className={`nav-link ${(this.context.showTaxonomies) ? "active" : ""}`} href="#" onClick={(event)=>{ this.context.setShowPostTypes(false); this.context.setShowUsers(false); this.context.setShowTaxonomies(true); }}>Taxonomies</a>
                        </li>
                    </ul>
                </div>
                <div className="col-md-4">
                    <input type="checkbox" id="vehicle1" name="vehicle1" value="Bike" />
                    <label for="vehicle1"> I have a bike</label>
                    <br></br>
                    <input type="checkbox" id="vehicle2" name="vehicle2" value="Car" />
                    <label for="vehicle2"> I have a car</label>
                    <br></br>
                    <input type="checkbox" id="vehicle3" name="vehicle3" value="Boat" />
                    <label for="vehicle3"> I have a boat</label>
                    <br></br>
                </div>
                <div className="col-md-4">
                    <input type="checkbox" id="vehicle4" name="vehicle1" value="Bike" />
                    <label for="vehicle1"> I have a bike</label>
                    <br></br>
                    <input type="checkbox" id="vehicle5" name="vehicle2" value="Car" />
                    <label for="vehicle2"> I have a car</label>
                    <br></br>
                    <input type="checkbox" id="vehicle6" name="vehicle3" value="Boat" />
                    <label for="vehicle3"> I have a boat</label>
                    <br></br>
                </div>
            </div>

        )
    }
}