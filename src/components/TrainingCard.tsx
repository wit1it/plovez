'use client'

import { useState,useEffect } from 'react'
import TrainingSeriesEditor from './TrainingSeriesEditor'
import { supabase } from '@/lib/supabase'

export default function TrainingCard({training,refresh}:{training:any,refresh:()=>void}){

const [editing,setEditing] = useState(false)
const [series,setSeries] = useState<any[]>([])

useEffect(()=>{
loadSeries()
},[])

async function loadSeries(){

const { data } = await supabase
.from('series')
.select(`
id,
repeats,
sequence_items(
distance,
strokes,
equipment,
rpe
)
`)
.eq('training_id',training.id)

if(data){
setSeries(data)
}

}

function calculateVolume(){

let total = 0

series.forEach((set:any)=>{

let setDistance = 0

set.sequence_items?.forEach((item:any)=>{
setDistance += Number(item.distance || 0)
})

total += setDistance * (set.repeats || 1)

})

return total

}

function renderSeriesLine(set:any){

const parts = set.sequence_items?.map((item:any)=>{

let text = `${item.distance}`

if(item.strokes?.length){
text += ` ${item.strokes.join('+')}`
}

if(item.equipment?.length){
text += ` (${item.equipment.join('+')})`
}

return text

})

return parts?.join(' / ')

}

async function deleteTraining(){

await supabase
.from('trainings')
.delete()
.eq('id',training.id)

refresh()

}

if(editing){

return(

<div style={{
border:'1px solid #333',
padding:20,
marginBottom:30
}}>

<h3>Редактирование тренировки</h3>

<TrainingSeriesEditor
trainingId={training.id}
onSaved={()=>{
setEditing(false)
refresh()
}}
/>

<button
onClick={()=>setEditing(false)}
style={{marginTop:20}}
>
Отмена
</button>

</div>

)

}

return(

<div style={{
border:'1px solid #333',
padding:20,
borderRadius:12,
marginBottom:30,
background:'#111'
}}>

<h3>{training.date}</h3>

<p style={{color:'#aaa'}}>
Объём: {calculateVolume()} м
</p>

{series.map((set:any,i:number)=>(

<div key={i} style={{marginTop:8}}>

<strong>×{set.repeats}</strong> {renderSeriesLine(set)}

</div>

))}

<div style={{marginTop:15}}>

<button
onClick={()=>setEditing(true)}
style={{marginRight:10}}
>
Редактировать
</button>

<button onClick={deleteTraining}>
Удалить
</button>

</div>

</div>

)

}
