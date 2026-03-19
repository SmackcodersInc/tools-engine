import React, { useState, useRef } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { toast } from 'react-toastify';

interface FilesProps {
  params: Record<string, any>;
}

const Files: React.FC<FilesProps> = ({ params }) => {
  const {
    field_name,
    field_label,
    field_required,
    field_required_alert,
    field_instructions,
    field_value = '',
    file_types = '',
    field_pagetype,
  } = params;

  const [fileId, setFileId] = useState<string | number>(field_value || '');
  const [fileUrl, setFileUrl] = useState<string>(params.file_link || '');
  const [fileTitle, setFileTitle] = useState<string>(params.file_title || '');
  const [fileSize, setFileSize] = useState<string>(params.file_size || '');
  const frameRef = useRef<any>(null);

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const openMediaUploader = (e: React.MouseEvent) => {
    e.preventDefault();

    const allowedTypes = file_types
      .split(',')
      .map((type: string) => type.trim())
      .filter(Boolean);

    if (frameRef.current) {
      frameRef.current.open();
      return;
    }

    const frame = (window as any).wp.media({
      title: 'Select File',
      multiple: false,
      library: {
        type: allowedTypes.length ? allowedTypes : 'application',
      },
      button: {
        text: 'Use this file',
      },
    });

    frame.on('select', () => {
      const file = frame.state().get('selection').first().toJSON();

      if (allowedTypes.length && !allowedTypes.includes(file.subtype)) {
        toast.error(`Only these file types are allowed: ${allowedTypes.join(', ')}`);
        return;
      }

      setFileId(file.id);
      setFileUrl(file.url);
      setFileTitle(file.title || file.filename);
      setFileSize(file.filesizeHumanReadable || '');
    });

    frame.open();
    frameRef.current = frame;
  };

  const handleRemove = () => {
    setFileId('');
    setFileUrl('');
    setFileTitle('');
    setFileSize('');
  };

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
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1 }}>
        {field_instructions}
      </Typography>
    ) : null;

  const renderAlert = () =>
    field_required_alert ? (
      <Box
        sx={{
          borderLeft: '6px solid red',
          padding: '10px',
          backgroundColor: '#FDEDEC',
          color: 'red',
          mb: 2,
        }}
      >
        {formatLabel(field_label)} value is required
      </Box>
    ) : null;

  const fileContent = (
    <div className="tools-engine" id="file-upload">
      {renderAlert()}
      <input type="hidden" name={field_name} value={fileId} />
      {!fileUrl ? (
        <>
          {renderInstructions()}
          <button
            type="button"
            onClick={openMediaUploader}
            style={{
              marginTop: '8px',
              padding: '8px 16px',
              backgroundColor: '#007bff',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Upload File
          </button>
        </>
      ) : (
        <div style={{ marginTop: '10px' }}>
          <p>
            📄 <strong>{fileTitle}</strong>
            {fileSize && ` (${fileSize})`}
          </p>
          <a
            href={fileUrl}
            target="_blank"
            rel="noopener noreferrer"
            style={{ color: '#007bff', fontSize: '14px', marginRight: '10px' }}
          >
            Download
          </a>
          <button
            type="button"
            onClick={handleRemove}
            style={{
              padding: '6px 12px',
              backgroundColor: '#dc3545',
              color: 'white',
              border: 'none',
              borderRadius: '4px',
              cursor: 'pointer',
              fontSize: '14px',
            }}
          >
            Remove
          </button>
        </div>
      )}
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
                {fileContent}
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
                {fileContent}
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
            border: '1px solid #e0e0e0',
            borderRadius: 1,
            bgcolor: '#fafafa',
            boxShadow: '0 1px 3px rgba(0,0,0,0.05)',
          }}
        >
          {label}
          {fileContent}
        </Box>
      );
  }
};

export default Files;