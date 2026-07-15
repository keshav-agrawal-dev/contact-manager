import { useState, useEffect } from 'react'
import { Link } from 'react-router-dom'
import { FaUserPlus } from 'react-icons/fa'
import { toast } from 'react-toastify'

import Navbar from '../components/Navbar'
import SearchBar from '../components/SearchBar'
import ContactCard from '../components/ContactCard'
import API from '../utils/api'

function Dashboard() {
  const [search, setSearch] = useState('')

  const [contacts, setContacts] = useState([])

  useEffect(() => {
    showContacts()
  }, [])

  const showContacts = async () => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API}/dashboard`, {
        method: 'GET',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      if (!res.ok) {
        return toast.error(data.message)
      }

      setContacts(data)
    } catch (err) {
      console.log(err.message)
      toast.error('Something Went Wrong')
    }
  }

  const filteredContacts = contacts.filter((contact) =>
    contact.name.toLowerCase().includes(search.toLowerCase()),
  )

  const handleDelete = async (id) => {
    try {
      const token = localStorage.getItem('token')
      const res = await fetch(`${API}/delete-contact/${id}`, {
        method: 'DELETE',
        headers: {
          Authorization: `Bearer ${token}`,
        },
      })

      const data = await res.json()

      if (!res.ok) {
        return toast.error(data.message)
      }

      toast.success(data.message)
      showContacts()
    } catch (err) {
      console.log(err.message)
      toast.error('Something Went Wrong')
    }
  }

  return (
    <>
      <Navbar />

      <div className="max-w-7xl mx-auto px-5 py-8">
        {/* Header */}

        <div className="flex flex-col lg:flex-row gap-5 justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold">Dashboard</h1>

            <p className="text-gray-500 mt-1">
              Manage all your contacts easily.
            </p>
          </div>

          <div className="flex gap-3 w-full lg:w-auto">
            <SearchBar search={search} setSearch={setSearch} />

            <Link
              to="/add-contact"
              className="bg-blue-600 hover:bg-blue-700 text-white px-5 rounded-lg flex items-center gap-2"
            >
              <FaUserPlus />
              Add
            </Link>
          </div>
        </div>

        {/* Cards */}

        {filteredContacts.length === 0 ? (
          <div className="bg-white rounded-lg shadow p-10 text-center">
            <h2 className="text-2xl font-semibold">No Contacts Found</h2>

            <p className="text-gray-500 mt-2">Please add your first contact.</p>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-6">
            {filteredContacts.map((contact) => (
              <ContactCard
                key={contact._id}
                contact={contact}
                onDelete={handleDelete}
              />
            ))}
          </div>
        )}
      </div>
    </>
  )
}

export default Dashboard
