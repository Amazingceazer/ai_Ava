import './globals.css'

export const metadata = {
  title: 'Avabot - AI Assistant',
  description: 'Personal AI assistant powered by OpenAI and RAG',
}

export default function RootLayout({ children }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body>{children}</body>
    </html>
  )
}
