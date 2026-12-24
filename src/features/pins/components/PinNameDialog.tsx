import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'

type Props = {
  title: string
  nameLabel: string
  saveLabel: string
  cancelLabel: string
  deleteLabel: string
  confirmDeleteMessage: string
  initialName: string
  onSave: (name: string) => void
  onDelete: () => void
  onClose: () => void
}

export function PinNameDialog(props: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  // Only showModal() blocks the page behind the dialog and closes it on Escape.
  useEffect(() => {
    dialogRef.current?.showModal()
  }, [])

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = new FormData(event.currentTarget).get('name') as string
    props.onSave(name.trim())
  }

  return (
    <dialog ref={dialogRef} className="pin-dialog" onClose={props.onClose}>
      <form onSubmit={handleSubmit}>
        <h2>{props.title}</h2>
        <label>
          {props.nameLabel}
          <input name="name" defaultValue={props.initialName} autoFocus />
        </label>
        {confirmingDelete ? (
          <div className="actions">
            <p role="alert">{props.confirmDeleteMessage}</p>
            {/* Focus starts on the safe choice. */}
            <button
              key="keep"
              type="button"
              autoFocus
              onClick={() => setConfirmingDelete(false)}
            >
              {props.cancelLabel}
            </button>
            <button
              key="confirm"
              type="button"
              className="danger"
              onClick={props.onDelete}
            >
              {props.deleteLabel}
            </button>
          </div>
        ) : (
          <div className="actions">
            <button
              type="button"
              className="danger delete"
              onClick={() => setConfirmingDelete(true)}
            >
              {props.deleteLabel}
            </button>
            <button type="button" onClick={props.onClose}>
              {props.cancelLabel}
            </button>
            <button type="submit">{props.saveLabel}</button>
          </div>
        )}
      </form>
    </dialog>
  )
}
