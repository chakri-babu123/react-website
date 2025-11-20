import DOMPurify from 'dompurify';
export function sanitize(input){ return DOMPurify.sanitize(String(input || '')); }
