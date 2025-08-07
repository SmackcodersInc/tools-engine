import React from 'react';

// Import all your field components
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
    field_label: string;
    field_instructions?: string;
    field_required?: boolean | string;
    field_required_alert?: boolean | string;
    field_page_type?: string;
    sub_fields: GroupFieldParams[];
  };
}

const GroupComponent: React.FC<{ params: any }> = ({ params }) => {
  const {
    field_label,
    field_instructions,
    field_required,
    field_required_alert,
    field_page_type = 'post',
    sub_fields = [],
  } = params;

  const renderField = (field: GroupFieldParams, index: number) => {
    const { id, data_params } = field;

    if (id.includes('innergroup-group')) {
      return (
        <div key={index} className="nested-group border p-2 m-2">
          <GroupComponent
            params={{
              ...data_params,
              sub_fields: data_params.sub_fields || [],
            }}
          />
        </div>
      );
    }

    const components: { [key: string]: React.FC<any> } = {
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

    return <div key={index}>Unknown field type in group: {id}</div>;
  };

  return field_page_type === 'user' || field_page_type === 'taxonomy-edit' ? (
    <table className="form-table user_sub_group">
      <tbody>
        <tr>
          <th style={{ fontWeight: 'bold' }}>
            {field_label}
            {(field_required === true || field_required === '1') && (
              <span style={{ color: 'red' }}> *</span>
            )}
            {field_instructions && <p style={{ color: 'gray' }}>{field_instructions}</p>}
          </th>
        </tr>
        <tr>
          <td>
            {sub_fields.map(renderField)}
            {(field_required_alert === true || field_required_alert === '1') && (
              <div
                style={{
                  borderLeft: '6px solid red',
                  padding: '10px',
                  backgroundColor: '#FDEDEC',
                  color: 'red',
                  marginTop: '10px',
                }}
              >
                {field_label} value is required
              </div>
            )}
          </td>
        </tr>
      </tbody>
    </table>
  ) : (
    <div className="tools-engine mb-3">
      <label style={{ fontWeight: 'bold' }}>
        {field_label}
        {(field_required === true || field_required === '1') && (
          <span style={{ color: 'red' }}> *</span>
        )}
      </label>
      {field_instructions && (
        <p style={{ color: 'gray', marginBottom: '10px' }}>{field_instructions}</p>
      )}
      {(field_required_alert === true || field_required_alert === '1') && (
        <div
          style={{
            borderLeft: '6px solid red',
            padding: '10px',
            backgroundColor: '#FDEDEC',
            color: 'red',
            marginBottom: '15px',
          }}
        >
          {field_label} value is required
        </div>
      )}
      <div className="group-field-wrapper">{sub_fields.map(renderField)}</div>
    </div>
  );
};

export default GroupComponent;
