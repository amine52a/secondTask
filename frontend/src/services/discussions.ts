import api from './api'
import { Discussion, Operation } from '../types'

export const discussionService = {
  async getAllDiscussions(): Promise<{ discussions: Discussion[] }> {
    const response = await api.get<{ discussions: Discussion[] }>('/discussions')
    return response.data
  },

  async getDiscussion(id: string): Promise<{ discussion: Discussion }> {
    const response = await api.get<{ discussion: Discussion }>(`/discussions/${id}`)
    return response.data
  },

  async createDiscussion(startingNumber: number): Promise<{ discussion: Discussion }> {
    const response = await api.post<{ discussion: Discussion }>('/discussions', {
      startingNumber
    })
    return response.data
  },

  async addOperation(
    discussionId: string,
    operationType: string,
    rightOperand: number,
    parentOperationId?: string
  ): Promise<{ operation: Operation }> {
    const response = await api.post<{ operation: Operation }>(
      `/discussions/${discussionId}/operations`,
      {
        operationType,
        rightOperand,
        parentOperationId
      }
    )
    return response.data
  }
}