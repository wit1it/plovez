'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Analytics(){

const [distance,setDistance] = useState(0)
const [trainings,setTrainings] = useState(0)
const [strokes,setStrokes] = useState<any>({})

async function load(){

const { data } = await supabase
.from('subsets')
.select('distance,stroke')

if(!data) return

let total = 0
let map:any = {}

for(const s of data){

const d = Number(s.distance) || 0
total += d

if(s.stroke){

if(!map[s.stroke]){
map[s.stroke] = 0
}

map[s.stroke] += d

}

}

setDistance(total)
setStrokes(map)

}

async function loadTrainings(){

const { count } = await supabase
.from('trainings')
.select('*',{count:'exact',head:true})

setTrainings(count || 0)

}

useEffect(()=>{
load()
loadTrainings()
},[])

return(

<main style={{padding:40}}>

<h1>Аналитика</h1>

<h2>Общий объём</h2>
<p>{distance} м</p>

<h2>Количество тренировок</h2>
<p>{trainings}</p>

<h2>Объём по стилям</h2>

{Object.keys(strokes).map(k=>(
<div key={k}>
{k}: {strokes[k]} м
</div>
))}

</main>

)

}
