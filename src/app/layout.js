'use client';

import ReactQueryProvider from "@/providers/ReactQueryProvider";

export default function LayoutEventos({ children }) {
  return (
    <html>
      <ReactQueryProvider>
        <body>
            {children}
        </body>
      </ReactQueryProvider>
    </html>
  )
}