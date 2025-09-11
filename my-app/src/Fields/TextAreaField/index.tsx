import React from 'react';
import {
  Typography,
  Box,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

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
    field_required_alert,
    field_instructions,
    field_limit,
    field_pagetype,
  } = params;

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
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

  const textareaInput = (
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
        overflow: 'auto',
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

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>{label}</TableCell>
              <TableCell>
                {renderAlert()}
                {renderInstructions()}
                <Box sx={{ width: '100%' }}>{textareaInput}</Box>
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
                {renderAlert()}
                {renderInstructions()}
                <Box sx={{ width: '100%' }}>{textareaInput}</Box>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    case "taxonomy":
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell>
                {/* The label comes first */}
                <Typography variant="caption" sx={{ display: 'block', mb: 1, fontWeight: 'bold' }}>
                  {label}
                </Typography>

                {renderAlert()}
                {renderInstructions()}
                <Box sx={{ width: '32%' }}>
                  {textareaInput}
                </Box>
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    default:
      return (
        <Box sx={{ mb: 3, p: 2, border: '1px solid #eee', borderRadius: 1, bgcolor: '#fafafa' }}>
          {label}
          {renderAlert()}
          {renderInstructions()}
          {textareaInput}
        </Box>
      );
  }
};

export default TextareaField;