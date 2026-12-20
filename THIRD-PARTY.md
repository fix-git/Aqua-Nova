# مكتبات أكوا نوفا ومصادر المكوّنات

يوضّح هذا الدليل أين تُستخدم الحزم، وأين توجد المكوّنات المضمّنة في المشروع أو المكيّفة للعربية. للتشغيل والاختبار وتعديل المحتوى، راجع [دليل المشروع](README.md).

## مكوّنات الواجهة

توجد الشيفرة التالية داخل المستودع. عند تعديل تصميم أحد المكوّنات، ابدأ بالملف المحلي المشار إليه في الجدول.

| المصدر | المكوّنات واستخدامها | ملفات التنفيذ |
| --- | --- | --- |
| [React Bits](https://reactbits.dev/) | تأثير الجذب `Magnet` في الشريط العلوي وإضاءة بطاقات الخطوات عبر `SpotlightCard`. يحرك `BlurText` كلمات العنوان كاملة للحفاظ على اتصال الحروف العربية. | [Magnet](app/components/Magnet.jsx) و[SpotlightCard](app/components/SpotlightCard.jsx) و[ui.jsx](app/ui.jsx) |
| [Aceternity UI](https://ui.aceternity.com/components) | بطاقات الخدمات ثلاثية الأبعاد وخلفية الأمواج في دعوة زيارة المعرض. يتوفر `HoverBorderGradient` في الكود دون استخدام حالي في الصفحات. | [3d-card](app/components/3d-card.jsx) و[visuals.jsx](app/components/visuals.jsx) و[ui.jsx](app/ui.jsx) |
| [Magic UI](https://magicui.design/docs/components) | زر `ShimmerButton`، وعدّاد زاوية العرض في دعوة المعرض، وشريط الخدمات المتحرك في «من نحن». | [ui.jsx](app/ui.jsx) و[number-ticker](app/components/number-ticker.jsx) و[marquee](app/components/marquee.jsx) |
| [Hover.dev](https://www.hover.dev/) | روابط التنقل المتحركة `RevealLink` وروابط `SpotlightLink` التي يتبع ضوؤها المؤشر. | [ui.jsx](app/ui.jsx) و[visuals.jsx](app/components/visuals.jsx) |
| [Shadcnblocks](https://www.shadcnblocks.com/) | تخطيطات `Hero1` للرئيسية و`Feature1` لتفاصيل الخدمات و`FAQ1` للأسئلة الشائعة، بتنسيق من اليمين إلى اليسار. | [الرئيسية](app/page.jsx) و[تفاصيل الخدمة](app/services/%5Bslug%5D/page.jsx) و[الأسئلة](app/ui.jsx) |

## حزم npm

يحدّد [package.json](package.json) نطاقات الإصدارات المطلوبة. يثبّت `npm ci` الإصدارات المسجّلة في [package-lock.json](package-lock.json).

| الحزمة | دورها في الموقع |
| --- | --- |
| `next` و`react` و`react-dom` | بناء الصفحات والتفاعل في المتصفح. يضبط [next.config.mjs](next.config.mjs) التصدير الثابت. |
| `tailwindcss` و`@tailwindcss/postcss` و`postcss` | معالجة الأنماط في [إعدادات PostCSS](postcss.config.mjs) و[ملف CSS العام](app/globals.css). |
| [Motion](https://motion.dev/) عبر `motion/react` | حركة العناوين والروابط و[ظهور الصفحات](app/template.jsx)، مع مراعاة تفضيل تقليل الحركة في [الإطار العام](app/frame.jsx). |
| [GSAP](https://gsap.com/) و`ScrollTrigger` | إظهار الأقسام وتحريك الصور مع التمرير في [الإطار العام](app/frame.jsx). |
| `three` | بناء [المشهد ثلاثي الأبعاد](app/studio/scene.js) وحساب الكاميرا وتحديد الجزء المختار. يتولى [العارض](app/studio/renderer.js) اختيار WebGL2 أو الرسم البرمجي. |
| `simplex-noise` | توليد حركة الأمواج على Canvas في [المكوّنات البصرية](app/components/visuals.jsx). |
| `@radix-ui/react-accordion` | فتح إجابات [الأسئلة الشائعة](app/faq/page.jsx) وطيّها عبر `Faq1` في [ui.jsx](app/ui.jsx). |
| `lucide-react` | أيقونات التنقل والخدمات و[مشغّل الفيلم](app/components/RepairFilm.jsx) و[المعرض](app/studio/studio.jsx). |
| `@fontsource-variable/cairo` و`@fontsource-variable/sora` | تحميل خطّي Cairo وSora محليًا من [التخطيط العام](app/layout.jsx). |

تستخدم النوافذ المشتركة عنصر HTML الأصلي `<dialog>` داخل [Panel](app/guide.jsx). تعتمد أدوات الفيديو على `<video>` وشريط `<input type="range">` ومنطق [useFilmPlayback](app/components/useFilmPlayback.js). يشترك تحميل الصفحات والفيديو في [أنماط حركة الشعار](app/components/page-skeleton.css).

## نصوص التراخيص المرفقة

### React Bits

MIT + Commons Clause License Condition v1.0

Copyright (c) 2026 David Haz

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, and distribute the Software **as part of an application, website, or product**, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

## Commons Clause Restriction

You may use this Software, including for any commercial purpose, **so long as you do not sell, sublicense, or redistribute the components themselves-whether alone, in a bundle, or as a ported version.**

The same restriction covers the React Bits tools (Background Studio, Texture Lab, Shape Magic, Center Stage, Sound Lab and any tools added later) and the sounds in the sound library. **You may not sell, sublicense, or redistribute the tools or the sounds themselves, or offer the tools or a substantially similar copy of them as a hosted service-whether alone, in a bundle, or as a ported version.**

What you make with the tools is yours to use. You can use exported code, images, videos, and audio files in any personal or commercial application, website, or product, including paid ones. **You may not sell or redistribute the exports on their own, either individually or as the product itself, such as a sound, texture, background, or template pack.**

## No Warranty

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.

## Magic UI

MIT License

Copyright (c) Magic UI

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
