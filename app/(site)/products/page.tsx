import Image from "next/image";
import Link from "next/link";
import {
  catalogProducts,
  getCategoryTitle,
} from "@/lib/constants/products";

export default function ProductsCatalogPage() {
  return (
    <main className="bg-[#f8faf7] py-10 md:py-12">
      <div className="container-custom">
        <header className="mb-8 rounded-2xl border border-black/10 bg-white p-5 md:p-6">
          <h1 className="text-[clamp(1.5rem,3vw,2.2rem)] font-extrabold text-[#79ad45]">
            Products
          </h1>
          <p className="mt-2 max-w-3xl text-sm text-gray-600 md:text-base">
            Full catalog — open any item for details. You can also use numeric
            URLs like <span className="font-mono text-gray-800">/products/1</span>{" "}
            for the first product in the catalog order below.
          </p>
          <p className="mt-3 text-sm text-gray-500">
            <Link
              href="/promotions?category=all"
              className="font-extrabold text-[#79ad45] underline-offset-2 hover:underline"
            >
              Products Category
            </Link>{" "}
            (filters & promotions)
          </p>
        </header>

        <section>
          <h2 className="mb-4 text-base font-extrabold text-gray-900 md:text-lg">
            All items ({catalogProducts.length})
          </h2>
          <ul className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
            {catalogProducts.map((item, index) => (
              <li key={item.id}>
                <Link
                  href={`/products/${item.id}`}
                  className="block rounded-2xl border border-black/10 bg-white p-4 transition hover:border-[#79ad45]/40 hover:shadow-md"
                >
                  <div className="relative overflow-hidden rounded-xl">
                    <Image
                      src={item.images[0]}
                      alt={item.name}
                      width={640}
                      height={360}
                      className="h-40 w-full object-cover"
                    />
                  </div>
                  <p className="mt-2 text-xs font-bold uppercase tracking-wide text-gray-500">
                    {getCategoryTitle(item.categoryId)}
                  </p>
                  <h3 className="mt-1 text-base font-extrabold text-gray-900">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-xs text-gray-600">
                    #{index + 1} · {item.unit} · ${item.price.toFixed(2)}
                  </p>
                </Link>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </main>
  );
}
