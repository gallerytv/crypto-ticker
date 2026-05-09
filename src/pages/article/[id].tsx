import { useContract, useNFT, MediaRenderer } from "@thirdweb-dev/react";
import { useRouter } from "next/router";
import Link from "next/link";
import ReactMarkdown from 'react-markdown';

const CONTRACT_ADDRESS = "0x7FdF8Bd388E3641Dbca0f8440cCf8CCd29e796AA";

export default function ArticlePage() {
  const router = useRouter();
  const { id } = router.query;

  const { contract } = useContract(CONTRACT_ADDRESS);
  const { data: nft, isLoading, error } = useNFT(contract, id as string);

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <p className="text-xl font-medium text-gray-500 animate-pulse">Загрузка статьи...</p>
      </div>
    );
  }

  if (error || (!nft && !isLoading)) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center">
        <p className="text-xl font-medium text-red-500 mb-4">
          {error ? `Ошибка при загрузке: ${(error as Error).message}` : "Статья не найдена"}
        </p>
        <Link href="/" className="text-indigo-600 hover:text-indigo-800 font-medium">
          ← Вернуться на главную
        </Link>
      </div>
    );
  }

  // Parse attributes
  const attributes = Array.isArray(nft?.metadata.attributes) ? nft?.metadata.attributes : [];

  return (
    <div className="max-w-3xl mx-auto px-4 py-12">
      <nav className="mb-10">
        <Link href="/" className="inline-flex items-center text-sm font-medium text-gray-500 hover:text-gray-900 transition-colors">
          <svg className="mr-2 w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
          </svg>
          Все статьи
        </Link>
      </nav>

      <article>
        {nft?.metadata.image && (
          <div className="w-full aspect-[21/9] rounded-3xl overflow-hidden mb-12 bg-gray-50 shadow-sm">
             <MediaRenderer
               src={nft.metadata.image}
               alt={String(nft.metadata.name)}
               className="w-full h-full object-cover"
             />
          </div>
        )}

        <header className="mb-12">
          <h1 className="text-5xl font-extrabold tracking-tight text-gray-900 mb-6 leading-tight">
            {nft?.metadata.name}
          </h1>

          {attributes.length > 0 && (
            <div className="flex flex-wrap gap-3">
              {attributes.map((attr: Record<string, unknown>, index: number) => (
                <span
                  key={index}
                  className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-gray-100 text-gray-800"
                >
                  <span className="text-gray-500 mr-1">{String(attr.trait_type)}:</span> {String(attr.value)}
                </span>
              ))}
            </div>
          )}
        </header>

        <div className="prose prose-lg prose-indigo max-w-none text-gray-800 leading-relaxed">
          <ReactMarkdown>
            {String(nft?.metadata.description || "")}
          </ReactMarkdown>
        </div>
      </article>
    </div>
  );
}
