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
height:'100%'
}}
>

<div
style={{
padding:16,
fontSize:18,
fontWeight:600
}}
>
Тренировка
</div>



<div
style={{
padding:16,
borderBottom:'1px solid #222'
}}
>

<TrainingSeriesEditor
trainingId=""
onSaved={refresh}
/>

</div>



<div
style={{
flex:1,
overflowY:'auto',
padding:16
}}
>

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