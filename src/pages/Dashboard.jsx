import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import {
  Box,
  Grid,
  Typography,
  InputBase,
  Paper,
  FormControl,
  Select,
  MenuItem,
  useTheme,
  Container,
  Fade,
  Stack,
  Divider,
  Chip,
  Button,
} from '@mui/material'
import { Search as SearchIcon, FilterList, TrendingUp, EmojiEvents, Add } from '@mui/icons-material'
import { useHabits } from '../context/HabitContext'
import HabitCard from '../components/HabitCard'

function Dashboard() {
  const theme = useTheme()
  const navigate = useNavigate()
  const { habits } = useHabits()
  const [search, setSearch] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('all')

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'health', label: 'Health' },
    { value: 'work', label: 'Work' },
    { value: 'learning', label: 'Learning' },
    { value: 'productivity', label: 'Productivity' },
  ]

  const filteredHabits = habits.filter(
    (habit) =>
      habit.name.toLowerCase().includes(search.toLowerCase()) &&
      (categoryFilter === 'all' || habit.category === categoryFilter)
  )

  // Calculate stats
  const totalHabits = habits.length
  const avgSuccessRate = habits.length > 0 
    ? Math.round(habits.reduce((sum, habit) => sum + habit.successRate, 0) / habits.length)
    : 0
  const activeStreaks = habits.filter(habit => habit.streak > 0).length

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 3 } }}>
      <Fade in timeout={400}>
        <Box sx={{ mx: { xs: 2, sm: 3, md: 4 } }}>
          <Stack spacing={{ xs: 3, md: 4 }}>
            {/* Compact Header with Stats and Controls */}
            <Paper 
              elevation={2} 
              sx={{ 
                p: { xs: 3, sm: 4, md: 5 }, 
                borderRadius: { xs: 2, md: 3 },
                background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                border: '1px solid rgba(229, 231, 235, 0.8)',
                mx: { xs: 0, sm: 1, md: 2 },
              }}
            >
              <Stack spacing={{ xs: 3, md: 4 }}>
                {/* Title and Quick Stats */}
                <Stack 
                  direction={{ xs: 'column', md: 'row' }} 
                  spacing={3} 
                  alignItems={{ xs: 'center', md: 'center' }}
                  justifyContent="space-between"
                >
                  <Box sx={{ textAlign: { xs: 'center', md: 'left' } }}>
                    <Typography 
                      variant="h4" 
                      sx={{ 
                        fontWeight: 700, 
                        mb: 0.5,
                        fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
                      }}
                    >
                      My Habits
                    </Typography>
                    <Typography 
                      variant="body1" 
                      color="text.secondary"
                      sx={{ fontSize: { xs: '0.9rem', md: '1rem' } }}
                    >
                      Track your progress and build lasting habits
                    </Typography>
                  </Box>

                  <Stack
                    direction={{ xs: 'column', sm: 'row' }}
                    spacing={{ xs: 1.5, sm: 2 }}
                    sx={{ 
                      alignItems: 'center',
                      width: { xs: '100%', sm: 'auto' },
                      justifyContent: { xs: 'center', sm: 'flex-end' },
                    }}
                  >
                    <Chip
                      icon={<EmojiEvents sx={{ fontSize: 18 }} />}
                      label={`${totalHabits} Habits`}
                      variant="outlined"
                      sx={{
                        borderColor: theme.palette.primary.main,
                        color: theme.palette.primary.main,
                        bgcolor: `${theme.palette.primary.main}08`,
                        height: { xs: 36, sm: 40 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        fontWeight: 600,
                        px: 2,
                        '& .MuiChip-label': { px: { xs: 1.5, sm: 2 } },
                      }}
                    />
                    <Chip
                      icon={<TrendingUp sx={{ fontSize: 18 }} />}
                      label={`${avgSuccessRate}% Success`}
                      variant="outlined"
                      sx={{
                        borderColor: theme.palette.success.main,
                        color: theme.palette.success.main,
                        bgcolor: `${theme.palette.success.main}08`,
                        height: { xs: 36, sm: 40 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        fontWeight: 600,
                        px: 2,
                        '& .MuiChip-label': { px: { xs: 1.5, sm: 2 } },
                      }}
                    />
                    <Chip
                      label={`🔥 ${activeStreaks} Streaks`}
                      variant="outlined"
                      sx={{
                        borderColor: theme.palette.warning.main,
                        color: theme.palette.warning.main,
                        bgcolor: `${theme.palette.warning.main}08`,
                        height: { xs: 36, sm: 40 },
                        fontSize: { xs: '0.75rem', sm: '0.8rem' },
                        fontWeight: 600,
                        px: 2,
                        '& .MuiChip-label': { px: { xs: 1.5, sm: 2 } },
                      }}
                    />
                  </Stack>
                </Stack>

                <Divider sx={{ mx: { xs: -1, sm: -2, md: -3 } }} />

                {/* Search and Filter */}
                <Stack
                  direction={{ xs: 'column', sm: 'row' }}
                  spacing={2.5}
                  alignItems="stretch"
                  sx={{ px: { xs: 0, sm: 1 } }}
                >
                  <Box sx={{ flex: 1 }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 1.5, sm: 2 },
                        display: 'flex',
                        alignItems: 'center',
                        borderRadius: 2,
                        bgcolor: theme.palette.grey[50],
                        border: '1px solid',
                        borderColor: theme.palette.grey[200],
                        transition: 'all 0.2s ease',
                        height: { xs: 48, sm: 52 },
                        '&:focus-within': {
                          borderColor: theme.palette.primary.main,
                          bgcolor: 'white',
                          boxShadow: `0 0 0 2px ${theme.palette.primary.main}20`,
                        },
                      }}
                    >
                      <SearchIcon sx={{ color: theme.palette.grey[400], mr: 1.5, fontSize: 20 }} />
                      <InputBase
                        sx={{ flex: 1, fontSize: { xs: '0.9rem', sm: '0.95rem' } }}
                        placeholder="Search habits..."
                        value={search}
                        onChange={(e) => setSearch(e.target.value)}
                      />
                    </Paper>
                  </Box>

                  <FormControl sx={{ minWidth: { xs: '100%', sm: 200 } }}>
                    <Select
                      value={categoryFilter}
                      onChange={(e) => setCategoryFilter(e.target.value)}
                      displayEmpty
                      size="small"
                      sx={{
                        height: { xs: 48, sm: 52 },
                        borderRadius: 2,
                        bgcolor: theme.palette.grey[50],
                        border: '1px solid',
                        borderColor: theme.palette.grey[200],
                        '& .MuiOutlinedInput-notchedOutline': { border: 'none' },
                        '&:hover': {
                          bgcolor: 'white',
                          borderColor: theme.palette.primary.light,
                        },
                        '&.Mui-focused': {
                          bgcolor: 'white',
                          borderColor: theme.palette.primary.main,
                          boxShadow: `0 0 0 2px ${theme.palette.primary.main}20`,
                        },
                      }}
                    >
                      {categories.map((category) => (
                        <MenuItem key={category.value} value={category.value}>
                          <Stack direction="row" spacing={1} alignItems="center">
                            <FilterList sx={{ fontSize: 16, color: theme.palette.grey[500] }} />
                            <span>{category.label}</span>
                          </Stack>
                        </MenuItem>
                      ))}
                    </Select>
                  </FormControl>
                </Stack>

                {/* Results Summary */}
                {(search || categoryFilter !== 'all') && (
                  <Box sx={{ textAlign: 'center', py: 1 }}>
                    <Typography variant="body2" color="text.secondary" sx={{ fontSize: '0.9rem' }}>
                      {filteredHabits.length === 0
                        ? 'No habits match your search criteria'
                        : `Showing ${filteredHabits.length} of ${totalHabits} habits`}
                    </Typography>
                  </Box>
                )}
              </Stack>
            </Paper>

            {/* Habit Cards Section */}
            <Box sx={{ px: { xs: 0, sm: 1, md: 2 } }}>
              {filteredHabits.length > 0 ? (
                <Grid 
                  container 
                  spacing={{ xs: 2.5, sm: 3, md: 3.5 }}
                  sx={{ 
                    '& .MuiGrid-item': {
                      display: 'flex',
                    },
                  }}
                >
                  {filteredHabits.map((habit, index) => (
                    <Fade in timeout={200 + index * 50} key={habit.id}>
                      <Grid 
                        item 
                        xs={12} 
                        sm={6} 
                        md={4}
                        lg={3}
                        sx={{
                          display: 'flex',
                          '& > *': {
                            width: '100%',
                          },
                        }}
                      >
                        <HabitCard habit={habit} />
                      </Grid>
                    </Fade>
                  ))}
                </Grid>
              ) : (
                <Fade in timeout={400}>
                  <Box sx={{ display: 'flex', justifyContent: 'center', py: { xs: 4, md: 6 } }}>
                    <Paper
                      elevation={0}
                      sx={{
                        p: { xs: 4, sm: 5, md: 6 },
                        textAlign: 'center',
                        borderRadius: 3,
                        bgcolor: theme.palette.grey[50],
                        border: '2px dashed',
                        borderColor: theme.palette.grey[300],
                        maxWidth: 450,
                        width: '100%',
                        mx: { xs: 2, sm: 4 },
                      }}
                    >
                      <Box sx={{ mb: 3, fontSize: { xs: 48, sm: 56 } }}>
                        {search || categoryFilter !== 'all' ? '🔍' : '🎯'}
                      </Box>
                      <Typography 
                        variant="h6" 
                        color="text.secondary" 
                        sx={{ 
                          mb: 2, 
                          fontWeight: 600,
                          fontSize: { xs: '1.1rem', sm: '1.25rem' }
                        }}
                      >
                        {search || categoryFilter !== 'all' 
                          ? 'No habits found'
                          : 'Ready to start?'}
                      </Typography>
                      <Typography 
                        variant="body2" 
                        color="text.secondary" 
                        sx={{ 
                          lineHeight: 1.6,
                          mb: 3,
                          fontSize: { xs: '0.9rem', sm: '0.95rem' },
                          maxWidth: 320,
                          mx: 'auto',
                        }}
                      >
                        {search || categoryFilter !== 'all' 
                          ? 'Try adjusting your search or filter criteria'
                          : 'Create your first habit to begin your journey!'
                        }
                      </Typography>
                      {!search && categoryFilter === 'all' && (
                        <Button
                          variant="contained"
                          startIcon={<Add />}
                          onClick={() => navigate('/add')}
                          sx={{
                            px: 4,
                            py: 1.5,
                            fontSize: { xs: '0.9rem', sm: '0.95rem' },
                            fontWeight: 600,
                            borderRadius: 2,
                          }}
                        >
                          Create Your First Habit
                        </Button>
                      )}
                    </Paper>
                  </Box>
                </Fade>
              )}
            </Box>
          </Stack>
        </Box>
      </Fade>
    </Container>
  )
}

export default Dashboard
