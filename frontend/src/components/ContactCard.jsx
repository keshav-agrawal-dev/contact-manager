import { Link } from 'react-router-dom'
import {
  FaUserCircle,
  FaPhoneAlt,
  FaEnvelope,
  FaMapMarkerAlt,
  FaEdit,
  FaTrash,
} from 'react-icons/fa'

function ContactCard({ contact, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md p-5 hover:shadow-xl transition duration-300">
      {/* Profile */}

      <div className="flex items-center gap-4">
        <FaUserCircle className="text-6xl text-blue-600" />

        <div>
          <h2 className="text-xl font-bold text-gray-800">{contact.name}</h2>

          <p className="text-gray-500">Personal Contact</p>
        </div>
      </div>

      {/* Contact Details */}

      <div className="mt-6 space-y-3">
        <div className="flex items-center gap-3 text-gray-700">
          <FaPhoneAlt className="text-green-600" />

          <span>{contact.phone}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-700">
          <FaEnvelope className="text-blue-600" />

          <span>{contact.email}</span>
        </div>

        <div className="flex items-center gap-3 text-gray-700">
          <FaMapMarkerAlt className="text-red-500" />

          <span>{contact.address}</span>
        </div>
      </div>

      {/* Buttons */}

      <div className="flex gap-3 mt-6">
        <Link
          to={`/edit-contact/${contact._id}`}
          className="flex-1 bg-yellow-500 hover:bg-yellow-600 text-white py-2 rounded-lg flex justify-center items-center gap-2 transition"
        >
          <FaEdit />
          Edit
        </Link>

        <button
          onClick={() => onDelete(contact._id)}
          className="flex-1 bg-red-600 hover:bg-red-700 text-white py-2 rounded-lg flex justify-center items-center gap-2 transition"
        >
          <FaTrash />
          Delete
        </button>
      </div>
    </div>
  )
}

export default ContactCard
