import { Card, CardActions, CardContent, Grid, Skeleton } from '@mui/material'

const LOADING_COUNT = 6

export const UsersLoading = () => {
  return (
    <>
      {Array.from({ length: LOADING_COUNT }).map((_, i) => (
        <Grid item key={i} xs={12} sm={6} md={4} xl={3}>
          <Card sx={{ boxShadow: 1, borderRadius: 3 }}>
            <CardContent sx={{ display: 'flex', columnGap: 2 }}>
              <Skeleton variant='rounded' width={100} height={100} />
              <Skeleton variant='text' width={100} height={40} />
            </CardContent>
            <CardActions sx={{ backgroundColor: '#cecfd456', display: 'flex', justifyContent: 'end' }}>
              <Skeleton variant='rounded' width={100} height={30} />
            </CardActions>
          </Card>
        </Grid>
      ))}
    </>
  )
}
