'use client'

import { supabase } from '@/lib/supabase'

export default function FileUpload({ setFileUrl }: any) {

  async function upload(e: any) {

    const file = e.target.files[0]

    if (!file) return

    const fileName = Date.now() + "_" + file.name

    const { data, error } = await supabase.storage
      .from('files')
      .upload("public/" + fileName, file)

    if (error) {
      console.log(error)
      return
    }

    const { data: urlData } = supabase.storage
      .from('files')
      .getPublicUrl("public/" + fileName)

    setFileUrl(urlData.publicUrl)

  }

  return (

    <div>

      <input
        type="file"
        onChange={upload}
      />

    </div>

  )

}
