'use client';

import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function LayoutEventos({ children }) {
  return (
    <html>
      <ReactQueryProvider>
        <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Varela&display=swap"
          rel="stylesheet"/>
        </head>
        <body>
            {children}
        </body>
      </ReactQueryProvider>
    </html>
  )
}