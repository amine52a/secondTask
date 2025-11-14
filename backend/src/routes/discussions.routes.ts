import { Router, Response } from 'express'
import Discussion, { IOperation } from '../models/Discussion'
import { AuthRequest, authMiddleware } from '../middleware/auth'
import { AppError } from '../middleware/errorHandler'

const router = Router()

// Get all discussions (public)
router.get('/', async (req, res, next) => {
  try {
    const discussions = await Discussion.find().sort({ createdAt: -1 })
    res.json({ discussions })
  } catch (error) {
    next(error)
  }
})

// Get single discussion
router.get('/:id', async (req, res, next) => {
  try {
    const discussion = await Discussion.findById(req.params.id)
    if (!discussion) {
      throw new AppError(404, 'Discussion not found')
    }
    res.json({ discussion })
  } catch (error) {
    next(error)
  }
})

// Create new discussion (requires auth)
router.post('/', authMiddleware, async (req: AuthRequest, res: Response, next) => {
  try {
    const { startingNumber } = req.body

    if (typeof startingNumber !== 'number') {
      throw new AppError(400, 'Starting number must be a number')
    }

    const discussion = await Discussion.create({
      startingNumber,
      userId: req.userId,
      username: req.username,
      operations: []
    })

    res.status(201).json({ discussion })
  } catch (error) {
    next(error)
  }
})

// Add operation to discussion (requires auth)
router.post('/:id/operations', authMiddleware, async (req: AuthRequest, res: Response, next) => {
  try {
    const { operationType, rightOperand, parentOperationId } = req.body

    if (!['add', 'subtract', 'multiply', 'divide'].includes(operationType)) {
      throw new AppError(400, 'Invalid operation type')
    }

    if (typeof rightOperand !== 'number') {
      throw new AppError(400, 'Right operand must be a number')
    }

    const discussion = await Discussion.findById(req.params.id)
    if (!discussion) {
      throw new AppError(404, 'Discussion not found')
    }

    // Calculate the result based on the operation
    let leftOperand = discussion.startingNumber
    
    if (parentOperationId) {
      // Find the parent operation and use its result
      const parentOp = findOperationById(discussion.operations, parentOperationId)
      if (!parentOp) {
        throw new AppError(404, 'Parent operation not found')
      }
      leftOperand = parentOp.result
    }

    const result = calculateOperation(operationType, leftOperand, rightOperand)

    const newOperation: IOperation = {
      type: operationType as 'add' | 'subtract' | 'multiply' | 'divide',
      rightOperand,
      result,
      userId: req.userId as any,
      username: req.username!,
      createdAt: new Date(),
      children: []
    }

    if (parentOperationId) {
      const parentOp = findOperationById(discussion.operations, parentOperationId)
      if (parentOp) {
        parentOp.children.push(newOperation)
      }
    } else {
      discussion.operations.push(newOperation)
    }

    discussion.updatedAt = new Date()
    await discussion.save()

    res.status(201).json({ operation: newOperation })
  } catch (error) {
    next(error)
  }
})

function findOperationById(operations: IOperation[], id: string): IOperation | null {
  for (const op of operations) {
    if (op._id?.toString() === id) return op
    if (op.children.length > 0) {
      const found = findOperationById(op.children, id)
      if (found) return found
    }
  }
  return null
}

function calculateOperation(type: string, left: number, right: number): number {
  switch (type) {
    case 'add':
      return left + right
    case 'subtract':
      return left - right
    case 'multiply':
      return left * right
    case 'divide':
      if (right === 0) throw new AppError(400, 'Division by zero')
      return left / right
    default:
      throw new AppError(400, 'Invalid operation')
  }
}

export default router