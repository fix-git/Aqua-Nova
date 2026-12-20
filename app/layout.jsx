import "@fontsource-variable/cairo";
import "@fontsource-variable/sora";
import "./globals.css";
import "./shell.css";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import PageSkeleton from "./components/PageSkeleton";
import { Frame } from "./frame";

export const metadata = {
  title: {
    default: "أكوا نوفا | لأنظمة المياه والتكييف",
    template: "%s | أكوا نوفا",
  },
  description:
    "شركة مصرية متخصصة في فلاتر المياه ومحطات التنقية والتكييفات وقطع الغيار وخدمات التركيب والصيانة.",
};
// Include the original mark in the static HTML, before image and JS requests.
const svg = readFileSync(join(process.cwd(), "public/mark-dark.svg"), "base64");
const mark = "url(data:image/svg+xml;base64," + svg + ")";
const initTheme = `document.documentElement.dataset.loading="initial";
setTimeout(function(){if(document.documentElement.dataset.loading==="initial")delete document.documentElement.dataset.loading},8000);
try{const mode=localStorage.getItem('nova-mode');document.documentElement.dataset.mode=mode==='dark'||(!mode&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'}catch{}`;
export default function Layout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <PageSkeleton mark={mark} />
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
