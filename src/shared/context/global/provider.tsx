import { TanStackDevtools } from '@tanstack/react-devtools'
import ReactQueryProvider from './providers/react-query.provider'
import { NextAuthProvider } from './providers/next-auth.provider'

export default function Providers({ children}: {children: React.ReactNode}) {
  return (
    <ReactQueryProvider>
      <NextAuthProvider>
        {/* React query devtools */}
        <TanStackDevtools config={{defaultOpen:false}}/>
        {children}
      </NextAuthProvider>
    </ReactQueryProvider>
  )
}