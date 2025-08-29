import { useState, useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import {
  Box,
  Paper,
  Typography,
  TextField,
  Button,
  Stack,
  Grid,
  Chip,
  Avatar,
  Card,
  CardContent,
  Container,
  Fade,
} from '@mui/material'
import {
  FitnessCenter,
  Work,
  School,
  Psychology,
  TodayOutlined,
  CalendarViewWeekOutlined,
  CalendarViewMonthOutlined,
} from '@mui/icons-material'
import { useHabits } from '../context/HabitContext'
import { format } from 'date-fns'

function HabitForm() {
  const navigate = useNavigate()
  const { id } = useParams()
  const { habits, addHabit, updateHabit } = useHabits()
  
  const [formData, setFormData] = useState({
    name: '',
    frequency: 'daily',
    category: 'health',
    startDate: format(new Date(), 'yyyy-MM-dd'),
  })

  const categories = [
    { value: 'health', label: 'Health', icon: <FitnessCenter />, color: '#10B981' },
    { value: 'work', label: 'Work', icon: <Work />, color: '#4F46E5' },
    { value: 'learning', label: 'Learning', icon: <School />, color: '#F59E0B' },
    { value: 'productivity', label: 'Productivity', icon: <Psychology />, color: '#8B5CF6' },
  ]

  const frequencies = [
    { value: 'daily', label: 'Daily', icon: <TodayOutlined /> },
    { value: 'weekly', label: 'Weekly', icon: <CalendarViewWeekOutlined /> },
    { value: 'monthly', label: 'Monthly', icon: <CalendarViewMonthOutlined /> },
  ]

  useEffect(() => {
    if (id) {
      const habit = habits.find((h) => h.id === Number(id))
      if (habit) {
        setFormData({
          name: habit.name,
          frequency: habit.frequency,
          category: habit.category,
          startDate: habit.startDate,
        })
      }
    }
  }, [id, habits])

  const handleSubmit = (e) => {
    e.preventDefault()
    if (id) {
      updateHabit(Number(id), formData)
    } else {
      addHabit(formData)
    }
    navigate('/')
  }

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const selectedCategory = categories.find(cat => cat.value === formData.category)

  return (
    <Container maxWidth="lg" sx={{ py: 3 }}>
      <Fade in timeout={600}>
        <Stack spacing={4}>
          {/* Header Section */}
          <Box sx={{ 
            textAlign: 'center', 
            py: 4,
            background: 'linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(124, 58, 237, 0.05) 50%, rgba(16, 185, 129, 0.05) 100%)',
            borderRadius: 3,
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
              <Typography variant="h1" sx={{ mb: 2 }}>
                {id ? 'Edit Habit' : 'Create New Habit'}
              </Typography>
              <Typography variant="h6" color="text.secondary" sx={{ 
                fontSize: '1.125rem',
                fontWeight: 400,
                maxWidth: '600px',
                mx: 'auto',
                lineHeight: 1.6
              }}>
                Build better habits and track your progress towards a healthier lifestyle
              </Typography>
            </Box>
          </Box>

          <Grid container spacing={3} sx={{ alignItems: 'flex-start' }}>
            {/* Form Section */}
            <Grid item xs={12} lg={8}>
              <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                <form onSubmit={handleSubmit}>
                  <Stack spacing={4}>
                    {/* Step 1: Habit Name */}
                    <Box>
                      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                        📝 Habit Name
                      </Typography>
                      <TextField
                        fullWidth
                        label="What habit do you want to build?"
                        name="name"
                        value={formData.name}
                        onChange={handleChange}
                        required
                      />
                    </Box>

                    {/* Step 2: Frequency */}
                    <Box>
                      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                        ⏰ Frequency
                      </Typography>
                      <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
                        {frequencies.map((freq) => (
                          <Button
                            key={freq.value}
                            variant={formData.frequency === freq.value ? 'contained' : 'outlined'}
                            onClick={() => setFormData(prev => ({ ...prev, frequency: freq.value }))}
                            startIcon={freq.icon}
                            sx={{ flex: 1, py: 1 }}
                          >
                            {freq.label}
                          </Button>
                        ))}
                      </Stack>
                    </Box>

                    {/* Step 3: Category */}
                    <Box>
                      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                        🏷️ Category
                      </Typography>
                      <Grid container spacing={2}>
                        {categories.map((category) => (
                          <Grid item xs={12} sm={6} key={category.value}>
                            <Paper
                              elevation={0}
                              onClick={() => setFormData(prev => ({ ...prev, category: category.value }))}
                              sx={{
                                p: 2,
                                cursor: 'pointer',
                                borderRadius: 2,
                                border: '2px solid',
                                borderColor: formData.category === category.value ? category.color : 'grey.300',
                                bgcolor: formData.category === category.value ? category.color + '10' : 'white',
                                transition: 'all 0.2s ease',
                                '&:hover': {
                                  borderColor: category.color,
                                  transform: 'translateY(-1px)',
                                },
                              }}
                            >
                              <Stack direction="row" spacing={2} alignItems="center">
                                <Avatar
                                  sx={{
                                    bgcolor: category.color,
                                    color: 'white',
                                    width: 40,
                                    height: 40,
                                  }}
                                >
                                  {category.icon}
                                </Avatar>
                                <Typography
                                  variant="h6"
                                  sx={{
                                    fontWeight: 600,
                                    color: formData.category === category.value ? category.color : 'text.primary',
                                  }}
                                >
                                  {category.label}
                                </Typography>
                              </Stack>
                            </Paper>
                          </Grid>
                        ))}
                      </Grid>
                    </Box>

                    {/* Step 4: Start Date */}
                    <Box>
                      <Typography variant="h4" sx={{ mb: 2, fontWeight: 600 }}>
                        📅 Start Date
                      </Typography>
                      <TextField
                        type="date"
                        label="When do you want to start?"
                        name="startDate"
                        value={formData.startDate}
                        onChange={handleChange}
                        InputLabelProps={{ shrink: true }}
                        required
                        sx={{ maxWidth: 280 }}
                      />
                    </Box>

                    {/* Action Buttons */}
                    <Stack direction="row" spacing={2} justifyContent="center" sx={{ pt: 2 }}>
                      <Button
                        variant="outlined"
                        onClick={() => navigate('/')}
                        sx={{ px: 4 }}
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        variant="contained"
                        sx={{ px: 4 }}
                      >
                        {id ? 'Update Habit' : 'Create Habit'}
                      </Button>
                    </Stack>
                  </Stack>
                </form>
              </Paper>
            </Grid>

            {/* Preview Sidebar */}
            <Grid item xs={12} lg={4}>
              <Box sx={{ position: 'sticky', top: 24 }}>
                <Paper elevation={1} sx={{ p: 3, borderRadius: 2 }}>
                  <Typography variant="h4" sx={{ mb: 3, fontWeight: 600, textAlign: 'center' }}>
                    👀 Preview
                  </Typography>
                  <Card
                    sx={{
                      '&::before': {
                        content: '""',
                        position: 'absolute',
                        top: 0,
                        left: 0,
                        right: 0,
                        height: '4px',
                        background: selectedCategory?.color || '#4F46E5',
                        borderRadius: '12px 12px 0 0',
                      },
                    }}
                  >
                    <CardContent sx={{ p: 3 }}>
                      <Stack spacing={2}>
                        <Stack direction="row" spacing={2} alignItems="center">
                          <Avatar
                            sx={{
                              width: 48,
                              height: 48,
                              bgcolor: selectedCategory?.color || '#4F46E5',
                              color: 'white',
                            }}
                          >
                            {selectedCategory?.icon || <FitnessCenter />}
                          </Avatar>
                          <Box sx={{ flex: 1 }}>
                            <Typography variant="h6" sx={{ fontWeight: 600, mb: 1 }}>
                              {formData.name || 'Your Habit Name'}
                            </Typography>
                            <Stack direction="row" spacing={1}>
                              <Chip
                                label={formData.frequency}
                                size="small"
                                sx={{ bgcolor: 'primary.main', color: 'white', fontWeight: 500 }}
                              />
                              <Chip
                                label={formData.category}
                                size="small"
                                sx={{
                                  bgcolor: (selectedCategory?.color || '#4F46E5') + '20',
                                  color: selectedCategory?.color || '#4F46E5',
                                  fontWeight: 500,
                                }}
                              />
                            </Stack>
                          </Box>
                        </Stack>
                        <Typography variant="body2" color="text.secondary" sx={{ textAlign: 'center' }}>
                          Start Date: {format(new Date(formData.startDate), 'MMM dd, yyyy')}
                        </Typography>
                      </Stack>
                    </CardContent>
                  </Card>
                </Paper>
              </Box>
            </Grid>
          </Grid>
        </Stack>
      </Fade>
    </Container>
  )
}

export default HabitForm
