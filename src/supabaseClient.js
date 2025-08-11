import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://vmdynymognuupjbueivh.supabase.co'; // Substitua pela sua URL
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InZtZHlueW1vZ251dXBqYnVlaXZoIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTQ5NTAyOTEsImV4cCI6MjA3MDUyNjI5MX0.LLbujjkpkQFTpTjGTGQhkTu7gL3mLFWnDqevh4vEACY'; // Substitua pela sua chave

export const supabase = createClient(supabaseUrl, supabaseKey);