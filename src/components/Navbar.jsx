import { Link, useLocation } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  Typography,
  Box,
  Button,
  Avatar,
  IconButton,
  Menu,
  MenuItem,
  useTheme,
} from '@mui/material'
import {
  Dashboard,
  AddCircle,
  BarChart,
  CalendarMonth,
  AccountCircle,
  Settings,
  Logout,
} from '@mui/icons-material'
import { useState } from 'react'

function Navbar() {
  const theme = useTheme()
  const location = useLocation()
  const [anchorEl, setAnchorEl] = useState(null)

  const menuItems = [
    { text: 'Dashboard', icon: <Dashboard />, path: '/' },
    { text: 'Create Habit', icon: <AddCircle />, path: '/add' },
    { text: 'Analytics', icon: <BarChart />, path: '/analytics' },
    { text: 'Calendar', icon: <CalendarMonth />, path: '/calendar' },
  ]

  const handleProfileClick = (event) => {
    setAnchorEl(event.currentTarget)
  }

  const handleClose = () => {
    setAnchorEl(null)
  }

  return (
    <AppBar
      position="sticky"
      elevation={1}
      sx={{
        background: 'linear-gradient(135deg, #4F46E5 0%, #6366F1 50%, #8B5CF6 100%)',
        borderBottom: '1px solid rgba(255, 255, 255, 0.1)',
      }}
    >
      <Toolbar sx={{ px: 3, py: 0.5 }}>
        {/* Logo */}
        <Box sx={{ display: 'flex', alignItems: 'center', mr: 3 }}>
          <Typography
            variant="h4"
            component="div"
            sx={{
              fontWeight: 700,
              color: 'white',
              letterSpacing: '-0.5px',
            }}
          >
            🏆 Habit Hero
          </Typography>
        </Box>

        {/* Navigation Links */}
        <Box sx={{ flexGrow: 1, display: { xs: 'none', md: 'flex' }, justifyContent: 'center', gap: 1 }}>
          {menuItems.map(({ text, icon, path }) => (
            <Button
              key={text}
              component={Link}
              to={path}
              startIcon={icon}
              sx={{
                color: 'white',
                px: 2,
                py: 1,
                borderRadius: 2,
                textTransform: 'none',
                fontWeight: 500,
                backgroundColor: location.pathname === path ? 'rgba(255, 255, 255, 0.2)' : 'transparent',
                '&:hover': {
                  backgroundColor: 'rgba(255, 255, 255, 0.15)',
                },
              }}
            >
              {text}
            </Button>
          ))}
        </Box>

        {/* Profile Avatar */}
        <Box>
          <IconButton onClick={handleProfileClick} sx={{ p: 0 }}>
            <Avatar
              sx={{
                width: 36,
                height: 36,
                background: 'linear-gradient(135deg, #10B981 0%, #34D399 100%)',
                border: '2px solid rgba(255, 255, 255, 0.3)',
              }}
            >
              AH
            </Avatar>
          </IconButton>
          <Menu
            anchorEl={anchorEl}
            open={Boolean(anchorEl)}
            onClose={handleClose}
            sx={{
              '& .MuiPaper-root': {
                borderRadius: 2,
                mt: 1,
                boxShadow: theme.shadows[3],
              },
            }}
          >
            <MenuItem onClick={handleClose}>
              <AccountCircle sx={{ mr: 2 }} />
              Profile
            </MenuItem>
            <MenuItem onClick={handleClose}>
              <Settings sx={{ mr: 2 }} />
              Settings
            </MenuItem>
            <MenuItem onClick={handleClose}>
              <Logout sx={{ mr: 2 }} />
              Logout
            </MenuItem>
          </Menu>
        </Box>
      </Toolbar>
    </AppBar>
  )
}

export default Navbar
