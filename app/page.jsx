import { Layers, Box, Wrench } from "lucide-react";
import { ShimmerButton, BlurText } from "./ui";
import {
  HeroArt,
  GalleryLinks,
  Cards,
  StudioPromo,
  SpotlightLink,
} from "./components/visuals";

// Split Hero1 from Shadcnblocks, with a layered interactive product scene.
export default function Home() {
  return (
    <>
      <section className="wrap hero">
        <div className="intro">
          <div className="kicker">
            <span className="mini-logo" /> لأنظمة المياه والتكييف
          </div>
          <h1>
            <BlurText text="مياه أنقى،" />
            <span className="accent">وهواء منعش</span>
          </h1>
          <p>
            من فلاتر المياه ومحطات التنقية للتكييفات، أكوا نوفا بتساعدك تختار
            الجهاز المناسب لبيتك وشغلك، وبتتولى التركيب والصيانة.
          </p>
          <div className="actions">
            <ShimmerButton href="/services/">
              <Layers size={20} />
              استكشف خدماتنا
            </ShimmerButton>
            <SpotlightLink href="/studio/">
              <Box size={21} />
              المعرض التفاعلي
            </SpotlightLink>
          </div>
        </div>
        <HeroArt />
      </section>
      <div className="wrap">
        <GalleryLinks />
      </div>
      <section className="wrap section">
        <h2>حلول المياه والتكييف</h2>
        <Cards list={[0, 1, 2]} />
      </section>
      <StudioPromo />
      <div className="wrap section support">
        <div>
          <h2>جهازك محتاج صيانة؟</h2>
          <p>اكتب نوع الجهاز ووصف العطل، أو اطلب قطعة غيار بالموديل.</p>
        </div>
        <div className="actions">
          <ShimmerButton href="/contact/?service=maintenance">
            <Wrench size={19} />
            طلب صيانة
          </ShimmerButton>
          <a className="textlink" href="/services/parts/">
            قطع الغيار
          </a>
        </div>
      </div>
    </>
  );
}
