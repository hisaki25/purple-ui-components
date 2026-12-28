import Switch, { type SwitchProps } from '@mui/material/Switch'
import FormControlLabel from '@mui/material/FormControlLabel'
import type { Meta, StoryObj } from '@storybook/react-vite'

import { useState } from 'react'

const meta = {
  title: 'Example/Switch',
  component: Switch,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Switch>

export default meta
type Story = StoryObj<typeof meta>

export const Default: Story = {
  args: {
    disabled: false,
    defaultChecked: false,
  },
}

export const Checked: Story = {
  args: {
    disabled: false,
    defaultChecked: true,
  },
}

export const Disabled: Story = {
  args: {
    defaultChecked: false,
    disabled: true,
  },
}

const Template = (props: SwitchProps) => {
  const [value, setValue] = useState(false)
  return (
    <FormControlLabel
      control={
        <Switch
          {...props}
          value={value}
          onChange={(_event, newValue) => setValue(newValue)}
        />
      }
      label={`Turn me ${value ? 'off' : 'on'}`}
    />
  )
}

export const Labelled: Story = {
  args: {
    disabled: false,
  },
  render: (args) => <Template {...args} />,
}
