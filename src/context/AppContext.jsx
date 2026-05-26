import { createContext } from 'react'

const AppContext = createContext({
  appName: 'SLAS',
})

export function AppProvider({ children }) {
  return <AppContext.Provider value={{ appName: 'SLAS' }}>{children}</AppContext.Provider>
}
