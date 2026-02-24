import { useEffect, useState, useRef } from "react";
import { useTranslation } from "react-i18next";
import Loader from "../../components/common/Loader";
import { getProducts } from "../../services/products.api";

export default function Product() {
  const { t } = useTranslation();

  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);

  const limit = 10;
  const skipRef = useRef(0);
  const sentinelRef = useRef(null);
  const observerRef = useRef(null);

  const fetchProducts = async () => {
    if (loading || !hasMore) return;

    setLoading(true);

    try {
      const data = await getProducts({
        limit,
        skip: skipRef.current,
      });

      if (!data.products || data.products.length === 0) {
        setHasMore(false);
        return;
      }

      setProducts((prev) => [...prev, ...data.products]);

      skipRef.current += limit;

      if (skipRef.current >= data.total) {
        setHasMore(false);
      }
    } catch (error) {
      console.error("Failed to load products", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  useEffect(() => {
    if (!hasMore) {
      if (observerRef.current) observerRef.current.disconnect();
      return;
    }

    observerRef.current = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting && hasMore && !loading) {
          fetchProducts();
        }
      },
      { threshold: 1 }
    );

    if (sentinelRef.current) {
      observerRef.current.observe(sentinelRef.current);
    }

    return () => {
      if (observerRef.current) observerRef.current.disconnect();
    };
  }, [hasMore, loading]);

  return (
    <div className="p-6 bg-gray-50 dark:bg-[#020617] min-h-screen">
      <h1 className="text-2xl font-semibold mb-8 text-gray-900 dark:text-white">
        {t("product.title")}
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-8">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white dark:bg-[#020617] border border-gray-200 dark:border-slate-800
            rounded-2xl overflow-hidden shadow-sm hover:shadow-lg transition"
          >
            <img
              src={product.thumbnail}
              alt={product.title}
              className="w-full h-56 object-cover"
            />

            <div className="p-5 space-y-3">
              <h2 className="text-lg font-semibold text-gray-900 dark:text-white line-clamp-2">
                {product.title}
              </h2>

              <p className="text-sm text-gray-600 dark:text-slate-400 line-clamp-2">
                {product.description}
              </p>

              <div className="flex items-center justify-between">
                <p className="text-xl font-bold text-cyan-600 dark:text-cyan-400">
                  {t("product.price")}: ${product.price}
                </p>
                <span className="text-sm text-green-600 dark:text-green-400">
                  {t("product.discount")}: {product.discountPercentage}%
                </span>
              </div>

              <div className="text-sm space-y-1 text-gray-700 dark:text-slate-300">
                <p>
                  <b>{t("product.rating")}:</b> {product.rating}
                </p>
                <p>
                  <b>{t("product.stock")}:</b> {product.stock}
                </p>
                <p>
                  <b>{t("product.brand")}:</b> {product.brand}
                </p>
                <p>
                  <b>{t("product.category")}:</b> {product.category}
                </p>
              </div>

              {product.tags && (
                <div className="pt-3 flex flex-wrap gap-2">
                  {product.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 text-xs rounded-full
                      bg-cyan-100 text-cyan-700
                      dark:bg-cyan-500/10 dark:text-cyan-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      
      {loading && (
        <div className="py-2">
          <Loader fullScreen={false} />
        </div>
      )}

      {hasMore && <div ref={sentinelRef} className="h-10" />}
    </div>
  );
}