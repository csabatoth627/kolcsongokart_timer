import React, { useEffect, useState, useRef } from 'react'
import { Box, Container, Grid, Card, CardContent, TextField, Button, Typography, Stack } from '@mui/material'
import TimerCard from './components/TimerCard'

function clampTimers(list) {
  return list.slice(0, 10)
}

function parseNumber(v){
  const n = Number(v)
  return Number.isFinite(n) && n >= 0 ? Math.floor(n) : 0
}

export default function App(){
  const [timers, setTimers] = useState([])
  const [kartName, setKartName] = useState('')
  const [riderName, setRiderName] = useState('')
  const [minutes, setMinutes] = useState('0')
  const [seconds, setSeconds] = useState('30')

  const nextId = useRef(1)

  useEffect(()=>{
    const t = setInterval(()=>{
      setTimers(prev => prev.map(timer => {
        if (!timer.running) return timer
        if (timer.remaining <= 0) return { ...timer, running: false, remaining: 0 }
        return { ...timer, remaining: Math.max(0, timer.remaining - 1) }
      }))
    }, 1000)
    return () => clearInterval(t)
  }, [])

  function addTimer(e){
    e?.preventDefault()
    if (!kartName.trim()) return alert('Gokart nevét meg kell adni')
    const mm = parseNumber(minutes)
    const ss = parseNumber(seconds)
    const total = mm * 60 + ss
    if (total <= 0) return alert('Adj meg legalább 1 másodpercet')
    if (timers.length >= 10) return alert('Maximum 10 időmérő lehet')

    const newTimer = {
      id: nextId.current++,
      kartName: kartName.trim(),
      riderName: riderName.trim(),
      total,
      remaining: total,
      running: true
    }
    setTimers(prev => clampTimers([newTimer, ...prev]))
    setKartName('')
    setRiderName('')
    setMinutes('0')
    setSeconds('30')
  }

  function toggle(id){
    setTimers(prev => prev.map(t => t.id === id ? { ...t, running: !t.running } : t))
  }
  function reset(id){
    setTimers(prev => prev.map(t => t.id === id ? { ...t, remaining: t.total, running: false } : t))
  }
  function remove(id){
    setTimers(prev => prev.filter(t => t.id !== id))
  }

  return (
    <Container maxWidth="lg" className="app-container">
      <Typography variant="h4" sx={{ mb: 2 }}>Kolcsongokart Időmérő</Typography>

      <Card sx={{ mb: 2 }}>
        <CardContent>
          <form onSubmit={addTimer}>
            <Grid container spacing={2} alignItems="center">
              <Grid item xs={12} md={4}>
                <TextField label="Gokart neve *" value={kartName} onChange={e=>setKartName(e.target.value)} fullWidth required />
              </Grid>
              <Grid item xs={12} md={3}>
                <TextField label="Játékos (opcionális)" value={riderName} onChange={e=>setRiderName(e.target.value)} fullWidth />
              </Grid>
              <Grid item xs={6} sm={3} md={2}>
                <TextField label="Perc" value={minutes} onChange={e=>setMinutes(e.target.value)} type="number" inputProps={{ min:0 }} fullWidth />
              </Grid>
              <Grid item xs={6} sm={3} md={1}>
                <TextField label="Mp" value={seconds} onChange={e=>setSeconds(e.target.value)} type="number" inputProps={{ min:0, max:59 }} fullWidth />
              </Grid>
              <Grid item xs={12} md={2}>
                <Stack direction="row" spacing={1}>
                  <Button type="submit" variant="contained">Add</Button>
                  <Button variant="outlined" onClick={()=>{setKartName(''); setRiderName(''); setMinutes('0'); setSeconds('30')}}>Clear</Button>
                </Stack>
              </Grid>
            </Grid>
          </form>
        </CardContent>
      </Card>

      <Grid container spacing={2}>
        {timers.length === 0 && (
          <Grid item xs={12}><Typography color="text.secondary">Nincs időzítő. Adj hozzá egyet a fenti űrlappal.</Typography></Grid>
        )}

        {timers.map(timer => (
          <Grid item xs={12} sm={6} md={4} key={timer.id}>
            <TimerCard timer={timer} onPause={()=>toggle(timer.id)} onToggle={toggle} onReset={reset} onDelete={remove} />
          </Grid>
        ))}
      </Grid>
    </Container>
  )
}
