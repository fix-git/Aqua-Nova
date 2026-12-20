"use client";
import { useEffect, useState, useRef } from "react";
import {
  Copy,
  MessageCircle,
  MapPin,
  Phone,
  Clock3,
  ChevronDown,
  Check,
} from "lucide-react";
import { contact, services, slugs } from "../content";
import { requestDetails } from "../guidance";
import { Panel } from "../guide";
import { Photo } from "../components/visuals";
import "./picker.css";
import { ShimmerButton } from "../ui";

function ServicePicker({ index, onSelect }) {
  const [open, setOpen] = useState(false);
  const selected = useRef(null);
  useEffect(() => {
    if (open) selected.current?.focus();
  }, [open]);
  function navigate(event) {
    const options = event.currentTarget.children;
    const position = Array.from(options).indexOf(event.target);
    const targets = {
      ArrowDown: (position + 1) % options.length,
      ArrowUp: (position + options.length - 1) % options.length,
      Home: 0,
      End: options.length - 1,
    };
    if (!Object.hasOwn(targets, event.key)) return;
    event.preventDefault();
    options[targets[event.key]].focus();
  }
  return (
    <div>
      <label htmlFor="service-picker" id="service-label">
        الخدمة
      </label>
      <button
        id="service-picker"
        type="button"
        className="serviceField"
        aria-haspopup="dialog"
        aria-expanded={open}
        aria-labelledby="service-label service-value"
        onClick={() => setOpen(true)}
      >
        <Photo index={index} />
        <span id="service-value">{services[index][0]}</span>
        <ChevronDown size={18} />
      </button>
      {open && (
        <Panel
          name="اختار الخدمة"
          className="picker"
          close={() => setOpen(false)}
        >
          <div className="pickerChoices" onKeyDown={navigate}>
            {services.map(([title, subtitle], i) => (
              <button
                key={slugs[i]}
                type="button"
                aria-pressed={i === index}
                ref={i === index ? selected : null}
                onClick={() => {
                  onSelect(i);
                  setOpen(false);
                }}
              >
                <Photo index={i} />
                <span>
                  {title}
                  <small>{subtitle}</small>
                </span>
                <span className="choiceMark" aria-hidden="true">
                  {i === index && <Check size={15} strokeWidth={3} />}
                </span>
              </button>
            ))}
          </div>
        </Panel>
      )}
    </div>
  );
}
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
        <ServicePicker
          index={index}
          onSelect={(next) => {
            if (next === index) return;
            const need = new URLSearchParams(location.search).get("need");
            if (details === requestDetails(slugs[index], need)) setDetails("");
            setStatus("");
            select(next);
          }}
        />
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
