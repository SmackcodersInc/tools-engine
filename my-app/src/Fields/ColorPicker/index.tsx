import React, { useState } from 'react';
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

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
    field_pagetype, // Added field_pagetype to params
  } = params;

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

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const label = (
    <Typography
      variant="subtitle2"
      fontWeight="bold"
      component="label"
      htmlFor={field_name}
    >
      {formatLabel(field_label || field_name)}
      {field_required && <span style={{ color: 'red' }}> *</span>}
    </Typography>
  );

  const renderInstructions = () =>
    field_instructions ? (
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
        {field_instructions}
      </Typography>
    ) : null;

  const renderAlert = () =>
    field_required_alert ? (
      <Box
        sx={{
          borderLeft: '6px solid red',
          padding: '10px',
          backgroundColor: '#FDEDEC',
          color: 'red',
          mb: 2,
        }}
      >
        {formatLabel(field_label)} is required.
      </Box>
    ) : null;

  const colorPickerContent = (
    <div className="tools-engine mb-3" id="colorpicker">
      {renderAlert()}
      {renderInstructions()}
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
  );

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                {label}
              </TableCell>
              <TableCell>
                {colorPickerContent}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
       case 'taxonomy-edit':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>
                {label}
              </TableCell>
              <TableCell>
                {colorPickerContent}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    default:
      return (
        <Box
          sx={{
            mb: 3,
            p: 2,
            border: '1px solid #e0e0e0',
            borderRadius: 1,
            bgcolor: '#fafafa',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          {label}
          {colorPickerContent}
        </Box>
      );
  }
};

export default ColorPicker;