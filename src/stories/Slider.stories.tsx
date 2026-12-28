import Box from '@mui/material/Box'
import Slider from '@mui/material/Slider'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Example/Slider',
  component: (args) => (
    <Box sx={{ width: 200 }}>
      <Slider {...args} />
    </Box>
  ),
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Slider>

export default meta
type Story = StoryObj<typeof meta>

export const Continuous: Story = {
  args: {
    defaultValue: 30,
    min: 0,
    max: 100,
  },
}

export const Discrete: Story = {
  args: {
    defaultValue: 30,
    min: 0,
    max: 100,
    step: 10,
    marks: true,
  },
}

export const Disabled: Story = {
  args: {
    defaultValue: 30,
    disabled: true,
  },
}
