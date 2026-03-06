import bcrypt from "bcrypt"
import hashModel from "../modles/hashModle.js"

export const add = async (req, res) => {
  try {
    const { name, email, password } = req.body

    if (!name || !email || !password) {
      return res.status(400).json({ msg: "All fields are required" })
    }

    const existingUser = await hashModel.findOne({ email })
    if (existingUser) {
      return res.status(400).json({ msg: "Email already exists" })
    }

    const hashedPassword = await bcrypt.hash(password, 10)

    const newUser = new hashModel({
      name,
      email,
      password: hashedPassword
    })

    await newUser.save()
    res.status(201).json({ msg: "User registered successfully" })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Server error" })
  }
}

export const getData = async (req, res) => {
  try {
    const users = await hashModel.find()
    res.status(200).json({ msg: "Data fetched successfully", info: users })
  } catch (error) {
    console.log(error)
    res.status(500).json({ msg: "Server error" })
  }
}