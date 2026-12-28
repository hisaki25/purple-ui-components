import {
  FormControl,
  FormControlLabel,
  FormHelperText,
  FormLabel,
  Radio,
  RadioGroup,
  type RadioGroupProps,
} from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { useState } from 'react'

const meta = {
  title: 'Example/RadioGroup',
  component: RadioGroup,
  parameters: {
    layout: 'centered',
  },
  args: {},
} satisfies Meta<typeof RadioGroup>

export default meta

type Story = StoryObj<typeof meta>

const Template = (args: RadioGroupProps) => {
  const id = 'mood-radio-group'
  const labelId = `${id}-label`

  return (
    <FormControl component="fieldset">
      <FormLabel component="legend" id={labelId}>
        What is your mood?
      </FormLabel>
      <RadioGroup {...args} aria-labelledby={labelId} name={id}>
        <FormControlLabel value="happy" control={<Radio />} label="Happy" />
        <FormControlLabel value="sad" control={<Radio />} label="Sad" />
        <FormControlLabel value="neutral" control={<Radio />} label="Neutral" />
        <FormControlLabel value="angry" control={<Radio />} label="Angry" />
        <FormControlLabel value="annoyed" control={<Radio />} label="Annoyed" />
      </RadioGroup>
    </FormControl>
  )
}

export const VerticalRadioGroup: Story = {
  args: { defaultValue: 'neutral', row: false },
  render: (args) => <Template {...args} />,
}

export const HorizontalRadioGroup: Story = {
  args: { defaultValue: 'neutral', row: true },
  render: (args) => <Template {...args} />,
}

const QuestionTemplate = (args: RadioGroupProps) => {
  const id = 'cat-question-radio-group'
  const labelId = `${id}-label`

  const [answer, setAnswer] = useState('')
  const [error, setError] = useState(false)
  const [helperText, setHelperText] = useState('')

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value
    setAnswer(value)

    if (value === 'felis-catus') {
      setError(false)
      setHelperText('Correct answer!')
    } else {
      setError(true)
      setHelperText('Incorrect answer!')
    }
  }

  return (
    <FormControl component="fieldset" error={!!error}>
      <FormLabel component="legend" id={labelId}>
        What is the scientific name of a cat?
      </FormLabel>
      <RadioGroup
        {...args}
        aria-labelledby={labelId}
        name={id}
        value={answer}
        onChange={handleChange}
      >
        <FormControlLabel
          value="felis-catus"
          control={<Radio />}
          label="Felis catus"
        />
        <FormControlLabel
          value="felix-cactus"
          control={<Radio />}
          label="Felix cactus"
        />
        <FormControlLabel
          value="feliz-castus"
          control={<Radio />}
          label="Feliz Castus"
        />
        <FormHelperText>{helperText}</FormHelperText>
      </RadioGroup>
    </FormControl>
  )
}

export const RadioGroupError: Story = {
  render: (args) => <QuestionTemplate {...args} />,
}
