// src/fields/TextareaField.tsx
import React from 'react';

interface TextareaFieldProps {
  params: Record<string, any>;
}

const TextareaField: React.FC<TextareaFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value,
    field_placeholder,
    field_required,
    field_instructions,
    field_limit
  } = params;

  const formatLabel = (label: string) =>
    label
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const formattedLabel = formatLabel(field_label || field_name || 'Textarea Field');

  return (
    <div
      style={{
        marginBottom: '24px',
        padding: '16px',
        border: '1px solid #e0e0e0',
        borderRadius: '8px',
        backgroundColor: '#fff',
        boxShadow: '0 2px 4px rgba(0, 0, 0, 0.08)',
        transition: 'box-shadow 0.3s ease-in-out, border-color 0.3s ease-in-out'
      }}
    >
      <label
        htmlFor={field_name}
        style={{
          display: 'block',
          fontWeight: 'bold',
          marginBottom: '8px'
        }}
      >
        {formattedLabel}
        {field_required && <span style={{ color: 'red', marginLeft: '4px' }}>*</span>}
      </label>

      <textarea
        id={field_name}
        name={field_name}
        defaultValue={field_value !== undefined ? String(field_value) : ''}
        placeholder={field_placeholder || ''}
        required={field_required || false}
        rows={3}
        maxLength={field_limit ? parseInt(field_limit) : undefined}
        style={{
          width: '100%',
          padding: '8px 12px',
          fontSize: '14px',
          borderRadius: '4px',
          border: '1px solid #ccc',
          resize: 'vertical',
          fontFamily: 'inherit',
          lineHeight: '1.5',
          minHeight: '80px',
          maxHeight: '300px',
          overflow: 'auto'
        }}
      />

      {field_instructions && (
        <div style={{ marginTop: '6px', fontSize: '12px', color: '#666' }}>
          {field_instructions}
        </div>
      )}
    </div>
  );
};

export default TextareaField;
