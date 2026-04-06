'use client'

import { useEffect, useState } from 'react'
import { supabase } from '@/lib/supabase'
import TrainingSeriesEditor from '@/components/TrainingSeriesEditor'
import TrainingCard from '@/components/TrainingCard'

export default function TrainingScreen(){

const [trainings,setTrainings] = useState<any[]>([])



async function loadTrainings(){

const { data:userData } =
await supabase.auth.getUser()

if(!userData.user) return

const userId = userData.user.id


const { data } = await supabase
.from('trainings')
.select('*')
.eq('user_id',userId)
.order('date',{ascending:false})

if(data){
setTrainings(data)
}

}



useEffect(()=>{

loadTrainings()


const channel =
supabase.channel('trainings-changes')

.on(
'postgres_changes',
{
event:'*',
schema:'public',
table:'trainings'
},
() => {
loadTrainings()
}
)

.subscribe()


return () => {
supabase.removeChannel(channel)
}

},[])



function refresh(){
loadTrainings()
}



return (

<div
style={{
display:'flex',
flexDirection:'column',
height:'100%',
background:'#0b0b0b'
}}
>

<div
style={{
padding:'18px 16px 10px',
fontSize:34,
fontWeight:700,
letterSpacing:-0.6,
lineHeight:1.15
}}
>
Тренировка
</div>



<div
style={{
padding:'0 16px 14px'
}}
>

<div
style={{
background:'rgba(28,28,30,1)',
border:'1px solid rgba(255,255,255,0.08)',
borderRadius:16,
padding:14,
boxShadow:'0 10px 26px rgba(0,0,0,0.35)',
WebkitBackdropFilter:'saturate(140%) blur(10px)',
backdropFilter:'saturate(140%) blur(10px)'
}}
>
<div
style={{
fontSize:13,
color:'rgba(235,235,245,0.6)',
fontWeight:600,
letterSpacing:0.2,
marginBottom:10
}}
>
Новая тренировка
</div>

<TrainingSeriesEditor
trainingId=""
onSaved={refresh}
/>

</div>
</div>



<div
style={{
flex:1,
overflowY:'auto',
padding:'0 16px 16px'
}}
>

<div
style={{
display:'flex',
alignItems:'baseline',
justifyContent:'space-between',
gap:12,
padding:'8px 2px 12px'
}}
>
<div
style={{
fontSize:13,
color:'rgba(235,235,245,0.6)',
fontWeight:600,
letterSpacing:0.2
}}
>
История
</div>
<div
style={{
fontSize:12,
color:'rgba(235,235,245,0.35)',
fontWeight:600
}}
>
{trainings.length} {trainings.length===1 ? 'тренировка' : trainings.length>1 && trainings.length<5 ? 'тренировки' : 'тренировок'}
</div>
</div>

{trainings.map(t=>(
<TrainingCard
key={t.id}
training={t}
refresh={refresh}
/>
))}

</div>

</div>

)

}