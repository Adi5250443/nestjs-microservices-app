export type FieldType = 'TEXT' | 'LIST' | 'RADIO' | 'CHECKBOX' | 'SELECT';

export interface FieldOption {
  label: string;
  value: string;
}

export interface FieldValidation {
  minLength?: number;
  maxLength?: number;
  pattern?: string;
  min?: number;
  max?: number;
}

export interface FormField {
  id: string;
  fieldType: FieldType;
  label: string;
  placeholder?: string;
  required: boolean;
  defaultValue: string;
  inputType?: string;
  options?: FieldOption[];
  validation?: FieldValidation;
}

export interface SignupFormData {
  [key: string]: string;
}
