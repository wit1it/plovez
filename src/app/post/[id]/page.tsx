'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import CommentForm from '@/components/CommentForm'
import CommentList from '@/components/CommentList'

export default function PostPage({ params }: any){

  const [post,setPost] = useState<any>(null)

  async function load(){

    const { data } = await supabase
      .from('posts')
      .select('*')
      .eq('id', params.id)
      .single()

    if(data){
      setPost(data)
    }

  }

  useEffect(()=>{
    load()
  },[])

  if(!post){
    return <div>loading...</div>
  }

  return(

    <main style={{padding:40}}>

      <h1>{post.title}</h1>

      <p>{post.content}</p>

      {post.file_url && (
        <img src={post.file_url} style={{maxWidth:400}} />
      )}

      <hr/>

      <h3>Комментарии</h3>

      <CommentForm postId={post.id}/>

      <CommentList postId={post.id}/>

    </main>

  )

}
