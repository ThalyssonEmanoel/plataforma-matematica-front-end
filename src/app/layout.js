'use client';
import ReactQueryProvider from "@/providers/ReactQueryProvider";
import InputFiltro, { ComboboxDemo } from "@/components/InputFiltroPadrao";
import './../global.css';
import { Toaster } from "@/components/ui/toaster";
import Footer from "@/components/Footer";

export default function LayoutEventos({ children }) {
  return (
    <html>
      <ReactQueryProvider>
        <body className="overflow-x-hidden">
          <>
            {children}
            <Toaster />
          </>

          <Footer /> {/* Footer adicionado aqui */}
        </body>
      </ReactQueryProvider>
    </html>
  )
}