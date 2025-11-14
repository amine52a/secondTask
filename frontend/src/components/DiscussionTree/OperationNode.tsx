import { Operation } from './../../types/index'
import './OperationNode.css'

interface Props {
  operation: Operation
  parentValue: number
  onAddOperation: () => void
  canAdd: boolean
}

export default function OperationNode({
  operation,
  onAddOperation,
  canAdd
}: Props) {
  const getOperationSymbol = (type: string): string => {
    const symbols: Record<string, string> = {
      add: '+',
      subtract: '-',
      multiply: '×',
      divide: '÷'
    }
    return symbols[type] || type
  }

  return (
    <div className="operation-node">
      <div className="operation-content">
        <div className="operation-calc">
          <span className="operator">{getOperationSymbol(operation.type)}</span>
          <span className="operand">{operation.rightOperand}</span>
          <span className="result">=</span>
          <span className="result-value">{operation.result}</span>
        </div>
        <span className="author">{operation.username}</span>
      </div>

      {canAdd && (
        <button className="btn-add-child" onClick={onAddOperation}>
          + Reply
        </button>
      )}

      {operation.children && operation.children.length > 0 && (
        <div className="children">
          {operation.children.map((child) => (
            <OperationNode
              key={child._id}
              operation={child}
              parentValue={operation.result}
              onAddOperation={() => onAddOperation()}
              canAdd={true}
            />
          ))}
        </div>
      )}
    </div>
  )
}