import { services, slugs, guides } from "../../content";
import { Steps, Photo, SpotlightLink } from "../../components/visuals";
import { ShimmerButton } from "../../ui";
export const dynamicParams = false;
export function generateStaticParams() {
  return slugs.map((slug) => ({ slug }));
}
export async function generateMetadata({ params }) {
  const { slug } = await params;
  return { title: services[slugs.indexOf(slug)][0] };
}
// Feature1, adapted from Shadcnblocks for right-to-left service pages.
export default async function Feature1({ params }) {
  const { slug } = await params;
  const i = slugs.indexOf(slug);
  const [title, heading, description] = services[i];
  return (
    <div className="wrap section">
      <div className="feature">
        <div>
          <a className="textlink" href="/services/">
            كل الخدمات
          </a>
          <h1>{title}</h1>
          <p>{description}</p>
          <div className="actions">
            <ShimmerButton href={"/contact/?service=" + slug}>
              اطلب الخدمة
            </ShimmerButton>
            {i === 0 || i === 2 ? (
              <SpotlightLink href={"/studio/?model=" + (i ? "air" : "water")}>
                استكشف النموذج
              </SpotlightLink>
            ) : (
              <SpotlightLink href="/faq/">أسئلة شائعة</SpotlightLink>
            )}
          </div>
        </div>
        <Photo index={i} />
      </div>
      <h2 className="mt-16">{heading}</h2>
      <Steps items={guides[i]} />
    </div>
  );
}
