import MessageIcon from '@mui/icons-material/MessageOutlined'
import FavoriteIcon from '@mui/icons-material/Favorite'
import { Alert, AlertTitle } from '@mui/material'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Example/Alert',
  component: Alert,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
  argTypes: {
    severity: {
      options: ['success', 'info', 'warning', 'error'],
      control: {
        type: 'select',
      },
    },
    variant: {
      options: ['filled', 'standard', 'outlined'],
      control: {
        type: 'select',
      },
    },
    color: {
      options: ['success', 'info', 'warning', 'error'],
      control: {
        type: 'select',
      },
    },
  },
} satisfies Meta<typeof Alert>

export default meta

type Story = StoryObj<typeof meta>

export const AlertSeverity: Story = {
  args: {
    children: 'Lorem ipsum dolor acet amet.',
  },
}

export const AlertVariant: Story = {
  args: {
    variant: 'filled',
    children: 'Lorem ipsum dolor acet amet.',
  },
}

export const AlertCustomIcon: Story = {
  args: {
    severity: 'info',
    icon: <MessageIcon />,
    children: 'A message came for you!',
  },
}

export const AlertCustomTitle: Story = {
  args: {
    title: 'Congratulations!',
    severity: 'success',
    icon: <FavoriteIcon />,
    children: 'Your crush also likes you back.',
  },
  render: ({ children, title, ...args }) => {
    return (
      <Alert {...args}>
        <AlertTitle>{title}</AlertTitle>
        {children}
      </Alert>
    )
  },
}
