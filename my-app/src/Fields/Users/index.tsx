import React, { useEffect, useState } from 'react';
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
} from '@mui/material';

interface UserOption {
  id: number | string;
  name: string;
}

// Change 1: Accept `params` as Record<string, any>, then cast to internal type
interface UserFieldProps {
  params: Record<string, any>;
}

// Internal validation-safe type
interface ValidUserParams {
  field_name: string;
  field_label?: string;
  field_value?: (string | number)[];
  field_required?: boolean;
  field_required_alert?: boolean;
  field_instructions?: string;
  field_multiple?: boolean;
  field_null?: boolean;
  field_params?: any[];
  field_pagetype?: string;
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
  } = params as ValidUserParams; // ✅ Cast it safely here

  const [loading, setLoading] = useState(true);
  const [userOptions, setUserOptions] = useState<UserOption[]>([]);
  const [selectedUsers, setSelectedUsers] = useState<(string | number)[]>(field_value);

  useEffect(() => {
    // Replace this with WP REST API fetch if needed
    setTimeout(() => {
      setUserOptions([
        { id: 1, name: 'Admin' },
        { id: 2, name: 'Editor' },
        { id: 3, name: 'Subscriber' },
      ]);
      setLoading(false);
    }, 500);
  }, []);

  // ✅ Fix event typing to match MUI's SelectChangeEvent
  const handleChange = (event: SelectChangeEvent<(string | number)[]>) => {
    const value = event.target.value;
    setSelectedUsers(typeof value === 'string' ? value.split(',') : value);
  };

  const formattedLabel = field_label
    .replace(/_/g, ' ')
    .replace(/\b\w/g, (char) => char.toUpperCase());

  return (
    <Box sx={{ mb: 3, p: 2, border: '1px solid #ccc', borderRadius: 2, bgcolor: '#fefefe' }}>
      <FormControl fullWidth required={!!field_required}>
        <FormLabel sx={{ fontWeight: 'bold', mb: 1 }}>
          {formattedLabel}
          {field_required && (
            <Typography component="span" color="error" ml={1}>
              *
            </Typography>
          )}
        </FormLabel>

        {loading ? (
          <CircularProgress size={24} />
        ) : (
          <Select
            multiple={field_multiple}
            value={selectedUsers}
            onChange={handleChange}
            input={<OutlinedInput label={formattedLabel} />}
            renderValue={(selected) => (
              <Box sx={{ display: 'flex', flexWrap: 'wrap', gap: 0.5 }}>
                {(selected as (string | number)[]).map((value) => {
                  const user = userOptions.find((u) => u.id === value);
                  return <Chip key={value} label={user?.name || value} />;
                })}
              </Box>
            )}
          >
            {field_null && (
              <MenuItem value="">
                <em>None</em>
              </MenuItem>
            )}
            {userOptions.map((user) => (
              <MenuItem key={user.id} value={user.id}>
                {user.name}
              </MenuItem>
            ))}
          </Select>
        )}

        {field_instructions && (
          <Typography variant="caption" color="text.secondary" mt={1}>
            {field_instructions}
          </Typography>
        )}

        {field_required_alert && selectedUsers.length === 0 && (
          <Typography variant="caption" color="error">
            Please select at least one user.
          </Typography>
        )}
      </FormControl>
    </Box>
  );
};

export default UserField;
