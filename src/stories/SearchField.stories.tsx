import type { Meta, StoryObj } from '@storybook/react-vite'
import SearchField, { type SearchFieldProps } from '../components/SearchField'
import { useMemo, useState } from 'react'
import { Stack, Typography } from '@mui/material'
import { debounce } from 'lodash'

const meta = {
  title: 'Example/SearchField',
  component: SearchField,
  parameters: {
    layout: 'centered',
  },
  tags: ['autodocs'],
} satisfies Meta<typeof SearchField>

export default meta

type Story = StoryObj<typeof meta>

const SearchDefaultDebounceRenderer = (props: SearchFieldProps) => {
  const [search, setSearch] = useState('')

  const handleSearch = (value: string) => {
    setSearch(value)
  }

  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <SearchField {...props} onChange={handleSearch} />
      <Typography>Value: {search}</Typography>
    </Stack>
  )
}

export const DefaultDebounced: Story = {
  name: 'With debounced (300ms)',
  args: {
    label: 'Search name',
    placeholder: 'Type to search...',
  },
  render: (args) => <SearchDefaultDebounceRenderer {...args} />,
}

const SearchControlledNoDebounceRenderer = (props: SearchFieldProps) => {
  const [search, setSearch] = useState('')

  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <SearchField
        {...props}
        value={search}
        onChange={(value) => {
          setSearch(value)
        }}
      />
      <Typography>Value: {search}</Typography>
    </Stack>
  )
}

export const ControlledWithoutDebounce: Story = {
  name: 'Controlled without debounce',
  args: {
    label: 'Search name',
    placeholder: 'Type to search',
    debounceMs: 0,
  },
  render: (args) => <SearchControlledNoDebounceRenderer {...args} />,
}
const SearchControlledDebounceRenderer = (props: SearchFieldProps) => {
  const [search, setSearch] = useState('')
  const [debouncedValue, setDebouncedValue] = useState('')

  const onDebouncedSearch = useMemo(
    () =>
      debounce((value: string) => {
        setDebouncedValue(value)
      }, 300),
    [],
  )

  const onChange = (value: string) => {
    setSearch(value)
    onDebouncedSearch(value)
  }

  return (
    <Stack spacing={2} sx={{ width: 300 }}>
      <SearchField {...props} value={search} onChange={onChange} />
      <Typography>Value: {debouncedValue}</Typography>
    </Stack>
  )
}

export const ControlledWithDebounce: Story = {
  name: 'Controlled with debounce',
  args: {
    label: 'Search name',
    placeholder: 'Type to search',
    debounceMs: 0,
  },
  render: (args) => <SearchControlledDebounceRenderer {...args} />,
}
