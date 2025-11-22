import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/contact')({
  component: RouteComponent,
})

function RouteComponent() {
  return (
    <div className='flex flex-col text-2xl gap-2'>
      <p className='text-4xl'>Connect With Me!</p>
      <a href='mailto:riantonaruto@gmail.com' className=' underline'><span className='hover:bg-blue-700 px-1'>Email</span></a>
      <a href='https://github.com/HusseinHato' className=' underline'><span className='hover:bg-blue-700 px-1'>Github</span></a>
      <a href='https://x.com/rcat_ss71053' className=' underline'><span className='hover:bg-blue-700 px-1'>X</span></a>
    </div>
  )
}
