import React, { Component} from 'react';
import { AppContextFields } from '../contextFields';


export default class PublishIndex extends Component {
    static contextType = AppContextFields;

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
                {console.log("Clicked Publish div")}
                {console.log("Field Label Array", this.context.fieldLabelArray)}
            </div>
        )
    }

}