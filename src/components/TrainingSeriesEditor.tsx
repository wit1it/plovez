'use client'

import { useState, useEffect } from 'react'
import { supabase } from '@/lib/supabase'

const STROKES = ['кроль','спина','брасс','баттерфляй','комплекс']

const EQUIPMENT = [
'ласты',
'доска',
'колобашка',
'лопатки',
'большие лопатки'
]

export default function TrainingSeriesEditor({
trainingId,
onSaved
}:{trainingId:string,onSaved:()=>void}){

const [series,setSeries] = useState<any[]>([])
const [openIntensity,setOpenIntensity] = useState<any>({})
const [openSeries,setOpenSeries] = useState<any>({})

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

<h2>Редактор тренировки</h2>


<button
style={{background:'#0a7',padding:6}}
onClick={addSeries}
>
Добавить серию
</button>



{series.map((s,si)=>(

<div
key={si}
style={{
border:'1px solid #333',
borderRadius:12,
padding:12,
marginTop:15,
background:'#111'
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
style={{width:60,marginLeft:8}}
/>

</div>

<button
onClick={()=>
setOpenSeries({
...openSeries,
[si]:!openSeries[si]
})
}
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

<div>

<b>дистанция</b>

<input
type="number"
min="0"
value={item.distance}
onChange={(e)=>
updateDistance(si,ii,Number(e.target.value))
}
style={{marginLeft:10,width:80}}
/>

м

</div>



<div style={{marginTop:6}}>

<b>стили</b>

<div
style={{
display:'flex',
flexWrap:'wrap',
gap:8
}}
>

{STROKES.map(stroke=>(

<label key={stroke}>

<input
type="checkbox"
checked={item.strokes.includes(stroke)}
onChange={()=>
toggleStroke(si,ii,stroke)
}
/>

{stroke}

</label>

))}

</div>

</div>



<div style={{marginTop:6}}>

<b>инвентарь</b>

<div
style={{
display:'flex',
flexWrap:'wrap',
gap:8
}}
>

{EQUIPMENT.map(eq=>(

<label key={eq}>

<input
type="checkbox"
checked={item.equipment.includes(eq)}
onChange={()=>
toggleEquipment(si,ii,eq)
}
/>

{eq}

</label>

))}

</div>

</div>



<div style={{marginTop:6}}>

<button
onClick={()=>
setOpenIntensity({
...openIntensity,
[ii]:!openIntensity[ii]
})
}
>
интенсивность
</button>


{openIntensity[ii] && (

<div style={{marginTop:6}}>

RPE

<input
type="number"
value={item.rpe||''}
onChange={(e)=>
updateRpe(si,ii,Number(e.target.value))
}
style={{marginLeft:10,width:60}}
/>


пульс

<input
type="number"
value={item.pulse||''}
onChange={(e)=>
updatePulse(si,ii,Number(e.target.value))
}
style={{marginLeft:10,width:80}}
/>

</div>

)}

</div>



<button
style={{color:'red',marginTop:6}}
onClick={()=>removeSubset(si,ii)}
>
Удалить под-серию
</button>

</div>

))}



<button
style={{color:'green',marginTop:10}}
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
style={{marginTop:20}}
>
Сохранить тренировку
</button>


</div>

)

}