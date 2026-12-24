import { useState } from 'react'
import type { FormEvent } from 'react'
import { Button } from '../../../shared/ui/atoms/Button.tsx'
import { Input } from '../../../shared/ui/atoms/Input.tsx'
import { ConfirmDialog } from '../../../shared/ui/organisms/ConfirmDialog.tsx'
import { Modal, ModalActions } from '../../../shared/ui/organisms/Modal.tsx'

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
  const [confirmingDelete, setConfirmingDelete] = useState(false)

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = new FormData(event.currentTarget).get('name') as string
    props.onSave(name.trim())
  }

  return (
    <>
      <Modal title={props.title} onClose={props.onClose} className="pin-dialog">
        <form onSubmit={handleSubmit}>
          <label>
            {props.nameLabel}
            <Input name="name" defaultValue={props.initialName} />
          </label>
          <ModalActions>
            <Button
              variant="danger"
              className="delete"
              onClick={() => setConfirmingDelete(true)}
            >
              {props.deleteLabel}
            </Button>
            <Button onClick={props.onClose}>{props.cancelLabel}</Button>
            <Button type="submit">{props.saveLabel}</Button>
          </ModalActions>
        </form>
      </Modal>

      {/* Opens on top, so a name being typed is kept if deletion is cancelled.
          It sits outside the first modal so closing it leaves that one open. */}
      {confirmingDelete && (
        <ConfirmDialog
          message={props.confirmDeleteMessage}
          confirmLabel={props.deleteLabel}
          cancelLabel={props.cancelLabel}
          onConfirm={props.onDelete}
          onCancel={() => setConfirmingDelete(false)}
        />
      )}
    </>
  )
}
