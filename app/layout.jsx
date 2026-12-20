import '@fontsource-variable/cairo'
import '@fontsource-variable/sora'
import './globals.css'

export const metadata = {
  title: 'أكوا نوفا | لأنظمة المياه والتكييف',
  description: 'شركة مصرية متخصصة في فلاتر المياه ومحطات التنقية والتكييفات وقطع الغيار وخدمات التركيب والصيانة.',
}
export default function Layout({ children }) {
  return <html lang="ar" dir="rtl"><body>{children}</body></html>
}
