import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/blog')({
  component: About,
})

function About() {
  return (<div className='flex justify-center'>
    <p className='text-2xl'>Coming Soon...</p>
  </div>)
}