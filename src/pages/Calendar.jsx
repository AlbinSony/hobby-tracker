import { useState } from 'react'
import {
  Box,
  Paper,
  Typography,
  Grid,
  IconButton,
  useTheme,
  Tooltip,
  Container,
  Stack,
  Fade,
} from '@mui/material'
import {
  ChevronLeft,
  ChevronRight,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
} from '@mui/icons-material'
import { useHabits } from '../context/HabitContext'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  addMonths,
  isSameMonth,
  isToday,
} from 'date-fns'

const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

function Calendar() {
  const theme = useTheme()
  const { habits } = useHabits()
  const [currentDate, setCurrentDate] = useState(new Date())

  const monthStart = startOfMonth(currentDate)
  const monthEnd = endOfMonth(currentDate)
  const calendarStart = startOfWeek(monthStart)
  const calendarEnd = endOfWeek(monthEnd)
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd })

  const getHabitStatus = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd')
    const completed = habits.filter((habit) =>
      habit.progress.some((p) => p.date === dateStr && p.completed)
    ).length
    const total = habits.length
    return { completed, total }
  }

  const getDayColor = (date) => {
    if (!isSameMonth(date, currentDate)) return theme.palette.text.disabled
    if (isToday(date)) return theme.palette.primary.main
    return theme.palette.text.primary
  }

  return (
    <Container maxWidth="xl" sx={{ py: { xs: 2, md: 3 }, px: { xs: 1, sm: 2, md: 3 } }}>
      <Fade in timeout={600}>
        <Stack spacing={{ xs: 3, md: 4 }}>
          {/* Header Section */}
          <Box
            sx={{
              textAlign: 'center',
              py: { xs: 3, md: 4 },
              background:
                'linear-gradient(135deg, rgba(79, 70, 229, 0.05) 0%, rgba(124, 58, 237, 0.05) 50%, rgba(16, 185, 129, 0.05) 100%)',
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
                background:
                  'radial-gradient(circle at 30% 20%, rgba(79, 70, 229, 0.1) 0%, transparent 50%), radial-gradient(circle at 70% 80%, rgba(16, 185, 129, 0.1) 0%, transparent 50%)',
                zIndex: 0,
              },
            }}
          >
            <Box sx={{ position: 'relative', zIndex: 1 }}>
              <Typography 
                variant="h1" 
                sx={{ 
                  mb: 2,
                  fontSize: { xs: '2rem', sm: '2.25rem', md: '2.5rem' }
                }}
              >
                Calendar View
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
                Track your daily habit completion and visualize your progress
                over time
              </Typography>
            </Box>
          </Box>

          <Stack
            direction="row"
            alignItems="center"
            spacing={{ xs: 2, sm: 3 }}
            sx={{ justifyContent: 'center' }}
          >
            <IconButton
              onClick={() => setCurrentDate(addMonths(currentDate, -1))}
              sx={{
                bgcolor: 'white',
                boxShadow: 2,
                width: { xs: 44, sm: 48 },
                height: { xs: 44, sm: 48 },
                '&:hover': { boxShadow: 3, transform: 'scale(1.05)' },
              }}
            >
              <ChevronLeft />
            </IconButton>
            <Typography
              variant="h2"
              sx={{
                minWidth: { xs: 200, sm: 240 },
                textAlign: 'center',
                fontWeight: 700,
                color: theme.palette.primary.main,
                fontSize: { xs: '1.5rem', sm: '1.75rem', md: '2rem' }
              }}
            >
              {format(currentDate, 'MMMM yyyy')}
            </Typography>
            <IconButton
              onClick={() => setCurrentDate(addMonths(currentDate, 1))}
              sx={{
                bgcolor: 'white',
                boxShadow: 2,
                width: { xs: 44, sm: 48 },
                height: { xs: 44, sm: 48 },
                '&:hover': { boxShadow: 3, transform: 'scale(1.05)' },
              }}
            >
              <ChevronRight />
            </IconButton>
          </Stack>

          {/* Calendar Grid */}
          <Box>
            <Paper elevation={2} sx={{ p: { xs: 2, sm: 3, md: 4 }, borderRadius: { xs: 2, md: 3 } }}>
              {/* Week Day Headers */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: { xs: 1, sm: 1.5, md: 2 }, mb: { xs: 1, sm: 1.5, md: 2 } }}>
                {weekDays.map((day) => (
                  <Box
                    key={day}
                    sx={{
                      p: { xs: 1, sm: 1.5, md: 2 },
                      textAlign: 'center',
                      bgcolor: theme.palette.primary.main + '15',
                      borderRadius: { xs: 1.5, md: 2 },
                      border: '1px solid',
                      borderColor: theme.palette.primary.main + '30',
                      height: { xs: 44, sm: 48, md: 52 },
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      background: `linear-gradient(135deg, ${theme.palette.primary.main}15 0%, ${theme.palette.primary.main}08 100%)`,
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        color: theme.palette.primary.main,
                        fontSize: { xs: '0.75rem', sm: '0.85rem', md: '0.9rem' },
                        textTransform: 'uppercase',
                        letterSpacing: 0.5,
                      }}
                    >
                      {day}
                    </Typography>
                  </Box>
                ))}
              </Box>

              {/* Calendar Days */}
              <Box sx={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: { xs: 1, sm: 1.5, md: 2 } }}>
                {calendarDays.map((date) => {
                  const { completed, total } = getHabitStatus(date)
                  const completionRate = total > 0 ? (completed / total) * 100 : 0
                  
                  return (
                    <Paper
                      key={date.toString()}
                      elevation={isToday(date) ? 3 : 0}
                      sx={{
                        p: { xs: 1, sm: 1.5, md: 2 },
                        borderRadius: { xs: 1.5, md: 2 },
                        border: '1px solid',
                        borderColor: isToday(date)
                          ? theme.palette.primary.main
                          : isSameMonth(date, currentDate)
                          ? theme.palette.grey[200]
                          : theme.palette.grey[100],
                        bgcolor: isToday(date)
                          ? theme.palette.primary.main + '15'
                          : isSameMonth(date, currentDate)
                          ? 'white'
                          : theme.palette.grey[50],
                        height: { xs: 70, sm: 80, md: 90 },
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        transition: 'all 0.3s ease',
                        cursor: isSameMonth(date, currentDate) ? 'pointer' : 'default',
                        position: 'relative',
                        overflow: 'hidden',
                        '&:hover': isSameMonth(date, currentDate) ? {
                          transform: 'translateY(-2px)',
                          boxShadow: 3,
                          borderColor: theme.palette.primary.light,
                        } : {},
                        '&::before': completionRate > 0 ? {
                          content: '""',
                          position: 'absolute',
                          bottom: 0,
                          left: 0,
                          width: '100%',
                          height: `${Math.max(completionRate / 100 * 100, 8)}%`,
                          bgcolor: completionRate === 100 
                            ? theme.palette.success.main + '20'
                            : completionRate >= 50
                            ? theme.palette.warning.main + '20'
                            : theme.palette.error.main + '20',
                          zIndex: 0,
                        } : {},
                      }}
                    >
                      <Typography
                        variant="body2"
                        sx={{
                          fontWeight: isToday(date) ? 800 : isSameMonth(date, currentDate) ? 600 : 400,
                          color: !isSameMonth(date, currentDate) 
                            ? theme.palette.text.disabled 
                            : isToday(date) 
                            ? theme.palette.primary.main 
                            : theme.palette.text.primary,
                          fontSize: { xs: '0.8rem', sm: '0.9rem', md: '1rem' },
                          position: 'relative',
                          zIndex: 1,
                          mb: 'auto',
                        }}
                      >
                        {format(date, 'd')}
                      </Typography>

                      {isSameMonth(date, currentDate) && total > 0 && (
                        <Tooltip 
                          title={`${completed}/${total} habits completed (${Math.round(completionRate)}%)`}
                          placement="top"
                        >
                          <Box
                            sx={{
                              position: 'relative',
                              zIndex: 1,
                              display: 'flex',
                              flexDirection: 'column',
                              alignItems: 'center',
                              gap: 0.5,
                            }}
                          >
                            <Stack
                              direction="row"
                              spacing={0.25}
                              alignItems="center"
                              justifyContent="center"
                              sx={{ minHeight: 20 }}
                            >
                              {completed === total && total > 0 ? (
                                <Box sx={{ textAlign: 'center' }}>
                                  <CheckCircleIcon
                                    sx={{
                                      color: theme.palette.success.main,
                                      fontSize: { xs: 16, sm: 18, md: 20 },
                                    }}
                                  />
                                </Box>
                              ) : (
                                <>
                                  {completed > 0 && (
                                    <CheckCircleIcon
                                      sx={{
                                        color: theme.palette.success.main,
                                        fontSize: { xs: 12, sm: 14, md: 16 },
                                      }}
                                    />
                                  )}
                                  {completed < total && (
                                    <CancelIcon
                                      sx={{
                                        color: theme.palette.error.main,
                                        fontSize: { xs: 12, sm: 14, md: 16 },
                                      }}
                                    />
                                  )}
                                </>
                              )}
                            </Stack>
                            
                            <Typography
                              variant="caption"
                              sx={{
                                fontWeight: 700,
                                color: completionRate === 100
                                  ? theme.palette.success.main
                                  : completionRate >= 50
                                  ? theme.palette.warning.main
                                  : theme.palette.error.main,
                                fontSize: { xs: '0.65rem', sm: '0.7rem', md: '0.75rem' },
                                bgcolor: 'white',
                                px: 0.5,
                                py: 0.25,
                                borderRadius: 1,
                                border: '1px solid',
                                borderColor: completionRate === 100
                                  ? theme.palette.success.main + '30'
                                  : completionRate >= 50
                                  ? theme.palette.warning.main + '30'
                                  : theme.palette.error.main + '30',
                                lineHeight: 1,
                              }}
                            >
                              {completed}/{total}
                            </Typography>
                          </Box>
                        </Tooltip>
                      )}
                    </Paper>
                  )
                })}
              </Box>
            </Paper>
          </Box>
        </Stack>
      </Fade>
    </Container>
  )
}

export default Calendar
