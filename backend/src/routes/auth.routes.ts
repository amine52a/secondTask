import { Router, Response } from 'express'
import jwt from 'jsonwebtoken'
import User from '../models/User'
import { AuthRequest, authMiddleware } from '../middleware/auth'
import { AppError } from '../middleware/errorHandler'

const router = Router()

interface RegisterPayload {
  username: string
  password: string
  confirmPassword?: string
}

interface LoginPayload {
  username: string
  password: string
}

router.post('/register', async (req, res, next) => {
  try {
    const { username, password, confirmPassword } = req.body as RegisterPayload

    if (!username || !password) {
      throw new AppError(400, 'Username and password required')
    }

    if (password !== confirmPassword) {
      throw new AppError(400, 'Passwords do not match')
    }

    const existingUser = await User.findOne({ username })
    if (existingUser) {
      throw new AppError(400, 'Username already exists')
    }

    const user = await User.create({ username, password })

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    )

    res.status(201).json({
      user: { id: user._id, username: user.username },
      token
    })
  } catch (error) {
    next(error)
  }
})

router.post('/login', async (req, res, next) => {
  try {
    const { username, password } = req.body as LoginPayload

    if (!username || !password) {
      throw new AppError(400, 'Username and password required')
    }

    const user = await User.findOne({ username })
    if (!user) {
      throw new AppError(401, 'Invalid credentials')
    }

    const isPasswordValid = await user.comparePassword(password)
    if (!isPasswordValid) {
      throw new AppError(401, 'Invalid credentials')
    }

    const token = jwt.sign(
      { userId: user._id, username: user.username },
      process.env.JWT_SECRET || 'secret',
      { expiresIn: '7d' }
    )

    res.json({
      user: { id: user._id, username: user.username },
      token
    })
  } catch (error) {
    next(error)
  }
})

router.get('/me', authMiddleware, async (req: AuthRequest, res: Response, next) => {
  try {
    const user = await User.findById(req.userId).select('-password')
    if (!user) {
      throw new AppError(404, 'User not found')
    }
    res.json({ user })
  } catch (error) {
    next(error)
  }
})

export default router