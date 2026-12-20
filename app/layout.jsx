import "@fontsource-variable/cairo";
import "@fontsource-variable/sora";
import "./globals.css";
import "./shell.css";
import { Frame } from "./frame";

export const metadata = {
  title: {
    default: "أكوا نوفا | لأنظمة المياه والتكييف",
    template: "%s | أكوا نوفا",
  },
  description:
    "شركة مصرية متخصصة في فلاتر المياه ومحطات التنقية والتكييفات وقطع الغيار وخدمات التركيب والصيانة.",
};
const initTheme = `try{const mode=localStorage.getItem('nova-mode');document.documentElement.dataset.mode=mode==='dark'||(!mode&&matchMedia('(prefers-color-scheme:dark)').matches)?'dark':'light'}catch{}`;
export default function Layout({ children }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: initTheme }} />
      </head>
      <body>
        <Frame>{children}</Frame>
      </body>
    </html>
  );
}
