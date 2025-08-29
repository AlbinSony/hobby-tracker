import { useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import {
  AppBar,
  Toolbar,
  IconButton,
  Typography,
  Drawer,
  List,
  ListItem,
  ListItemIcon,
  ListItemText,
  Box,
  useTheme,
  Divider,
} from '@mui/material'
import {
  Menu as MenuIcon,
  Close as CloseIcon,
  Dashboard as DashboardIcon,
  Add as AddIcon,
  Analytics as AnalyticsIcon,
  TrendingUp,
} from '@mui/icons-material'

function MobileNav() {
  const [drawerOpen, setDrawerOpen] = useState(false)
  const location = useLocation()
  const theme = useTheme()

  const menuItems = [
    { text: 'Dashboard', icon: <DashboardIcon />, path: '/' },
    { text: 'Create Habit', icon: <AddIcon />, path: '/add' },
    { text: 'Analytics', icon: <AnalyticsIcon />, path: '/analytics' },
  ]

  const toggleDrawer = () => {
    setDrawerOpen(!drawerOpen)
  }

  return (
    <>
      <AppBar 
        position="sticky" 
        sx={{ 
          display: { xs: 'block', md: 'none' },
          bgcolor: 'white',
          color: 'text.primary',
          boxShadow: '0 1px 3px rgba(0,0,0,0.1)',
        }}
      >
        <Toolbar>
          <IconButton
            edge="start"
            color="inherit"
            aria-label="menu"
            onClick={toggleDrawer}
            sx={{ mr: 2 }}
          >
            <MenuIcon />
          </IconButton>
          <Box sx={{ display: 'flex', alignItems: 'center', flex: 1 }}>
            <TrendingUp sx={{ mr: 1, color: theme.palette.primary.main }} />
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 700,
                color: theme.palette.primary.main,
              }}
            >
              HabitTracker
            </Typography>
          </Box>
        </Toolbar>
      </AppBar>

      <Drawer
        anchor="left"
        open={drawerOpen}
        onClose={toggleDrawer}
        sx={{
          display: { xs: 'block', md: 'none' },
          '& .MuiDrawer-paper': {
            width: 280,
            bgcolor: 'white',
          },
        }}
      >
        <Box sx={{ p: 2, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <Box sx={{ display: 'flex', alignItems: 'center' }}>
            <TrendingUp sx={{ mr: 1, color: theme.palette.primary.main, fontSize: 28 }} />
            <Typography 
              variant="h6" 
              sx={{ 
                fontWeight: 700,
                color: theme.palette.primary.main,
              }}
            >
              HabitTracker
            </Typography>
          </Box>
          <IconButton onClick={toggleDrawer} size="small">
            <CloseIcon />
          </IconButton>
        </Box>
        <Divider />
        <List sx={{ pt: 2 }}>
          {menuItems.map((item) => (
            <ListItem
              key={item.text}
              component={Link}
              to={item.path}
              onClick={toggleDrawer}
              sx={{
                mx: 1,
                mb: 1,
                borderRadius: 2,
                bgcolor: location.pathname === item.path 
                  ? theme.palette.primary.main + '15'
                  : 'transparent',
                color: location.pathname === item.path 
                  ? theme.palette.primary.main
                  : 'text.primary',
                '&:hover': {
                  bgcolor: theme.palette.primary.main + '10',
                },
                transition: 'all 0.2s ease',
              }}
            >
              <ListItemIcon 
                sx={{ 
                  color: location.pathname === item.path 
                    ? theme.palette.primary.main
                    : 'text.secondary',
                  minWidth: 40,
                }}
              >
                {item.icon}
              </ListItemIcon>
              <ListItemText 
                primary={item.text}
                sx={{
                  '& .MuiListItemText-primary': {
                    fontWeight: location.pathname === item.path ? 600 : 400,
                  },
                }}
              />
            </ListItem>
          ))}
        </List>
        <Box sx={{ mt: 'auto', p: 2 }}>
          <Typography variant="caption" color="text.secondary" sx={{ textAlign: 'center', display: 'block' }}>
            Build lasting habits 💪
          </Typography>
        </Box>
      </Drawer>
    </>
  )
}

export default MobileNav
