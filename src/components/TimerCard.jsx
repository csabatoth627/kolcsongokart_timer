import React from 'react'
import { Card, CardContent, Typography, Box, Button, Stack } from '@mui/material'

function formatSeconds(s) {
  if (s <= 0) return '00:00'
  const mm = Math.floor(s / 60).toString().padStart(2, '0')
  const ss = Math.floor(s % 60).toString().padStart(2, '0')
  return `${mm}:${ss}`
}

export default function TimerCard({ timer, onPause, onReset, onDelete, onToggle }) {
  const expired = timer.remaining <= 0

  return (
    <Card sx={{ background: expired ? '#ffebee' : 'white' }}>
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center">
          <Box>
            <Typography variant="h6">{timer.kartName}</Typography>
            {timer.riderName && (
              <Typography variant="body2" color="text.secondary">{timer.riderName}</Typography>
            )}
          </Box>
          <Box textAlign="right">
            <Typography variant="h4" color={expired ? 'error' : 'text.primary'}>
              {formatSeconds(timer.remaining)}
            </Typography>
            <Typography variant="caption" color="text.secondary">Total: {formatSeconds(timer.total)}</Typography>
          </Box>
        </Box>

        <Stack direction="row" spacing={1} sx={{ mt: 2 }}>
          <Button size="small" variant="contained" onClick={() => onToggle(timer.id)}>
            {timer.running ? 'Pause' : (timer.remaining <= 0 ? 'Start' : 'Resume')}
          </Button>
          <Button size="small" variant="outlined" onClick={() => onReset(timer.id)}>Reset</Button>
          <Button size="small" color="error" variant="text" onClick={() => onDelete(timer.id)}>Delete</Button>
        </Stack>
      </CardContent>
    </Card>
  )
}
