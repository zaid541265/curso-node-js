import DBLocal from 'db-local'
import crypto from 'node:crypto'

const { Schema } = new DBLocal({ path: './db' })

const User = Schema('User', {
  _id: { type: String, required: true },
  username: { type: String, required: true },
  password: { type: String, required: true }
})

export class UserRepository {
  static create ({ username, password }) {
    Validation.username(username)
    Validation.password(password)

    const userFound = User.findOne({ username })
    if (userFound) throw new Error('username already exists')

    const user = User.create({
      _id: crypto.randomUUID(),
      username,
      password
    })

    const { password: _, ...publicUser } = user
    return publicUser
  }

  static async login ({ username, password }) {
    Validation.username(username)
    Validation.password(password)

    const user = User.findOne({ username })
    if (!user) throw new Error('user not found')

    const isValid = user.password === password
    if (!isValid) throw new Error('invalid password')

    const { password: _, ...publicUser } = user
    return publicUser
  }
}

class Validation {
  static username = (username) => {
    if (typeof username !== 'string') throw new Error('username must be a string')
    if (username.length < 3) throw new Error('username must be longer than 3 characters')
  }

  static password = (password) => {
    if (typeof password !== 'string') throw new Error('password must be a string')
    if (password.length < 6) throw new Error('password must be longer than 6 characters')
  }
}