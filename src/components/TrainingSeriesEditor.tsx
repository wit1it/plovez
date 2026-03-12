'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

const STROKES = [
'кроль',
'спина',
'брасс',
'баттерфляй',
'комплекс'
]

const EQUIPMENT = [
'ласты',
'доска',
'колобашка',
'лопатки',
'большие лопатки'
]

export default function TrainingSeriesEditor({trainingId,onSaved}:{trainingId:string,onSaved:()=>void}){

const [series,setSeries] = useState<any[]>([])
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
rpe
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
rpe:null
}
]
}
])

}

function removeSeries(i:number){

const copy=[...series]
copy.splice(i,1)
setSeries(copy)

}

function addSubset(seriesIndex:number){

const copy=[...series]

copy[seriesIndex].sequence_items.push({
distance:0,
strokes:[],
equipment:[],
rpe:null
})

setSeries(copy)

}

function removeSubset(seriesIndex:number,itemIndex:number){

const copy=[...series]

copy[seriesIndex].sequence_items.splice(itemIndex,1)

setSeries(copy)

}

function updateDistance(seriesIndex:number,itemIndex:number,value:number){

const copy=[...series]

copy[seriesIndex].sequence_items[itemIndex].distance=value

setSeries(copy)

}

function toggleStroke(seriesIndex:number,itemIndex:number,stroke:string){

const copy=[...series]

const strokes=copy[seriesIndex].sequence_items[itemIndex].strokes

if(strokes.includes(stroke)){

copy[seriesIndex].sequence_items[itemIndex].strokes=
strokes.filter((s:string)=>s!==stroke)

}else{

strokes.push(stroke)

}

setSeries(copy)

}

function toggleEquipment(seriesIndex:number,itemIndex:number,item:string){

const copy=[...series]

const eq=copy[seriesIndex].sequence_items[itemIndex].equipment

if(eq.includes(item)){

copy[seriesIndex].sequence_items[itemIndex].equipment=
eq.filter((e:string)=>e!==item)

}else{

eq.push(item)

}

setSeries(copy)

}

function updateRpe(seriesIndex:number,itemIndex:number,value:number){

const copy=[...series]

copy[seriesIndex].sequence_items[itemIndex].rpe=value

setSeries(copy)

}

function updateRepeats(seriesIndex:number,value:number){

const copy=[...series]

copy[seriesIndex].repeats=value

setSeries(copy)

}

function calculateTotal(){

let total=0

series.forEach((set:any)=>{

let setDistance=0

set.sequence_items.forEach((item:any)=>{
setDistance+=Number(item.distance||0)
})

total+=setDistance*(set.repeats||1)

})

return total

}

async function saveTraining(){

for(const set of series){

const {data:setRow}=await supabase
.from('series')
.insert({
training_id:trainingId,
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
rpe:item.rpe
})

}

}

onSaved()

}

return(

<div>

<h2>Редактор тренировки</h2>

<button onClick={addSeries}>
Добавить серию
</button>

{series.map((set:any,si:number)=>(

<div
key={si}
style={{
border:'1px solid #333',
padding:20,
marginTop:20
}}
>

<div>

<strong>Серия</strong>

<input
type="number"
value={set.repeats}
onChange={(e)=>updateRepeats(si,Number(e.target.value))}
style={{marginLeft:10,width:60}}
/>

<span style={{marginLeft:5}}>×</span>

<button
onClick={()=>removeSeries(si)}
style={{marginLeft:20}}
>
Удалить серию
</button>

</div>

{set.sequence_items.map((item:any,ii:number)=>(

<div
key={ii}
style={{
borderTop:'1px solid #444',
marginTop:15,
paddingTop:15
}}
>

<div>

дистанция

<input
type="number"
value={item.distance}
onChange={(e)=>updateDistance(si,ii,Number(e.target.value))}
style={{marginLeft:10,width:80}}
/>

м

</div>

<div style={{marginTop:10}}>

стили

{STROKES.map(stroke=>(

<label key={stroke} style={{marginLeft:10}}>

<input
type="checkbox"
checked={item.strokes.includes(stroke)}
onChange={()=>toggleStroke(si,ii,stroke)}
/>

{stroke}

</label>

))}

</div>

<div style={{marginTop:10}}>

инвентарь

{EQUIPMENT.map(eq=>(

<label key={eq} style={{marginLeft:10}}>

<input
type="checkbox"
checked={item.equipment.includes(eq)}
onChange={()=>toggleEquipment(si,ii,eq)}
/>

{eq}

</label>

))}

</div>

<div style={{marginTop:10}}>

RPE

<input
type="number"
min="1"
max="10"
value={item.rpe||''}
onChange={(e)=>updateRpe(si,ii,Number(e.target.value))}
style={{marginLeft:10,width:60}}
/>

</div>

<button
onClick={()=>removeSubset(si,ii)}
style={{marginTop:10}}
>
Удалить под-серию
</button>

</div>

))}

<button
onClick={()=>addSubset(si)}
style={{marginTop:15}}
>
Добавить под-серию
</button>

</div>

))}

<div
style={{
marginTop:30,
padding:15,
border:'1px solid #333'
}}
>

<strong>Общий объём тренировки:</strong> {calculateTotal()} м

</div>

<button
onClick={saveTraining}
style={{marginTop:20}}
>
Сохранить тренировку
</button>

</div>

)

}
