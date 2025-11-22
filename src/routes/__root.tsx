import { createRootRoute, Link, Outlet } from '@tanstack/react-router'
import { TanStackRouterDevtools } from '@tanstack/react-router-devtools'

export const Route = createRootRoute({
  component: () => (
    <>
      <div className="max-w-6xl mx-auto text-white">
        <nav className='p-4 flex gap-4 font-archivo border-b border-gray-200 text-4xl justify-between items-center'>
          <div className='flex gap-6'>
            <Link to="/" className="[&.active]:font-bold [&.active]:underline">
              Home
            </Link>{' '}
            <Link to="/blog" className="[&.active]:font-bold [&.active]:underline">
              Blog
            </Link>
            <Link to="/contact" className="[&.active]:font-bold [&.active]:underline">
              Contact
            </Link>
            <Link to="/projects" className="[&.active]:font-bold [&.active]:underline">
              Projects
            </Link>
          </div>
          {/* <div>
            <img src="./Lizard.png" width={100} height={100} alt="Lizard" loading='lazy' />
          </div> */}
        </nav>
        <div className='p-4 font-alata'>
          <Outlet />
        </div>
      </div>
      <TanStackRouterDevtools />
    </>
  ),
})