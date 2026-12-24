import type { Meta, StoryObj } from '@storybook/react-vite'
import { languages } from '../../../shared/i18n/languages.ts'
import { LanguageSwitcher } from './LanguageSwitcher.tsx'

const meta = {
  component: LanguageSwitcher,
  args: {
    label: 'Language',
    value: 'en-US',
    options: languages,
    onChange: () => {},
  },
} satisfies Meta<typeof LanguageSwitcher>

export default meta

type Story = StoryObj<typeof meta>

export const English: Story = {}

export const Portuguese: Story = {
  args: { label: 'Idioma', value: 'pt-BR' },
}
