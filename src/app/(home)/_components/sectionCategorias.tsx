"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

interface Categoria {
  id_categoria: number;
  nome: string;
  imagem?: string;
}

export default function Categorias() {
  const [categorias, setCategorias] = useState<Categoria[]>([]);

  useEffect(() => {
    async function fetchCategorias() {
      try {
        const res = await fetch("http://localhost/swaptech_api/public/categorias");
        const data = await res.json();
        setCategorias(data.data);
      } catch (err) {
        console.error("Erro ao buscar categorias:", err);
      }
    }

    fetchCategorias();
  }, []);

  return (
    <div className="overflow-x-auto py-3">
      <div className="flex gap-5 px-4">
        {categorias.map((cat) => (
          <Link
            key={cat.id_categoria}
            href={`/categorias/${cat.id_categoria}`}
            className="group flex-shrink-0 w-40 sm:w-44 md:w-52 lg:w-72 rounded-xl shadow-lg transition-shadow cursor-pointer overflow-hidden bg-white hover:text-purple-500 text-gray-900"
          >
            {/* Imagem ocupa toda a largura, altura fixa proporcional */}
            {cat.imagem && (
              <div className="relative w-full h-24 sm:h-28 md:h-32 lg:h-40 overflow-hidden">
                <Image
                  src={`http://localhost/swaptech_api/public/${cat.imagem}`}
                  alt={cat.nome}
                  fill
                  className="object-cover w-full transition-transform duration-250 ease-in-out group-hover:scale-110"
                />
              </div>
            )}
            {/* Título abaixo da imagem */}
            <div className="p-2 text-center">
              <h3 className=" text-sm tracking-[3px] truncate">{cat.nome}</h3>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
