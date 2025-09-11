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
  Table,
  TableBody,
  TableRow,
  TableCell,
  FormHelperText,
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
  field_pagetype?: string; // Added field_pagetype to params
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
    field_pagetype, // Access field_pagetype from params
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

    const exists = terms.some(t => t.label.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setNewTerm('');
      return;
    }

    const newId = trimmed.toLowerCase().replace(/\s+/g, '-');
    const newTermObj = { label: trimmed, value: newId };
    setTerms(prev => [...prev, newTermObj]);
    setSelected(prev => [...prev, newId]);
    setNewTerm('');
  };

  const formattedLabel =
    field_label?.replace(/_/g, ' ').replace(/\b\w/g, char => char.toUpperCase()) || 'Taxonomy';

  const renderField = () => {
    if (terms.length === 0) {
      return (
        <Typography variant="body2" color="text.secondary">
          No data available.
        </Typography>
      );
    }

    switch (appearance) {
      case 'checkbox':
        return (
          <FormGroup>
            {terms.map(term => (
              <FormControlLabel
                key={term.value}
                control={
                  <Checkbox
                    checked={selected.includes(term.value)}
                    onChange={e => {
                      const newValue = e.target.checked
                        ? [...selected, term.value]
                        : selected.filter(id => id !== term.value);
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
          <RadioGroup value={selected[0] || ''} onChange={e => setSelected([e.target.value])}>
            {terms.map(term => (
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
            getOptionLabel={option => option.label}
            value={terms.filter(t => selected.includes(t.value))}
            onChange={(_, value) => setSelected(value.map(v => v.value))}
            renderInput={params => <TextField {...params} size="small" label="Select terms" />}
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
            onChange={e => setSelected([e.target.value])}
          >
            {terms.map(term => (
              <MenuItem key={term.value} value={term.value}>
                {term.label}
              </MenuItem>
            ))}
          </TextField>
        );
    }
  };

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
      <FormHelperText error>Please select at least one option.</FormHelperText>
    ) : null;

  const renderInstructions = () =>
    field_instructions ? (
      <FormHelperText sx={{ mt: 1 }}>{field_instructions}</FormHelperText>
    ) : null;

  const taxonomyContent = (
    <div className="tools-engine mb-3" id={`taxonomy-${field_name}`}>
      {renderField()}
      {create_terms && (
        <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
          <TextField
            value={newTerm}
            onChange={e => setNewTerm(e.target.value)}
            fullWidth
            size="small"
          />
          <Button onClick={handleAddNewTerm} variant="contained" color="primary" disabled={!newTerm.trim()}>
            Add
          </Button>
        </Box>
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
                {taxonomyContent}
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
                {taxonomyContent}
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
                  sx={{ display: "block", mb: 1, fontWeight: "bold" }}
                >
                  {label}
                </Typography>

                {/* Field content */}
                <Box sx={{ width: "50%" }}>
                  {taxonomyContent}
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
            border: '1px solid #ccc',
            borderRadius: 2,
            bgcolor: '#fefefe',
          }}
        >
          {label}
          {taxonomyContent}
        </Box>
      );
  }
};

export default Taxonomy;