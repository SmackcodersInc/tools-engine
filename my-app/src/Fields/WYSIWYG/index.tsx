import React, { useState } from 'react';
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.snow.css';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { toast } from 'react-toastify';

interface WYSIWYGProps {
  params: Record<string, any>;
}

const WYSIWYG: React.FC<WYSIWYGProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_value,
    field_required,
    field_instructions,
    media_buttons,
    field_pagetype,
  } = params;

  const [value, setValue] = useState(field_value || '');
  const [isHtmlMode, setHtmlMode] = useState(false);

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const label = (
    <Typography
      variant="subtitle2"
      fontWeight="bold"
      component="label"
      htmlFor={field_name}
    >
      {formatLabel(field_label || field_name)}
      {field_required && <span style={{ color: 'red' }}> *</span>}
    </Typography>
  );

  const renderInstructions = () =>
    field_instructions ? (
      <Typography
        variant="caption"
        color="text.secondary"
        sx={{ mb: 1, display: 'block' }}
      >
        {field_instructions}
      </Typography>
    ) : null;

  const renderEditor = () => (
    isHtmlMode ? (
      <textarea
        id={field_name}
        name={field_name}
        value={value}
        onChange={(e) => setValue(e.target.value)}
        style={{
          width: '100%',
          height: '200px',
          padding: '10px',
          border: '1px solid #ccc',
          borderRadius: '4px',
          fontFamily: 'monospace',
          fontSize: '14px',
        }}
      />
    ) : (
      <ReactQuill
        id={field_name}
        theme="snow"
        value={value}
        onChange={setValue}
        modules={{
          toolbar: [
            [{ header: [1, 2, 3, false] }],
            ['bold', 'italic', 'underline', 'strike'],
            [{ color: [] }, { background: [] }],
            [{ list: 'ordered' }, { list: 'bullet' }],
            [{ indent: '-1' }, { indent: '+1' }],
            [{ align: [] }],
            ['link', 'image', 'video'],
            ['blockquote', 'code-block'],
            ['clean'],
          ],
        }}
        style={{ height: '200px' }}
      />
    )
  );

  const renderToggleButtons = () => (
    <Box sx={{ display: 'flex', gap: 2, mb: 1 }}>
      <button
        type="button"
        onClick={() => setHtmlMode(false)}
        style={{
          padding: '4px 8px',
          border: !isHtmlMode ? '2px solid #007bff' : '1px solid #ccc',
          background: !isHtmlMode ? '#e6f0ff' : '#fff',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Visual
      </button>
      <button
        type="button"
        onClick={() => setHtmlMode(true)}
        style={{
          padding: '4px 8px',
          border: isHtmlMode ? '2px solid #007bff' : '1px solid #ccc',
          background: isHtmlMode ? '#e6f0ff' : '#fff',
          borderRadius: '4px',
          cursor: 'pointer',
        }}
      >
        Text
      </button>
      {media_buttons && (
        <button
          type="button"
          onClick={() => toast.info('Implement media uploader logic here')}
          title="Add Media"
          style={{
            marginLeft: 'auto',
            padding: '4px 8px',
            border: '1px solid #ccc',
            borderRadius: '4px',
            background: '#f1f1f1',
            cursor: 'pointer',
          }}
        >
          Upload Media
        </button>
      )}
    </Box>
  );

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>{label}</TableCell>
              <TableCell sx={{ pl: 0 }}>
                {renderInstructions()}
                {renderToggleButtons()}
                {renderEditor()}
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
              <TableCell sx={{ fontWeight: 'bold', width: '200px' }}>{label}</TableCell>
              <TableCell sx={{ pl: 0 }}>
                {renderInstructions()}
                {renderToggleButtons()}
                {renderEditor()}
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
            border: '1px solid #eee',
            borderRadius: 1,
            bgcolor: '#fafafa',
          }}
        >
          {label}
          {renderInstructions()}
          {renderToggleButtons()}
          {renderEditor()}
        </Box>
      );
  }
};

export default WYSIWYG;
