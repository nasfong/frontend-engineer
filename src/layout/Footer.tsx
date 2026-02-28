import { Box, Typography } from '@mui/material'

export function Footer() {
  return (
    <Box
      component='footer'
      sx={{ position: 'fixed', bottom: 0, width: '100%', py: 1, textAlign: 'center' }}
    >
      <Typography variant='caption' color='text.secondary'>
        &copy; {new Date().getFullYear()}
      </Typography>
    </Box>
  )
}
