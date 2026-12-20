import {
  Steps,
  Photo,
  ServiceMarquee,
  SpotlightLink,
} from "../components/visuals";
export const metadata = { title: "من نحن" };
export default function About() {
  return (
    <>
      <div className="wrap feature section">
        <div>
          <div className="kicker">من نحن</div>
          <h1>أكوا نوفا</h1>
          <p>
            شركة مصرية متخصصة في أنظمة المياه والتكييف. بنساعد أصحاب البيوت
            والشركات يختاروا بين فلتر المطبخ ومحطة تنقية للمبنى، وبنجهّز حلول
            تكييف حسب طبيعة كل مكان.
          </p>
          <p>
            شغلنا بيكمل بعد التركيب. تقدر ترجع لنا عشان تتابع صيانة التكييف أو
            تغيّر شمعات الفلتر أو تطلب قطعة غيار مناسبة لجهازك.
          </p>
          <SpotlightLink href="/services/">تعرف على خدماتنا</SpotlightLink>
        </div>
        <Photo index={5} />
      </div>
      <ServiceMarquee />
      <section className="wrap section">
        <h2>إزاي بنختار الحل معاك؟</h2>
        <Steps
          items={[
            [
              "نفهم استخدامك",
              "بنبدأ بالمكان وعدد المستخدمين وطبيعة الاستهلاك، سواء لمطبخ البيت أو لمكان عمل كامل.",
            ],
            [
              "نراجع التجهيزات",
              "بنشوف المساحة والتوصيلات المتاحة وأي معلومات عن الجهاز الحالي، ونحدد لو المكان محتاج معاينة.",
            ],
            [
              "نتابع الجهاز",
              "بنتابع احتياجات الصيانة حسب الموديل وطريقة التشغيل، من مراجعة الأداء لاختيار قطع الغيار.",
            ],
          ]}
        />
      </section>
    </>
  );
}
