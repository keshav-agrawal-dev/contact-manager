import { Link } from 'react-router-dom'
import { FaExclamationTriangle, FaHome } from 'react-icons/fa'

function NotFound() {
  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center px-5">
      <div className="bg-white shadow-xl rounded-xl p-10 text-center max-w-md w-full">
        <FaExclamationTriangle className="text-7xl text-yellow-500 mx-auto mb-5" />

        <h1 className="text-6xl font-bold text-gray-800">404</h1>

        <h2 className="text-2xl font-semibold mt-3">Page Not Found</h2>

        <p className="text-gray-500 mt-3">
          Sorry, the page you are looking for doesn't exist.
        </p>

        <Link
          to="/"
          className="mt-8 inline-flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg transition"
        >
          <FaHome />
          Go To Dashboard
        </Link>
      </div>
    </div>
  )
}

export default NotFound
