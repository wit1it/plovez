'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'
import { calculateStats,calculateWeeklyVolume } from '@/lib/stats'

import Calendar from 'react-calendar'
import 'react-calendar/dist/Calendar.css'

import {
BarChart,
Bar,
XAxis,
YAxis,
Tooltip,
PieChart,
Pie,
Cell,
ResponsiveContainer
} from 'recharts'


export default function StatsPage(){

const [trainings,setTrainings] = useState<any[]>([])
const [stats,setStats] = useState<any>(null)

const [mode,setMode] =
useState<'overview'|'calendar'|'charts'>('overview')

const [selectedDate,setSelectedDate] =
useState<Date | null>(null)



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



const strokeData = Object.entries(
stats.strokeStats
).map(([name,value])=>({
name,
value:Number(value)
}))



const equipmentData = Object.entries(
stats.equipmentStats
).map(([name,value])=>({
name,
value:Number(value)
}))



const weeklyData =
calculateWeeklyVolume(trainings)



return(

<main
style={{
maxWidth:480,
margin:'0 auto',
padding:16,
paddingBottom:80
}}
>

<h2>Аналитика</h2>



<div
style={{
display:'flex',
gap:8,
marginBottom:12
}}
>

<button onClick={()=>setMode('overview')}>
обзор
</button>

<button onClick={()=>setMode('calendar')}>
календарь
</button>

<button onClick={()=>setMode('charts')}>
графики
</button>

</div>



{mode==='overview' && (

<div
style={{
background:'#111',
padding:12,
borderRadius:12
}}
>

<p>
Общий объём: {Number(stats.totalDistance)} м
</p>


<h4>Стили</h4>

{Object.entries(stats.strokeStats)
.map(([k,v])=>(

<div key={k}>
{k}: {Number(v)} м
</div>

))}


<h4 style={{marginTop:10}}>Инвентарь</h4>

{Object.entries(stats.equipmentStats)
.map(([k,v])=>(

<div key={k}>
{k}: {Number(v)} м
</div>

))}

</div>

)}



{mode==='calendar' && (

<div>

<h4>Календарь</h4>

<div
style={{
background:'#111',
padding:8,
borderRadius:12
}}
>

<Calendar
onChange={(d:any)=>setSelectedDate(d)}
/>

</div>


{selectedDate && (

<div
style={{
marginTop:10,
background:'#111',
padding:10,
borderRadius:10
}}
>

{trainings
.filter(t=>
new Date(t.date)
.toDateString() ===
new Date(selectedDate)
.toDateString()
)
.map(t=>(

<div key={t.id}>
{t.date}
</div>

))}

</div>

)}

</div>

)}



{mode==='charts' && (

<div>

<h4>Стили</h4>

<div style={{height:220}}>

<ResponsiveContainer>

<BarChart data={strokeData}>

<XAxis dataKey="name"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="value"/>

</BarChart>

</ResponsiveContainer>

</div>



<h4>Инвентарь</h4>

<div style={{height:220}}>

<ResponsiveContainer>

<PieChart>

<Pie
data={equipmentData}
dataKey="value"
nameKey="name"
outerRadius={80}
>

{equipmentData.map((e,i)=>(

<Cell key={i}/>

))}

</Pie>

<Tooltip/>

</PieChart>

</ResponsiveContainer>

</div>



<h4>По неделям</h4>

<div style={{height:220}}>

<ResponsiveContainer>

<BarChart data={weeklyData}>

<XAxis dataKey="week"/>

<YAxis/>

<Tooltip/>

<Bar dataKey="volume"/>

</BarChart>

</ResponsiveContainer>

</div>

</div>

)}



</main>

)

}