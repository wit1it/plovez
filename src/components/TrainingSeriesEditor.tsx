'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

const STROKES = ['кроль','спина','брасс','баттерфляй','комплекс']

const EQUIPMENT = [
'ласты',
'доска',
'колобашка',
'лопатки',
'большие лопатки',
'сопротивление'
]

export default function TrainingSeriesEditor({
trainingId,
onSaved
}:{trainingId:string,onSaved:()=>void}){

const [series,setSeries] = useState<any[]>([])
const [openIntensity,setOpenIntensity] = useState<any>({})
const [openSeries,setOpenSeries] = useState<any>({})

const accent = '#007AFF'
const danger = '#FF3B30'
const sectionLabel:any = {
fontSize:12,
color:'#8E8E93',
fontWeight:700,
letterSpacing:0.2,
textTransform:'uppercase'
}
const groupCard:any = {
marginTop:10,
background:'rgba(235,235,245,0.06)',
border:'1px solid rgba(255,255,255,0.08)',
borderRadius:14,
padding:12
}
const checkbox:any = {
width:22,
height:22,
accentColor:accent
}
const checkLabel:any = {
display:'inline-flex',
alignItems:'center',
gap:10,
padding:'6px 8px',
borderRadius:12,
background:'rgba(0,0,0,0.00)',
color:'rgba(235,235,245,0.92)',
fontWeight:650,
fontSize:14
}
const checkWrap:any = {
display:'flex',
flexWrap:'wrap',
gap:12,
marginTop:10
}
const valueRow:any = {
display:'flex',
alignItems:'baseline',
justifyContent:'space-between',
gap:12,
marginTop:6
}
const valueBig:any = {
fontSize:18,
fontWeight:800,
letterSpacing:-0.2,
color:'rgba(235,235,245,0.95)'
}

useEffect(()=>{
loadTraining()
},[])



async function loadTraining(){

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
.eq('training_id',trainingId)

if(data){

const formatted = data.map((s:any)=>({
repeats:s.repeats,
sequence_items:s.sequence_items || []
}))

setSeries(formatted)

}

}



function addSeries(){

setSeries([
...series,
{
repeats:1,
sequence_items:[
{
distance:0,
strokes:[],
equipment:[],
rpe:null,
pulse:null
}
]
}
])

}



function addSubset(si:number){

const copy=[...series]

copy[si].sequence_items.push({
distance:0,
strokes:[],
equipment:[],
rpe:null,
pulse:null
})

setSeries(copy)

}



function removeSubset(si:number,ii:number){

const copy=[...series]

copy[si].sequence_items.splice(ii,1)

setSeries(copy)

}



function updateDistance(si:number,ii:number,value:number){

if(value < 0) value = 0

const copy=[...series]

copy[si].sequence_items[ii].distance=value

setSeries(copy)

}



function updateRepeats(si:number,value:number){

if(value < 1) value = 1

const copy=[...series]

copy[si].repeats=value

setSeries(copy)

}



function toggleStroke(si:number,ii:number,stroke:string){

const copy=[...series]

const arr=copy[si].sequence_items[ii].strokes

if(arr.includes(stroke)){

copy[si].sequence_items[ii].strokes=
arr.filter((s:string)=>s!==stroke)

}else{

arr.push(stroke)

}

setSeries(copy)

}



function toggleEquipment(si:number,ii:number,item:string){

const copy=[...series]

const arr=copy[si].sequence_items[ii].equipment

if(arr.includes(item)){

copy[si].sequence_items[ii].equipment=
arr.filter((e:string)=>e!==item)

}else{

arr.push(item)

}

setSeries(copy)

}



function updateRpe(si:number,ii:number,value:number){

const copy=[...series]

copy[si].sequence_items[ii].rpe=value

setSeries(copy)

}



function updatePulse(si:number,ii:number,value:number){

const copy=[...series]

copy[si].sequence_items[ii].pulse=value

setSeries(copy)

}



function calculateTotal(){

let total=0

series.forEach((set:any)=>{

let d=0

set.sequence_items.forEach((i:any)=>{
d+=Number(i.distance||0)
})

total+=d*(set.repeats||1)

})

return total

}



async function saveTraining(){

const { data:userData } =
await supabase.auth.getUser()

if(!userData.user){
alert('Нет пользователя')
return
}

const userId = userData.user.id


const { data:trainingRow } =
await supabase
.from('trainings')
.insert({
user_id:userId,
date:new Date().toISOString()
})
.select()
.single()


for(const set of series){

const { data:setRow } =
await supabase
.from('series')
.insert({
training_id:trainingRow.id,
repeats:set.repeats
})
.select()
.single()


for(const item of set.sequence_items){

await supabase
.from('sequence_items')
.insert({
series_id:setRow.id,
distance:item.distance,
strokes:item.strokes,
equipment:item.equipment,
rpe:item.rpe,
pulse:item.pulse
})

}

}

onSaved()

}



return(

<div>

<div
style={{
fontSize:17,
fontWeight:700,
letterSpacing:-0.2,
marginBottom:10
}}
>
Редактор тренировки
</div>


<button
style={{
background:accent,
color:'#fff',
border:'none',
borderRadius:12,
padding:'10px 12px',
fontSize:15,
fontWeight:700,
WebkitTapHighlightColor:'transparent',
boxShadow:'0 8px 18px rgba(0,122,255,0.22)'
}}
onClick={addSeries}
>
Добавить серию
</button>



{series.map((s,si)=>(

<div
key={si}
style={{
border:'1px solid rgba(255,255,255,0.10)',
borderRadius:14,
padding:12,
marginTop:12,
background:'rgba(17,17,17,0.65)',
boxShadow:'0 10px 22px rgba(0,0,0,0.28)'
}}
>

<div
style={{
display:'flex',
justifyContent:'space-between',
alignItems:'center',
marginBottom:8
}}
>

<div>

Серия ×

<input
type="number"
value={s.repeats}
onChange={(e)=>
updateRepeats(si,Number(e.target.value))
}
style={{
width:66,
marginLeft:8,
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.92)',
border:'1px solid rgba(255,255,255,0.12)',
borderRadius:10,
padding:'6px 8px',
outline:'none'
}}
/>

</div>

<button
onClick={()=>
setOpenSeries({
...openSeries,
[si]:!openSeries[si]
})
}
style={{
background:'transparent',
border:'none',
color:'rgba(235,235,245,0.75)',
fontSize:18,
padding:6,
margin:-6,
WebkitTapHighlightColor:'transparent'
}}
>
{openSeries[si] ? '▲' : '▼'}
</button>

</div>



{openSeries[si] && (

<>

{s.sequence_items.map((item:any,ii:number)=>(

<div
key={ii}
style={{
borderTop:'1px solid #222',
paddingTop:10,
marginTop:10
}}
>

<div style={groupCard}>
<div style={sectionLabel}>Distance</div>
<div style={valueRow}>
<div style={valueBig}>
{Number(item.distance || 0)} м
</div>
<input
type="number"
min="0"
value={item.distance}
onChange={(e)=>
updateDistance(si,ii,Number(e.target.value))
}
style={{
width:110,
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.92)',
border:'1px solid rgba(255,255,255,0.12)',
borderRadius:12,
padding:'10px 12px',
outline:'none',
fontSize:16,
fontWeight:800
}}
/>
</div>
</div>



<div style={groupCard}>

<div style={sectionLabel}>Styles</div>

<div style={checkWrap}>

{STROKES.map(stroke=>(

<label key={stroke} style={checkLabel}>
<input
type="checkbox"
checked={item.strokes.includes(stroke)}
onChange={()=>
toggleStroke(si,ii,stroke)
}
style={checkbox}
/>
{stroke}
</label>

))}

</div>

</div>



<div style={groupCard}>

<div style={sectionLabel}>Equipment</div>

<div style={checkWrap}>

{EQUIPMENT.map(eq=>(

<label key={eq} style={checkLabel}>
<input
type="checkbox"
checked={item.equipment.includes(eq)}
onChange={()=>
toggleEquipment(si,ii,eq)
}
style={checkbox}
/>
{eq}
</label>

))}

</div>

</div>



<div style={groupCard}>

<div style={sectionLabel}>Intensity</div>

<button
onClick={()=>
setOpenIntensity({
...openIntensity,
[ii]:!openIntensity[ii]
})
}
style={{
background:'rgba(235,235,245,0.08)',
color:accent,
border:'1px solid rgba(255,255,255,0.10)',
borderRadius:12,
padding:'8px 10px',
fontSize:14,
fontWeight:700,
WebkitTapHighlightColor:'transparent'
}}
>
интенсивность
</button>


{openIntensity[ii] && (

<div style={{marginTop:12,display:'grid',gridTemplateColumns:'1fr 1fr',gap:12}}>
<div>
<div style={sectionLabel}>RPE</div>
<input
type="number"
value={item.rpe||''}
onChange={(e)=>
updateRpe(si,ii,Number(e.target.value))
}
style={{
marginTop:8,
width:'100%',
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.92)',
border:'1px solid rgba(255,255,255,0.12)',
borderRadius:12,
padding:'10px 12px',
outline:'none',
fontSize:16,
fontWeight:800,
boxSizing:'border-box'
}}
/>
</div>

<div>
<div style={sectionLabel}>Pulse</div>
<input
type="number"
value={item.pulse||''}
onChange={(e)=>
updatePulse(si,ii,Number(e.target.value))
}
style={{
marginTop:8,
width:'100%',
background:'rgba(235,235,245,0.08)',
color:'rgba(235,235,245,0.92)',
border:'1px solid rgba(255,255,255,0.12)',
borderRadius:12,
padding:'10px 12px',
outline:'none',
fontSize:16,
fontWeight:800,
boxSizing:'border-box'
}}
/>
</div>
</div>

)}

</div>



<button
style={{
marginTop:12,
width:'100%',
background:'rgba(255,59,48,0.12)',
color:danger,
border:`1px solid rgba(255,59,48,0.28)`,
borderRadius:12,
padding:'10px 12px',
fontSize:14,
fontWeight:800,
WebkitTapHighlightColor:'transparent'
}}
onClick={()=>removeSubset(si,ii)}
>
Удалить под-серию
</button>

</div>

))}



<button
style={{
color:'#007AFF',
marginTop:12,
background:'transparent',
border:'none',
padding:0,
fontSize:14,
fontWeight:700,
WebkitTapHighlightColor:'transparent'
}}
onClick={()=>addSubset(si)}
>
Добавить под-серию
</button>

</>

)}

</div>

))}



<div style={{marginTop:20}}>
Общий объём: {calculateTotal()} м
</div>


<button
onClick={saveTraining}
style={{
marginTop:16,
width:'100%',
background:accent,
color:'#fff',
border:'none',
borderRadius:14,
padding:'12px 14px',
fontSize:16,
fontWeight:800,
letterSpacing:-0.2,
WebkitTapHighlightColor:'transparent',
boxShadow:'0 10px 22px rgba(0,122,255,0.22)'
}}
>
Сохранить тренировку
</button>


</div>

)

}