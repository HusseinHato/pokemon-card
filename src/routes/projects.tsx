import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/projects')({
  component: RouteComponent,
})

function RouteComponent() {
  return (<div className='flex justify-center'>
    <p className='text-2xl'>Coming Soon...</p>
  </div>)
}
