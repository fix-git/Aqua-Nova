"use client";
import {
  createContext,
  useContext,
  useRef,
  useState,
  useLayoutEffect,
  useEffect,
} from "react";
import {
  ArrowUpLeft,
  ArrowRight,
  ChevronLeft,
  Compass,
  RotateCcw,
  X,
  Check,
} from "lucide-react";
import { Photo } from "./components/visuals";
import { ShimmerButton } from "./ui";
import { topics } from "./guidance";
import { slugs, services } from "./content";

const GuideContext = createContext(null);
export function GuideButton() {
  const show = useContext(GuideContext);
  return (
    <ShimmerButton type="button" onClick={show} aria-haspopup="dialog">
      <Compass size={20} />
      ساعدني أختار
    </ShimmerButton>
  );
}
export function GuideProvider({ children }) {
  const [open, setOpen] = useState(false);
  return (
    <GuideContext.Provider value={() => setOpen(true)}>
      {children}
      {open && <Guide close={() => setOpen(false)} />}
    </GuideContext.Provider>
  );
}

export function Panel({ children, name, close, className }) {
  const ref = useRef(null);
  useLayoutEffect(() => {
    const dialog = ref.current;
    dialog.showModal();
    return () => dialog.close();
  }, []);
  return (
    <dialog
      className={"panel " + className}
      aria-label={name}
      ref={ref}
      onCancel={close}
      onClick={(event) => {
        if (event.target !== event.currentTarget) return;
        const r = event.currentTarget.getBoundingClientRect();
        if (
          event.clientX < r.left ||
          event.clientX > r.right ||
          event.clientY < r.top ||
          event.clientY > r.bottom
        )
          close();
      }}
    >
      <div className="panelTop">
        <strong>{name}</strong>
        <button
          type="button"
          className="symbol"
          aria-label="إغلاق"
          onClick={close}
        >
          <X />
        </button>
      </div>
      {children}
    </dialog>
  );
}

function Guide({ close }) {
  const [topic, pick] = useState(null);
  const [need, answer] = useState(null);
  const step = need ? 3 : topic ? 2 : 1;
  const title = useRef(null);
  useEffect(() => {
    if (step > 1 || document.activeElement?.closest(".guide"))
      title.current?.focus();
  }, [step]);
  const index = need ? slugs.indexOf(need[2]) : null;
  return (
    <Panel className="guide" name="اختيار الخدمة" close={close}>
      <div className="meter" aria-hidden>
        {[1, 2, 3].map((i) => (
          <i key={i} className={i <= step ? "filled" : ""} />
        ))}
      </div>
      <div key={step} className="guideStep">
        <small>
          {need ? (
            <>
              <Check size={17} /> الخدمة المقترحة
            </>
          ) : topic ? (
            "٢ من ٢  /  " + topic.title
          ) : (
            "١ من ٢"
          )}
        </small>
        <h2 tabIndex={-1} ref={title}>
          {need
            ? services[index][0]
            : topic
              ? "محتاج إيه بالضبط؟"
              : "نبدأ بالمياه ولا التكييف؟"}
        </h2>
        {!topic ? (
          topics.map((item) => (
            <button
              className="option"
              key={item.title}
              onClick={() => pick(item)}
            >
              <Photo index={item.image} />
              <span>
                {item.title}
                <small>{item.subtitle}</small>
              </span>
              <ChevronLeft />
            </button>
          ))
        ) : !need ? (
          topic.needs.map((item) => (
            <button
              className="option"
              key={item[0]}
              onClick={() => answer(item)}
            >
              {item[1]}
              <ChevronLeft />
            </button>
          ))
        ) : (
          <>
            <div className="advice">
              <Photo index={index} />
              <p>{need[4]}</p>
            </div>
            <div className="guideActions">
              <ShimmerButton
                href={"/contact/?service=" + need[2] + "&need=" + need[0]}
              >
                جهّز الطلب
                <ArrowUpLeft size={18} />
              </ShimmerButton>
              <a className="textlink" href={"/services/" + need[2] + "/"}>
                تفاصيل الخدمة
              </a>
            </div>
          </>
        )}
      </div>
      <div className="guideBottom">
        {topic ? (
          <button onClick={() => (need ? answer(null) : pick(null))}>
            <ArrowRight size={17} />
            رجوع
          </button>
        ) : (
          <a href="/services/">كل الخدمات</a>
        )}
        {need ? (
          <button
            onClick={() => {
              pick(null);
              answer(null);
            }}
          >
            <RotateCcw size={16} />
            ابدأ من جديد
          </button>
        ) : (
          <a href="/contact/">تواصل معنا</a>
        )}
      </div>
    </Panel>
  );
}
