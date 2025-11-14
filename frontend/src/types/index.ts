export interface User {
  id: string
  username: string
}

export interface Operation {
  _id: string
  type: 'add' | 'subtract' | 'multiply' | 'divide'
  rightOperand: number
  result: number
  userId: string
  username: string
  createdAt: string
  children: Operation[]
}

export interface Discussion {
  _id: string
  startingNumber: number
  userId: string
  username: string
  operations: Operation[]
  createdAt: string
  updatedAt: string
}

export interface AuthContextType {
  user: User | null
  token: string | null
  isAuthenticated: boolean
  loading: boolean
  login: (username: string, password: string) => Promise<void>
  register: (username: string, password: string, confirmPassword: string) => Promise<void>
  logout: () => void
}