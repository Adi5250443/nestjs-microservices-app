'use client';
import { useState } from 'react';
import {
  Box,
  Button,
  TextField,
  Typography,
  Alert,
  Collapse,
  Chip,
  Paper,
} from '@mui/material';
import CodeIcon from '@mui/icons-material/Code';
import { FormField } from '../types/form';

interface JsonEditorProps {
  fields: FormField[];
  onUpdate: (fields: FormField[]) => void;
}

export default function JsonEditor({ fields, onUpdate }: JsonEditorProps) {
  const [open, setOpen] = useState(false);
  const [jsonStr, setJsonStr] = useState(JSON.stringify(fields, null, 2));
  const [error, setError] = useState('');

  const handleApply = () => {
    try {
      const parsed = JSON.parse(jsonStr);
      if (!Array.isArray(parsed)) throw new Error('Must be an array of fields');
      onUpdate(parsed);
      setError('');
      setOpen(false);
    } catch (e: any) {
      setError(e.message);
    }
  };

  return (
    <Box>
      <Button
        startIcon={<CodeIcon />}
        onClick={() => { setOpen(!open); setJsonStr(JSON.stringify(fields, null, 2)); }}
        variant="outlined"
        size="small"
        sx={{ mb: 2 }}
      >
        {open ? 'Hide' : 'Edit'} Field Config (JSON)
      </Button>

      <Collapse in={open}>
        <Paper variant="outlined" sx={{ p: 2, mb: 2, bgcolor: '#fafafa' }}>
          <Typography variant="caption" color="text.secondary" display="block" mb={1}>
            Modify the JSON to dynamically change form fields. Supported fieldTypes: TEXT, RADIO, LIST, SELECT, CHECKBOX
          </Typography>
          <TextField
            multiline
            rows={14}
            fullWidth
            value={jsonStr}
            onChange={(e) => setJsonStr(e.target.value)}
            inputProps={{ style: { fontFamily: 'monospace', fontSize: '0.8rem' } }}
            variant="outlined"
            size="small"
          />
          {error && <Alert severity="error" sx={{ mt: 1 }}>{error}</Alert>}
          <Box sx={{ display: 'flex', gap: 1, mt: 1.5 }}>
            <Button variant="contained" size="small" onClick={handleApply}>Apply Changes</Button>
            <Button variant="text" size="small" onClick={() => setOpen(false)}>Cancel</Button>
          </Box>
        </Paper>
      </Collapse>
    </Box>
  );
}
