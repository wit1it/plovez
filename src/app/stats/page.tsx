'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'
import { calculateStats } from '@/lib/stats'


export default function StatsPage(){

const [trainings,setTrainings] = useState<any[]>([])
const [stats,setStats] = useState<any>(null)

const [mode,setMode] =
useState<'overview'|'calendar'>('overview')



async function load(){

const { data } = await supabase
.from('trainings')
.select(`
id,
date,
series(
repeats,
sequence_items(
distance,
strokes,
equipment
)
)
`)

if(data){

setTrainings(data)

const result = calculateStats(data)

setStats(result)

}

}



useEffect(()=>{
load()
},[])



if(!stats){
return <p>loading...</p>
}



const accent = '#007AFF'
const bg = '#0b0b0b'
const surface = '#121212'
const textMuted = 'rgba(235,235,245,0.6)'
const textFaint = 'rgba(235,235,245,0.35)'

const card:any = {
background: surface,
borderRadius: 16,
padding: 16,
boxSizing: 'border-box',
}

const sectionGap = 22

function dayKey(d: Date) {
const y = d.getFullYear()
const m = String(d.getMonth() + 1).padStart(2,'0')
const day = String(d.getDate()).padStart(2,'0')
return `${y}-${m}-${day}`
}

const activeDays = new Set(
trainings
.filter(t=>t?.date)
.map(t=>dayKey(new Date(t.date)))
)

const today = new Date()
const start = new Date(today)
start.setDate(today.getDate() - 27)

const streakDays: Date[] = []
for(let i=0;i<28;i++){
const d = new Date(start)
d.setDate(start.getDate() + i)
streakDays.push(d)
}

let currentStreak = 0
for(let i=0;i<365;i++){
const d = new Date(today)
d.setDate(today.getDate() - i)
if(activeDays.has(dayKey(d))){
currentStreak++
}else{
break
}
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

<div
style={{
padding:'10px 0 14px'
}}
>
<div
style={{
fontSize:34,
fontWeight:800,
letterSpacing:-0.7,
lineHeight:1.1
}}
>
Аналитика
</div>
<div style={{marginTop:6,color:textMuted,fontSize:13,fontWeight:600}}>
{trainings.length} {trainings.length===1 ? 'тренировка' : trainings.length>1 && trainings.length<5 ? 'тренировки' : 'тренировок'}
</div>
</div>



<div
style={{
display:'flex',
gap:8,
marginBottom:14
}}
>

<div
style={{
display:'flex',
flex:1,
background:'rgba(235,235,245,0.08)',
border:'1px solid rgba(255,255,255,0.10)',
borderRadius:14,
padding:3,
boxShadow:'0 10px 24px rgba(0,0,0,0.35)',
WebkitBackdropFilter:'saturate(160%) blur(14px)',
backdropFilter:'saturate(160%) blur(14px)'
}}
>
<button
onClick={()=>setMode('overview')}
style={{
flex:1,
border:'none',
borderRadius:11,
padding:'9px 10px',
background:mode==='overview' ? surface : 'transparent',
color:mode==='overview' ? 'rgba(235,235,245,0.95)' : textMuted,
fontSize:13,
fontWeight:700,
letterSpacing:0.2,
WebkitTapHighlightColor:'transparent',
transition:'background 0.18s ease, color 0.18s ease'
}}
>
Обзор
</button>

<button
onClick={()=>setMode('calendar')}
style={{
flex:1,
border:'none',
borderRadius:11,
padding:'9px 10px',
background:mode==='calendar' ? surface : 'transparent',
color:mode==='calendar' ? 'rgba(235,235,245,0.95)' : textMuted,
fontSize:13,
fontWeight:700,
letterSpacing:0.2,
WebkitTapHighlightColor:'transparent',
transition:'background 0.18s ease, color 0.18s ease'
}}
>
Календарь
</button>
</div>

</div>



{mode==='overview' && (

<div
style={{
display:'flex',
flexDirection:'column',
gap:sectionGap
}}
>

<div
style={{
...card
}}
>
<div style={{fontSize:13,color:textMuted,fontWeight:700,letterSpacing:0.2}}>
Общий объём
</div>
<div style={{marginTop:8,fontSize:28,fontWeight:900,letterSpacing:-0.5}}>
{Number(stats.totalDistance).toLocaleString('ru-RU')} м
</div>
</div>

<div
style={{
...card
}}
>
<div style={{fontSize:13,color:textMuted,fontWeight:700,letterSpacing:0.2}}>
Стили
</div>
<div style={{marginTop:12,display:'flex',flexDirection:'column',gap:10}}>
{Object.entries(stats.strokeStats)
.sort((a:any,b:any)=>Number(b[1])-Number(a[1]))
.map(([k,v])=>(
<div key={k} style={{display:'flex',justifyContent:'space-between',gap:12}}>
<div style={{fontSize:14,fontWeight:700,color:'rgba(235,235,245,0.9)'}}>{k}</div>
<div style={{fontSize:14,fontWeight:800,color:textMuted}}>{Number(v).toLocaleString('ru-RU')} м</div>
</div>
))}
</div>
</div>

<div
style={{
...card
}}
>
<div style={{fontSize:13,color:textMuted,fontWeight:700,letterSpacing:0.2}}>
Инвентарь
</div>
<div style={{marginTop:12,display:'flex',flexDirection:'column',gap:10}}>
{Object.entries(stats.equipmentStats)
.sort((a:any,b:any)=>Number(b[1])-Number(a[1]))
.map(([k,v])=>(
<div key={k} style={{display:'flex',justifyContent:'space-between',gap:12}}>
<div style={{fontSize:14,fontWeight:700,color:'rgba(235,235,245,0.9)'}}>{k}</div>
<div style={{fontSize:14,fontWeight:800,color:textMuted}}>{Number(v).toLocaleString('ru-RU')} м</div>
</div>
))}
</div>
</div>

</div>

)}



{mode==='calendar' && (

<div style={{display:'flex',flexDirection:'column',gap:sectionGap}}>

<div style={{...card}}>
<div style={{fontSize:13,color:textMuted,fontWeight:700,letterSpacing:0.2}}>
Streak
</div>
<div style={{marginTop:10,display:'flex',alignItems:'baseline',justifyContent:'space-between',gap:12}}>
<div style={{fontSize:28,fontWeight:900,letterSpacing:-0.5}}>
{currentStreak}
</div>
<div style={{fontSize:13,color:textFaint,fontWeight:700}}>
дней подряд
</div>
</div>
</div>

<div style={{...card}}>
<div style={{fontSize:13,color:textMuted,fontWeight:700,letterSpacing:0.2}}>
Календарь
</div>

<div
style={{
marginTop:16,
display:'grid',
gridTemplateColumns:'repeat(7, 1fr)',
gap:10,
padding:'4px 2px'
}}
>
{streakDays.map((d)=> {
const key = dayKey(d)
const active = activeDays.has(key)
const isToday = dayKey(d) === dayKey(today)
return (
<div
key={key}
aria-label={key}
style={{
width:12,
height:12,
borderRadius:999,
justifySelf:'center',
background: active ? accent : '#2C2C2E',
border: isToday ? `2px solid ${active ? 'rgba(255,255,255,0.85)' : accent}` : '2px solid transparent',
boxShadow: active ? '0 0 0 3px rgba(0,122,255,0.12)' : 'none',
boxSizing:'border-box'
}}
/>
)
})}
</div>
</div>

</div>

)}



</main>

)

}