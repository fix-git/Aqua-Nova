# أكوا نوفا

موقع عربي للشركة مبني بـ Next.js وTailwind CSS. كل صفحة لها عنوان مستقل، والهوية مبنية على نسختي الشعار في Logos. يحتفظ الموقع بتفضيل المظهر على الجهاز ويتبع إعداد النظام عند أول زيارة.

## التشغيل والتحقق

استخدم Node.js 22 أو 24. لتشغيل الموقع محليًا وتصدير الصفحات والتحقق من الروابط شغّل الأوامر التالية.

```sh
npm ci
npm run dev
# In another terminal, after stopping the dev server
npm run build
node verify.mjs
```

انشر محتويات مجلد out من جذر النطاق مع دعم index.html داخل كل مجلد. تستخدم الصفحات روابط عادية بما فيها روابط الخدمات الخمس تحت /services/، وصفحات /about/ و/faq/ و/contact/ والمعرض /studio/.

## بيانات الشركة

عدّل بيانات الاتصال في app/content.js. اترك whatsapp فارغًا لإتاحة نسخ الطلب محليًا، أو أدخل رقم واتساب الرسمي بمفتاح الدولة وأرقام فقط لتفعيل فتح المحادثة. راجع العنوان ورقم العرض والمواعيد قبل التفعيل. مفيش إرسال تلقائي أو تخزين لبيانات الطلب. الصور مولّدة والنماذج مرسومة للشرح، ولا تعبّر عن مخزون أو مواصفات بيع معتمدة.

## Components and credits

The free registry components below are integrated as local source or adapted to RTL layouts. See app/components, app/ui.jsx and THIRD-PARTY.md.

- [React Bits](https://reactbits.dev/) — Magnet, SpotlightCard and word-based BlurText
- [Aceternity UI](https://ui.aceternity.com/components) — 3D Card, Wavy Background and Hover Border Gradient
- [Magic UI](https://magicui.design/docs/components) — Shimmer Button, Number Ticker and Marquee
- [Hover.dev](https://www.hover.dev/) — Reveal Links and Spotlight Button patterns
- [Shadcnblocks](https://www.shadcnblocks.com/) — Hero1, Feature1 and FAQ1 layouts with Radix Accordion
- [Motion](https://motion.dev/) — title, product motion, interaction and transitions
- [GSAP](https://gsap.com/) — ScrollTrigger for section entrances and photo parallax
- Three.js — procedural product meshes with WebGL2 and a canvas software renderer for devices without WebGL2. Both share the same camera, controls and animated parts.

Cairo and Sora are self-hosted via Fontsource. The header uses cropped viewports of the original transparent SVGs.
