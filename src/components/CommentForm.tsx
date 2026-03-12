'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function CommentForm({postId}){

const [text,setText] = useState('')

async function send(){

const { data } = await supabase.auth.getUser()

const user = data.user

if(!user) return

await supabase
.from('comments')
.insert({

post_id:postId,
author_id:user.id,
content:text

})

location.reload()

}

return(

<div>

<textarea
value={text}
onChange={e=>setText(e.target.value)}
/>

<button onClick={send}>
comment
</button>

</div>

)

}
