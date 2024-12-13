'use client';

import ReactQueryProvider from "@/providers/ReactQueryProvider";
import './../global.css';

export default function LayoutEventos({ children }) {
  return (
    <html>
      <ReactQueryProvider>
        <body className="overflow-x-hidden">
            {children}
        </body>
      </ReactQueryProvider>
    </html>
  )
}