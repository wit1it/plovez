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

const accent = '#007AFF'
const bg = '#0b0b0b'
const surface = 'rgba(28,28,30,1)'
const border = '1px solid rgba(255,255,255,0.08)'
const textMuted = 'rgba(235,235,245,0.6)'
const textFaint = 'rgba(235,235,245,0.35)'

const cardStyle:any = {
background:surface,
border,
borderRadius:16,
padding:14,
boxShadow:'0 10px 26px rgba(0,0,0,0.35)'
}

const sectionTitle:any = {
fontSize:13,
color:textMuted,
fontWeight:700,
letterSpacing:0.2
}

const inputStyle:any = {
width:'100%',
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.92)',
border:'1px solid rgba(255,255,255,0.12)',
borderRadius:12,
padding:'10px 12px',
outline:'none',
fontSize:15,
boxSizing:'border-box'
}

const disclosureRow:any = {
display:'flex',
justifyContent:'space-between',
alignItems:'center',
cursor:'pointer',
gap:12
}

const disclosureIcon:any = {
width:28,
height:28,
borderRadius:10,
display:'flex',
alignItems:'center',
justifyContent:'center',
background:'rgba(235,235,245,0.08)',
border:'1px solid rgba(255,255,255,0.10)',
color:'rgba(235,235,245,0.85)',
fontWeight:800,
lineHeight:1
}

const grid:any = {
display:'grid',
gridTemplateColumns:'1fr 1fr',
gap:10,
marginTop:12
}

const fieldCard:any = {
background:'rgba(235,235,245,0.06)',
border:'1px solid rgba(255,255,255,0.08)',
borderRadius:14,
padding:10
}

const fieldLabel:any = {
fontSize:12,
color:textFaint,
fontWeight:700,
letterSpacing:0.2,
marginBottom:6
}

const primaryButton:any = {
width:'100%',
background:accent,
color:'#fff',
border:'none',
borderRadius:14,
padding:'12px 14px',
fontSize:16,
fontWeight:800,
letterSpacing:-0.2,
WebkitTapHighlightColor:'transparent',
boxShadow:'0 10px 22px rgba(0,122,255,0.22)',
marginTop:14
}

const dangerButton:any = {
width:'100%',
background:'rgba(255,59,48,1)',
color:'#fff',
border:'none',
borderRadius:14,
padding:'12px 14px',
fontSize:15,
fontWeight:800,
WebkitTapHighlightColor:'transparent',
boxShadow:'0 10px 22px rgba(255,59,48,0.18)',
marginTop:12
}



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
paddingBottom:96,
background:bg,
minHeight:'100vh',
boxSizing:'border-box'
}}
>

<div style={{padding:'10px 0 14px'}}>
<div style={{fontSize:34,fontWeight:800,letterSpacing:-0.7,lineHeight:1.1}}>
Профиль
</div>
<div style={{marginTop:6,color:textMuted,fontSize:13,fontWeight:600}}>
Данные спортсмена и цели
</div>
</div>



{/* цель */}

<div
style={{
...cardStyle,
padding:16,
marginBottom:12,
background:
  'linear-gradient(180deg, rgba(10,132,255,0.22) 0%, rgba(28,28,30,1) 64%)'
}}
>

<div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:12}}>
<div style={{fontSize:13,color:'rgba(235,235,245,0.7)',fontWeight:800,letterSpacing:0.25}}>
Цель
</div>
<div style={{fontSize:12,color:textFaint,fontWeight:700}}>
главное
</div>
</div>

<div style={{marginTop:10,fontSize:22,fontWeight:900,letterSpacing:-0.4,lineHeight:1.15}}>
{goal ? goal : 'Задайте цель на сезон'}
</div>

<input
placeholder="например: 1500 м быстрее 20:00"
value={goal}
onChange={(e)=>setGoal(e.target.value)}
style={{...inputStyle,marginTop:12}}
/>

</div>



{/* данные */}

<div
style={{
...cardStyle,
marginBottom:12
}}
>

<div
style={{
...disclosureRow
}}
onClick={()=>setShowData(!showData)}
>

<div>
<div style={sectionTitle}>Данные</div>
<div style={{marginTop:6,fontSize:15,fontWeight:800,letterSpacing:-0.2}}>
Анкета
</div>
</div>

<div style={disclosureIcon}>{showData ? '−' : '+'}</div>

</div>



{showData && (

<div style={grid}>

<div style={fieldCard}>
<div style={fieldLabel}>Возраст</div>
<input placeholder="Напр. 25" value={age} onChange={(e)=>setAge(e.target.value)} style={inputStyle}/>
</div>

<div style={fieldCard}>
<div style={fieldLabel}>Разряд</div>
<input placeholder="Напр. КМС" value={rank} onChange={(e)=>setRank(e.target.value)} style={inputStyle}/>
</div>

<div style={fieldCard}>
<div style={fieldLabel}>Рост</div>
<input placeholder="см" value={height} onChange={(e)=>setHeight(e.target.value)} style={inputStyle}/>
</div>

<div style={fieldCard}>
<div style={fieldLabel}>Вес</div>
<input placeholder="кг" value={weight} onChange={(e)=>setWeight(e.target.value)} style={inputStyle}/>
</div>



<div
style={{
gridColumn:'1 / -1',
marginTop:2,
background:'rgba(235,235,245,0.06)',
border:'1px solid rgba(255,255,255,0.08)',
padding:12,
borderRadius:14
}}
>

<div
style={{
...disclosureRow
}}
onClick={()=>setShowPR(!showPR)}
>

<div>
<div style={sectionTitle}>Личные рекорды</div>
<div style={{marginTop:6,fontSize:15,fontWeight:800,letterSpacing:-0.2}}>
Лучшие результаты
</div>
</div>

<div style={disclosureIcon}>{showPR ? '−' : '+'}</div>

</div>


{showPR && (

<div style={{...grid,marginTop:12}}>
<div style={fieldCard}>
<div style={fieldLabel}>50 м</div>
<input value={best50} onChange={(e)=>setBest50(e.target.value)} style={inputStyle}/>
</div>
<div style={fieldCard}>
<div style={fieldLabel}>100 м</div>
<input value={best100} onChange={(e)=>setBest100(e.target.value)} style={inputStyle}/>
</div>
<div style={fieldCard}>
<div style={fieldLabel}>200 м</div>
<input value={best200} onChange={(e)=>setBest200(e.target.value)} style={inputStyle}/>
</div>
<div style={fieldCard}>
<div style={fieldLabel}>400 м</div>
<input value={best400} onChange={(e)=>setBest400(e.target.value)} style={inputStyle}/>
</div>
<div style={{...fieldCard,gridColumn:'1 / -1'}}>
<div style={fieldLabel}>1500 м</div>
<input value={best1500} onChange={(e)=>setBest1500(e.target.value)} style={inputStyle}/>
</div>
</div>

)}

</div>

</div>

)}

</div>



<button onClick={save} style={primaryButton}>
Сохранить профиль
</button>


<button
onClick={logout}
style={dangerButton}
>
Выйти из аккаунта
</button>



</main>

)

}