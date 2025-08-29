import { Box, ThemeProvider, CssBaseline } from '@mui/material'
import { theme } from './theme/theme'
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom'
import { HabitProvider } from './context/HabitContext'
import Navbar from './components/Navbar'
import Dashboard from './pages/Dashboard'
import HabitForm from './pages/HabitForm'
import Analytics from './pages/Analytics'
import Calendar from './pages/Calendar'
import MobileNav from './components/MobileNav'

function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <HabitProvider>
        <Router>
          <Box sx={{ display: 'flex', flexDirection: 'column', minHeight: '100vh' }}>
            {/* Desktop Navigation */}
            <Box sx={{ display: { xs: 'none', md: 'block' } }}>
              <Navbar />
            </Box>

            {/* Mobile Navigation */}
            <MobileNav />

            {/* Main Content */}
            <Box sx={{ flex: 1, pt: { xs: 0, md: 2 } }}>
              <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/add" element={<HabitForm />} />
                <Route path="/edit/:id" element={<HabitForm />} />
                <Route path="/analytics" element={<Analytics />} />
                <Route path="/calendar" element={<Calendar />} />
              </Routes>
            </Box>
          </Box>
        </Router>
      </HabitProvider>
    </ThemeProvider>
  )
}

export default App
