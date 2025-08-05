// src/Fields/TextField.tsx
import React, { useState, useEffect } from 'react';
import {
  TextField as MUITextField,
  Typography,
  Box,
  InputAdornment,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

interface TextFieldProps {
  params: Record<string, any>;
}

const TextField: React.FC<TextFieldProps> = ({ params }) => {
  const [fieldData, setFieldData] = useState(params);

  useEffect(() => {
    setFieldData(params);
  }, [params]);

  const {
    field_name,
    field_label,
    field_value,
    field_placeholder,
    field_required,
    field_required_alert,
    field_instructions,
    field_prepend = '',
    field_append = '',
    field_limit,
    field_pagetype,
  } = fieldData;

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const calculateWidth = (text: string, multiplier = 12) =>
    `${(text.length + 1) * multiplier}px`;

  const getSizeAttr = () => {
    if (field_prepend && field_append) return 27;
    if (field_prepend || field_append) return 34;
    return 40;
  };

  const commonInput = (
    <MUITextField
      fullWidth={field_pagetype === 'post'}
      size="small"
      id={field_name}
      name={field_name}
      placeholder={field_placeholder}
      value={field_value || ''}
      inputProps={{
        maxLength: field_limit,
        size: getSizeAttr(),
      }}
      required={field_required}
      onChange={(e) => {
        setFieldData({ ...fieldData, field_value: e.target.value });
      }}
      InputProps={{
        startAdornment: field_prepend ? (
          <InputAdornment position="start">
            <span style={{ width: calculateWidth(field_prepend) }}>{field_prepend}</span>
          </InputAdornment>
        ) : undefined,
        endAdornment: field_append ? (
          <InputAdornment position="end">
            <span style={{ width: calculateWidth(field_append, 14) }}>{field_append}</span>
          </InputAdornment>
        ) : undefined,
      }}
    />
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
        {formatLabel(field_label)} value is required
      </Box>
    ) : null;

  const label = (
    <Typography variant="subtitle2" fontWeight="bold" component="label" htmlFor={field_name}>
      {formatLabel(field_label || field_name)}
      {field_required && <span style={{ color: 'red' }}> *</span>}
    </Typography>
  );

  // Main conditional rendering based on page type
  switch (field_pagetype) {
    case 'post':
    default:
      return (
        <Box sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1, bgcolor: '#fafafa' }}>
          {label}
          {renderAlert()}
          {renderInstructions()}
          {commonInput}
        </Box>
      );

    case 'taxonomy':
    case 'taxonomy-edit':
      return (
        <Box sx={{ mb: 3 }}>
          {label}
          {renderInstructions()}
          {commonInput}
        </Box>
      );

    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold' }}>{label}</TableCell>
              <TableCell>
                {renderInstructions()}
                {commonInput}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
  }
};

export default TextField;
