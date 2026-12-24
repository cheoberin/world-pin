import type { Meta, StoryObj } from '@storybook/react-vite'
import { Input } from './Input.tsx'

const meta = {
  component: Input,
  args: { 'aria-label': 'Name' },
} satisfies Meta<typeof Input>

export default meta

type Story = StoryObj<typeof meta>

export const Empty: Story = {}

export const Filled: Story = {
  args: { defaultValue: 'Lisboa' },
}

export const Disabled: Story = {
  args: { defaultValue: 'Lisboa', disabled: true },
}
