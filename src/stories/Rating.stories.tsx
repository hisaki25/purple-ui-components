import FavoriteIcon from '@mui/icons-material/Favorite'
import FavoriteBorderIcon from '@mui/icons-material/FavoriteBorder'
import SentimentDissatisfiedIcon from '@mui/icons-material/SentimentDissatisfied'
import SentimentSatisfiedIcon from '@mui/icons-material/SentimentSatisfied'
import SentimentSatisfiedAltIcon from '@mui/icons-material/SentimentSatisfiedAltOutlined'
import SentimentVeryDissatisfiedIcon from '@mui/icons-material/SentimentVeryDissatisfied'
import SentimentVerySatisfiedIcon from '@mui/icons-material/SentimentVerySatisfied'
import {
  Box,
  Rating,
  ratingClasses,
  styled,
  svgIconClasses,
  Typography,
  type IconContainerProps,
} from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta = {
  title: 'Example/Rating',
  component: Rating,
  parameters: {
    layout: 'centered',
  },
} satisfies Meta<typeof Rating>

export default meta

type Story = StoryObj<typeof meta>

export const BasicRating: Story = {
  args: {
    defaultValue: 3,
    precision: 0.5,
  },
}

export const ReadOnlyRating: Story = {
  args: {
    defaultValue: 2.5,
    precision: 0.5,
    readOnly: true,
  },
}

const Template = () => {
  const ratings: Record<number, string> = {
    0.5: 'Very low',
    1: 'Low',
    1.5: 'Not So Low',
    2: 'Ok',
    2.5: 'Okay',
    3: 'Good',
    3.5: 'Could be better',
    4: 'Better',
    4.5: 'Impressive',
    5: 'Excellent',
  }

  const [value, setValue] = useState<number | null>(0.5)
  const [tempValue, setTempValue] = useState<number>(-1)

  return (
    <Box>
      <Typography sx={{ fontWeight: '600', mb: 1 }}>Rate me!</Typography>
      <Rating
        precision={0.5}
        value={value}
        onChange={(_event, newValue) => {
          setValue(newValue)
        }}
        onChangeActive={(_event, newTempValue) => {
          setTempValue(newTempValue)
        }}
      />
      {value && (
        <Typography>{ratings[tempValue !== -1 ? tempValue : value]}</Typography>
      )}
    </Box>
  )
}

export const HoverFeedback: Story = {
  render: () => <Template />,
}

const HeartRating = styled(Rating)({
  [`& .${ratingClasses.iconFilled}`]: {
    color: '#FF2D9A',
  },
  [`& .${ratingClasses.iconEmpty}`]: {
    color: '#FF69B4',
  },
  [`& .${ratingClasses.iconHover}`]: {
    color: '#FF1493',
  },
})

const CustomIconRatingTemplate = () => {
  const ratings: Record<number, string> = {
    1: 'I',
    2: 'I love',
    3: 'I love you',
    4: 'I love you so',
    5: 'I love you so much',
  }

  const [love, setLove] = useState<number | null>()
  const [tempLove, setTempLove] = useState(-1)

  const showHoveredValue = tempLove !== -1

  return (
    <Box>
      <Typography>Your love-for-me meter!</Typography>
      <HeartRating
        icon={<FavoriteIcon />}
        emptyIcon={<FavoriteBorderIcon />}
        getLabelText={(value) => `${value} Heart(s)`}
        onChange={(_event, value) => {
          setLove(value)
        }}
        onChangeActive={(_event, tempValue) => {
          setTempLove(tempValue)
        }}
      />
      {love && (
        <Typography>{ratings[showHoveredValue ? tempLove : love]}</Typography>
      )}
    </Box>
  )
}

export const CustomIcon: Story = {
  render: () => <CustomIconRatingTemplate />,
}

const emotionIcons: Record<
  number,
  {
    icon: React.ReactElement<unknown>
    label: string
  }
> = {
  1: {
    icon: <SentimentVeryDissatisfiedIcon color="error" />,
    label: 'Very Dissatisfied',
  },
  2: {
    icon: <SentimentDissatisfiedIcon color="error" />,
    label: 'Dissatisfied',
  },
  3: {
    icon: <SentimentSatisfiedIcon color="warning" />,
    label: 'Neutral',
  },
  4: {
    icon: <SentimentSatisfiedAltIcon color="success" />,
    label: 'Satisfied',
  },
  5: {
    icon: <SentimentVerySatisfiedIcon color="success" />,
    label: 'Very Satisfied',
  },
}

const EmotionIconContainer = (props: IconContainerProps) => {
  const { value, ...other } = props
  return <span {...other}>{emotionIcons[value].icon}</span>
}

const EmotionRating = styled(Rating)(({ theme }) => ({
  [`& .${ratingClasses.iconEmpty} .${svgIconClasses.root}`]: {
    color: theme.palette.action.disabled,
  },
}))

const EmotionsRatingTemplate = () => {
  const [emotion, setEmotion] = useState<number | null>()

  return (
    <Box>
      <Typography>What do you think of this article?</Typography>
      <EmotionRating
        value={emotion}
        icon={<FavoriteIcon />}
        emptyIcon={<FavoriteBorderIcon />}
        getLabelText={(value) => emotionIcons[value]?.label}
        onChange={(_event, value) => {
          setEmotion(value)
        }}
        slotProps={{ icon: { component: EmotionIconContainer } }}
        highlightSelectedOnly
      />
    </Box>
  )
}

export const HighlightedRating: Story = {
  render: (args) => <EmotionsRatingTemplate {...args} />,
}
