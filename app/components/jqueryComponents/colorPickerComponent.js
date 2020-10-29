import { AppContext } from '../../context.js';

export default class ColorPickerComponent extends Component {
    static contextType = AppContext;
    constructor(props) {
        super(props);
		this.state = {
            showColorPickerComponentFields: false,
        }
    }

    render() {
        return(
            <div className="border rounded" id="text">
                <label for="colorpicker">Time Picker</label><br></br>
                <i class="fa fa-times float-right" aria-hidden="true" onClick={(event) => {this.context.displayComponents.splice(this.props.colorPickerIndex, 1); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <i className="fa fa-pencil float-right" aria-hidden="true" onClick={(event) => {(this.state.showColorPickerComponentFields) ? this.setState({showColorPickerComponentFields: false}) : this.setState({showColorPickerComponentFields: true})}} ></i>
                <i class="fa fa-copy float-right" onClick={(event) => {this.context.displayComponents.splice(this.props.colorPickerIndex, 0, {"field_name": "colorpicker"}); this.context.setDisplayComponents(this.context.displayComponents);}}></i>
                <input type="text" id="link" name="link" style={{display: (this.state.showColorPickerComponentFields) ? "none" : "block"}} />
                {(this.state.showColorPickerComponentFields) ?
                <>
                    <label for="colorpickerlabel">Field Label</label>
                    <input type="text" id="colorpickerlabel" name="colorpickerlabel" onChange={(event) => {this.context.displayComponents[this.props.colorPickerIndex]["colorpickerlabel"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="colorpickername">Field Name</label>
                    <input type="text" id="colorpickername" name="colorpickername" onChange={(event) => {this.context.displayComponents[this.props.timePickerIndex]["timepickername"] = event.target.value; console.log("Display Components", this.context.displayComponents); }}/><br></br>
                    <label for="colorpickerrequired">Required</label>
                    <input type="checkbox" id="colorpickerrequired" name="colorpickerrequired" onClick={(event)=>{ this.context.displayComponents[this.props.colorPickerIndex]["colorpickerrequired"] = event.target.checked; console.log("Display Components", this.context.displayComponents);}} /><br></br>
                </>
                : "" }
            </div> 
        );
    }
}