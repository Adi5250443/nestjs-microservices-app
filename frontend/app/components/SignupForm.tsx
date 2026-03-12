'use client';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import {
  Box,
  Button,
  Paper,
  Typography,
  Alert,
  Chip,
  Divider,
  Stack,
  CircularProgress,
} from '@mui/material';
import CheckCircleOutlineIcon from '@mui/icons-material/CheckCircleOutline';
import DynamicField from './DynamicField';
import { FormField } from '../types/form';

interface SignupFormProps {
  fields: FormField[];
}

export default function SignupForm({ fields }: SignupFormProps) {
  const [submitted, setSubmitted] = useState(false);
  const [submittedData, setSubmittedData] = useState<any>(null);
  const [loading, setLoading] = useState(false);

  const { control, handleSubmit, reset, formState: { errors } } = useForm({ mode: 'onBlur' });

  const onSubmit = async (data: any) => {
    setLoading(true);
    await new Promise((r) => setTimeout(r, 800)); // simulate async
    const stored = JSON.parse(localStorage.getItem('signups') || '[]');
    const newEntry = { ...data, id: Date.now(), submittedAt: new Date().toISOString() };
    localStorage.setItem('signups', JSON.stringify([...stored, newEntry]));
    setSubmittedData(newEntry);
    setSubmitted(true);
    setLoading(false);
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedData(null);
    reset();
  };

  if (submitted && submittedData) {
    return (
      <Box sx={{ textAlign: 'center', py: 4 }}>
        <CheckCircleOutlineIcon sx={{ fontSize: 72, color: 'success.main', mb: 2 }} />
        <Typography variant="h5" fontWeight={700} gutterBottom>
          Registration Successful!
        </Typography>
        <Typography color="text.secondary" mb={3}>
          Your account has been created and saved locally.
        </Typography>
        <Paper variant="outlined" sx={{ p: 3, mb: 3, textAlign: 'left', borderRadius: 2 }}>
          {Object.entries(submittedData)
            .filter(([k]) => !['id', 'submittedAt'].includes(k))
            .map(([key, value]) => (
              <Box key={key} sx={{ display: 'flex', justifyContent: 'space-between', mb: 1 }}>
                <Typography variant="body2" color="text.secondary" sx={{ textTransform: 'capitalize' }}>
                  {key}:
                </Typography>
                <Typography variant="body2" fontWeight={600}>
                  {String(value)}
                </Typography>
              </Box>
            ))}
        </Paper>
        <Button variant="contained" onClick={handleReset} size="large">
          Register Another
        </Button>
      </Box>
    );
  }

  return (
    <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate>
      <Stack spacing={3}>
        {fields.map((field) => (
          <Box key={field.id}>
            <DynamicField field={field} control={control} errors={errors} />
          </Box>
        ))}

        <Divider />

        <Button
          type="submit"
          variant="contained"
          size="large"
          disabled={loading}
          fullWidth
          sx={{ py: 1.5, fontWeight: 700, fontSize: '1rem', borderRadius: 2 }}
        >
          {loading ? <CircularProgress size={24} color="inherit" /> : 'Create Account'}
        </Button>
      </Stack>
    </Box>
  );
}
