import { AppProvider,  } from "@/app/Context/AppProvider";
import "./globals.css";
import { ToastMessageProviders } from "@/app/Context/ToastMessageProviders";
import { Toaster } from 'react-hot-toast';
export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`bg-zinc-100 dark:bg-zinc-900`}
      >
        <AppProvider>
          <Toaster containerClassName="left-0 bottom-0" />
            {children}
        </AppProvider>
      </body>
    </html>
  );
}
