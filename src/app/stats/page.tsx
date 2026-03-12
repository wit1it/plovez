'use client'

import { calculateWeeklyVolume } from '@/lib/stats'
import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'
import { calculateStats } from '@/lib/stats'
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
const [mode,setMode] = useState<'overview'|'calendar'|'charts'>('overview')
const [selectedDate,setSelectedDate] = useState<Date | null>(null)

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

const strokeData = Object.entries(stats.strokeStats).map(
([name,value])=>({
name,
value
})
)

const equipmentData = Object.entries(stats.equipmentStats).map(
([name,value])=>({
name,
value
})
)

const weeklyData = calculateWeeklyVolume(trainings)

return(

<main style={{padding:40}}>

<h1>Статистика</h1>

<div style={{marginBottom:20}}>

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


{mode === 'overview' && (

<div>

<h2>Обзор тренировок</h2>

<p>Общий объём: {stats.totalDistance} м</p>

<h3>Объём по стилям</h3>

{Object.entries(stats.strokeStats).map(([stroke,value])=>(
<div key={stroke}>
{stroke}: {value} м
</div>
))}

<h3 style={{marginTop:20}}>Инвентарь</h3>

{Object.entries(stats.equipmentStats).map(([eq,value])=>(
<div key={eq}>
{eq}: {value} м
</div>
))}

</div>

)}


{mode === 'calendar' && (

<div>

<h2>календарь тренировок</h2>

<Calendar
onChange={(date:any)=>setSelectedDate(date)}
/>

{selectedDate && (

<div style={{marginTop:20}}>

<h3>тренировки за выбранный день</h3>

{trainings
.filter(t => new Date(t.date).toDateString() === new Date(selectedDate).toDateString())
.map(t=>(
<div key={t.id} style={{marginBottom:10}}>
{t.date}
</div>
))}

</div>

)}

</div>

)}


{mode === 'charts' && (

<div>

<h2>Распределение объёма по стилям</h2>

<div style={{width:'100%',height:300}}>

<ResponsiveContainer>

<BarChart data={strokeData}>

<XAxis dataKey="name" />

<YAxis />

<Tooltip />

<Bar dataKey="value" fill="#4f46e5" />

</BarChart>

</ResponsiveContainer>

</div>


<h2 style={{marginTop:40}}>Распределение по инвентарю</h2>

<div style={{width:'100%',height:300}}>

<ResponsiveContainer>

<PieChart>

<Pie
data={equipmentData}
dataKey="value"
nameKey="name"
outerRadius={100}
label
>

{equipmentData.map((entry,index)=>(
<Cell
key={index}
fill={['#6366f1','#22c55e','#f59e0b','#ef4444','#06b6d4'][index % 5]}
/>
))}

</Pie>

<Tooltip />

</PieChart>

</ResponsiveContainer>

</div>


<h2 style={{marginTop:40}}>Прогресс объёма по неделям</h2>

<div style={{width:'100%',height:300}}>

<ResponsiveContainer>

<BarChart data={weeklyData}>

<XAxis dataKey="week" />

<YAxis />

<Tooltip />

<Bar dataKey="volume" fill="#22c55e" />

</BarChart>

</ResponsiveContainer>

</div>

</div>

)}

</main>

)

}
