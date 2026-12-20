import { Cards, StudioPromo } from "../components/visuals";
export const metadata = { title: "خدماتنا" };
export default function Services() {
  return (
    <>
      <section className="wrap section">
        <h1>خدماتنا</h1>
        <p>
          اختر الخدمة عشان تعرف تفاصيلها وإيه المعلومات المطلوبة قبل ما تطلبها.
        </p>
        <Cards />
      </section>
      <div className="pb-20">
        <StudioPromo />
      </div>
    </>
  );
}
