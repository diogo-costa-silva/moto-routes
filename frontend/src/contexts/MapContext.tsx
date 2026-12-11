import { useRef, useState } from 'react'
import type { Map as MapboxMap } from 'mapbox-gl'
import { MapContext } from './useMapContext'

export function MapProvider({ children }: { children: React.ReactNode }) {
  const mapRef = useRef<MapboxMap | null>(null)
  const [mapReady, setMapReady] = useState(false)

  return (
    <MapContext.Provider value={{ mapRef, mapReady, setMapReady }}>
      {children}
    </MapContext.Provider>
  )
}
