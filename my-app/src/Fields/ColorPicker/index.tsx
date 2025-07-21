import { Box } from '@mui/material';
import React, { useState } from 'react';

interface ColorPickerProps {
  params: Record<string, any>;
}

const ColorPicker: React.FC<ColorPickerProps> = ({ params }) => {
  const {
    field_label,
    field_name,
    field_value = '',
    default_value = '#ffffff',
    field_required,
    field_required_alert,
    field_instructions,
  } = params;

  // ✅ Convert 4-digit hex like #d26D to #dd2266
  const sanitizeColor = (value: string): string => {
    const hex = value.trim();
    const validHex = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/;
    const fourHex = /^#([0-9A-Fa-f]{4})$/;

    if (validHex.test(hex)) return hex;
    if (fourHex.test(hex)) {
      const h = hex.substring(1);
      return `#${h[0]}${h[0]}${h[1]}${h[1]}${h[2]}${h[2]}`;
    }

    return '#ffffff';
  };

  const initialColor = sanitizeColor(field_value || default_value);

  const [color, setColor] = useState(initialColor);
  const [manualInput, setManualInput] = useState(initialColor);
  const [error, setError] = useState('');

  const handleManualChange = (val: string) => {
    setManualInput(val);
    const valid = /^#([0-9A-Fa-f]{3}|[0-9A-Fa-f]{6})$/.test(val);
    if (valid) {
      setColor(val);
      setError('');
    } else {
      setError('Invalid hex format');
    }
  };

  return (
    <Box
      sx={{
        mb: 3,
        p: 2,
        border: '1px solid #e0e0e0',
        borderRadius: 1,
        bgcolor: '#fafafa',
        boxShadow: '0 1px 3px rgba(0,0,0,0.05)'
      }}
    >
      <div className="tools-engine mb-3" id="colorpicker">
        <label htmlFor={field_name} style={{ fontWeight: 'bold' }}>
          {field_label}
          {field_required && <span style={{ color: 'red' }}> *</span>}
        </label>

        {field_required_alert && (
          <div style={{ borderLeft: '6px solid red', padding: '10px', backgroundColor: '#FDEDEC', color: 'red', marginBottom: '10px' }}>
            {field_label} is required.
          </div>
        )}

        {field_instructions && (
          <p style={{ color: 'gray', marginBottom: '8px' }}>{field_instructions}</p>
        )}

        <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
          <input
            type="color"
            value={color}
            onChange={(e) => {
              setColor(e.target.value);
              setManualInput(e.target.value);
              setError('');
            }}
            style={{ width: '50px', height: '40px', border: 'none', cursor: 'pointer' }}
          />

          <input
            type="text"
            value={manualInput}
            onChange={(e) => handleManualChange(e.target.value)}
            placeholder="#ffffff"
            style={{
              padding: '8px',
              fontSize: '14px',
              width: '120px',
              borderColor: error ? 'red' : '#ccc',
            }}
          />
        </div>

        {error && <p style={{ color: 'red', marginTop: '4px' }}>{error}</p>}

        <input type="hidden" name={field_name} value={color} />
      </div>
    </Box>
  );
};

export default ColorPicker;
