'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Login(){

const [email,setEmail] = useState('')
const [password,setPassword] = useState('')

async function login(){

await supabase.auth.signInWithPassword({
email,
password
})

location.href="/"

}

return (

<div>

<h1>Логин</h1>

<input
placeholder="email"
value={email}
onChange={e=>setEmail(e.target.value)}
/>

<input
type="password"
placeholder="password"
value={password}
onChange={e=>setPassword(e.target.value)}
/>

<button onClick={login}>
Войти
</button>

</div>

)

}
