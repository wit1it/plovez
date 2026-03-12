'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Calendar(){

const [dates,setDates] = useState<string[]>([])

async function load(){

const { data } = await supabase
.from('trainings')
.select('date')

if(data){

const d = data.map(t=>t.date.split('T')[0])
setDates(d)

}

}

useEffect(()=>{
load()
},[])

function hasTraining(day:string){
return dates.includes(day)
}

const today = new Date()
const year = today.getFullYear()
const month = today.getMonth()

const days = new Date(year,month+1,0).getDate()

const list = []

for(let i=1;i<=days;i++){

const d = `${year}-${String(month+1).padStart(2,'0')}-${String(i).padStart(2,'0')}`

list.push(
<div key={i} style={{
padding:10,
border:'1px solid #333',
background:hasTraining(d)?'#1e293b':'#111'
}}>
{i}
</div>
)

}

return(

<main style={{padding:40}}>

<h1>Calendar</h1>

<div style={{
display:'grid',
gridTemplateColumns:'repeat(7,1fr)',
gap:5
}}>

{list}

</div>

</main>

)

}
