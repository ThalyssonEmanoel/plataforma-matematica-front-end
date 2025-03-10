"use client";
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import "./../global.css";
import { Toaster } from "@/components/ui/toaster";
import SessionAuthProvider from "@/providers/sessionProvider";

export default function LayoutEventos({ children }) {
  return (
    <html lang="pt-br">
      <SessionAuthProvider>
        <ReactQueryProvider>
          <body className="overflow-x-hidden">
            <>
              {children}
              <Toaster />
            </>
          </body>
        </ReactQueryProvider>
      </SessionAuthProvider>
    </html>
  );
}
