import Checkbox from '@mui/material/Checkbox'
import FormGroup from '@mui/material/FormGroup'
import FormControlLabel from '@mui/material/FormControlLabel'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Example/Checkbox',
  component: Checkbox,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Checkbox>

export default meta

type Story = StoryObj<typeof meta>

export const Checked: Story = {
  args: {
    checked: true,
  },
}

export const Unchecked: Story = {
  args: {
    checked: false,
  },
}

export const Partial: Story = {
  args: {
    indeterminate: true,
  },
}

export const WithLabel: Story = {
  render: () => <FormControlLabel label="Label" control={<Checkbox />} />,
}

export const CheckboxGroup: Story = {
  render: () => (
    <FormGroup>
      <FormControlLabel label="Label 1" control={<Checkbox defaultChecked />} />
      <FormControlLabel label="Label 2" control={<Checkbox />} />
      <FormControlLabel label="Label 3" control={<Checkbox />} />
    </FormGroup>
  ),
}
