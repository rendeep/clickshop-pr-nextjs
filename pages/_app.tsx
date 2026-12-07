import type { AppProps } from "next/app";
import Head from "next/head";
import { useEffect, useState } from "react";
import { useRouter } from "next/router";
import { Toaster } from "sonner";
import StoreProvider from "@/providers/StoreProvider";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import "@/styles/globals.css";

export default function App({ Component, pageProps }: AppProps) {
  const router = useRouter();
  const [loadingRoute, setLoadingRoute] = useState<string | null>(null);

  useEffect(() => {
    const handleStart = (url: string) => {
      if (url !== router.asPath) setLoadingRoute(url.split("?")[0]);
    };
    const handleComplete = () => setLoadingRoute(null);
    const handleError = () => setLoadingRoute(null);

    router.events.on("routeChangeStart", handleStart);
    router.events.on("routeChangeComplete", handleComplete);
    router.events.on("routeChangeError", handleError);

    return () => {
      router.events.off("routeChangeStart", handleStart);
      router.events.off("routeChangeComplete", handleComplete);
      router.events.off("routeChangeError", handleError);
    };
  }, [router]);

  return (
    <>
      <Head>
        <title>Click Shop | Everyday shopping, made simple</title>
        <meta name="description" content="Explore beauty, fragrances, furniture and groceries at Click Shop." />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>
      {loadingRoute && <div className="route-progress" role="status" aria-label="Loading page"><span /></div>}
      <StoreProvider>
        <Header />
        <main aria-busy={Boolean(loadingRoute)}>
          <Component {...pageProps} />
        </main>
        <Footer />
        <Toaster position="top-right" closeButton={false} expand={false} visibleToasts={3} offset={18} toastOptions={{ classNames: { toast: "clickshop-toast" } }} />
      </StoreProvider>
    </>
  );
}
