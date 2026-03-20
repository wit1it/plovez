'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'
import { useRouter } from 'next/navigation'

export default function Profile(){

const router = useRouter()

const [age,setAge] = useState('')
const [rank,setRank] = useState('')
const [height,setHeight] = useState('')
const [weight,setWeight] = useState('')

const [best50,setBest50] = useState('')
const [best100,setBest100] = useState('')
const [best200,setBest200] = useState('')
const [best400,setBest400] = useState('')
const [best1500,setBest1500] = useState('')

const [goal,setGoal] = useState('')

const [showData,setShowData] = useState(false)
const [showPR,setShowPR] = useState(false)



useEffect(()=>{
loadProfile()
},[])



async function loadProfile(){

const { data:userData } =
await supabase.auth.getUser()

if(!userData.user) return

const userId = userData.user.id

const { data } =
await supabase
.from('user_profiles')
.select('*')
.eq('id',userId)
.single()

if(data){

setAge(data.age || '')
setRank(data.rank || '')
setHeight(data.height || '')
setWeight(data.weight || '')

setBest50(data.best50 || '')
setBest100(data.best100 || '')
setBest200(data.best200 || '')
setBest400(data.best400 || '')
setBest1500(data.best1500 || '')

setGoal(data.goal || '')

}

}



async function save(){

const { data:userData } =
await supabase.auth.getUser()

if(!userData.user) return

const userId = userData.user.id

await supabase
.from('user_profiles')
.upsert({
id:userId,
age,
rank,
height,
weight,
best50,
best100,
best200,
best400,
best1500,
goal,
})

alert('Профиль сохранён')

}



async function logout(){

await supabase.auth.signOut()

router.push('/login')

}



return(

<main
style={{
maxWidth:480,
margin:'0 auto',
padding:16,
paddingBottom:80
}}
>

<h2>Профиль</h2>



{/* цель */}

<div
style={{
background:'#111',
padding:12,
borderRadius:12,
marginBottom:12
}}
>

<h4>Цель</h4>

<input
placeholder="например: 1500 м быстрее 20:00"
value={goal}
onChange={(e)=>setGoal(e.target.value)}
style={{width:'100%'}}
/>

</div>



{/* данные */}

<div
style={{
background:'#111',
padding:12,
borderRadius:12,
marginBottom:12
}}
>

<div
style={{
display:'flex',
justifyContent:'space-between',
cursor:'pointer'
}}
onClick={()=>setShowData(!showData)}
>

<h4>Данные</h4>

<div>
{showData ? '−' : '+'}
</div>

</div>



{showData && (

<div style={{marginTop:10}}>

<input
placeholder="Возраст"
value={age}
onChange={(e)=>setAge(e.target.value)}
/>

<br/><br/>

<input
placeholder="Разряд"
value={rank}
onChange={(e)=>setRank(e.target.value)}
/>

<br/><br/>

<input
placeholder="Рост"
value={height}
onChange={(e)=>setHeight(e.target.value)}
/>

<br/><br/>

<input
placeholder="Вес"
value={weight}
onChange={(e)=>setWeight(e.target.value)}
/>



<div
style={{
marginTop:12,
background:'#0f0f0f',
padding:10,
borderRadius:10
}}
>

<div
style={{
display:'flex',
justifyContent:'space-between',
cursor:'pointer'
}}
onClick={()=>setShowPR(!showPR)}
>

<h4>Личные рекорды</h4>

<div>
{showPR ? '−' : '+'}
</div>

</div>


{showPR && (

<div style={{marginTop:10}}>

<input placeholder="50 м" value={best50} onChange={(e)=>setBest50(e.target.value)} />
<br/><br/>

<input placeholder="100 м" value={best100} onChange={(e)=>setBest100(e.target.value)} />
<br/><br/>

<input placeholder="200 м" value={best200} onChange={(e)=>setBest200(e.target.value)} />
<br/><br/>

<input placeholder="400 м" value={best400} onChange={(e)=>setBest400(e.target.value)} />
<br/><br/>

<input placeholder="1500 м" value={best1500} onChange={(e)=>setBest1500(e.target.value)} />

</div>

)}

</div>

</div>

)}

</div>



<button onClick={save}>
Сохранить профиль
</button>


<br/><br/>


<button
onClick={logout}
style={{
marginTop:10,
background:'#300',
color:'#fff',
padding:8,
borderRadius:8
}}
>
Выйти из аккаунта
</button>



</main>

)

}