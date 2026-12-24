import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { useBorders } from '../hooks/useBorders.ts'
import { useElementSize } from '../hooks/useElementSize.ts'
import { Globe } from './Globe.tsx'
import type { ComponentProps } from 'react'

type Props = Pick<
  ComponentProps<typeof Globe>,
  'pins' | 'onPositionDoubleClick' | 'onPinClick'
>

// The camera height, in globe radii, below which states are drawn.
const statesAltitude = 1.5

export function GlobeContainer(props: Props) {
  const { t } = useTranslation()
  const { ref, size } = useElementSize<HTMLDivElement>()
  const [showStates, setShowStates] = useState(false)
  const borders = useBorders(showStates)

  return (
    <div ref={ref} className="globe" role="img" aria-label={t('globe.label')}>
      {size.width > 0 && (
        <Globe
          width={size.width}
          height={size.height}
          borders={borders}
          onAltitudeChange={(altitude) =>
            setShowStates(altitude < statesAltitude)
          }
          {...props}
        />
      )}
    </div>
  )
}
