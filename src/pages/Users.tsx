import { useCallback } from 'react'
import { Box, Grid, Typography } from '@mui/material'
import { Error } from '../components/Error'
import { SearchField } from '../components/SearchField'
import {
  UsersLoading as Loading,
  UsersItem as Item,
  UsersType,
  useSearch,
} from '../features/users'
import { useFetch } from '../hooks/useFetch'

const USERS_API = '/users'

function Users() {
  const { data, loading, error } = useFetch<UsersType[]>(USERS_API)
  const [results, setSearch] = useSearch(data)

  const handleSearch = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => setSearch(e.target.value),
    [setSearch],
  )

  if (error) return <Error msg={error.message} />

  const isEmpty = !loading && results.length === 0

  return (
    <Box display='flex' flexDirection='column' alignItems='flex-start'>
      <SearchField onChange={handleSearch} />
      <Grid container spacing={{ xs: 1, md: 3 }}>
        {results.map(user => (
          <Item key={user.id} user={user} />
        ))}
        {loading && <Loading />}
      </Grid>
      {isEmpty && (
        <Typography color='text.secondary' sx={{ mt: 4, mx: 'auto' }}>
          No users found.
        </Typography>
      )}
    </Box>
  )
}

export default Users
