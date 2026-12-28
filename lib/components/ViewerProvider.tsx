import { useState, useEffect, useMemo } from 'react'

import { Settings, SettingsPartial, ViewerProviderProps } from './types'
import { defaultSettings, defaultCrop } from './ViewerDefaults'
import { ViewerContext } from './ViewerContext'

// Returns a new object, ignoring overrides that are explicitly undefined
const withDefaults = <T extends object>(defaults: T, overrides?: Partial<T>): T => {
  const result = { ...defaults }
  for (const key in overrides) {
    const value = overrides[key]
    if (value !== undefined) result[key] = value as T[typeof key]
  }
  return result
}

const mergeSettings = (settings: SettingsPartial): Settings => ({
  pan: withDefaults(defaultSettings.pan, settings.pan),
  zoom: withDefaults(defaultSettings.zoom, settings.zoom),
  resetView: withDefaults(defaultSettings.resetView, settings.resetView),
  centerView: withDefaults(defaultSettings.centerView, settings.centerView),
  minimap: withDefaults(defaultSettings.minimap, settings.minimap),
  spring: withDefaults(defaultSettings.spring, settings.spring),
  guides: withDefaults(defaultSettings.guides, settings.guides),
  fillHeight: settings.fillHeight ?? defaultSettings.fillHeight,
})

const ViewerProvider = ({
  children,
  settings = {}
}: ViewerProviderProps) => {
  const viewerSettings = useMemo(() => {
    // console.log('Merging settings', settings)
    return mergeSettings(settings)
  }, [settings])

  const [crop, setCrop] = useState(defaultCrop)

  const [zoomOut, setZoomOut] = useState<() => void>(() => { })
  const [zoomIn, setZoomIn] = useState<() => void>(() => { })
  const [resetView, setResetView] = useState<() => void>(() => { })
  const [centerView, setCenterView] = useState<() => void>(() => { })
  const [toggleMinimap, setToggleMinimap] = useState<() => void>(() => { })

  // Update the crop state based on the settings' default zoom value
  useEffect(() => {
    // console.log('Updating crop state based on zoom default')
    setCrop({ pan: defaultCrop.pan, zoom: viewerSettings.zoom.default })
  }, [viewerSettings.zoom.default])

  return (
    <ViewerContext.Provider value={{
      crop, setCrop,
      settings: viewerSettings,
      zoomOut, setZoomOut, zoomIn, setZoomIn, resetView, setResetView, centerView, setCenterView, toggleMinimap, setToggleMinimap,
    }}>
      {children}
    </ViewerContext.Provider>
  )
}

export { ViewerProvider }
