import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { FaEnvelope, FaLock } from 'react-icons/fa'
import { toast } from 'react-toastify'
import API from '../utils/api'

function Login() {
  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    email: '',
    password: '',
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

    const { email, password } = formData

    if (!email || !password) {
      return toast.error('Please fill all fields')
    }

    try {
      const res = await fetch(`${API}/login`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ email, password }),
      })

      const data = await res.json()

      if (!res.ok) {
        return toast.error(data.message)
      }

      localStorage.setItem('token', data.token)

      toast.success(data.message)
      toast.success(`Welcome ${data.user.name}`)
      navigate('/')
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

        <p className="text-center text-gray-500 mt-2">Welcome Back 👋</p>

        <form onSubmit={handleSubmit} className="mt-8 space-y-5">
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

          <button className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg transition">
            Login
          </button>
        </form>

        <p className="text-center mt-6">
          Don't have an account?
          <Link to="/signup" className="text-blue-600 font-semibold ml-2">
            Signup
          </Link>
        </p>
      </div>
    </div>
  )
}

export default Login
