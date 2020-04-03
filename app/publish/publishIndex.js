import React, { Component} from 'react';
import { AppContext } from '../context';


export default class PublishIndex extends Component {
    static contextType = AppContext;

    constructor(props) {
        super(props);

        this.state = {
            loading: false,
            showFieldDetails: false,
            active: false,
        }
    }
    render() {
        return(
            <div>
                {/* {console.log("Clicked Publish div")}
                {console.log("Field Label Array", this.context.fieldLabelArray)} */}
            </div>
        )
    }

}