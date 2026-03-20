'use client'

export default function TrainingInputBar({
onOpen
}:{onOpen:()=>void}){

return(

<div
style={{
position:'fixed',
bottom:60,
left:0,
right:0,
display:'flex',
justifyContent:'center'
}}
>

<div
style={{
width:480,
maxWidth:'100%',
padding:10
}}
>

<button
onClick={onOpen}
style={{
width:'100%',
padding:12,
borderRadius:12,
background:'#222',
color:'#fff',
border:'1px solid #333'
}}
>
Добавить тренировку
</button>

</div>

</div>

)

}