// src/Fields/Taxonomy.tsx
import React, { useEffect, useState } from 'react';
import {
  Box,
  Typography,
  FormControl,
  FormLabel,
  CircularProgress,
  TextField,
  Button,
  Autocomplete,
  Checkbox,
  FormControlLabel,
  FormGroup,
  RadioGroup,
  Radio,
  Select,
  MenuItem,
} from '@mui/material';

interface Term {
  label: string;
  value: string | number;
}

interface TaxonomyFieldParams {
  field_name: string;
  field_label?: string;
  field_value?: (string | number)[];
  field_required?: boolean;
  field_required_alert?: boolean;
  field_instructions?: string;
  taxonomy_type?: string;
  appearance?: string;
  create_terms?: boolean;
  field_params?: Term[];
}

interface TaxonomyFieldProps {
  params: Record<string, any>;
}

const Taxonomy: React.FC<TaxonomyFieldProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value = [],
    field_required,
    field_required_alert,
    field_instructions,
    taxonomy_type,
    appearance = 'Select',
    create_terms = false,
    field_params = [],
  } = params as TaxonomyFieldParams;

  const [terms, setTerms] = useState<Term[]>([]);
  const [selected, setSelected] = useState<(string | number)[]>(field_value);
  const [newTerm, setNewTerm] = useState('');

  useEffect(() => {
    if (Array.isArray(field_params)) {
      setTerms(field_params);
    } else {
      setTerms([]);
    }
  }, [taxonomy_type, field_params]);

  const handleAddNewTerm = () => {
    const trimmed = newTerm.trim();
    if (!trimmed) return;

    const exists = terms.some((t) => t.label.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setNewTerm('');
      return;
    }

    const newId = trimmed.toLowerCase().replace(/\s+/g, '-');
    const newTermObj = { label: trimmed, value: newId };
    setTerms((prev) => [...prev, newTermObj]);
    setSelected((prev) => [...prev, newId]);
    setNewTerm('');
  };

  const formattedLabel =
    field_label?.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()) || 'Taxonomy';

  const renderField = () => {
    if (terms.length === 0) {
      return <Typography variant="body2" color="text.secondary">No data available.</Typography>;
    }

    switch (appearance) {
      case 'checkbox':
        return (
          <FormGroup>
            {terms.map((term) => (
              <FormControlLabel
                key={term.value}
                control={
                  <Checkbox
                    checked={selected.includes(term.value)}
                    onChange={(e) => {
                      const newValue = e.target.checked
                        ? [...selected, term.value]
                        : selected.filter((id) => id !== term.value);
                      setSelected(newValue);
                    }}
                  />
                }
                label={term.label}
              />
            ))}
          </FormGroup>
        );

      case 'radio buttons':
        return (
          <RadioGroup
            value={selected[0] || ''}
            onChange={(e) => setSelected([e.target.value])}
          >
            {terms.map((term) => (
              <FormControlLabel
                key={term.value}
                value={term.value}
                control={<Radio />}
                label={term.label}
              />
            ))}
          </RadioGroup>
        );

      case 'multi select':
        return (
          <Autocomplete
            multiple
            options={terms}
            getOptionLabel={(option) => option.label}
            value={terms.filter((t) => selected.includes(t.value))}
            onChange={(_, value) => setSelected(value.map((v) => v.value))}
            renderInput={(params) => <TextField {...params} size="small" label="Select terms" />}
          />
        );

      case 'select':
      default:
        return (
          <TextField
            select
            fullWidth
            size="small"
            label="Select term"
            value={selected[0] || ''}
            onChange={(e) => setSelected([e.target.value])}
          >
            {terms.map((term) => (
              <MenuItem key={term.value} value={term.value}>
                {term.label}
              </MenuItem>
            ))}
          </TextField>
        );
    }
  };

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

        {renderField()}

        {create_terms && (
          <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
            <TextField
              // label="Add new term"
              value={newTerm}
              onChange={(e) => setNewTerm(e.target.value)}
              fullWidth
              size="small"
            />
            <Button
              onClick={handleAddNewTerm}
              variant="contained"
              color="primary"
              disabled={!newTerm.trim()}
            >
              Add
            </Button>
          </Box>
        )}

        {field_instructions && (
          <Typography variant="caption" color="text.secondary" mt={1}>
            {field_instructions}
          </Typography>
        )}

        {field_required_alert && selected.length === 0 && (
          <Typography variant="caption" color="error">
            Please select at least one option.
          </Typography>
        )}
      </FormControl>
    </Box>
  );
};

export default Taxonomy;
