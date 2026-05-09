import { useContract, useNFTs, MediaRenderer } from "@thirdweb-dev/react";
import Link from "next/link";
import { useMemo } from "react";

const CONTRACT_ADDRESS = "0x7FdF8Bd388E3641Dbca0f8440cCf8CCd29e796AA";

export default function Home() {
  const { contract } = useContract(CONTRACT_ADDRESS);
  const { data: nfts, isLoading, error } = useNFTs(contract);

  const sortedNFTs = useMemo(() => {
    if (!nfts) return [];
    return [...nfts].sort((a, b) => Number(b.metadata.id) - Number(a.metadata.id));
  }, [nfts]);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-medium text-gray-500 animate-pulse">Загрузка статей...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-medium text-red-500">Ошибка при загрузке данных: {(error as Error).message}</p>
      </div>
    );
  }

  return (
    <div className="max-w-4xl mx-auto px-4 py-12">
      <header className="mb-16 text-center">
        <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-4">Децентрализованное СМИ</h1>
        <p className="text-lg text-gray-600">Новости и статьи на базе Web3 и NFT</p>
      </header>

      <main>
        {sortedNFTs.length === 0 ? (
          <p className="text-center text-gray-500 text-lg">Статей пока нет.</p>
        ) : (
          <div className="space-y-12">
            {sortedNFTs.map((nft) => {
              // Extract category/date from attributes if they exist
              const attributes = nft.metadata.attributes as Record<string, unknown>[];
              let category = "Общее";
              let date = "";

              if (Array.isArray(attributes)) {
                const categoryAttr = attributes.find((attr) => attr.trait_type === "Category" || attr.trait_type === "Категория");
                if (categoryAttr) category = String(categoryAttr.value);

                const dateAttr = attributes.find((attr) => attr.trait_type === "Date" || attr.trait_type === "Дата");
                if (dateAttr) date = String(dateAttr.value);
              }

              return (
                <article key={nft.metadata.id} className="group grid grid-cols-1 md:grid-cols-3 gap-8 items-center border-b border-gray-100 pb-12 last:border-0">
                  <div className="md:col-span-1 rounded-2xl overflow-hidden aspect-video md:aspect-square bg-gray-50 relative">
                    {nft.metadata.image ? (
                      <div className="w-full h-full transform transition-transform duration-500 group-hover:scale-105">
                         <MediaRenderer
                           src={nft.metadata.image}
                           alt={String(nft.metadata.name)}
                           className="w-full h-full object-cover"
                         />
                      </div>
                    ) : (
                      <div className="w-full h-full flex items-center justify-center bg-gray-100">
                        <span className="text-gray-400">Нет изображения</span>
                      </div>
                    )}
                  </div>

                  <div className="md:col-span-2 flex flex-col justify-center">
                    <div className="flex items-center space-x-2 text-sm font-semibold text-indigo-600 uppercase tracking-wide mb-3">
                      <span>{category}</span>
                      {date && (
                        <>
                          <span className="text-gray-300">•</span>
                          <span className="text-gray-500">{date}</span>
                        </>
                      )}
                    </div>

                    <Link href={`/article/${nft.metadata.id}`}>
                      <h2 className="text-3xl font-bold text-gray-900 mb-4 hover:text-indigo-600 transition-colors duration-200">
                        {nft.metadata.name}
                      </h2>
                    </Link>

                    <p className="text-gray-600 mb-6 line-clamp-3 text-lg leading-relaxed">
                      {nft.metadata.description}
                    </p>

                    <div>
                      <Link
                        href={`/article/${nft.metadata.id}`}
                        className="inline-flex items-center font-semibold text-indigo-600 hover:text-indigo-800 transition-colors"
                      >
                        Читать далее
                        <svg className="ml-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                        </svg>
                      </Link>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}
