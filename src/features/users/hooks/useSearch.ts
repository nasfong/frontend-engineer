import { useMemo, useState } from 'react'
import { UsersType } from '../components/users.type'

export function useSearch(data?: UsersType[]) {
  const [search, setSearch] = useState<string>('')

  const handleFilter = useMemo(
    () => data?.filter(user => user.login.toLowerCase().includes(search.toLowerCase())) ?? []
    , [data, search])

  return [handleFilter, setSearch] as const
}