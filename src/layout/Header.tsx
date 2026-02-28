import { useCallback } from 'react'
import { Link } from 'react-router-dom'
import { AppBar, CardMedia, IconButton, Toolbar } from '@mui/material'
import { Menu as MenuIcon } from '@mui/icons-material'
import { SwitchTheme } from './components'
import LogoImage from '/logo.png'
import { useToggleTheme } from '../hooks/useToggleTheme'

export function Header() {
  const { menu, dispatch } = useToggleTheme()

  const handleDrawerToggle = useCallback(() => {
    dispatch({ type: 'menu', payload: !menu })
  }, [dispatch, menu])

  return (
    <AppBar position='fixed' color='inherit'>
      <Toolbar sx={{ display: 'flex', justifyContent: 'space-between' }}>
        <IconButton
          color='inherit'
          aria-label='toggle navigation drawer'
          onClick={handleDrawerToggle}
          edge='start'
        >
          <MenuIcon />
        </IconButton>
        <Link to='/'>
          <CardMedia
            component='img'
            sx={{ maxHeight: 50 }}
            image={LogoImage}
            alt='Site logo'
          />
        </Link>
        <SwitchTheme />
      </Toolbar>
    </AppBar>
  )
}
