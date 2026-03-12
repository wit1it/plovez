'use client'

import { useEffect,useState } from 'react'
import { supabase } from '@/lib/supabase'
import TrainingSeriesEditor from '@/components/TrainingSeriesEditor'
import TrainingCard from '@/components/TrainingCard'

export default function Page(){

const [trainings,setTrainings] = useState<any[]>([])

async function loadTrainings(){

const { data } = await supabase
.from('trainings')
.select('*')
.order('date',{ascending:false})

if(data){
setTrainings(data)
}

}

useEffect(()=>{
loadTrainings()
},[])

return(

<main style={{padding:40}}>

<h1>Тренировка</h1>

<TrainingSeriesEditor/>

<hr/>

<h2>Тренировки</h2>

{trainings.map(t=>(
<TrainingCard
key={t.id}
training={t}
refresh={loadTrainings}
/>
))}

</main>

)

}
