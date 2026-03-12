'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function TrainingBuilder(){

const [sets,setSets] = useState<any[]>([])

function addSet(){
setSets([...sets,{title:'',subsets:[]}])
}

function addSubset(i:number){

const copy=[...sets]

copy[i].subsets.push({
reps:'',
distance:'',
stroke:'',
equipment:''
})

setSets(copy)

}

async function save(){

const { data:{user} } = await supabase.auth.getUser()

const { data:training } = await supabase
.from('trainings')
.insert({
user_id:user?.id,
date:new Date()
})
.select()
.single()

for(let i=0;i<sets.length;i++){

const { data:set } = await supabase
.from('sets')
.insert({
training_id:training.id,
title:sets[i].title,
position:i
})
.select()
.single()

for(let j=0;j<sets[i].subsets.length;j++){

const s=sets[i].subsets[j]

await supabase
.from('subsets')
.insert({
set_id:set.id,
reps:Number(s.reps),
distance:Number(s.distance),
stroke:s.stroke,
equipment:s.equipment,
position:j
})

}

}

location.reload()

}

return(

<div>

<h2>Новая тренировка</h2>

<button onClick={addSet}>
+ серия
</button>

{sets.map((set,i)=>(

<div key={i} style={{border:'1px solid #333',padding:20,marginTop:20}}>

<input
placeholder="название серии"
value={set.title}
onChange={e=>{
const copy=[...sets]
copy[i].title=e.target.value
setSets(copy)
}}
/>

<button onClick={()=>addSubset(i)}>
+ подсерия
</button>

{set.subsets.map((sub,j)=>(

<div key={j} style={{marginTop:10}}>

<input
placeholder="повторы"
value={sub.reps}
onChange={e=>{
const copy=[...sets]
copy[i].subsets[j].reps=e.target.value
setSets(copy)
}}
/>

<input
placeholder="дистанция"
value={sub.distance}
onChange={e=>{
const copy=[...sets]
copy[i].subsets[j].distance=e.target.value
setSets(copy)
}}
/>

<input
placeholder="стиль"
value={sub.stroke}
onChange={e=>{
const copy=[...sets]
copy[i].subsets[j].stroke=e.target.value
setSets(copy)
}}
/>

<input
placeholder="инвентарь"
value={sub.equipment}
onChange={e=>{
const copy=[...sets]
copy[i].subsets[j].equipment=e.target.value
setSets(copy)
}}
/>

</div>

))}

</div>

))}

<button onClick={save} style={{marginTop:20}}>
сохранить тренировку
</button>

</div>

)

}
