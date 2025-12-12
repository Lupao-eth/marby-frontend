// Supabase Configuration Example
// 
// To use Supabase:
// 1. Install: npm install @supabase/supabase-js
// 2. Create a supabase.js file with your credentials:
//
// import { createClient } from '@supabase/supabase-js'
//
// const supabaseUrl = 'YOUR_SUPABASE_URL'
// const supabaseKey = 'YOUR_SUPABASE_ANON_KEY'
//
// export const supabase = createClient(supabaseUrl, supabaseKey)
//
// 3. Database table structure (pdfs table):
//   - id: uuid (primary key)
//   - file_name: text
//   - file_path: text (path in Supabase Storage)
//   - status: text (pending, done, processing, error)
//   - created_at: timestamp
//   - updated_at: timestamp
//
// 4. Storage bucket: 'pdfs' (with public access if needed)
//
// 5. Update uploadpdf.vue to import and use supabase:
//   import { supabase } from '@/config/supabase'
//
//   const checkFileExists = async (fileName) => {
//     const { data } = await supabase
//       .from('pdfs')
//       .select('id')
//       .eq('file_name', fileName)
//       .single()
//     return !!data
//   }
//
//   const uploadFile = async (file) => {
//     const fileExt = file.name.split('.').pop()
//     const fileName = `${Date.now()}_${Math.random().toString(36).substring(7)}.${fileExt}`
//     
//     // Upload to storage
//     const { data: uploadData, error: uploadError } = await supabase.storage
//       .from('pdfs')
//       .upload(fileName, file)
//     
//     if (uploadError) throw uploadError
//     
//     // Insert record to database
//     const { error: dbError } = await supabase
//       .from('pdfs')
//       .insert({
//         file_name: file.name,
//         file_path: uploadData.path,
//         status: 'processing'
//       })
//     
//     if (dbError) throw dbError
//     
//     return { fileName, path: uploadData.path }
//   }

