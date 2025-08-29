import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Grid,
  FormControl,
  Select,
  MenuItem,
  useTheme,
  Container,
  Stack,
  Fade,
} from '@mui/material'
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
  LineChart,
  Line,
} from 'recharts'
import { useHabits } from '../context/HabitContext'
import { startOfWeek, addDays, format } from 'date-fns'

function Analytics() {
  const theme = useTheme()
  const { habits } = useHabits()
  const [timeRange, setTimeRange] = useState('week')

  // Calculate success rates by category
  const categoryData = habits.reduce((acc, habit) => {
    if (!acc[habit.category]) {
      acc[habit.category] = {
        name: habit.category,
        habits: 0,
        avgSuccessRate: 0,
      }
    }
    acc[habit.category].habits++
    acc[habit.category].avgSuccessRate += habit.successRate
    return acc
  }, {})

  Object.values(categoryData).forEach((category) => {
    category.avgSuccessRate = Math.round(
      category.avgSuccessRate / category.habits
    )
  })

  // Generate weekly data
  const startDate = startOfWeek(new Date())
  const weeklyData = [...Array(7)].map((_, index) => {
    const date = addDays(startDate, index)
    const dateStr = format(date, 'yyyy-MM-dd')
    const dayStr = format(date, 'EEE')

    const completed = habits.reduce((acc, habit) => {
      if (habit.progress.some((p) => p.date === dateStr && p.completed)) {
        return acc + 1
      }
      return acc
    }, 0)

    return {
      day: dayStr,
      completed,
      total: habits.length,
    }
  })

  const pieColors = [
    theme.palette.primary.main,
    theme.palette.secondary.main,
    theme.palette.success.main,
    theme.palette.error.main,
  ]

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 3 }, px: { xs: 1, sm: 2, md: 3 } }}>
      <Fade in timeout={600}>
        <Stack spacing={{ xs: 3, md: 4 }}>
          {/* Header Section */}
          <Box sx={{ 
            textAlign: 'center', 
            py: { xs: 3, md: 4 },
            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(124, 58, 237, 0.05) 50%, rgba(16, 185, 129, 0.05) 100%)',
            borderRadius: { xs: 2, md: 3 },
            position: 'relative',
            overflow: 'hidden',
            '&::before': {
              content: '""',
              position: 'absolute',
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              background: 'radial-gradient(circle at 30% 20%, rgba(79, 70, 229, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)',
              zIndex: 0,
            }
          }}>
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography 
                variant="h1" 
                sx={{ 
                  mb: 2,
                  fontSize: { xs: '2rem', sm: '2.25rem', md: '2.5rem' }
                }}
              >
                Analytics Dashboard
              </Typography>
              <Typography 
                variant="h6" 
                color="text.secondary" 
                sx={{ 
                  fontSize: { xs: '1rem', sm: '1.1rem', md: '1.125rem' },
                  fontWeight: 400,
                  maxWidth: '600px',
                  mx: 'auto',
                  lineHeight: 1.6,
                  px: { xs: 2, sm: 0 }
                }}
              >
                Analyze your habit patterns and discover insights to improve your consistency
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', justifyContent: 'flex-end' }}>
            <FormControl sx={{ minWidth: { xs: 160, sm: 200 } }}>
              <Select
                value={timeRange}
                onChange={(e) => setTimeRange(e.target.value)}
                sx={{
                  borderRadius: 2,
                  bgcolor: 'white',
                  boxShadow: 1,
                  '& .MuiOutlinedInput-notchedOutline': { 
                    borderColor: theme.palette.grey[300]
                  },
                  height: { xs: 44, sm: 48 },
                  fontSize: { xs: '0.85rem', sm: '0.875rem' },
                }}
              >
                <MenuItem value="week">This Week</MenuItem>
                <MenuItem value="month">This Month</MenuItem>
                <MenuItem value="year">This Year</MenuItem>
              </Select>
            </FormControl>
          </Box>

          {/* Charts Grid */}
          <Box>
            <Grid container spacing={{ xs: 2, sm: 2.5, md: 3 }}>
              {/* Daily Completion Chart */}
              <Grid item xs={12} lg={8}>
                <Paper elevation={2} sx={{ 
                  p: { xs: 2, sm: 3 }, 
                  borderRadius: { xs: 2, md: 3 }, 
                  height: { xs: 300, sm: 350, md: 400 },
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid rgba(229, 231, 235, 0.8)',
                }}>
                  <Typography variant="h3" sx={{ 
                    mb: { xs: 2, md: 3 }, 
                    textAlign: 'center',
                    color: theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: { xs: '1.25rem', sm: '1.4rem', md: '1.5rem' }
                  }}>
                    📊 Daily Completion Rate
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <BarChart data={weeklyData} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={theme.palette.grey[200]}
                        />
                        <XAxis dataKey="day" />
                        <YAxis />
                        <Tooltip />
                        <Bar
                          dataKey="completed"
                          fill={theme.palette.primary.main}
                          radius={[4, 4, 0, 0]}
                        />
                      </BarChart>
                    </ResponsiveContainer>
                  </Box>
                </Paper>
              </Grid>

              {/* Habits by Category Chart */}
              <Grid item xs={12} lg={4}>
                <Paper elevation={2} sx={{ 
                  p: { xs: 2, sm: 3 }, 
                  borderRadius: { xs: 2, md: 3 }, 
                  height: { xs: 300, sm: 350, md: 400 },
                  display: 'flex',
                  flexDirection: 'column',
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid rgba(229, 231, 235, 0.8)',
                }}>
                  <Typography variant="h3" sx={{ 
                    mb: { xs: 2, md: 3 }, 
                    textAlign: 'center',
                    color: theme.palette.text.primary,
                    fontWeight: 600,
                    fontSize: { xs: '1.25rem', sm: '1.4rem', md: '1.5rem' }
                  }}>
                    🏷️ Habits by Category
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <PieChart>
                        <Pie
                          data={Object.values(categoryData)}
                          dataKey="habits"
                          nameKey="name"
                          cx="50%"
                          cy="50%"
                          outerRadius={100}
                          label
                        >
                          {Object.values(categoryData).map((entry, index) => (
                            <Cell
                              key={entry.name}
                              fill={pieColors[index % pieColors.length]}
                            />
                          ))}
                        </Pie>
                        <Tooltip />
                      </PieChart>
                    </ResponsiveContainer>
                  </Box>
                </Paper>
              </Grid>

              {/* Success Rate by Category Chart */}
              <Grid item xs={12}>
                <Paper elevation={2} sx={{
                  p: { xs: 3, sm: 3.5, md: 4 },
                  borderRadius: { xs: 2, md: 3 },
                  background: 'linear-gradient(135deg, #ffffff 0%, #f8fafc 100%)',
                  border: '1px solid rgba(229, 231, 235, 0.8)',
                  height: { xs: 320, sm: 360, md: 400 },
                  display: 'flex',
                  flexDirection: 'column',
                }}>
                  <Typography variant="h3" sx={{
                    mb: { xs: 3, md: 4 },
                    fontWeight: 600,
                    textAlign: 'center',
                    color: theme.palette.text.primary,
                    fontSize: { xs: '1.25rem', sm: '1.4rem', md: '1.5rem' }
                  }}>
                    📈 Success Rate by Category
                  </Typography>
                  <Box sx={{ flex: 1 }}>
                    <ResponsiveContainer width="100%" height="100%">
                      <LineChart data={Object.values(categoryData)} margin={{ top: 20, right: 30, left: 20, bottom: 5 }}>
                        <CartesianGrid
                          strokeDasharray="3 3"
                          stroke={theme.palette.grey[200]}
                        />
                        <XAxis dataKey="name" />
                        <YAxis />
                        <Tooltip />
                        <Line
                          type="monotone"
                          dataKey="avgSuccessRate"
                          stroke={theme.palette.primary.main}
                          strokeWidth={3}
                          dot={{
                            fill: theme.palette.primary.main,
                            strokeWidth: 2,
                            r: 6,
                          }}
                        />
                      </LineChart>
                    </ResponsiveContainer>
                  </Box>
                </Paper>
              </Grid>
            </Grid>
          </Box>
        </Stack>
      </Fade>
    </Container>
  )
}

export default Analytics
