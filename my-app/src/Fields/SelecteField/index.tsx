import React, { useState } from 'react';

interface Option {
  label: string;
  value: string;
}

interface SelectFieldProps {
  params: Record<string, any>;
  fieldType?: string; // optional, if you use this for checkbox/radio too
}

const SelectField: React.FC<SelectFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value = [],
    default_value = [],
    field_required,
    field_required_alert,
    field_instructions,
    field_multiple = false,
    field_params = [],
  } = params;

  const initialValue: string[] = field_value.length
    ? field_value.map((v: any) => v.value)
    : default_value.map((v: any) => v.value);

  const [selectedValues, setSelectedValues] = useState<string[]>(
    Array.isArray(initialValue) ? initialValue : [initialValue]
  );

  const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    const selected = Array.from(e.target.selectedOptions).map((option) => option.value);
    setSelectedValues(selected);
  };

  return (
    <div className="tools-engine mb-3" id={`select-${field_name}`}>
      <label htmlFor={field_name} style={{ fontWeight: 'bold', display: 'block', marginBottom: '4px' }}>
        {field_label}
        {field_required && <span style={{ color: 'red' }}> *</span>}
      </label>

      {field_required_alert && (
        <div
          style={{
            borderLeft: '4px solid red',
            padding: '6px',
            backgroundColor: '#fdecea',
            color: 'red',
            fontSize: '13px',
            marginBottom: '8px',
          }}
        >
          {field_label} value is required
        </div>
      )}

      {field_instructions && (
        <p style={{ color: '#666', fontSize: '13px', marginBottom: '4px' }}>{field_instructions}</p>
      )}

      <select
        name={field_name}
        id={field_name}
        multiple={field_multiple}
        value={selectedValues}
        onChange={handleChange}
        required={!!field_required}
        style={{
          padding: '6px 8px',
          fontSize: '14px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          width: '200px',
        }}
      >
        {!field_multiple && <option value="">-- Select --</option>}
        {field_params.map((option: Option, index: number) => (
          <option key={index} value={option.value}>
            {option.label}
          </option>
        ))}
      </select>
    </div>
  );
};

export default SelectField;
