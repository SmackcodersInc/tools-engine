// src/Fields/EmailField.tsx
import React from 'react';
import {
  TextField,
  Typography,
  Box,
  InputAdornment,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

interface EmailFieldProps {
  params: Record<string, any>;
}

const EmailField: React.FC<EmailFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value,
    field_placeholder,
    field_required,
    field_instructions,
    field_prepend,
    field_append,
    field_pagetype, // Added field_pagetype to params
  } = params;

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

  const emailInput = (
    <TextField
      id={field_name}
      name={field_name}
      type="email"
      defaultValue={field_value || ''}
      placeholder={field_placeholder || ''}
      required={field_required || false}
      fullWidth
      variant="outlined"
      size="small"
      InputProps={{
        startAdornment: field_prepend ? (
          <InputAdornment position="start">{field_prepend}</InputAdornment>
        ) : undefined,
        endAdornment: field_append ? (
          <InputAdornment position="end">{field_append}</InputAdornment>
        ) : undefined,
      }}
    />
  );

  const renderInstructions = () =>
    field_instructions ? (
      <Typography variant="caption" color="text.secondary" sx={{ mt: 0.5, display: 'block' }}>
        {field_instructions}
      </Typography>
    ) : null;

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>{label}</TableCell>
              <TableCell>
                {renderInstructions()}
                <Box sx={{ width: '100%', mt: field_instructions ? 0 : 2 }}>
                  {emailInput}
                </Box>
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
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>{label}</TableCell>
              <TableCell>
                {renderInstructions()}
                <Box sx={{ width: '100%', mt: field_instructions ? 0 : 2 }}>
                  {emailInput}
                </Box>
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
          {renderInstructions()}
          {emailInput}
        </Box>
      );
  }
};

export default EmailField;