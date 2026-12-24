import { useEffect, useRef } from 'react'
import type { FormEvent } from 'react'

type Props = {
  title: string
  nameLabel: string
  saveLabel: string
  cancelLabel: string
  initialName: string
  onSave: (name: string) => void
  onClose: () => void
}

export function PinNameDialog(props: Props) {
  const dialogRef = useRef<HTMLDialogElement>(null)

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
        <div className="actions">
          <button type="button" onClick={props.onClose}>
            {props.cancelLabel}
          </button>
          <button type="submit">{props.saveLabel}</button>
        </div>
      </form>
    </dialog>
  )
}
