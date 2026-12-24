import { useTranslation } from 'react-i18next'
import { usePinsStore } from '../store.ts'
import { PinNameDialog } from './PinNameDialog.tsx'

export function PinNameDialogContainer() {
  const { t } = useTranslation()
  const pin = usePinsStore(({ pins, editingPinId }) =>
    pins.find(({ id }) => id === editingPinId),
  )
  const renamePin = usePinsStore((state) => state.renamePin)
  const removePin = usePinsStore((state) => state.removePin)
  const stopEditing = usePinsStore((state) => state.stopEditing)

  if (!pin) return null

  return (
    <PinNameDialog
      title={t('pins.dialog.title')}
      nameLabel={t('pins.dialog.nameLabel')}
      saveLabel={t('pins.dialog.save')}
      cancelLabel={t('pins.dialog.cancel')}
      deleteLabel={t('pins.dialog.delete')}
      confirmDeleteMessage={t('pins.dialog.confirmDelete')}
      initialName={pin.name}
      onSave={(name) => {
        renamePin(pin.id, name)
        stopEditing()
      }}
      onDelete={() => {
        removePin(pin.id)
        stopEditing()
      }}
      onClose={stopEditing}
    />
  )
}
