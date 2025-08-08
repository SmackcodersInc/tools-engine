import React from 'react';
import { Box, Typography, TextField } from '@mui/material';

const LabelledTextArea = ({ label, value, onChange, rows = 4, sx }: any) => (
  <Box sx={{ display: 'flex', alignItems: 'flex-start', mb: 2, ...sx }}>
    <Typography variant="body1" sx={{ minWidth: '150px', mr: 2, mt: '6px' }}>
      {label}
    </Typography>
    <TextField
      fullWidth
      size="small"
      multiline
      rows={rows}
      value={value}
      onChange={onChange}
      sx={{ flexGrow: 1 }}
    />
  </Box>
);

export default LabelledTextArea;