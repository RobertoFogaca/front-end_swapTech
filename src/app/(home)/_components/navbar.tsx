"use client"

import { Search, Bell, ShoppingCart, Grid, Ghost } from "lucide-react"
import logoSwapTech from "@/src/app/favicon.ico"
import Image from "next/image"
import Link from "next/link"
import { Button } from "@/components/ui/button"

export default function Navbar() {
  return (
    <header className="w-full bg-gray-50 border-b border-gray-200 py-2">
      <div className="flex items-center justify-between max-w-7xl mx-auto px-6">
        
        {/* ESQUERDA: Logo + nome + pesquisa */}
        <div className="flex items-center gap-8">
          {/* Logo e nome */}
          <Link href="/" className="flex items-center gap-2">
            <Image
              src={logoSwapTech}
              alt="logo"
              className="h-[2.5rem] w-[3rem]"
            />
            <span className="text-xl font-bold">SwapTech</span>
          </Link>

          {/* Barra de pesquisa */}
          <div className="flex items-center w-[320px] border border-gray-300 rounded-md overflow-hidden bg-white">
            <input
              type="text"
              placeholder="Pesquisar..."
              className="flex-grow px-3 py-2 outline-none text-sm"
            />
            <div className="border-l border-gray-300 px-3 text-gray-500 cursor-pointer hover:text-black">
              <Search size={18} />
            </div>
          </div>
        </div>

        {/* DIREITA: Links e ícones */}
        <div className="flex items-center gap-6">
          <Link
            href="/meus-anuncios"
            className="group relative flex items-center text-sm text-indigo-600 overflow-hidden transition-all duration-300"
          >
            <div className="flex flex-row items-center justify-center">
                <div className="flex flex-row items-center px-3 gap-3 justify-center">
                  {/* Ícone */}
                  <span
                    className="material-symbols-rounded transform transition-all duration-300 group-hover:translate-x-0 group-hover:mr-1"
                    style={{ transform: "translateX(0.5rem)" }}
                  >
                    view_comfy_alt
                  </span>

                  {/* Texto */}
                  <span
                    className="opacity-0 max-w-0 transition-all duration-300 group-hover:opacity-100 group-hover:max-w-[200px]"
                  >
                    Meus Anúncios
                  </span>
                </div>
            </div>
          </Link>
          <span className="bg-muted-foreground h-[2rem] w-[1px] border-muted-foreground border-[1px] rounded-full "/>
          <button className="shadow-2xl bg-orange-500 text-white text-sm font-medium px-5 py-2 rounded-full hover:bg-orange-600 transition">
            Entrar
          </button>
          <Button variant="ghost" size={"icon"} className="hover:bg-transparent hover:text-muted-foreground text-muted-foreground">
            <span className="material-symbols-rounded">notifications</span>
          </Button>
          <Button variant="ghost" size={"icon"} className="hover:bg-transparent hover:text-muted-foreground text-muted-foreground">
            <span className="material-symbols-rounded">Shopping_cart</span>
          </Button>
        </div>
      </div>
    </header>
  )
}
