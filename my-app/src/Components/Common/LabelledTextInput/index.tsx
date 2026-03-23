import React, { useState } from 'react';
import { Box, Typography, TextField } from '@mui/material';

const LabelledTextInput = ({
  label,
  value,
  onChange,
  onBlur,
  type = 'text',
  sx,
  error,
  helperText,
  description,
  required = false
}: any) => {
  const handleBlurInternal = (e: React.FocusEvent<HTMLInputElement>) => {
    if (onBlur) {
      onBlur(e);
    }
  };

  const showError = error;

  return (
    <Box sx={{ display: 'flex', flexDirection: 'column', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ mb: 1, fontWeight: 'medium' }}>
        {label}
        {required && <span style={{ color: 'red', marginLeft: '4px' }}>*</span>}
      </Typography>
      <TextField
        fullWidth
        size="small"
        value={value}
        onChange={onChange}
        onBlur={handleBlurInternal}
        type={type}
        error={showError}
        helperText={showError ? (helperText || description) : description}
        FormHelperTextProps={{
          sx: { mx: 0, mt: 0.5, color: showError ? 'error.main' : 'text.secondary' }
        }}
      />
    </Box>
  );
};

export default LabelledTextInput;
