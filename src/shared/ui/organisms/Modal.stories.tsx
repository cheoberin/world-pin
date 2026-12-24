import type { Meta, StoryObj } from '@storybook/react-vite'
import { Button } from '../atoms/Button.tsx'
import { Modal, ModalActions } from './Modal.tsx'

const meta = {
  component: Modal,
  args: {
    title: 'Name this pin',
    onClose: () => {},
    children: (
      <ModalActions>
        <Button>Cancel</Button>
        <Button>Save</Button>
      </ModalActions>
    ),
  },
} satisfies Meta<typeof Modal>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const LongContent: Story = {
  args: {
    title: 'A much longer title that has to wrap onto a second line',
    children: <p>{'Content that fills the modal. '.repeat(20)}</p>,
  },
}
