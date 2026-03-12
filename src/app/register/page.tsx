'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Register(){

const [email,setEmail] = useState('')
const [password,setPassword] = useState('')

async function register(){

await supabase.auth.signUp({
email,
password
})

alert('user created')

}

return (

<div>

<h1>Регистрация</h1>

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

<button onClick={register}>
Создать аккаунт
</button>

</div>

)

}
