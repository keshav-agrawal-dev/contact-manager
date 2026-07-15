const bcrypt = require('bcryptjs')
const jwt = require('jsonwebtoken')
const User = require('../models/User')

const signup = async (req, res) => {
  try {
    const { name, email, phone, password } = req.body

    if (!name || !email || !phone || !password) {
      return res.status(400).json({ message: 'All Fields Are Required' })
    }

    const exist = await User.findOne({ email })
    if (exist) {
      return res.status(400).json({ message: 'User Already Exists' })
    }

    const hashed = await bcrypt.hash(password, 10)

    await User.create({
      name,
      email,
      phone,
      password: hashed,
    })

    res.status(201).json({ message: 'Signup Successful' })
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error' })
  }
}

const login = async (req, res) => {
  try {
    const { email, password } = req.body

    const user = await User.findOne({ email })
    if (!user) {
      return res.status(404).json({ message: 'User Not Found' })
    }

    const match = await bcrypt.compare(password, user.password)
    if (!match) {
      return res.status(400).json({ message: 'Invalid Email Or Password' })
    }

    const token = jwt.sign({ id: user._id }, process.env.JWT_SECRET, {
      expiresIn: '1d',
    })

    res.json({
      token,
      message: 'User Login Successfully',
      user: {
        id: user._id,
        name: user.name,
        email: user.email,
      },
    })
  } catch (err) {
    console.log(err.message)
    return res.status(500).json({ message: 'Server Error Problem' })
  }
}

module.exports = {
  signup,
  login,
}
