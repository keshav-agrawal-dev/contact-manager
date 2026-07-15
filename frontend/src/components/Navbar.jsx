import { NavLink, useNavigate } from 'react-router-dom'
import { FaAddressBook, FaHome, FaUserPlus, FaSignOutAlt } from 'react-icons/fa'
import { toast } from 'react-toastify'

function Navbar() {
  const navigate = useNavigate()

  const handleLogout = () => {
    localStorage.removeItem('token')

    toast.success('Logout Successfully')

    navigate('/login')
  }

  const navLinkStyle = ({ isActive }) =>
    isActive
      ? 'flex items-center gap-2 bg-white text-blue-600 px-4 py-2 rounded-lg font-medium text-[20px] md:text-[16px]'
      : 'flex items-center gap-2 text-white hover:bg-blue-700 px-4 py-2 rounded-lg transition text-[20px] md:text-[16px]'

  return (
    <header className="bg-blue-600 shadow-md">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-6 py-4">
        {/* Logo */}

        <h1 className="font-bold text-white flex items-center gap-2 text-xl md:text-2xl">
          <FaAddressBook />
          Contacts
        </h1>

        {/* Menu */}

        <nav className="flex items-center gap-3">
          <NavLink to="/" className={navLinkStyle}>
            <FaHome />
            <span className="hidden md:block">Dashboard</span>
          </NavLink>

          {/* <NavLink to="/contacts" className={navLinkStyle}>
            <FaUsers />
            Contacts
          </NavLink> */}

          <NavLink to="/add-contact" className={navLinkStyle}>
            <FaUserPlus />

            <span className="hidden md:block">Add Contact</span>
          </NavLink>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-red-500 hover:bg-red-600 px-4 py-2 rounded-lg text-white transition text-[20px] md:text-[16px]"
          >
            <FaSignOutAlt />
            <span className="hidden md:block">Logout</span>
          </button>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
