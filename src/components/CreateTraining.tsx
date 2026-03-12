'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function CreateTraining(){

const [date,setDate] = useState('')
const [sets,setSets] = useState<any[]>([])

function addSet(){
setSets([...sets,{title:'',subsets:[]}])
}

function updateSetTitle(i:number,value:string){
const copy=[...sets]
copy[i].title=value
setSets(copy)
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

function updateSubset(i:number,j:number,key:string,value:any){
const copy=[...sets]
copy[i].subsets[j][key]=value
setSets(copy)
}

async function save(){

const { data:training } = await supabase
.from('trainings')
.insert({date})
.select()
.single()

for(const set of sets){

const { data:setRow } = await supabase
.from('sets')
.insert({
training_id:training.id,
title:set.title
})
.select()
.single()

for(const s of set.subsets){

await supabase
.from('subsets')
.insert({
set_id:setRow.id,
reps:s.reps,
distance:s.distance,
stroke:s.stroke,
equipment:s.equipment
})

}

}

location.reload()

}

return(

<div style={{marginBottom:40}}>

<h2>New training</h2>

<input
placeholder="date"
value={date}
onChange={e=>setDate(e.target.value)}
/>

<br/>
<br/>

<button onClick={addSet}>
add set
</button>

{sets.map((set,i)=>(
<div key={i} style={{border:'1px solid #333',padding:10,marginTop:10}}>

<input
placeholder="set title"
value={set.title}
onChange={e=>updateSetTitle(i,e.target.value)}
/>

<br/>

<button onClick={()=>addSubset(i)}>
add subset
</button>

{set.subsets.map((s,j)=>(
<div key={j} style={{marginLeft:20,marginTop:10}}>

<input
placeholder="reps"
value={s.reps}
onChange={e=>updateSubset(i,j,'reps',e.target.value)}
/>

<input
placeholder="distance"
value={s.distance}
onChange={e=>updateSubset(i,j,'distance',e.target.value)}
/>

<input
placeholder="stroke"
value={s.stroke}
onChange={e=>updateSubset(i,j,'stroke',e.target.value)}
/>

<input
placeholder="equipment"
value={s.equipment}
onChange={e=>updateSubset(i,j,'equipment',e.target.value)}
/>

</div>
))}

</div>
))}

<br/>

<button onClick={save}>
save training
</button>

</div>

)

}
