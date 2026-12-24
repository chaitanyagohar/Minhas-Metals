export const GRADE_OPTIONS = ['Grey cast iron', 'SG iron', 'Mild or alloy steel', 'Aluminium', 'Brass', 'Not sure yet'] as const;
export const MAX_FILE_BYTES = 4 * 1024 * 1024;
export const ALLOWED_EXTENSIONS = ['pdf', 'dwg', 'dxf', 'step', 'stp', 'igs', 'iges', 'png', 'jpg', 'jpeg'];

export interface EnquiryFields {
  name: string;
  company: string;
  email: string;
  phone: string;
  grade: string;
  volume: string;
  targetPrice: string;
  message: string;
  part: string;
  consent: string;
}

export type FieldErrors = Partial<Record<keyof EnquiryFields | 'drawing', string>>;

export function readFields(get: (key: string) => unknown): EnquiryFields {
  const s = (k: string) => {
    const v = get(k);
    return typeof v === 'string' ? v.slice(0, 5000) : '';
  };
  return {
    name: s('name'),
    company: s('company'),
    email: s('email'),
    phone: s('phone'),
    grade: s('grade'),
    volume: s('volume'),
    targetPrice: s('targetPrice'),
    message: s('message'),
    part: s('part'),
    consent: s('consent'),
  };
}

export function validateEnquiry(f: EnquiryFields): FieldErrors {
  const e: FieldErrors = {};
  if (f.name.trim().length < 2) e.name = 'Please enter your name.';
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(f.email.trim())) e.email = 'Please enter a valid email address.';
  const digits = f.phone.replace(/\D/g, '');
  if (digits.length < 10 || digits.length > 15) e.phone = 'Please enter a phone number with 10 to 15 digits.';
  if (f.grade && !(GRADE_OPTIONS as readonly string[]).includes(f.grade)) e.grade = 'Please select a material from the list.';
  if (f.volume && !/^\d{1,9}$/.test(f.volume.replace(/[,\s]/g, ''))) e.volume = 'Please enter a whole number.';
  if (f.message.trim().length < 10) e.message = 'Please describe the component in at least 10 characters.';
  if (f.message.length > 3000) e.message = 'Please keep the message under 3,000 characters.';
  if (f.consent !== 'yes') e.consent = 'Please provide your consent so that we can respond.';
  return e;
}

export function validateFile(file: { name: string; size: number } | null): string | undefined {
  if (!file || file.size === 0) return undefined;
  if (file.size > MAX_FILE_BYTES) return 'Files must be under 4 MB. Please email larger drawings to us.';
  const ext = file.name.split('.').pop()?.toLowerCase() ?? '';
  if (!ALLOWED_EXTENSIONS.includes(ext)) return 'Please upload a PDF, DWG, DXF, STEP, IGES, PNG or JPG file.';
  return undefined;
}
