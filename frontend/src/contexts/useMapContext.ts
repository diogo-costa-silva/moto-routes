import { createContext, useContext } from 'react'
import type { Map as MapboxMap } from 'mapbox-gl'

export interface MapContextValue {
  mapRef: React.RefObject<MapboxMap | null>
  mapReady: boolean
  setMapReady: (ready: boolean) => void
}

export const MapContext = createContext<MapContextValue | null>(null)

export function useMapContext(): MapContextValue {
  const ctx = useContext(MapContext)
  if (!ctx) throw new Error('useMapContext must be used within MapProvider')
  return ctx
}
