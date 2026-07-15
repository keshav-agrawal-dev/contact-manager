import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaUser, FaEnvelope, FaPhone, FaLock } from 'react-icons/fa'
import { toast } from 'react-toastify'
import API from '../utils/api'

function Signup() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  })

  const handleChange = (e) => {
    const { name, value } = e.target

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }))
  }

  const handleSubmit = async (e) => {
    e.preventDefault()

    const { name, email, phone, password, confirmPassword } = formData

    if (!name || !email || !phone || !password || !confirmPassword) {
      return toast.error('Please Fill All Fields')
    }

    if (password !== confirmPassword) {
      return toast.error('Passwords Do Not Match')
    }

    try {
      const res = await fetch(`${API}/signup`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ name, email, phone, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        return toast.error(data.message)
      }
      toast.success(data.message)
      navigate('/login')
    } catch (err) {
      console.log(err.message)
      toast.error('Something Went Wrong')
    }
  }

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-5">
      <div className="w-full max-w-md bg-white rounded-xl shadow-lg p-8">
        <h1 className="text-3xl font-bold text-center text-blue-600">
          Contact Manager
        </h1>

        <p className="text-center text-gray-500 mt-2">Create Your Account 🚀</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
          <div>
            <label className="block mb-2 font-medium">Full Name</label>

            <div className="flex items-center border rounded-lg px-3">
              <FaUser className="text-gray-500" />

              <input
                type="text"
                name="name"
                placeholder="Enter Full Name"
                value={formData.name}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Email</label>

            <div className="flex items-center border rounded-lg px-3">
              <FaEnvelope className="text-gray-500" />

              <input
                type="email"
                name="email"
                placeholder="Enter Email"
                value={formData.email}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Phone Number</label>

            <div className="flex items-center border rounded-lg px-3">
              <FaPhone className="text-gray-500" />

              <input
                type="text"
                name="phone"
                placeholder="Enter Phone Number"
                value={formData.phone}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Password</label>

            <div className="flex items-center border rounded-lg px-3">
              <FaLock className="text-gray-500" />

              <input
                type="password"
                name="password"
                placeholder="Enter Password"
                value={formData.password}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <div>
            <label className="block mb-2 font-medium">Confirm Password</label>

            <div className="flex items-center border rounded-lg px-3">
              <FaLock className="text-gray-500" />

              <input
                type="password"
                name="confirmPassword"
                placeholder="Confirm Password"
                value={formData.confirmPassword}
                onChange={handleChange}
                className="w-full p-3 outline-none"
              />
            </div>
          </div>

          <button className="w-full bg-green-600 hover:bg-green-700 text-white py-3 rounded-lg transition">
            Create Account
          </button>
        </form>

        <p className="text-center mt-6">
          Already have an account?
          <Link to="/" className="text-blue-600 font-semibold ml-2">
            Login
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Signup
