import { useTranslation } from 'react-i18next'
import { useElementSize } from '../hooks/useElementSize.ts'
import { Globe } from './Globe.tsx'
import type { ComponentProps } from 'react'

type Props = Pick<
  ComponentProps<typeof Globe>,
  'pins' | 'onPositionDoubleClick' | 'onPinClick'
>

export function GlobeContainer(props: Props) {
  const { t } = useTranslation()
  const { ref, size } = useElementSize<HTMLDivElement>()

  return (
    <div ref={ref} className="globe" role="img" aria-label={t('globe.label')}>
      {size.width > 0 && (
        <Globe width={size.width} height={size.height} {...props} />
      )}
    </div>
  )
}
