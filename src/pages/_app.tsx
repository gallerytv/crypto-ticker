import "@/styles/globals.css";
import type { AppProps } from "next/app";
import { ThirdwebProvider } from "@thirdweb-dev/react";
import { Polygon } from "@thirdweb-dev/chains";

export default function App({ Component, pageProps }: AppProps) {
  return (
    <ThirdwebProvider activeChain={Polygon} clientId="YOUR_CLIENT_ID">
      <Component {...pageProps} />
    </ThirdwebProvider>
  );
}
