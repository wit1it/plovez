'use client'

import { useState,useEffect } from 'react'
import TrainingSeriesEditor from './TrainingSeriesEditor'
import { supabase } from '@/lib/supabase'

export default function TrainingCard({
training,
refresh
}:{training:any,refresh:()=>void}){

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
rpe,
pulse
)
`)
.eq('training_id',training.id)

if(data){
setSeries(data)
}

}



function calcTotal(){

let total=0

series.forEach((s:any)=>{

let d=0

s.sequence_items?.forEach((i:any)=>{
d+=Number(i.distance||0)
})

total+=d*(s.repeats||1)

})

return total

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

<div
style={{
border:'1px solid #333',
borderRadius:12,
padding:16,
marginBottom:20
}}
>

<h3>Редактирование</h3>

<TrainingSeriesEditor
trainingId={training.id}
onSaved={()=>{
setEditing(false)
refresh()
}}
/>

<button
onClick={()=>setEditing(false)}
style={{marginTop:10}}
>
Отмена
</button>

</div>

)

}



return(

<div
style={{
background:'#121212',
borderRadius:14,
padding:16,
marginBottom:16,
border:'1px solid #222'
}}
>


{/* дата */}

<div
style={{
fontWeight:600,
marginBottom:6
}}
>
{training.date}
</div>


{/* объем */}

<div
style={{
marginBottom:10,
color:'#aaa'
}}
>
Объём: {calcTotal()} м
</div>



{/* серии */}

{series.map((s:any,si:number)=>(

<div key={si} style={{marginBottom:10}}>

<div style={{fontWeight:600}}>
Серия × {s.repeats}
</div>

{s.sequence_items?.map((item:any,ii:number)=>(

<div
key={ii}
style={{
marginLeft:10,
fontSize:14,
color:'#ccc'
}}
>

{item.distance} м

{item.strokes?.length>0 &&
` • ${item.strokes.join(', ')}`}

{item.equipment?.length>0 &&
` • ${item.equipment.join(', ')}`}

{item.rpe &&
` • RPE ${item.rpe}`}

{item.pulse &&
` • ${item.pulse} bpm`}

</div>

))}

</div>

))}



{/* кнопки */}

<div style={{marginTop:10}}>

<button
onClick={()=>setEditing(true)}
style={{
marginRight:10,
background:'#0a7',
color:'#fff',
padding:'4px 8px'
}}
>
Редактировать
</button>


<button
onClick={deleteTraining}
style={{
background:'#a00',
color:'#fff',
padding:'4px 8px'
}}
>
Удалить
</button>

</div>



</div>

)

}