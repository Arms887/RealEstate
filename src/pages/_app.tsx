import type { AppProps } from 'next/app'
import './../app67/globals.css'
import 'antd/dist/reset.css';
import { appWithTranslation } from 'next-i18next';

function MyApp({ Component, pageProps }: AppProps) {
  return (<Component {...pageProps} />);
}

export default appWithTranslation(MyApp);
