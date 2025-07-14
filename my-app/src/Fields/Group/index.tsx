import React from 'react';

import TextField from '../TextField';
import NumberField from '../NumberField';
import TextareaField from '../TextAreaField';
import SelectField from '../SelecteField';
import WYSIWYG from '../WYSIWYG';
import EmailField from "../EmailField";
import ImageField from '../Image';
import Gallery from '../Gallery';
import Files from '../Files';
import OEmbed from '../OEmbed';
import ColorPicker from '../ColorPicker';
import DatePicker from '../DatePicker';
import RangeField from '../RangeField';
import Password from '../password';
import CheckboxField from '../Checkbox';
import RadioButtonField from '../Radio';
import ButtonGroupField from '../ButtonGroup';
import TrueFalseField from '../TrueOrFalse';
import GoogleMapField from '../GoogleMap';
import LinkField from '../LinkField';
import PostObjectField from '../PostObject';
import UrlField from '../URL';
import Relationship from '../Relational';
import Taxonomy from '../Taxonomy';
import UserField from '../Users';
import Message from '../Message';

interface GroupFieldParams {
  id: string;
  data_params: Record<string, any>;
}

interface GroupComponentProps {
  params: {
    groupFieldLabel: string;
    groupFieldInstructions?: string;
    groupFieldFields: GroupFieldParams[];
    field_required?: boolean | string;
    field_required_alert?: boolean | string;
    groupFieldPageType?: string;
  };
}

const GroupComponent: React.FC<GroupComponentProps> = ({ params }) => {
  const {
    groupFieldLabel,
    groupFieldInstructions,
    groupFieldFields,
    field_required,
    field_required_alert,
    groupFieldPageType = 'post',
  } = params;

  const renderField = (field: GroupFieldParams, index: number) => {
    const { id, data_params } = field;

    if (id.includes('innergroup-group')) {
      return (
        <div key={index} className="nested-group border p-2 m-2">
          <GroupComponent
            params={{
              groupFieldLabel: data_params.field_label || 'Group',
              groupFieldInstructions: data_params.field_instructions,
              groupFieldFields: data_params.sub_fields || [],
              field_required: data_params.field_required,
              field_required_alert: data_params.field_required_alert,
              groupFieldPageType: data_params.field_page_type,
            }}
          />
        </div>
      );
    }

    const components: { [key: string]: any } = {
      'textfield': TextField,
      'number': NumberField,
      'textarea': TextareaField,
      'select': SelectField,
      'wysiwyg': WYSIWYG,
      'email': EmailField,
      'image': ImageField,
      'gallery': Gallery,
      'file': Files,
      'oembed': OEmbed,
      'colorpicker': ColorPicker,
      'datepicker': DatePicker,
      'range': RangeField,
      'password': Password,
      'checkbox': CheckboxField,
      'radiobutton': RadioButtonField,
      'buttongroup': ButtonGroupField,
      'truefalse': TrueFalseField,
      'googlemap': GoogleMapField,
      'link': LinkField,
      'postobject': PostObjectField,
      'url': UrlField,
      'relationship': Relationship,
      'taxonomy': Taxonomy,
      'user': UserField,
      'message': Message,
    };

    for (const key in components) {
      if (id.includes(`innergroup-${key}`)) {
        const Component = components[key];
        return <Component key={index} params={data_params} />;
      }
    }

    return <div key={index}>Unknown field: {id}</div>;
  };

  const label = (
    <label style={{ fontWeight: 'bold' }}>
      {groupFieldLabel}
      {(field_required === true || field_required === '1') && <span style={{ color: 'red' }}> *</span>}
    </label>
  );

  const instructions = groupFieldInstructions ? (
    <p style={{ color: 'gray', marginBottom: '10px' }}>{groupFieldInstructions}</p>
  ) : null;

  const alert =
    field_required_alert === true || field_required_alert === '1' ? (
      <div
        style={{
          borderLeft: '6px solid red',
          padding: '10px',
          backgroundColor: '#FDEDEC',
          color: 'red',
          marginBottom: '15px',
        }}
      >
        {groupFieldLabel} value is required
      </div>
    ) : null;

  const content = <div className="group-field-wrapper">{groupFieldFields.map(renderField)}</div>;

  if (groupFieldPageType === 'user' || groupFieldPageType === 'taxonomy-edit') {
    return (
      <table className="form-table user_sub_group">
        <tbody>
          <tr>
            <th style={{ fontWeight: 'bold' }}>
              {label}
              {instructions}
            </th>
          </tr>
          <tr>
            <td>{content}</td>
          </tr>
          {alert && (
            <tr>
              <td>{alert}</td>
            </tr>
          )}
        </tbody>
      </table>
    );
  }

  return (
    <div className="tools-engine mb-3">
      {label}
      {alert}
      {instructions}
      {content}
    </div>
  );
};

export default GroupComponent;
