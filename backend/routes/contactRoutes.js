const express = require('express')
const router = express.Router()
const verifyToken = require('../middleware/authMiddleware')

const {
  getContacts,
  addContact,
  deleteContact,
  getSingleContact,
  editContact,
} = require('../controllers/contactController')

// Get Contacts
router.get('/dashboard', verifyToken, getContacts)

// Add Contact
router.post('/add-contact', verifyToken, addContact)

// Delete Contact
router.delete('/delete-contact/:id', verifyToken, deleteContact)

// Get Single Contact
router.get('/edit-contact/:id', verifyToken, getSingleContact)

// Edit Contact
router.put('/edit-contact/:id', verifyToken, editContact)

module.exports = router
