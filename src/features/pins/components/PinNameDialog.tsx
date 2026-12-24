import { useEffect, useRef, useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../../../shared/ui/atoms/Button.tsx'
import { Input } from '../../../shared/ui/atoms/Input.tsx'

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
          <Input name="name" defaultValue={props.initialName} autoFocus />
        </label>
        {confirmingDelete ? (
          <div className="actions">
            <p role="alert">{props.confirmDeleteMessage}</p>
            {/* Focus starts on the safe choice. */}
            <Button
              key="keep"
              autoFocus
              onClick={() => setConfirmingDelete(false)}
            >
              {props.cancelLabel}
            </Button>
            <Button key="confirm" variant="danger" onClick={props.onDelete}>
              {props.deleteLabel}
            </Button>
          </div>
        ) : (
          <div className="actions">
            <Button
              variant="danger"
              className="delete"
              onClick={() => setConfirmingDelete(true)}
            >
              {props.deleteLabel}
            </Button>
            <Button onClick={props.onClose}>{props.cancelLabel}</Button>
            <Button type="submit">{props.saveLabel}</Button>
          </div>
        )}
      </form>
    </dialog>
  )
}
