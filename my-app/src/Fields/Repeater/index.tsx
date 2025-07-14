// RepeaterComponent.tsx
import React, { useState } from 'react';
import TextField from '../TextField';
import NumberField from '../NumberField';
import LinkField from '../LinkField';
// 🧩 Import more field components as needed

interface RepeaterField {
  id: string;
  type: string;
  name: string;
  data_params: Record<string, any>;
}

interface RepeaterParams {
  field_name: string;
  field_label: string;
  field_instructions?: string;
  field_required?: boolean | string;
  field_required_alert?: boolean | string;
  field_pagetype?: string;
  sub_fields: RepeaterField[];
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
    sub_fields,
  } = params;

  const [rows, setRows] = useState<RepeaterField[][]>([sub_fields]);

  const addRow = () => {
    const newIndex = rows.length;
    const newRow = sub_fields.map((field) => {
      const updatedFieldName = field.data_params.field_name.replace(/--\d+--/, `--${newIndex}--`);
      return {
        ...field,
        id: `${field.id}-${newIndex}`,
        name: updatedFieldName,
        data_params: {
          ...field.data_params,
          field_name: updatedFieldName,
        },
      };
    });
    setRows((prev) => [...prev, newRow]);
  };

  const renderField = (field: RepeaterField, index: number) => {
    const { type, data_params } = field;
    switch (type.toLowerCase()) {
      case 'textfield':
        return <TextField key={index} params={data_params} />;
      case 'number':
        return <NumberField key={index} params={data_params} />;
      case 'link':
        return <LinkField key={index} params={data_params} />;
      // 🔁 Add additional field types here
      default:
        return <div key={index}>Unknown field type: {type}</div>;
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
        <p style={{ color: 'gray', marginBottom: '10px' }}>{field_instructions}</p>
      )}

      {rows.map((row, rowIndex) => (
        <div key={rowIndex} className="border p-3 mb-3 bg-light">
          <strong>Row {rowIndex + 1}</strong>
          {row.map((field, fieldIndex) => renderField(field, fieldIndex))}
        </div>
      ))}

      <button
        type="button"
        className="btn btn-primary"
        onClick={addRow}
        style={{ marginTop: '10px' }}
      >
        + Add {field_label}
      </button>
    </div>
  );
};

export default RepeaterComponent;
