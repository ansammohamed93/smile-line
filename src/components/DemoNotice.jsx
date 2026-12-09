import { useLang } from "../hooks/useLang.jsx";
import "../styles/chrome.css";

// Last line on every page, small and quiet, in the language being read.
export default function DemoNotice() {
  const { isAr } = useLang();
  const text = isAr
    ? "الموقع ده مشروع ديمو: أسماء الشركات والبيانات جوّاه (تليفونات وعناوين وأسعار) خيالية، معمول لعرض التصميم والكود، مش شغل عميل حقيقي."
    : "This site is a concept demo: the business name and its details, phones and addresses included, are fictional. It shows design and code, not real client work.";
  return (
    <p className="demo-notice" lang={isAr ? "ar" : "en"} dir={isAr ? "rtl" : "ltr"}>
      {text}
    </p>
  );
}
