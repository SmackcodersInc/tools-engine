import React, { useState, useEffect } from 'react';
import {
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  FormHelperText,
  Typography,
  Box,
  FormLabel,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

interface Option {
  label: string;
  value: string;
}

interface SelectFieldProps {
  params: Record<string, any>;
  fieldType?: string;
}

const SelectField: React.FC<SelectFieldProps> = ({ params, fieldType }) => {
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
    field_pagetype, // Added field_pagetype to params
  } = params;

  const formatLabel = (label: string) => {
    return label
      .replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');
  };

  const formattedLabel = formatLabel(field_label || field_name || 'Select Field');

  const getInitialSelectedValue = (): string | string[] => {
    if (field_multiple) {
      if (Array.isArray(field_value) && field_value.length > 0) {
        return field_value.map((v: any) => String(v.value));
      }
      if (Array.isArray(default_value) && default_value.length > 0) {
        return default_value.map((v: any) => String(v.value));
      }
      return [];
    } else {
      const val = field_value[0]?.value || default_value[0]?.value;
      return val != null ? String(val) : '';
    }
  };

  const [selectedValues, setSelectedValues] = useState<string | string[]>(getInitialSelectedValue());

  useEffect(() => {
    setSelectedValues(getInitialSelectedValue());
  }, [field_value, default_value, field_multiple]);

  const handleChange = (event: any) => {
    setSelectedValues(event.target.value);
  };

  const hasError = field_required && field_required_alert && (
    (field_multiple && (selectedValues as string[]).length === 0) ||
    (!field_multiple && selectedValues === '')
  );

  const label = (
    <Typography
      variant="subtitle2"
      fontWeight="bold"
      component="label"
      htmlFor={field_name}
    >
      {formattedLabel}
      {field_required && <span style={{ color: 'red' }}> *</span>}
    </Typography>
  );

  const selectFieldContent = (
    <div className="tools-engine mb-3" id={`select-${field_name}`}>
      {field_required_alert && hasError && (
        <FormHelperText error>{`${formattedLabel} value is required`}</FormHelperText>
      )}
      {field_instructions && (
        <FormHelperText sx={{ mb: 1 }}>{field_instructions}</FormHelperText>
      )}
      <FormControl fullWidth size="small" required={!!field_required} error={hasError}>
        <InputLabel id={`${field_name}-label`}>{formattedLabel}</InputLabel>
        <Select<string | string[]>
          labelId={`${field_name}-label`}
          id={field_name}
          name={field_name}
          multiple={field_multiple}
          value={selectedValues}
          onChange={handleChange}
          label={formattedLabel}
          renderValue={field_multiple ? (selected: string | string[]) => (selected as string[]).join(', ') : undefined}
        >
          {!field_multiple && (
            <MenuItem value="">
              <em>-- Select --</em>
            </MenuItem>
          )}
          {field_params.map((option: Option, index: number) => (
            <MenuItem key={index} value={option.value}>
              {option.label}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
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
                {selectFieldContent}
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
                {selectFieldContent}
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
                {/* Label on top */}
                <Typography
                  variant="caption"
                  sx={{ display: "block", mb: 0, fontWeight: "bold" }}
                >
                  {label}
                </Typography>

                {/* Field under label */}
                <Box sx={{ width: "32%" }}>
                  {selectFieldContent}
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
          {selectFieldContent}
        </Box>
      );
  }
};

export default SelectField;