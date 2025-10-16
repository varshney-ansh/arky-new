
export const metadata = {
  title: 'Arky | AI Powered AWS Solutions Architect',
  description: 'Arky | AI Powered AWS Solutions Architect',
}

export default function RootLayout({
  children
}) {
  return (
    <html lang="en">
      <head>
        <link rel="icon" type="image/png" href="/favicon/favicon-96x96.png" sizes="96x96" />
        <link rel="icon" type="image/svg+xml" href="/favicon/favicon.svg" />
        <link rel="shortcut icon" href="/favicon/favicon.ico" />
        <link rel="apple-touch-icon" sizes="180x180" href="/favicon/apple-touch-icon.png" />
        <link rel="manifest" href="/favicon/site.webmanifest" />
      </head>
      <body>
          {children}
      </body>
    </html>
  )
}
