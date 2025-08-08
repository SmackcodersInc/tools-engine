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

interface NumberFieldProps {
  params: Record<string, any>;
}

const NumberField: React.FC<NumberFieldProps> = ({ params }) => {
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
    field_min,
    field_max,
    field_stepsize,
    field_prepend,
    field_append,
    field_pagetype,
  } = fieldData;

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
      {formatLabel(field_label || field_name || 'Number Field')}
      {field_required && (
        <Box component="span" sx={{ color: 'error.main', ml: 0.5 }}>
          *
        </Box>
      )}
    </Typography>
  );

  const renderInstructions = () =>
    field_instructions ? (
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
        {field_instructions}
      </Typography>
    ) : null;

  const renderAlert = () =>
    field_required && field_required_alert && !field_value ? (
      <Box
        sx={{
          borderLeft: '6px solid',
          borderColor: 'error.main',
          p: 1.25,
          bgcolor: 'error.light',
          color: 'error.main',
          mb: 2,
        }}
      >
        {formatLabel(field_label || field_name)} value is required
      </Box>
    ) : null;

  const commonInput = (
    <MUITextField
      fullWidth
      size="small"
      id={field_name}
      name={field_name}
      type="number"
      placeholder={field_placeholder || ''}
      value={field_value !== undefined ? Number(field_value) : ''}
      required={field_required || false}
      onChange={(e) => {
        setFieldData({ ...fieldData, field_value: e.target.value });
      }}
      inputProps={{
        min: field_min !== '' ? Number(field_min) : undefined,
        max: field_max !== '' ? Number(field_max) : undefined,
        step: field_stepsize !== '' ? Number(field_stepsize) : undefined,
      }}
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

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px', verticalAlign: 'top' }}>
                {label}
              </TableCell>
              <TableCell>
                {renderAlert()}
                {renderInstructions()}
                {commonInput}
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
              <TableCell sx={{ fontWeight: 'bold', width: '200px', verticalAlign: 'top' }}>
                {label}
              </TableCell>
              <TableCell>
                {renderAlert()}
                {renderInstructions()}
                {commonInput}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    case 'taxonomy':
    case 'edit':
      return (
        <Box
          sx={{
            mb: 3,
            p: 2,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { boxShadow: 2 },
            transition: 'box-shadow 0.2s ease-in-out',
          }}
          className="tools-engine-number-field"
        >
          {label}
          {renderAlert()}
          {renderInstructions()}
          {commonInput}
        </Box>
      );
    case 'post':
    default:
      return (
        <Box
          sx={{
            mb: 3,
            p: 2,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { boxShadow: 2 },
            transition: 'box-shadow 0.2s ease-in-out',
          }}
          className="tools-engine-number-field"
        >
          {label}
          {renderAlert()}
          {renderInstructions()}
          {commonInput}
        </Box>
      );
  }
};

export default NumberField;