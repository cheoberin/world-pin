import type { StorybookConfig } from '@storybook/react-vite'

const config: StorybookConfig = {
  framework: '@storybook/react-vite',
  stories: ['../src/**/*.stories.tsx'],
  // No usage data or update checks are sent to Storybook's servers.
  core: { disableTelemetry: true, disableWhatsNewNotifications: true },
}

export default config
