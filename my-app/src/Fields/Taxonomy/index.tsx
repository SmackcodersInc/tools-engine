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
} from '@mui/material';

interface Term {
  id: string;
  name: string;
}

interface TaxonomyFieldParams {
  field_name: string;
  field_label?: string;
  field_value?: string[]; // term IDs
  field_required?: boolean;
  field_required_alert?: boolean;
  field_instructions?: string;
  taxonomy_type?: string;
  appearance?: 'checkbox' | 'radio' | 'dropdown';
  create_terms?: boolean;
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
    create_terms = true,
  } = params as TaxonomyFieldParams;

  const [terms, setTerms] = useState<Term[]>([]);
  const [selected, setSelected] = useState<Term[]>([]);
  const [newTerm, setNewTerm] = useState('');
  const [loading, setLoading] = useState(true);

  // Simulate fetching terms
  useEffect(() => {
    setTimeout(() => {
      const fakeTerms: Term[] = [
        { id: 'header', name: 'Header' },
        { id: 'footer', name: 'Footer' },
        { id: 'sidebar', name: 'Sidebar' },
      ];

      // Match initial selected values
      const selectedTerms = fakeTerms.filter((term) => field_value.includes(term.id));
      setTerms(fakeTerms);
      setSelected(selectedTerms);
      setLoading(false);
    }, 500);
  }, [taxonomy_type]);

  const handleAddNewTerm = () => {
    const trimmed = newTerm.trim();
    if (!trimmed) return;

    const exists = terms.some((t) => t.name.toLowerCase() === trimmed.toLowerCase());
    if (exists) {
      setNewTerm('');
      return;
    }

    const newId = trimmed.toLowerCase().replace(/\s+/g, '-');
    const newTermObj = { id: newId, name: trimmed };

    setTerms((prev) => [...prev, newTermObj]);
    setSelected((prev) => [...prev, newTermObj]);
    setNewTerm('');
  };

  const formattedLabel =
    field_label?.replace(/_/g, ' ').replace(/\b\w/g, (char) => char.toUpperCase()) || 'Taxonomy';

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
          <>
            <Autocomplete
              multiple
              id={`${field_name}-select`}
              options={terms}
              getOptionLabel={(option) => option.name}
              value={selected}
              onChange={(_, value) => setSelected(value)}
              renderInput={(params) => (
                <TextField
                  {...params}
                  variant="outlined"
                  label="Select terms"
                  placeholder="Choose or add"
                  size="small"
                />
              )}
            />

            {create_terms && (
              <Box sx={{ display: 'flex', gap: 1, mt: 2 }}>
                <TextField
                  label="Add new term"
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
          </>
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
