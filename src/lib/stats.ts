export function calculateWeeklyVolume(trainings:any[]) {

const weeks:any = {}

for(const t of trainings){

if(!t.date) continue

const date = new Date(t.date)

const year = date.getFullYear()

const firstDay = new Date(year,0,1)

const diff = (date.getTime() - firstDay.getTime()) / 86400000

const week = Math.ceil((diff + firstDay.getDay() + 1) / 7)

const key = `${year}-W${week}`

let volume = 0

for(const set of (t.sets || [])){
for(const s of (set.subsets || [])){

const distance = (s.distance || 0) * (s.reps || 1)

volume += distance

}
}

weeks[key] = (weeks[key] || 0) + volume

}

return Object.entries(weeks).map(([week,value])=>({
week,
volume:value
}))

}
export function calculateStats(trainings:any[]) {

let totalDistance = 0
const strokeStats:any = {}
const equipmentStats:any = {}

for(const t of trainings){

for(const set of (t.sets || [])){

for(const s of (set.subsets || [])){

const distance = (s.distance || 0) * (s.reps || 1)

totalDistance += distance

if(s.stroke){
strokeStats[s.stroke] =
(strokeStats[s.stroke] || 0) + distance
}

if(s.equipment){
equipmentStats[s.equipment] =
(equipmentStats[s.equipment] || 0) + distance
}

}

}

}

return {
totalDistance,
strokeStats,
equipmentStats
}

}
