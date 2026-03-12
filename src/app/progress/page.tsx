'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Progress(){

const [weeks,setWeeks] = useState<any>({})

async function load(){

const { data } = await supabase
.from('subsets')
.select(`
distance,
sets(
 training_id,
 trainings(date)
)
`)

if(!data) return

let map:any={}

for(const s of data){

const date = s.sets?.trainings?.date
if(!date) continue

const week = new Date(date)
week.setDate(week.getDate()-week.getDay())

const key = week.toISOString().slice(0,10)

if(!map[key]) map[key]=0

map[key]+=Number(s.distance)||0

}

setWeeks(map)

}

useEffect(()=>{
load()
},[])

return(

<main style={{padding:40}}>

<h1>Progress</h1>

{Object.keys(weeks).map(w=>(
<div key={w}>

Week {w}: {weeks[w]} m

</div>
))}

</main>

)

}
