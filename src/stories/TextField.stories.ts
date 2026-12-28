import TextField from '@mui/material/TextField'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { fn } from 'storybook/test'

const meta = {
  title: 'Example/TextField',
  component: TextField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  args: { onClick: fn() },
} satisfies Meta<typeof TextField>

export default meta
type Story = StoryObj<typeof meta>

export const Filled: Story = {
  args: {
    label: 'Enter name',
    variant: 'filled',
  },
}

export const Outlined: Story = {
  args: {
    label: 'Enter name',
    variant: 'outlined',
  },
}

export const Standard: Story = {
  args: {
    label: 'Enter name',
    variant: 'standard',
  },
}
