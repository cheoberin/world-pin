import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorSwatch } from './ColorSwatch.tsx'

const meta = {
  component: ColorSwatch,
  args: { color: '#e53935', label: 'Red' },
} satisfies Meta<typeof ColorSwatch>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}

export const Selected: Story = {
  args: { 'aria-pressed': true },
}
