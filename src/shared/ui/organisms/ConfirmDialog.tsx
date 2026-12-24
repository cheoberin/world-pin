import { Button } from '../atoms/Button.tsx'
import { Modal, ModalActions } from './Modal.tsx'

type Props = {
  message: string
  confirmLabel: string
  cancelLabel: string
  onConfirm: () => void
  onCancel: () => void
}

export function ConfirmDialog(props: Props) {
  return (
    <Modal title={props.message} onClose={props.onCancel}>
      <ModalActions>
        {/* First, so the dialog opens with focus on the safe choice. */}
        <Button onClick={props.onCancel}>{props.cancelLabel}</Button>
        <Button variant="danger" onClick={props.onConfirm}>
          {props.confirmLabel}
        </Button>
      </ModalActions>
    </Modal>
  )
}
