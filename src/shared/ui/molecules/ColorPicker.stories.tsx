import type { Meta, StoryObj } from '@storybook/react-vite'
import { ColorPicker } from './ColorPicker.tsx'

const meta = {
  component: ColorPicker,
  args: {
    label: 'Pin color',
    value: '#e53935',
    options: [
      { value: '#e53935', name: 'Red' },
      { value: '#1e5bff', name: 'Blue' },
      { value: '#ffd600', name: 'Yellow' },
    ],
    onChange: () => {},
  },
} satisfies Meta<typeof ColorPicker>

export default meta

type Story = StoryObj<typeof meta>

export const Default: Story = {}
