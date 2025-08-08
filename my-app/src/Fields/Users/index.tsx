import React, { useEffect, useState, useMemo } from 'react';
import {
  Box,
  Typography,
  FormControl,
  FormLabel,
  CircularProgress,
  OutlinedInput,
  Select,
  MenuItem,
  Chip,
  SelectChangeEvent,
  IconButton,
  Table,
  TableBody,
  TableRow,
  TableCell,
  FormHelperText,
} from '@mui/material';
import CancelIcon from '@mui/icons-material/Cancel';

interface UserOption {
  id: string | number;
  name: string;
}

interface UserFieldProps {
  params: Record<string, any>;
}

const UserField: React.FC<UserFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label = 'User',
    field_value = [],
    field_required,
    field_required_alert,
    field_instructions,
    field_multiple = true,
    field_null = true,
    field_params = [],
    field_pagetype,
  } = params;

  const [selected, setSelected] = useState<(string | number)[]>(
    Array.isArray(field_value) ? field_value.map(String) : []
  );
  const [loading, setLoading] = useState(false);

  const userOptions: UserOption[] = useMemo(() => {
    const options: UserOption[] = [];
    field_params.forEach((group: any) => {
      if (group.options && Array.isArray(group.options)) {
        group.options.forEach((opt: any) => {
          options.push({
            id: String(opt.value),
            name: opt.label,
          });
        });
      }
    });
    return options;
  }, [field_params]);

  const handleChange = (event: SelectChangeEvent<any>) => {
    const value = event.target.value;
    setSelected(typeof value === 'string' ? value.split(',') : value);
  };

  const handleRemove = (valueToRemove: string | number) => {
    setSelected(prev => prev.filter(v => v !== valueToRemove));
  };

  const formattedLabel = field_label
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char: any) => char.toUpperCase());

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
    field_required_alert && selected.length === 0 ? (
      <FormHelperText error>Please select at least one user.</FormHelperText>
    ) : null;

  const renderInstructions = () =>
    field_instructions ? (
      <FormHelperText sx={{ mt: 1 }}>{field_instructions}</FormHelperText>
    ) : null;

  const userFieldContent = (
    <div className="tools-engine mb-3" id={`user-${field_name}`}>
      {loading ? (
        <CircularProgress size={22} />
      ) : (
        <Select
          multiple={field_multiple}
          value={field_multiple ? selected : selected[0] || ''}
          onChange={handleChange}
          input={<OutlinedInput />}
          size="small"
          displayEmpty
          renderValue={selectedValue =>
            field_multiple ? (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {(selectedValue as (string | number)[]).map(val => {
                  const user = userOptions.find(u => String(u.id) === String(val));
                  return (
                    <Chip
                      key={val}
                      label={user?.name || val}
                      size="small"
                      onDelete={() => handleRemove(val)}
                      deleteIcon={<CancelIcon />}
                    />
                  );
                })}
              </Box>
            ) : (
              userOptions.find(u => u.id === selectedValue)?.name || 'Select User'
            )
          }
          sx={{ width: '100%' }} // Adjusted width to 100%
        >
          {field_null && <MenuItem value=""></MenuItem>}
          {userOptions.map(user => (
            <MenuItem key={user.id} value={user.id}>
              {user.name}
            </MenuItem>
          ))}
        </Select>
      )}
      {renderInstructions()}
      {renderAlert()}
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
                {userFieldContent}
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
                {userFieldContent}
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
            border: '1px solid #ccc',
            borderRadius: 2,
            bgcolor: '#fefefe',
          }}
        >
          {label}
          {userFieldContent}
        </Box>
      );
  }
};

export default UserField;