'use client'

import { useState } from 'react'
import { supabase } from '@/lib/supabase'

export default function Profile() {
  const [age, setAge] = useState('')
  const [rank, setRank] = useState('')
  const [height, setHeight] = useState('')
  const [weight, setWeight] = useState('')
  const [best50, setBest50] = useState('')
  const [best100, setBest100] = useState('')
  const [best200, setBest200] = useState('')
  const [best400, setBest400] = useState('')
  const [best1500, setBest1500] = useState('')
  const [goal, setGoal] = useState('')

  async function save() {
    await supabase.from('profile').upsert({
      id: 1,
      age,
      rank,
      height,
      weight,
      best50,
      best100,
      best200,
      best400,
      best1500,
      goal,
    })

    alert('Профиль сохранён')
  }

  return (
    <main style={{ padding: 24 }}>
      <h1>Профиль</h1>

      <input
        placeholder="Возраст"
        value={age}
        onChange={(e) => setAge(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Разряд"
        value={rank}
        onChange={(e) => setRank(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Рост"
        value={height}
        onChange={(e) => setHeight(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Вес"
        value={weight}
        onChange={(e) => setWeight(e.target.value)}
      />

      <br />
      <br />

      <h3>Личные рекорды</h3>

      <input
        placeholder="50 м"
        value={best50}
        onChange={(e) => setBest50(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="100 м"
        value={best100}
        onChange={(e) => setBest100(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="200 м"
        value={best200}
        onChange={(e) => setBest200(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="400 м"
        value={best400}
        onChange={(e) => setBest400(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="1500 м"
        value={best1500}
        onChange={(e) => setBest1500(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Цель"
        value={goal}
        onChange={(e) => setGoal(e.target.value)}
      />

      <br />
      <br />

      <button onClick={save}>Сохранить профиль</button>
    </main>
  )
}
