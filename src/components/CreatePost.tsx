'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import FileUpload from './FileUpload'

export default function CreatePost() {

  const [title,setTitle] = useState('')
  const [content,setContent] = useState('')
  const [fileUrl,setFileUrl] = useState('')

  async function create(){

    const { data } = await supabase.auth.getUser()
    const user = data.user

    if(!user){
      alert('Нужно войти')
      return
    }

    await supabase
      .from('posts')
      .insert({
        title: title,
        content: content,
        author_id: user.id,
        file_url: fileUrl
      })

    location.reload()

  }

  return (

    <div>

      <input
        placeholder="title"
        value={title}
        onChange={e=>setTitle(e.target.value)}
      />

      <br/>

      <textarea
        placeholder="content"
        value={content}
        onChange={e=>setContent(e.target.value)}
      />

      <br/>

      <FileUpload setFileUrl={setFileUrl} />

      <br/>

      <button onClick={create}>
        post
      </button>

    </div>

  )

}
