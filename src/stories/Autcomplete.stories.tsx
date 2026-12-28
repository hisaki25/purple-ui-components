import Autocomplete, {
  type AutocompleteProps,
} from '@mui/material/Autocomplete'
import TextField from '@mui/material/TextField'
import Typography from '@mui/material/Typography'
import type { Meta, StoryObj } from '@storybook/react-vite'
import { fruits, movies, musics } from '../mocks'
import { useState } from 'react'

const meta = {
  title: 'Example/Autocomplete',
  component: Autocomplete,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof Autocomplete>

export default meta

type Story = StoryObj<typeof meta>

type Music = (typeof musics)[number]
type MusicAutocompleteProps = AutocompleteProps<
  Music,
  false,
  false,
  false,
  'div',
  number
> & {
  getOptionValue: (option: Music) => number
}

export const ComboboxWithObjectValues: Story = {
  args: {
    disablePortal: true,
    options: movies,
    sx: { width: 300 },
    renderInput: (params) => <TextField {...params} label="Movie" />,
  },
}

export const ComboboxWithPlainValues: Story = {
  args: {
    disablePortal: true,
    options: fruits,
    sx: { width: 300 },
    renderInput: (params) => <TextField {...params} label="Fruits" />,
  },
}

const ComboboxTemplate = (props: MusicAutocompleteProps) => {
  const [albumId, setAlbumId] = useState<number>()

  return (
    <div>
      <Autocomplete
        {...props}
        value={albumId}
        onChange={(_event, value) => setAlbumId(value ?? undefined)}
      />
      <Typography>You've selected album ID: {albumId}</Typography>
    </div>
  )
}

export const ComboboxWithComplexObjectValues: Story = {
  args: {
    disablePortal: true,
    options: musics,
    sx: { width: 300 },
    getOptionLabel: (option) => (option as Music).album.name,
    getOptionValue: (option) => (option as Music).album.id,
    renderInput: (params) => <TextField {...params} label="Musics" />,
  },
  render: (args) => <ComboboxTemplate {...(args as MusicAutocompleteProps)} />,
}
