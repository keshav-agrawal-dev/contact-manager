const Contact = require('../models/Contact')

const getContacts = async (req, res) => {
  try {
    const userId = req.user.id

    const contacts = await Contact.find({
      user: userId,
    })

    res.json(contacts)
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

const addContact = async (req, res) => {
  try {
    const { name, phone, email, address } = req.body

    if (!name || !phone || !email || !address) {
      return res.status(400).json({ message: 'All Fields Are Required' })
    }

    await Contact.create({
      name,
      phone,
      email,
      address,
      user: req.user.id,
    })

    res.status(201).json({ message: 'Contact Saved Successfully' })
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

const deleteContact = async (req, res) => {
  try {
    const id = req.params.id

    const contact = await Contact.findByIdAndDelete({
      _id: id,
      user: req.user.id,
    })

    if (!contact) {
      return res.status(404).json({ message: 'Contact Not Found' })
    }

    res.status(200).json({ message: 'Contact Deleted Successfully' })
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

const getSingleContact = async (req, res) => {
  try {
    const contactId = req.params.id

    const contact = await Contact.findById({
      _id: contactId,
      user: req.user.id,
    })
    if (!contact) {
      return res.status(404).json({ message: 'Contact Not Found' })
    }
    res.status(200).json(contact)
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

const editContact = async (req, res) => {
  try {
    const contactId = req.params.id
    const { name, phone, email, address } = req.body

    if (!name || !phone || !email || !address) {
      return res.status(500).json({ message: 'All Fields Are Required' })
    }

    const contact = await Contact.findById({
      _id: contactId,
      user: req.user.id,
    })
    if (!contact) {
      return res.status(404).json({ message: 'Contact Not Found' })
    }

    contact.name = name
    contact.phone = phone
    contact.email = email
    contact.address = address

    await contact.save()

    res.status(200).json({ message: 'Contact Updated Successfully' })
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

module.exports = {
  getContacts,
  addContact,
  deleteContact,
  getSingleContact,
  editContact,
}
