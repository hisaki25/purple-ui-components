import Fab from '@mui/material/Fab'
import AddIcon from '@mui/icons-material/Add'
import ChatBubbleIcon from '@mui/icons-material/ChatBubble'
import type { Meta, StoryObj } from '@storybook/react-vite'

const meta = {
  title: 'Example/FAB',
  component: Fab,
  parameters: {
    layout: 'centered',
  },
  argTypes: {
    size: {
      options: ['small', 'medium', 'large'],
      control: { type: 'select' },
    },
  },
} satisfies Meta<typeof Fab>

export default meta

type Story = StoryObj<typeof meta>

export const FABIcon: Story = {
  args: {
    size: 'large',
    children: <AddIcon />,
  },
}

export const FABIconWithLabel: Story = {
  args: {
    size: 'large',
    variant: 'extended',
    children: (
      <>
        <ChatBubbleIcon sx={{ mr: 1 }} />
        Chat with agent
      </>
    ),
  },
}
