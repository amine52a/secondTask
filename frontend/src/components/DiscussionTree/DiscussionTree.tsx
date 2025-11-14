import { Discussion, Operation } from './../../types/index'
import OperationNode from './OperationNode'
import './DiscussionTree.css'

interface Props {
  discussion: Discussion
  onAddOperation: (parentOpId?: string) => void
  isUserOwner: boolean
}

export default function DiscussionTree({
  discussion,
  onAddOperation,
  isUserOwner
}: Props) {
  return (
    <div className="discussion-tree">
      <div className="root-number">
        <span className="label">Starting Number</span>
        <span className="value">{discussion.startingNumber}</span>
        <span className="author">by {discussion.username}</span>
      </div>

      <div className="operations-container">
        {discussion.operations.length === 0 ? (
          <p className="no-operations">No operations yet</p>
        ) : (
          discussion.operations.map((op) => (
            <OperationNode
              key={op._id}
              operation={op}
              parentValue={discussion.startingNumber}
              onAddOperation={() => onAddOperation(op._id)}
              canAdd={true}
            />
          ))
        )}
      </div>

      {isUserOwner && (
        <button className="btn-add-operation" onClick={() => onAddOperation()}>
          + Add Operation
        </button>
      )}
    </div>
  )
}