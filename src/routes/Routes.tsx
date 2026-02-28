import { lazy } from 'react'
import { Navigate, RouteObject, useRoutes } from 'react-router-dom'
import Notfound from '../components/Notfound'
import MainLayout from '../layout/MainLayout'

const Users = lazy(() => import('../pages/Users'))
const Profile = lazy(() => import('../pages/Profile'))
const TodoList = lazy(() => import('../pages/TodoList'))

const mainRoutes: RouteObject = {
  path: '/',
  element: <MainLayout />,
  children: [
    {
      index: true,
      element: <Users />,
    },
    {
      path: ':id',
      element: <Profile />,
    },
    {
      path: 'todo',
      element: <TodoList />,
    },
    {
      path: 'notfound/404',
      element: <Notfound />,
    },
    {
      path: '*',
      element: <Navigate to='/notfound/404' replace />,
    },
  ],
}

export default function AppRoutes() {
  return useRoutes([mainRoutes])
}
