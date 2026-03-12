'use client';
import { useState } from 'react';
import {
  Box,
  Container,
  Typography,
  Paper,
  Chip,
  Stack,
} from '@mui/material';
import PersonAddAltIcon from '@mui/icons-material/PersonAddAlt';
import SignupForm from './components/SignupForm';
import JsonEditor from './components/JsonEditor';
import { FormField } from './types/form';

const defaultFields: FormField[] = [
  {
    id: "fullName",
    fieldType: "TEXT",
    label: "Full Name",
    placeholder: "Enter your full name",
    required: true,
    defaultValue: "",
    validation: { minLength: 2, maxLength: 50 }
  },
  {
    id: "email",
    fieldType: "TEXT",
    label: "Email Address",
    placeholder: "Enter your email",
    required: true,
    defaultValue: "",
    inputType: "email",
    validation: { pattern: "email" }
  },
  {
    id: "gender",
    fieldType: "RADIO",
    label: "Gender",
    required: true,
    defaultValue: "",
    options: [
      { label: "Male", value: "male" },
      { label: "Female", value: "female" },
      { label: "Non-binary", value: "non-binary" },
      { label: "Prefer not to say", value: "prefer-not-to-say" }
    ]
  }
];

export default function Home() {
  const [fields, setFields] = useState<FormField[]>(defaultFields);

  return (
    <Box
      sx={{
        minHeight: '100vh',
        background: 'linear-gradient(135deg, #667eea 0%, #764ba2 100%)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        py: 4,
        px: 2,
      }}
    >
      <Container maxWidth="sm">
        <Box sx={{ textAlign: 'center', mb: 4 }}>
          <Box
            sx={{
              width: 64, height: 64, borderRadius: '50%',
              bgcolor: 'rgba(255,255,255,0.2)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              mx: 'auto', mb: 2,
            }}
          >
            <PersonAddAltIcon sx={{ color: 'white', fontSize: 32 }} />
          </Box>
          <Typography variant="h4" fontWeight={800} color="white" gutterBottom>
            Create Account
          </Typography>
          <Typography color="rgba(255,255,255,0.8)" variant="body1">
            Join us today — it only takes a minute
          </Typography>
        </Box>

        <Paper elevation={24} sx={{ borderRadius: 4, overflow: 'hidden' }}>
          <Box sx={{ bgcolor: '#f8f9fa', px: 4, pt: 3, pb: 2, borderBottom: '1px solid #eee' }}>
            <Stack direction="row" alignItems="center" justifyContent="space-between" flexWrap="wrap" gap={1}>
              <Typography variant="subtitle1" fontWeight={700} color="text.primary">
                Sign Up Form
              </Typography>
              <Stack direction="row" spacing={0.5}>
                {fields.map((f) => (
                  <Chip key={f.id} label={f.fieldType} size="small" variant="outlined" color="primary" sx={{ fontSize: '0.7rem' }} />
                ))}
              </Stack>
            </Stack>
          </Box>

          <Box sx={{ px: 4, py: 3 }}>
            <JsonEditor fields={fields} onUpdate={setFields} />
            <SignupForm fields={fields} />
          </Box>

          <Box sx={{ bgcolor: '#f8f9fa', px: 4, py: 2, borderTop: '1px solid #eee' }}>
            <Typography variant="caption" color="text.secondary" align="center" display="block">
              Form fields are driven by JSON config — edit above to change field types dynamically
            </Typography>
          </Box>
        </Paper>

        <Typography variant="caption" color="rgba(255,255,255,0.6)" align="center" display="block" mt={3}>
          Data saved to localStorage for persistence
        </Typography>
      </Container>
    </Box>
  );
}
