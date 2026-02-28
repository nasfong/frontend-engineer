import { Alert as MuiAlert, Snackbar, Stack } from '@mui/material'
import { useCallback, useState } from 'react'

export function Alert({ msg }: { msg: string }) {
  const [open, setOpen] = useState(true)

  const handleClose = useCallback(() => setOpen(false), [])

  return (
    <Stack spacing={1} sx={{ width: '100%' }}>
      <Snackbar
        open={open}
        autoHideDuration={6000}
        onClose={handleClose}
        anchorOrigin={{ vertical: 'top', horizontal: 'right' }}
      >
        <MuiAlert onClose={handleClose} severity='error' sx={{ width: '100%' }}>
          {msg}
        </MuiAlert>
      </Snackbar>
    </Stack>
  )
}
