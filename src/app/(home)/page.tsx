import Categorias from "./_components/sectionCategorias";

export default function Home() {
  return (
    <section className="w-full h-full flex justify-center">
      <div className="flex flex-col w-full max-w-7xl">
        <div className="mx-10">
          <div className="flex items-center gap-2 mb-1">
            <div className="w-[0.6rem] h-[0.6rem] bg-orange-500 rounded-xs rotate-45" />
            <h1 className="text-2xl font-semibold text-gray-800">Categorias</h1>
          </div>
          <p className="text-sm text-gray-600 ml-4">Os nossos produtos selecionados</p>
        </div>
        <Categorias />
      </div>
    </section>
  );
}
