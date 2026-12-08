import { getErrorMessage } from "../utils/getErrorMessage"

export function ErrorState({ error, onRetry }) {
  return (
    <div className="error-state" role="alert">
      <p>{getErrorMessage(error)}</p>
      {onRetry && (
        <button className="btn btn-outline" onClick={() => onRetry()}>
          Try again
        </button>
      )}
    </div>
  )
}