import axios from 'axios'
import { useCallback, useState } from 'react'
import { TodoType } from '../todo.type'

type FormState = TodoType

const defaultForm: FormState = {
  _id: '',
  name: '',
  isCompleted: false,
}

export const useUpdateTodo = (url: string) => {
  const [formInput, setFormInput] = useState<FormState>(defaultForm)

  const handleChange = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value, type, checked } = e.target
    setFormInput(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value,
    }))
  }, [])

  const handleEdit = useCallback((value: FormState) => {
    setFormInput(value)
  }, [])

  const handleSubmit = useCallback(async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    if (!formInput._id) return
    try {
      await axios.put(`/${url}/${formInput._id}`, formInput)
      setFormInput(defaultForm)
    } catch (error) {
      console.error('[useUpdateTodo] submit error:', error)
    }
  }, [url, formInput])

  return { handleEdit, handleSubmit, value: formInput, handleChange }
}
