import { Link } from 'react-router-dom'
import {
  Card,
  CardContent,
  Typography,
  IconButton,
  Box,
  Chip,
  LinearProgress,
  useTheme,
  Avatar,
  Stack,
  Paper,
} from '@mui/material'
import {
  Edit as EditIcon,
  CheckCircle as CheckCircleIcon,
  Cancel as CancelIcon,
  FitnessCenter,
  Work,
  School,
  Psychology,
} from '@mui/icons-material'
import { useHabits } from '../context/HabitContext'
import { format } from 'date-fns'

function HabitCard({ habit }) {
  const theme = useTheme()
  const { toggleHabitCompletion } = useHabits()
  const today = format(new Date(), 'yyyy-MM-dd')
  const isCompletedToday = habit.progress.some(
    (p) => p.date === today && p.completed
  )

  const getCategoryConfig = (category) => {
    switch (category.toLowerCase()) {
      case 'health':
        return {
          color: theme.palette.success.main,
          icon: <FitnessCenter />,
        }
      case 'work':
        return {
          color: theme.palette.primary.main,
          icon: <Work />,
        }
      case 'learning':
        return {
          color: theme.palette.warning.main,
          icon: <School />,
        }
      case 'productivity':
        return {
          color: '#8B5CF6',
          icon: <Psychology />,
        }
      default:
        return {
          color: theme.palette.primary.main,
          icon: <FitnessCenter />,
        }
    }
  }

  const getSuccessColor = (rate) => {
    if (rate >= 80) return theme.palette.success.main
    if (rate >= 50) return theme.palette.warning.main
    return theme.palette.error.main
  }

  const categoryConfig = getCategoryConfig(habit.category)

  return (
    <Card
      sx={{
        position: 'relative',
        height: 360,
        width: '100%',
        display: 'flex',
        flexDirection: 'column',
        borderRadius: 3,
        overflow: 'hidden',
        transition: 'all 0.3s ease',
        '&:hover': {
          transform: 'translateY(-4px)',
          boxShadow: 4,
        },
        '&::before': {
          content: '""',
          position: 'absolute',
          top: 0,
          left: 0,
          right: 0,
          height: '4px',
          background: `linear-gradient(90deg, ${categoryConfig.color}, ${categoryConfig.color}80)`,
          zIndex: 1,
        },
      }}
    >
      <CardContent sx={{ p: 0, flex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>
        {/* Header Section */}
        <Box sx={{ p: 3, pb: 2 }}>
          <Stack direction="row" spacing={2} alignItems="flex-start" sx={{ mb: 2 }}>
            <Avatar
              sx={{
                width: 48,
                height: 48,
                bgcolor: categoryConfig.color,
                color: 'white',
                flexShrink: 0,
                boxShadow: 2,
              }}
            >
              {categoryConfig.icon}
            </Avatar>
            <Box sx={{ flex: 1, minWidth: 0 }}>
              <Typography
                variant="h6"
                component="div"
                sx={{ 
                  fontWeight: 700, 
                  mb: 1,
                  overflow: 'hidden',
                  textOverflow: 'ellipsis',
                  whiteSpace: 'nowrap',
                  fontSize: '1.15rem',
                  lineHeight: 1.2,
                  color: theme.palette.text.primary,
                }}
              >
                {habit.name}
              </Typography>
              <Stack direction="row" spacing={1} sx={{ flexWrap: 'wrap', gap: 0.5 }}>
                <Chip
                  label={habit.frequency}
                  size="small"
                  sx={{
                    bgcolor: theme.palette.primary.main + '15',
                    color: theme.palette.primary.main,
                    fontWeight: 600,
                    height: 24,
                    fontSize: '0.7rem',
                    border: `1px solid ${theme.palette.primary.main}30`,
                  }}
                />
                <Chip
                  label={habit.category}
                  size="small"
                  sx={{
                    bgcolor: categoryConfig.color + '15',
                    color: categoryConfig.color,
                    fontWeight: 600,
                    height: 24,
                    fontSize: '0.7rem',
                    border: `1px solid ${categoryConfig.color}30`,
                  }}
                />
              </Stack>
            </Box>
          </Stack>

          {/* Action Buttons */}
          <Stack direction="row" spacing={2} sx={{ justifyContent: 'center' }}>
            <IconButton
              onClick={() => toggleHabitCompletion(habit.id, today)}
              sx={{
                width: 48,
                height: 48,
                bgcolor: isCompletedToday
                  ? theme.palette.success.main + '20'
                  : theme.palette.grey[100],
                color: isCompletedToday
                  ? theme.palette.success.main
                  : theme.palette.grey[500],
                border: '2px solid',
                borderColor: isCompletedToday
                  ? theme.palette.success.main
                  : theme.palette.grey[300],
                '&:hover': {
                  bgcolor: isCompletedToday
                    ? theme.palette.success.main + '30'
                    : theme.palette.grey[200],
                  transform: 'scale(1.1)',
                  borderColor: isCompletedToday
                    ? theme.palette.success.dark
                    : theme.palette.grey[400],
                },
                transition: 'all 0.2s ease',
              }}
            >
              {isCompletedToday ? <CheckCircleIcon /> : <CancelIcon />}
            </IconButton>
            <IconButton
              component={Link}
              to={`/edit/${habit.id}`}
              sx={{
                width: 48,
                height: 48,
                bgcolor: theme.palette.primary.main + '20',
                color: theme.palette.primary.main,
                border: '2px solid',
                borderColor: theme.palette.primary.main,
                '&:hover': {
                  bgcolor: theme.palette.primary.main + '30',
                  transform: 'scale(1.1)',
                  borderColor: theme.palette.primary.dark,
                },
                transition: 'all 0.2s ease',
              }}
            >
              <EditIcon />
            </IconButton>
          </Stack>
        </Box>

        {/* Content Section */}
        <Box sx={{ px: 3, pb: 3, flex: 1, display: 'flex', flexDirection: 'column', gap: 2 }}>
          {/* Success Rate Section */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              bgcolor: theme.palette.grey[50],
              border: '1px solid',
              borderColor: theme.palette.grey[200],
              flex: 1,
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
            }}
          >
            <Stack direction="row" justifyContent="space-between" alignItems="center" sx={{ mb: 2 }}>
              <Typography variant="body2" color="text.secondary" sx={{ fontWeight: 600, fontSize: '0.8rem' }}>
                SUCCESS RATE
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: getSuccessColor(habit.successRate),
                  fontSize: '1.4rem',
                }}
              >
                {habit.successRate}%
              </Typography>
            </Stack>
            <LinearProgress
              variant="determinate"
              value={habit.successRate}
              sx={{
                height: 8,
                borderRadius: 4,
                bgcolor: theme.palette.grey[200],
                '& .MuiLinearProgress-bar': {
                  bgcolor: getSuccessColor(habit.successRate),
                  borderRadius: 4,
                },
              }}
            />
          </Paper>

          {/* Streak Section */}
          <Paper
            elevation={0}
            sx={{
              p: 2.5,
              borderRadius: 2,
              bgcolor: habit.streak > 0 
                ? theme.palette.success.main + '08'
                : theme.palette.grey[50],
              border: '1px solid',
              borderColor: habit.streak > 0 
                ? theme.palette.success.main + '30'
                : theme.palette.grey[200],
              textAlign: 'center',
              position: 'relative',
              overflow: 'hidden',
              '&::before': habit.streak > 0 ? {
                content: '""',
                position: 'absolute',
                top: 0,
                left: 0,
                right: 0,
                height: '3px',
                bgcolor: theme.palette.success.main,
              } : {},
            }}
          >
            <Stack direction="row" spacing={1} alignItems="center" justifyContent="center" sx={{ mb: habit.streak > 0 ? 1 : 0 }}>
              {habit.streak > 0 && (
                <Typography sx={{ fontSize: '1.2rem' }}>🔥</Typography>
              )}
              <Typography 
                variant="body2" 
                color="text.secondary" 
                sx={{ 
                  fontWeight: 600, 
                  fontSize: '0.75rem',
                  textTransform: 'uppercase',
                  letterSpacing: 0.5,
                }}
              >
                Current Streak:
              </Typography>
              <Typography
                variant="h5"
                sx={{
                  fontWeight: 800,
                  color: habit.streak > 0
                    ? theme.palette.success.main
                    : theme.palette.text.primary,
                  fontSize: '1.6rem',
                  lineHeight: 1,
                }}
              >
                {habit.streak}
              </Typography>
              <Typography 
                variant="body2" 
                sx={{ 
                  color: habit.streak > 0 ? theme.palette.success.dark : 'text.secondary',
                  fontWeight: 600,
                  fontSize: '0.8rem',
                }}
              >
                {habit.streak === 1 ? 'day' : 'days'}
              </Typography>
            </Stack>
            {habit.streak > 0 && (
              <Typography
                variant="caption"
                sx={{
                  color: theme.palette.success.main,
                  fontWeight: 600,
                  fontSize: '0.7rem',
                  display: 'block',
                }}
              >
                Keep it up! 🎯
              </Typography>
            )}
          </Paper>
        </Box>
      </CardContent>
    </Card>
  )
}

export default HabitCard
