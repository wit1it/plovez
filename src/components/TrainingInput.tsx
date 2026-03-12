'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function TrainingInput(){

const [text,setText] = useState('')

async function save(){

const lines = text.split('\n').filter(l=>l.trim()!=='')

const { data:training } = await supabase
.from('trainings')
.insert({date:new Date().toISOString()})
.select()
.single()

let currentSet=null

for(const line of lines){

if(!line.includes('x')){

const { data:setRow } = await supabase
.from('sets')
.insert({
training_id:training.id,
title:line
})
.select()
.single()

currentSet=setRow.id
continue
}

const parts=line.split(' ')

const repdist=parts[0]
const stroke=parts[1]
const equipment=parts[2]||''

const [reps,distance]=repdist.split('x')

await supabase
.from('subsets')
.insert({
set_id:currentSet,
reps,
distance,
stroke,
equipment
})

}

setText('')
location.reload()

}

return(

<div style={{marginBottom:40}}>

<textarea
placeholder="Введите тренировку..."
value={text}
onChange={e=>setText(e.target.value)}
style={{
width:'100%',
height:120,
fontSize:16,
padding:10
}}
/>

<br/>

<button onClick={save}>
save
</button>

</div>

)

}
