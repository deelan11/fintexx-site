/* eslint-disable react-refresh/only-export-components -- context + provider + hook live together */
import { createContext, useContext } from 'react'

export const SmoothScrollContext = createContext(null)

export function SmoothScrollProvider({ children, value }) {
  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  )
}

/** @returns {{ scrollToHash: (hash: string) => void } | null} */
export function useSmoothScroll() {
  return useContext(SmoothScrollContext)
}
