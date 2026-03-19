import React, { useState, useRef, useEffect } from 'react';
import {
  Box,
  Button,
  Typography,
  Table,
  TableBody,
  TableRow,
  TableCell,
} from '@mui/material';
import { toast } from 'react-toastify';

interface ImageFieldProps {
  params: Record<string, any>;
}

const ImageField: React.FC<ImageFieldProps> = ({ params }) => {
  const {
    field_label,
    field_name,
    field_url = '',
    field_id = '',
    field_required,
    field_required_alert,
    field_instructions,
    field_width = '150px',
    field_height = '150px',
    file_types = '',
    field_pagetype,
  } = params;

  const [imageUrl, setImageUrl] = useState<string>(field_url);
  const [imageId, setImageId] = useState<string | number>(field_id);
  const frameRef = useRef<any>(null);

  useEffect(() => {
    return () => {
      if (frameRef.current) {
        frameRef.current.close();
        frameRef.current = null;
      }
    };
  }, []);

  const openMediaFrame = (e: React.MouseEvent) => {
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
      title: 'Select Image',
      multiple: false,
      library: { type: allowedTypes.length > 0 ? allowedTypes : 'image' },
      button: { text: 'Use this image' },
    });
    frame.on('select', () => {
      const attachment = frame.state().get('selection').first().toJSON();
      if (allowedTypes.length && !allowedTypes.includes(attachment.mime)) {
        toast.error(`Only these file types are allowed: ${allowedTypes.join(', ')}`);
        return;
      }
      setImageUrl(attachment.url);
      setImageId(attachment.id);
    });
    frame.open();
    frameRef.current = frame;
  };

  const handleRemove = () => {
    setImageUrl('');
    setImageId('');
  };

  const formatLabel = (label: string) =>
    label
      ?.replace(/_/g, ' ')
      .split(' ')
      .map((word: string) => word.charAt(0).toUpperCase() + word.slice(1))
      .join(' ');

  const renderInstructions = () =>
    field_instructions ? (
      <Typography variant="caption" color="text.secondary" sx={{ mb: 1, display: 'block' }}>
        {field_instructions}
      </Typography>
    ) : null;

  const renderAlert = () =>
    field_required && field_required_alert && !imageId ? (
      <Box
        sx={{
          borderLeft: '6px solid',
          borderColor: 'error.main',
          p: 1.25,
          bgcolor: 'error.light',
          color: 'error.main',
          mb: 2,
        }}
      >
        {formatLabel(field_label || field_name)} value is required
      </Box>
    ) : null;

  const label = (
    <Typography
      variant="subtitle2"
      fontWeight="bold"
      component="label"
      htmlFor={field_name}
    >
      {formatLabel(field_label || field_name)}
      {field_required && (
        <Box component="span" sx={{ color: 'error.main', ml: 0.5 }}>
          *
        </Box>
      )}
    </Typography>
  );

  const commonImageInput = (
    <Box sx={{ mt: 1 }}>
      <input type="hidden" name={field_name} value={imageId} />
      {imageUrl ? (
        <Box sx={{ mb: 1.5 }}>
          <img
            src={imageUrl}
            alt={field_label || 'Selected image'}
            style={{
              width: /^\d+(px|%)$/.test(field_width) ? field_width : '150px',
              height: /^\d+(px|%)$/.test(field_height) ? field_height : '150px',
              objectFit: 'cover',
              borderRadius: 1,
              border: '1px solid',
              borderColor: 'grey.300',
            }}
          />
          <Button
            variant="contained"
            color="error"
            onClick={handleRemove}
            sx={{
              mt: 1,
              textTransform: 'none',
              fontSize: '0.875rem',
              px: 2,
              py: 0.5,
            }}
            aria-label={`Remove ${field_label || 'image'}`}
          >
            Remove Image
          </Button>
        </Box>
      ) : (
        <Button
          variant="contained"
          color="primary"
          onClick={openMediaFrame}
          sx={{
            textTransform: 'none',
            fontSize: '0.875rem',
            px: 2,
            py: 0.5,
          }}
          aria-label={`Upload ${field_label || 'image'}`}
        >
          Upload Image
        </Button>
      )}
    </Box>
  );

  switch (field_pagetype) {
    case 'user':
      return (
        <Table>
          <TableBody>
            <TableRow>
              <TableCell sx={{ fontWeight: 'bold', width: '200px', verticalAlign: 'top' }}>
                {label}
              </TableCell>
              <TableCell>
                {renderAlert()}
                {renderInstructions()}
                {commonImageInput}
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
              <TableCell sx={{ fontWeight: 'bold', width: '200px', verticalAlign: 'top' }}>
                {label}
              </TableCell>
              <TableCell>
                {renderAlert()}
                {renderInstructions()}
                {commonImageInput}
              </TableCell>
            </TableRow>
          </TableBody>
        </Table>
      );
    case 'taxonomy':
    case 'edit':
      return (
        <Box
          sx={{
            mb: 3,
            p: 2,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { boxShadow: 2 },
            transition: 'box-shadow 0.2s ease-in-out',
          }}
          className="tools-engine-image-field"
        >
          {label}
          {renderAlert()}
          {renderInstructions()}
          {commonImageInput}
        </Box>
      );
    case 'post':
    default:
      return (
        <Box
          sx={{
            mb: 3,
            p: 2,
            border: '1px solid',
            borderColor: 'grey.300',
            borderRadius: 1,
            bgcolor: 'background.paper',
            boxShadow: 1,
            '&:hover': { boxShadow: 2 },
            transition: 'box-shadow 0.2s ease-in-out',
          }}
          className="tools-engine-image-field"
        >
          {label}
          {renderAlert()}
          {renderInstructions()}
          {commonImageInput}
        </Box>
      );
  }
};

export default ImageField;