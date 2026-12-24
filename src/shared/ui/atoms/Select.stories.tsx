import type { Meta, StoryObj } from '@storybook/react-vite'
import { Select } from './Select.tsx'

const meta = {
  component: Select,
  args: {
    'aria-label': 'Language',
    children: (
      <>
        <option>English (US)</option>
        <option>Português (Brasil)</option>
      </>
    ),
  },
} satisfies Meta<typeof Select>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Disabled: Story = {
  args: { disabled: true },
}
