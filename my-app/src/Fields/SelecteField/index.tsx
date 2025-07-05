import React from 'react';
import {
  Box,
  FormControl,
  FormLabel,
  FormHelperText,
  InputLabel,
  Select,
  MenuItem,
  Checkbox,
  ListItemText,
  FormGroup,
  FormControlLabel,
  Radio,
  RadioGroup,
} from '@mui/material';

interface SelectFieldProps {
  params: Record<string, any>;
  fieldType: string;
}

const SelectField: React.FC<SelectFieldProps> = ({ params, fieldType }) => {
  const {
    field_name,
    field_label,
    field_choices,
    field_default_value,
    field_multiselect,
    field_layout,
    field_required,
    field_instructions,
  } = params;

  if (!Array.isArray(field_choices) || field_choices.length === 0) {
    return (
      <Box sx={{ mb: 2, p: 2, border: '1px solid', borderColor: 'error.light', bgcolor: 'error.lighter', borderRadius: 1 }}>
        <FormHelperText error>
          Error: {field_label || field_name} field requires valid choices.
        </FormHelperText>
      </Box>
    );
  }

  const normalize = (c: any) =>
    typeof c === 'object'
      ? { value: String(c.value ?? c.key), label: String(c.label ?? c.value ?? c.key) }
      : { value: String(c), label: String(c) };

  const normalizedChoices = field_choices.map(normalize);

  const toTitle = (str: string) =>
    (str || '')
      .replace(/_/g, ' ')
      .split(' ')
      .map(w => w.charAt(0).toUpperCase() + w.slice(1))
      .join(' ');

  const labelText = toTitle(field_label || field_name || 'Select Field');

  const defaultValues =
    field_multiselect || fieldType === 'checkbox'
      ? Array.isArray(field_default_value)
        ? field_default_value.map(String)
        : field_default_value !== undefined
          ? [String(field_default_value)]
          : []
      : field_default_value !== undefined
        ? String(field_default_value)
        : '';

  const renderSelect = () => (
    <FormControl fullWidth required={field_required} size="small">
      <InputLabel id={`${field_name}-lbl`}>{labelText}</InputLabel>
      <Select
        labelId={`${field_name}-lbl`}
        id={field_name}
        name={field_name}
        multiple={field_multiselect}
        defaultValue={defaultValues}
        label={labelText}
        renderValue={selected =>
          Array.isArray(selected) ? (selected as string[]).join(', ') : (selected as string)
        }
      >
        {!field_multiselect && <MenuItem value=""><em>None</em></MenuItem>}
        {normalizedChoices.map(opt => (
          <MenuItem key={opt.value} value={opt.value}>
            {field_multiselect && (
              <Checkbox checked={(defaultValues as string[]).indexOf(opt.value) > -1} size="small" />
            )}
            <ListItemText primary={opt.label} />
          </MenuItem>
        ))}
      </Select>
    </FormControl>
  );

  const renderCheckboxGroup = () => (
    <FormControl component="fieldset" required={field_required}>
      <FormLabel component="legend">{labelText}</FormLabel>
      <FormGroup row={field_layout === 'horizontal'}>
        {normalizedChoices.map(opt => (
          <FormControlLabel
            key={opt.value}
            control={
              <Checkbox
                name={field_name}
                value={opt.value}
                defaultChecked={(defaultValues as string[]).includes(opt.value)}
                size="small"
              />
            }
            label={opt.label}
          />
        ))}
      </FormGroup>
    </FormControl>
  );

  const renderRadioGroup = () => (
    <FormControl component="fieldset" required={field_required}>
      <FormLabel component="legend">{labelText}</FormLabel>
      <RadioGroup
        row={field_layout === 'horizontal'}
        name={field_name}
        defaultValue={Array.isArray(defaultValues) ? defaultValues[0] : defaultValues}
      >
        {normalizedChoices.map(opt => (
          <FormControlLabel
            key={opt.value}
            value={opt.value}
            control={<Radio size="small" />}
            label={opt.label}
          />
        ))}
      </RadioGroup>
    </FormControl>
  );

  let control: React.ReactNode;
  if (fieldType === 'select') control = renderSelect();
  else if (fieldType === 'checkbox' || (fieldType === 'buttongroup' && field_multiselect))
    control = renderCheckboxGroup();
  else control = renderRadioGroup();

  return (
    <Box sx={{ mb: 2, p: 2, border: '1px solid #e0e0e0', borderRadius: 1, bgcolor: '#fafafa' }}>
      {control}
      {field_instructions && (
        <FormHelperText sx={{ mt: 1 }}>{field_instructions}</FormHelperText>
      )}
    </Box>
  );
};

export default SelectField;
