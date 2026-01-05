import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://dtvyicfefdldlfynchzc.supabase.co';
const supabaseKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImR0dnlpY2ZlZmRsZGxmeW5jaHpjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc1MDg2NjgsImV4cCI6MjA3MzA4NDY2OH0.SJ4wYaRi938sf3hEJ7wcofH8C-V2suQ8nMUMuaM4rRI';

export const supabase = createClient(supabaseUrl, supabaseKey);
