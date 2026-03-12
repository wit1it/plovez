'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function CommentList({ postId }: { postId: string }) {

  const [comments, setComments] = useState<any[]>([])

  async function load() {

    const { data } = await supabase
      .from('comments')
      .select('*')
      .eq('post_id', postId)
      .order('created_at', { ascending: true })

    if (data) {
      setComments(data)
    }

  }

  useEffect(() => {
    load()
  }, [])

  return (

    <div>

      {comments.map(c => (
        <div key={c.id}>
          <p>{c.content}</p>
        </div>
      ))}

    </div>

  )

}
