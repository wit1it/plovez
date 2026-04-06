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
background:'rgba(28,28,30,1)',
border:'1px solid rgba(255,255,255,0.08)',
borderRadius:16,
padding:14,
marginBottom:14,
boxShadow:'0 10px 26px rgba(0,0,0,0.35)'
}}
>

<div
style={{
display:'flex',
alignItems:'baseline',
justifyContent:'space-between',
gap:12,
marginBottom:10
}}
>
<div style={{fontSize:17,fontWeight:700,letterSpacing:-0.2}}>
Редактирование
</div>
<button
onClick={()=>setEditing(false)}
style={{
background:'transparent',
border:'none',
color:'#007AFF',
fontSize:15,
fontWeight:600,
padding:6,
margin:-6,
WebkitTapHighlightColor:'transparent'
}}
>
Готово
</button>
</div>

<TrainingSeriesEditor
trainingId={training.id}
onSaved={()=>{
setEditing(false)
refresh()
}}
/>

<button
onClick={()=>setEditing(false)}
style={{
marginTop:12,
width:'100%',
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.9)',
border:'1px solid rgba(255,255,255,0.10)',
borderRadius:12,
padding:'10px 12px',
fontSize:15,
fontWeight:600,
WebkitTapHighlightColor:'transparent'
}}
>
Отмена
</button>

</div>

)

}



return(

<div
style={{
background:'rgba(28,28,30,1)',
borderRadius:16,
padding:14,
marginBottom:14,
border:'1px solid rgba(255,255,255,0.08)',
boxShadow:'0 10px 26px rgba(0,0,0,0.35)'
}}
>


{/* дата */}

<div
style={{
fontWeight:700,
marginBottom:6,
letterSpacing:-0.2
}}
>
{training.date}
</div>


{/* объем */}

<div
style={{
marginBottom:12,
color:'rgba(235,235,245,0.6)',
fontSize:13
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
color:'rgba(235,235,245,0.72)',
lineHeight:1.35,
marginTop:3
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
background:'#007AFF',
color:'#fff',
padding:'8px 10px',
border:'none',
borderRadius:12,
fontSize:14,
fontWeight:700,
WebkitTapHighlightColor:'transparent'
}}
>
Редактировать
</button>


<button
onClick={deleteTraining}
style={{
background:'rgba(255,59,48,1)',
color:'#fff',
padding:'8px 10px',
border:'none',
borderRadius:12,
fontSize:14,
fontWeight:700,
WebkitTapHighlightColor:'transparent'
}}
>
Удалить
</button>

</div>



</div>

)

}