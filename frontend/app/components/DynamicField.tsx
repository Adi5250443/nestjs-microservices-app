'use client';
import {
  TextField,
  FormControl,
  FormLabel,
  RadioGroup,
  FormControlLabel,
  Radio,
  Select,
  MenuItem,
  FormHelperText,
  Checkbox,
  FormGroup,
  InputLabel,
  Box,
} from '@mui/material';
import { Controller, Control, FieldErrors } from 'react-hook-form';
import { FormField } from '../types/form';

interface DynamicFieldProps {
  field: FormField;
  control: Control<any>;
  errors: FieldErrors;
}

export default function DynamicField({ field, control, errors }: DynamicFieldProps) {
  const errorMsg = errors[field.id]?.message as string | undefined;

  const rules: any = { required: field.required ? `${field.label} is required` : false };
  if (field.validation?.minLength) {
    rules.minLength = { value: field.validation.minLength, message: `Minimum ${field.validation.minLength} characters` };
  }
  if (field.validation?.maxLength) {
    rules.maxLength = { value: field.validation.maxLength, message: `Maximum ${field.validation.maxLength} characters` };
  }
  if (field.validation?.pattern === 'email') {
    rules.pattern = { value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/, message: 'Invalid email address' };
  }

  return (
    <Controller
      name={field.id}
      control={control}
      defaultValue={field.defaultValue || ''}
      rules={rules}
      render={({ field: controllerField }) => {
        switch (field.fieldType) {
          case 'TEXT':
            return (
              <TextField
                {...controllerField}
                fullWidth
                label={field.label}
                placeholder={field.placeholder}
                type={field.inputType || 'text'}
                required={field.required}
                error={!!errorMsg}
                helperText={errorMsg}
                variant="outlined"
                size="medium"
              />
            );

          case 'RADIO':
            return (
              <FormControl component="fieldset" error={!!errorMsg} required={field.required} fullWidth>
                <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1 }}>
                  {field.label}
                </FormLabel>
                <RadioGroup {...controllerField} row>
                  {field.options?.map((opt) => (
                    <FormControlLabel key={opt.value} value={opt.value} control={<Radio />} label={opt.label} />
                  ))}
                </RadioGroup>
                {errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
              </FormControl>
            );

          case 'LIST':
          case 'SELECT':
            return (
              <FormControl fullWidth error={!!errorMsg} required={field.required}>
                <InputLabel>{field.label}</InputLabel>
                <Select {...controllerField} label={field.label}>
                  {field.options?.map((opt) => (
                    <MenuItem key={opt.value} value={opt.value}>
                      {opt.label}
                    </MenuItem>
                  ))}
                </Select>
                {errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
              </FormControl>
            );

          case 'CHECKBOX':
            return (
              <FormControl component="fieldset" error={!!errorMsg} required={field.required} fullWidth>
                <FormLabel component="legend" sx={{ fontWeight: 600, mb: 1 }}>
                  {field.label}
                </FormLabel>
                <FormGroup row>
                  {field.options?.map((opt) => (
                    <FormControlLabel
                      key={opt.value}
                      control={
                        <Checkbox
                          checked={Array.isArray(controllerField.value) && controllerField.value.includes(opt.value)}
                          onChange={(e) => {
                            const current = Array.isArray(controllerField.value) ? controllerField.value : [];
                            controllerField.onChange(
                              e.target.checked ? [...current, opt.value] : current.filter((v: string) => v !== opt.value)
                            );
                          }}
                        />
                      }
                      label={opt.label}
                    />
                  ))}
                </FormGroup>
                {errorMsg && <FormHelperText>{errorMsg}</FormHelperText>}
              </FormControl>
            );

          default:
            return (
              <TextField
                {...controllerField}
                fullWidth
                label={field.label}
                placeholder={field.placeholder}
                required={field.required}
                error={!!errorMsg}
                helperText={errorMsg}
                variant="outlined"
              />
            );
        }
      }}
    />
  );
}
