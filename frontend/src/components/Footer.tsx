import { useI18n } from "../i18n/context";
import "./Footer.css";

// Same credit as the pre-render block in index.html (what crawlers read before the app mounts)
const AUTHOR_URL = "https://bahao.site/";
const AUTHOR_NAME = "Nguyễn Bá Hảo (bahao)";
const POST_URL = "https://bahao.site/blog/ambatukam-dem-stroke-bang-webcam";
const REPO_URL = "https://github.com/NBaHao/ambatukam-game";

export function Footer() {
  const { t } = useI18n();
  return (
    <footer className="credit">
      {t("madeBy")}{" "}
      <a href={AUTHOR_URL} rel="author">
        {AUTHOR_NAME}
      </a>
      {" · "}
      <a href={POST_URL} hrefLang="vi">
        {t("makingOf")}
      </a>
      {" · "}
      <a href={REPO_URL}>{t("source")}</a>
    </footer>
  );
}
