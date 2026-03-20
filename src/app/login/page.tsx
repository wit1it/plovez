'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function LoginPage() {

const [email,setEmail] = useState('')
const [password,setPassword] = useState('')
const [message,setMessage] = useState('')

const router = useRouter()

async function login(){

setMessage('')

const { error } =
await supabase.auth.signInWithPassword({
email,
password
})

if(error){
setMessage('Ошибка входа')
return
}

router.push('/')

}



async function signup(){

setMessage('')

const { error } =
await supabase.auth.signUp({
email,
password
})

if(error){
setMessage('Ошибка регистрации')
return
}

setMessage('Письмо для подтверждения отправлено')

}



return(

<div
style={{
padding:20,
maxWidth:400,
margin:'0 auto'
}}
>

<h2>Вход</h2>

<input
placeholder="Email"
value={email}
onChange={e=>setEmail(e.target.value)}
style={{
width:'100%',
padding:8,
marginTop:10
}}
/>

<input
type="password"
placeholder="Пароль"
value={password}
onChange={e=>setPassword(e.target.value)}
style={{
width:'100%',
padding:8,
marginTop:10
}}
/>

<div style={{marginTop:15}}>

<button
onClick={login}
style={{
padding:8,
marginRight:10
}}
>
Войти
</button>

<button
onClick={signup}
style={{
padding:8
}}
>
Создать аккаунт
</button>

</div>


{message && (

<div style={{marginTop:15}}>
{message}
</div>

)}

</div>

)

}