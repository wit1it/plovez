import { createClient } from '@supabase/supabase-js'

const supabaseUrl = 'http://5.42.104.65:8000'

const supabaseKey =
'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJyb2xlIjoiYW5vbiIsImlzcyI6InN1cGFiYXNlIiwiaWF0IjoxNzcyNjE1NjczLCJleHAiOjE5MzAyOTU2NzN9.Yqi_A8K8uJOUf16hLDD101lwEmIbu7PEcfPDUIRjh98'

export const supabase = createClient(supabaseUrl, supabaseKey)
