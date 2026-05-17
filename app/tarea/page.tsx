"use client";

import { useEffect, useState } from "react";

export default function TareaPage() {

  const productosData = [
  {
    id: 1,
    nombre: "Laptop Gamer",
    categoria: "Tecnologia",
    precio: 3500,
    imagen: "https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800"
  },
  {
    id: 2,
    nombre: "Mouse RGB",
    categoria: "Tecnologia",
    precio: 120,
    imagen: "https://images.unsplash.com/photo-1527814050087-3793815479db?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 3,
    nombre: "Polo Oversize",
    categoria: "Ropa",
    precio: 80,
    imagen: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 4,
    nombre: "Zapatillas Urbanas",
    categoria: "Ropa",
    precio: 250,
    imagen: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 5,
    nombre: "Smartphone",
    categoria: "Tecnologia",
    precio: 1800,
    imagen: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?q=80&w=800&auto=format&fit=crop"
  },
  {
    id: 6,
    nombre: "Casaca Denim",
    categoria: "Ropa",
    precio: 150,
    imagen: "https://images.unsplash.com/photo-1541099649105-f69ad21f3246?q=80&w=800&auto=format&fit=crop"
  }
];

  const [categoria, setCategoria] = useState("Todos");

  const [productos, setProductos] = useState(productosData);

  useEffect(() => {

    if (categoria === "Todos") {

      setProductos(productosData);

    } else {

      const filtrados = productosData.filter(
        (producto) => producto.categoria === categoria
      );

      setProductos(filtrados);
    }

  }, [categoria]);

  return (

    <main className="min-h-screen bg-gradient-to-r from-slate-900 to-slate-700 p-10">

      <div className="max-w-6xl mx-auto">

        <div className="text-center mb-10">

          <h1 className="text-5xl font-bold text-white mb-3">
            Tienda Virtual
          </h1>

          <p className="text-gray-300 text-lg">
            Lista de Productos con Filtro por Categoría (CSR)
          </p>

        </div>

        <div className="flex justify-center gap-5 mb-10 flex-wrap">

          <button
            onClick={() => setCategoria("Todos")}
            className={`px-6 py-3 rounded-xl font-semibold transition duration-300
              ${categoria === "Todos"
                ? "bg-white text-black scale-105"
                : "bg-gray-800 text-white hover:bg-gray-700"
              }`}
          >
            Todos
          </button>

          <button
            onClick={() => setCategoria("Tecnologia")}
            className={`px-6 py-3 rounded-xl font-semibold transition duration-300
              ${categoria === "Tecnologia"
                ? "bg-blue-500 text-white scale-105"
                : "bg-gray-800 text-white hover:bg-blue-600"
              }`}
          >
            Tecnología
          </button>

          <button
            onClick={() => setCategoria("Ropa")}
            className={`px-6 py-3 rounded-xl font-semibold transition duration-300
              ${categoria === "Ropa"
                ? "bg-pink-500 text-white scale-105"
                : "bg-gray-800 text-white hover:bg-pink-600"
              }`}
          >
            Ropa
          </button>

        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">

          {
            productos.map((producto) => (

              <div
                key={producto.id}
                className="bg-white rounded-2xl overflow-hidden shadow-xl hover:scale-105 transition duration-300"
              >

                <div className="bg-gray-100 flex justify-center p-6">

                  <img
  src={producto.imagen}
  alt={producto.nombre}
  className="w-full h-56 object-cover"
/>

                </div>

                <div className="p-6">

                  <h2 className="text-2xl font-bold text-gray-800 mb-2">
                    {producto.nombre}
                  </h2>

                  <p className="text-gray-500 mb-3">
                    Categoría: {producto.categoria}
                  </p>

                  <div className="flex justify-between items-center">

                    <span className="text-2xl font-bold text-green-600">
                      S/ {producto.precio}
                    </span>

                    <button className="bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800 transition">
                      Comprar
                    </button>

                  </div>

                </div>

              </div>

            ))
          }

        </div>

      </div>

    </main>
  );
}