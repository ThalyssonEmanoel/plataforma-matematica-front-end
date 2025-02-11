'use client';

import ReactQueryProvider from "@/providers/ReactQueryProvider";
import './../global.css';
import { Toaster } from "@/components/ui/toaster";

export default function LayoutEventos({ children }) {
  return (
    <html>
      <ReactQueryProvider>
        <body className="overflow-x-hidden">
          <>
            {children}
            <Toaster />
          </>
        </body>
      </ReactQueryProvider>
    </html>
  )
}