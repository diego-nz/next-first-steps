import { ActiveLink } from "../active-link/ActiveLink";

const navItems = [
  { path: '/about', text: 'about'},
  { path: '/pricing', text: 'pricing'},
  { path: '/contact', text: 'contact'},
]

export const Navbar = () => {
  return (
    <div className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded'>
      <ActiveLink path={'/'} text="Home" />
      <div className="flex flex-1"></div>
      
      {
        navItems.map((navItem) => (
          <ActiveLink key={ navItem.path } path={navItem.path} text={navItem.text} />
        ))
      }
    </div>
  )
}
