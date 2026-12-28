import { TextField, type TextFieldProps } from '@mui/material'
import SearchIcon from '@mui/icons-material/Search'
import debounce from 'lodash/debounce'
import { useMemo } from 'react'

/**
 * debounceMs: number of milliseconds to debounce the onChange event
 * - set to 0 to disable debouncing; or
 * - make component externally controlled by passing value
 *  (you may handle debouncing in the parent component)
 */
export type SearchFieldProps = {
  debounceMs?: number
  value?: string
  onChange?: (value: string) => void
} & Omit<TextFieldProps, 'slotProps' | 'onChange' | 'value'>

const SearchField = ({
  debounceMs = 300,
  value,
  onChange,
  ...textFieldProps
}: SearchFieldProps) => {
  const handleChange = useMemo(() => {
    if (!onChange) return undefined

    if (debounceMs === 0) {
      return (event: React.ChangeEvent<HTMLInputElement>) => {
        onChange(event.target.value)
      }
    }

    return debounce((event: React.ChangeEvent<HTMLInputElement>) => {
      onChange(event.target.value)
    }, debounceMs)
  }, [debounceMs, onChange])

  return (
    <TextField
      onChange={handleChange}
      slotProps={{
        input: {
          value,
          startAdornment: <SearchIcon sx={{ mr: 1 }} />,
        },
      }}
      {...textFieldProps}
    />
  )
}

export default SearchField
