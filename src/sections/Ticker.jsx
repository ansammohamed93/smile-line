import Marquee from "../motion/Marquee.jsx";
import { useLang } from "../hooks/useLang.jsx";

export default function Ticker() {
  const { t } = useLang();
  return <Marquee className="ticker" items={t.ticker} speed={38} />;
}
