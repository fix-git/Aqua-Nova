"use client";
import { useEffect, useState } from "react";
import {
  Copy,
  MessageCircle,
  MapPin,
  Phone,
  Clock3,
  ChevronDown,
} from "lucide-react";
import { contact, services, slugs } from "../content";
import { requestDetails } from "../guidance";
import { ShimmerButton } from "../ui";
export default function Request() {
  const [index, select] = useState(0);
  const [ready, setReady] = useState(false);
  useEffect(() => {
    const params = new URLSearchParams(location.search);
    const value = params.get("service");
    setDetails(requestDetails(value, params.get("need")));
    select(Math.max(0, slugs.indexOf(value)));
    setReady(true);
  }, []);
  const [area, setArea] = useState("");
  const [details, setDetails] = useState("");
  const [status, setStatus] = useState("");
  const message = [
    "السلام عليكم، محتاج خدمة " + services[index][0] + " من أكوا نوفا.",
    area.trim() && "المنطقة: " + area.trim(),
    details.trim(),
  ]
    .filter(Boolean)
    .join("\n");
  async function submit(e) {
    e.preventDefault();
    if (contact.whatsapp) {
      window.open(
        "https://wa.me/" +
          contact.whatsapp +
          "?text=" +
          encodeURIComponent(message),
        "_blank",
        "noopener,noreferrer",
      );
      return;
    }
    try {
      await navigator.clipboard.writeText(message);
      setStatus("تم نسخ الطلب. لم يتم إرساله للشركة.");
    } catch {
      setStatus("حدّد نص الطلب وانسخه يدويًا.");
    }
  }
  return (
    <div className="wrap feature section">
      <div>
        <h1>تواصل معنا</h1>
        {!contact.whatsapp && (
          <p>العنوان ومواعيد العمل ورقم الهاتف بيانات تجريبية لحين اعتمادها.</p>
        )}
        <div className="info">
          <MapPin />
          {contact.office}
        </div>
        <div className="info">
          <Phone />
          <bdi dir="ltr">{contact.phone}</bdi>
        </div>
        <div className="info">
          <Clock3 />
          {contact.hours}
        </div>
        <h3 className="mt-10">معاينة الطلب</h3>
        <p className="preview" aria-live="polite">
          {ready ? message : null}
        </p>
      </div>
      <form
        style={{ visibility: ready ? "visible" : "hidden" }}
        onSubmit={submit}
        onChange={() => setStatus("")}
      >
        <h2>طلب خدمة</h2>
        <label>
          الخدمة
          <span className="relative block">
            <select
              value={index}
              onChange={(e) => {
                const params = new URLSearchParams(location.search);
                if (
                  details === requestDetails(slugs[index], params.get("need"))
                )
                  setDetails("");
                select(Number(e.target.value));
              }}
            >
              {services.map(([title], i) => (
                <option key={title} value={i}>
                  {title}
                </option>
              ))}
            </select>
            <ChevronDown
              className="absolute left-3 top-4 pointer-events-none"
              size={18}
            />
          </span>
        </label>
        <label>
          المنطقة
          <input
            value={area}
            onChange={(e) => setArea(e.target.value)}
            placeholder="مثلاً، المعادي، القاهرة"
            maxLength={90}
          />
        </label>
        <label>
          تفاصيل الطلب
          <textarea
            value={details}
            onChange={(e) => setDetails(e.target.value)}
            placeholder={services[index][3]}
            maxLength={800}
          />
        </label>
        {!contact.whatsapp && (
          <p>نسخة تجريبية. تقدر تنسخ الطلب لحين تفعيل التواصل المباشر.</p>
        )}
        <ShimmerButton type="submit">
          {contact.whatsapp ? (
            <>
              <MessageCircle />
              فتح واتساب
            </>
          ) : (
            <>
              <Copy size={18} />
              نسخ الطلب
            </>
          )}
        </ShimmerButton>
        <div role="status">{status}</div>
        {status.startsWith("حدّد") && (
          <textarea
            readOnly
            aria-label="نص الطلب"
            onFocus={(e) => e.target.select()}
            value={message}
          />
        )}
      </form>
    </div>
  );
}
