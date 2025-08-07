import React, { useState } from 'react';

// Basic fields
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

import { IconButton } from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';

// Re-import this component as a different name to avoid circular import conflict
import NestedRepeaterComponent from '../../Fields/Repeater';

interface RepeaterField {
  id: string;
  type: string;
  name: string;
  field_subfields?: RepeaterField[];
  [key: string]: any;
}

interface RepeaterParams {
  field_name: string;
  field_label: string;
  field_instructions?: string;
  field_required?: boolean | string;
  field_required_alert?: boolean | string;
  field_pagetype?: string;
  field_subfields: RepeaterField[];
  field_row_array?: number[];
}

interface RepeaterComponentProps {
  params: RepeaterParams;
}

const RepeaterComponent: React.FC<RepeaterComponentProps> = ({ params }) => {
  const {
    field_label,
    field_instructions,
    field_required,
    field_required_alert,
    field_pagetype = 'post',
    field_subfields,
  } = params;

  const [rows, setRows] = useState<RepeaterField[][]>([field_subfields]);

  const addRow = () => {
    const newIndex = rows.length;
    const newRow = field_subfields.map((field) => {
      const updatedFieldName = field.name.replace(/__\d+__/, `__${newIndex}__`);
      return {
        ...field,
        id: `${field.id}-${newIndex}`,
        name: updatedFieldName,
      };
    });
    setRows((prev) => [...prev, newRow]);
  };

  const removeRow = (index: number) => {
    const updated = [...rows];
    updated.splice(index, 1);
    setRows(updated);
  };

  const renderField = (field: RepeaterField, rowIndex: number, fieldIndex: number) => {
    const { type } = field;
    const key = `${field.id}-${rowIndex}-${fieldIndex}`;

    switch (type.toLowerCase()) {
      case 'textfield':
        return <TextField key={key} params={field} />;
      case 'number':
        return <NumberField key={key} params={field} />;
      case 'textarea':
        return <TextareaField key={key} params={field} />;
      case 'select':
        return <SelectField key={key} params={field} />;
      case 'wysiwyg':
        return <WYSIWYG key={key} params={field} />;
      case 'email':
        return <EmailField key={key} params={field} />;
      case 'image':
        return <ImageField key={key} params={field} />;
      case 'gallery':
        return <Gallery key={key} params={field} />;
      case 'files':
        return <Files key={key} params={field} />;
      case 'oembed':
        return <OEmbed key={key} params={field} />;
      case 'colorpicker':
        return <ColorPicker key={key} params={field} />;
      case 'datepicker':
        return <DatePicker key={key} params={field} />;
      case 'range':
        return <RangeField key={key} params={field} />;
      case 'password':
        return <Password key={key} params={field} />;
      case 'checkbox':
        return <CheckboxField key={key} params={field} />;
      case 'radio':
        return <RadioButtonField key={key} params={field} />;
      case 'buttongroup':
        return <ButtonGroupField key={key} params={field} />;
      case 'truefalse':
        return <TrueFalseField key={key} params={field} />;
      case 'googlemap':
        return <GoogleMapField key={key} params={field} />;
      case 'link':
        return <LinkField key={key} params={field} />;
      case 'postobject':
        return <PostObjectField key={key} params={field} />;
      case 'url':
        return <UrlField key={key} params={field} />;
      case 'relationship':
        return <Relationship key={key} params={field} />;
      case 'taxonomy':
        return <Taxonomy key={key} params={field} />;
      case 'user':
        return <UserField key={key} params={field} />;
      case 'message':
        const { field_label, field_value, field_escapehtml, field_pagetype } = field;
        return (
          <Message
            params={{ field_label, field_value, field_escapehtml, field_pagetype }}
          />
        );


      case 'repeater': {
        const nestedSubfields = field.field_subfields;
        const nestedName = field.name || `nested_repeater_${rowIndex}_${fieldIndex}`;

        if (!Array.isArray(nestedSubfields) || nestedSubfields.length === 0) {
          console.warn('⚠ Invalid nested repeater config:', field);
          return <div key={key} style={{ color: 'red' }}>⚠ Invalid Nested Repeater Config</div>;
        }

        const nestedParams: RepeaterParams = {
          field_name: nestedName,
          field_label: field.label || 'Nested Repeater',
          field_subfields: nestedSubfields,
          field_instructions: field.instructions,
          field_required: field.required,
          field_required_alert: field.required_alert,
          field_pagetype: field.pagetype,
        };

        return <NestedRepeaterComponent key={key} params={nestedParams} />;
      }

      default:
        return <div key={key}>Unknown field type: {type}</div>;
    }
  };

  return (
    <div className="tools-engine-repeater-wrapper mb-4">
      <label style={{ fontWeight: 'bold' }}>
        {field_label}
        {(field_required === true || field_required === '1') && (
          <span style={{ color: 'red' }}> *</span>
        )}
      </label>

      {field_required_alert && (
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

      {field_instructions && (
        <p style={{ color: 'gray', marginBottom: '10px' }}>
          {field_instructions}
        </p>
      )}

      {rows.map((row, rowIndex) => (
        <div
          key={rowIndex}
          style={{
            border: '1px solid #ccc',
            padding: '6px',
            marginBottom: '6px',
            backgroundColor: '#fff',
            borderRadius: '3px',
            boxShadow: '0 0 1px rgba(0,0,0,0.05)',
            position: 'relative',
          }}
        >
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              marginBottom: '4px',
            }}
          >
            <strong style={{ flex: 1, fontSize: '13px' }}>
              {rowIndex + 1}. {field_label}
            </strong>
            {rows.length > 1 && (
              <button
                type="button"
                onClick={() => removeRow(rowIndex)}
                style={{
                  background: 'transparent',
                  border: 'none',
                  cursor: 'pointer',
                  padding: 0,
                  lineHeight: 1,
                }}
                aria-label="remove row"
              >
                <svg
                  width="14"
                  height="14"
                  fill="red"
                  viewBox="0 0 24 24"
                >
                  <path d="M16 9v10H8V9h8m-1.5-6h-5l-1 1H5v2h14V4h-4.5l-1-1z" />
                </svg>
              </button>
            )}
          </div>

          <div style={{ display: 'flex', flexDirection: 'column', gap: '4px' }}>
            {row.map((field, fieldIndex) => (
              <div key={field.id} style={{ margin: 0, padding: 0 }}>
                {renderField(field, rowIndex, fieldIndex)}
              </div>
            ))}
          </div>
        </div>
      ))}


      <div style={{ textAlign: 'right' }}>
        <button
          type="button"
          onClick={addRow}
          style={{
            backgroundColor: '#007bff',
            color: '#fff',
            border: 'none',
            padding: '8px 16px',
            borderRadius: '4px',
            cursor: 'pointer',
          }}
        >
          + Add {field_label}
        </button>
      </div>
    </div>
  );
};

export default RepeaterComponent;
