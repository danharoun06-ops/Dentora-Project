import "./globals.css";
import { SettingsProvider } from "../context/SettingsContext";

// Website title and description shown in the browser
export const metadata = {
  title: "Dentora",
  description: "Dentora - smarter dental care",
};

export default function RootLayout({ children }) {
  return (
    // The default language is English and the text direction is left to right.
    // SettingsContext updates these values when the user changes the language.
    // suppressHydrationWarning prevents React warnings because some attributes
    // like lang, dir, and dark mode may change after the page loads.
    <html lang="en" dir="ltr" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          href="https://fonts.googleapis.com/css2?family=Cairo:wght@400;600;700;800&family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body>
        <SettingsProvider>{children}</SettingsProvider>
      </body>
    </html>
  );
}
