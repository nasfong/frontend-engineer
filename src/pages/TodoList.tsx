import {
  Box,
  Button,
  Checkbox,
  Divider,
  List,
  ListItem,
  ListItemText,
  TextField,
  Typography,
} from '@mui/material'
import { TodoType } from '../features/todo-list/todo.type'
import { useUpdateTodo } from '../features/todo-list/hooks/useUpdateTodo'
import { useFetch2 } from '../hooks/useFetch2'

const TODO_API = 'todo'

const TodoList = () => {
  const { data, handleDelete } = useFetch2<TodoType[]>(TODO_API)
  const { handleEdit, handleSubmit, value, handleChange } = useUpdateTodo(TODO_API)

  return (
    <Box maxWidth={600} mx='auto'>
      <Typography variant='h5' gutterBottom>
        Todo List
      </Typography>

      <Box
        component='form'
        onSubmit={handleSubmit}
        display='flex'
        gap={1}
        mb={2}
        alignItems='center'
      >
        <TextField
          size='small'
          name='name'
          placeholder='Task name'
          value={value.name}
          onChange={handleChange}
          fullWidth
        />
        <Checkbox
          name='isCompleted'
          checked={value.isCompleted}
          onChange={handleChange}
          title='Completed'
        />
        <Button type='submit' variant='contained' sx={{ whiteSpace: 'nowrap' }}>
          {value._id ? 'Update' : 'Add'}
        </Button>
      </Box>

      <List disablePadding>
        {data?.map(todo => (
          <Box key={todo._id}>
            <ListItem
              secondaryAction={
                <Box display='flex' gap={1}>
                  <Button size='small' variant='outlined' onClick={() => handleEdit(todo)}>
                    Edit
                  </Button>
                  <Button
                    size='small'
                    variant='outlined'
                    color='error'
                    onClick={() => handleDelete(todo._id)}
                  >
                    Delete
                  </Button>
                </Box>
              }
            >
              <ListItemText
                primary={todo.name}
                secondary={todo._id}
                sx={{ textDecoration: todo.isCompleted ? 'line-through' : 'none' }}
              />
            </ListItem>
            <Divider />
          </Box>
        ))}
      </List>
    </Box>
  )
}

export default TodoList
