import Link from "next/link";

const navItems = [
  { path: '/about', text: 'about'},
  { path: '/pricing', text: 'pricing'},
  { path: '/contact', text: 'contact'},
]

export const Navbar = () => {
  return (
    <div className='flex bg-blue-800 bg-opacity-30 p-2 m-2 rounded'>
      <span>Home</span>
      <div className="flex flex-1"></div>
      
      {
        navItems.map((navItem) => (
          <Link key={ navItem.path } className='mr-2' href={navItem.path}>{navItem.text}</Link>
        ))
      }
    </div>
  )
}
