import React, { useState, useEffect } from 'react';
import {
  Box,
  Button,
  FormControl,
  FormHelperText,
  FormLabel,
  Stack,
  Typography,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';

interface Option {
  label: string;
  value: string;
  selected?: boolean;
}

interface ButtonGroupFieldProps {
  params: Record<string, any>;
}

const ButtonGroupField: React.FC<ButtonGroupFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value = '',
    default_value = '',
    field_required,
    field_required_alert,
    field_instructions,
    field_layout = 'false',
    field_params = [],
    default_params = [],
    field_pagetype, // Added field_pagetype to params
  } = params;

  const formatLabel = (label: string) =>
    label
      .replace(/_/g, ' ')
      .split(' ')
      .map(word => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const formattedLabel = formatLabel(field_label || field_name || 'Button Group Field');

  const optionsToDisplay: Option[] = (field_params.length > 0 ? field_params : default_params).map(
    (p: any) => ({
      label: String(p.label),
      value: String(p.label).toLowerCase(),
      selected: p.selected,
    })
  );

  const getInitialSelectedValue = (): string => {
    if (field_value) return String(field_value).toLowerCase();
    if (default_value) return String(default_value).toLowerCase();
    const selected = optionsToDisplay.find(opt => opt.selected);
    return selected ? selected.value : '';
  };

  const [selectedValue, setSelectedValue] = useState<string>(getInitialSelectedValue());

  useEffect(() => {
    setSelectedValue(getInitialSelectedValue());
  }, [field_value, default_value, field_params, default_params]);

  const isHorizontal = field_layout === 'true';
  const hasError = field_required && field_required_alert && selectedValue === '';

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

  const renderAlert = () =>
    hasError && field_required_alert ? (
      <Box
        sx={{
          borderLeft: '4px solid red',
          padding: '6px',
          backgroundColor: '#fdecea',
          color: 'red',
          fontSize: '13px',
          marginBottom: '8px',
        }}
      >
        {formattedLabel} is required
      </Box>
    ) : null;

  const renderInstructions = () =>
    field_instructions ? (
      <FormHelperText sx={{ mt: 0, mb: 1 }}>{field_instructions}</FormHelperText>
    ) : null;

  const buttonGroupContent = (
    <div className="tools-engine mb-3" id={`button-group-${field_name}`}>
      {renderAlert()}
      {renderInstructions()}
      <FormControl component="fieldset" fullWidth error={hasError} required={!!field_required}>
        <Stack direction={isHorizontal ? 'row' : 'column'} spacing={1} alignItems="flex-start">
          {optionsToDisplay.map(option => (
            <Button
              key={option.value}
              variant={selectedValue === option.value ? 'contained' : 'outlined'}
              onClick={() => setSelectedValue(option.value)}
              sx={{
                textTransform: 'none',
                borderRadius: '8px',
                flexGrow: isHorizontal ? 1 : 0,
                minWidth: '100px',
                backgroundColor: selectedValue === option.value ? '#1976d2' : 'transparent',
                color: selectedValue === option.value ? '#fff' : '#1976d2',
                borderColor: '#1976d2',
                '&:hover': {
                  backgroundColor:
                    selectedValue === option.value ? '#1565c0' : 'rgba(25, 118, 210, 0.04)',
                  borderColor: '#1565c0',
                },
              }}
            >
              {option.label}
            </Button>
          ))}
        </Stack>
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
                {buttonGroupContent}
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
                {buttonGroupContent}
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
          {buttonGroupContent}
        </Box>
      );
  }
};

export default ButtonGroupField;