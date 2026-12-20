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

## اختيار الخدمة

يفتح «ساعدني أختار» من الصفحة الرئيسية والتذييل. عدّل الاختيارات ونصوص الطلبات في `app/guidance.js`. يحمل رابط التواصل معرّف الخدمة والاختيار فقط. يسترجع النموذج نصًا محليًا قابلًا للتعديل عند تطابق المعرّفين. يختبر `node verify.mjs` تغطية الخدمات الخمس وتجاهل الاختيارات غير المعروفة.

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

## المعرض التفاعلي

تعرض صفحة `/studio/?model=air` الوحدة الداخلية لتكييف سبليت، وتعرض `/studio/?model=water` مجموعة ترشيح بخمس مراحل. اضغط على أي مكوّن ظاهر لفتحه بمفرده، واضغط عليه مرة تانية للعودة إلى التفكيك. اسحب لتدوير الجهاز. اختَر التفكيك لرؤية مجموعات الأجزاء أو «جزء مكبّر» لفحص مجموعة واحدة. وضع ملء الشاشة يتيح التكبير حتى ٣× والسحب لتحريك المشهد. إعادة المنظور تعيد ضبط التكبير والزاوية.

النماذج مرسومة برمجيًا للتعريف بالمكونات ووظائفها. لا تحدد أبعادًا هندسية أو مواصفات توريد أو خطوات فك أو تركيب. يعرض وضع الجزء المكبّر مقطعًا تمثيليًا داخل وحدة التناضح العكسي وفلتر الكربون النهائي. الألوان ومسارات الخراطيم وتوزيع التوصيلات تقريبية.

راجعنا وظائف المراحل في [شرح APEC](https://www.apecwater.com/products/roes-50) ووظائف الوحدة الداخلية في [شرح Daikin](https://www.daikin.com/air/daikin_techknowledge/learning/air_conditioning_technology/article2).

شغّل `node verify-studio.mjs` باستخدام Node.js 24 لفحص إسقاط حدود النماذج عبر نسب عرض وزوايا متعددة في وضع التكبير الافتراضي. عند اختبار الهاتف، بدّل الجهاز وتحقق من ظهور الأزرار بعد تغيير الاتجاه وفتح المعاينة الموسعة وإغلاقها.
