import React, { useState } from 'react';
import { Box, Typography, TextField } from '@mui/material';

const LabelledTextInput = ({
  label,
  value,
  onChange,
  type = 'text',
  sx,
  error,
  helperText,
  required = false
}: any) => {
  const [touched, setTouched] = useState(false);

  const handleBlur = () => {
    setTouched(true);
  };

  const showError = (required && touched && (!value || value.trim() === '')) || error;

  return (
    <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
      <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
      <TextField
        fullWidth
        size="small"
        value={value}
        onChange={onChange}
        onBlur={handleBlur}
        type={type}
        error={showError}
        helperText={showError ? helperText : ''}
        sx={{ flexGrow: 1 }}
      />
    </Box>
  );
};

export default LabelledTextInput;

// import React from 'react';
// import { Box, Typography, TextField } from '@mui/material';

// const LabelledTextInput =  ({ label, value, onChange, type = 'text', sx, error, helperText }: any) => (
//   <Box sx={{ display: 'flex', alignItems: 'center', mb: 2, ...sx }}>
//     <Typography variant="body1" sx={{ minWidth: '150px', mr: 2 }}>{label}</Typography>
//     <TextField
//       fullWidth
//       size="small"
//       value={value}
//       onChange={onChange}
//       type={type}
//       error={error}
//       helperText={helperText}
//       sx={{ flexGrow: 1 }}
//     />
//   </Box>
// );

// export default LabelledTextInput;