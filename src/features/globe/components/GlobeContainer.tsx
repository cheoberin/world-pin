import { useTranslation } from 'react-i18next'
import { useElementSize } from '../hooks/useElementSize.ts'
import { Globe } from './Globe.tsx'

export function GlobeContainer() {
  const { t } = useTranslation()
  const { ref, size } = useElementSize<HTMLDivElement>()

  return (
    <div ref={ref} className="globe" role="img" aria-label={t('globe.label')}>
      {size.width > 0 && <Globe width={size.width} height={size.height} />}
    </div>
  )
}
