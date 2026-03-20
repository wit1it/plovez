'use client'

import { useEffect } from 'react'
import { useRouter } from 'next/navigation'
import { supabase } from '@/lib/supabase'

import TrainingScreen from '@/components/TrainingScreen'

export default function Page() {

const router = useRouter()

useEffect(()=>{

checkUser()

},[])



async function checkUser(){

const { data } = await supabase.auth.getUser()

if(!data.user){

router.push('/login')

}

}



return(

<div style={{height:'100%'}}>

<TrainingScreen/>

</div>

)

}