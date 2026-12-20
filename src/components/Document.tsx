import localFont from "next/font/local";
import type { Locale } from "@/lib/site";
import "../app/globals.css";

const arabic = localFont({
  src: [
    { path: "../fonts/Arabic-Regular.ttf", weight: "400", style: "normal" },
    { path: "../fonts/Arabic-Medium.ttf", weight: "500 700", style: "normal" },
  ],
  variable: "--font-arabic",
  display: "swap",
});
const manrope = localFont({
  src: "../fonts/Manrope.ttf",
  weight: "200 800",
  variable: "--font-latin",
  display: "swap",
});
export function Document({
  children,
  lang,
}: {
  children: React.ReactNode;
  lang: Locale;
}) {
  return (
    <html
      lang={lang}
      dir={lang === "ar" ? "rtl" : "ltr"}
      className={`${arabic.variable} ${manrope.variable}`}
    >
     <head>
  <meta
    name="google-site-verification"
    content="uOjbflJM_Bh5w-IXCIkDrkWCqYHWhOoWl9KPH0fG9xM"
  />
</head>
<body>{children}</body>
    </html>
  );
}
