import { useLanguage } from "@/i18n/LanguageContext";
import { pointerFor, type TopicId } from "@/lib/guidePaths";

type GuidePointerProps = {
  topic: TopicId | "features";
  grouped?: boolean;
};

const GuidePointer = ({ topic, grouped = false }: GuidePointerProps) => {
  const { contentLanguage } = useLanguage();
  const link = pointerFor(contentLanguage, topic);

  return (
    <a
      href={link.href}
      className={`${grouped ? "" : "mt-4 "}inline-flex text-sm font-semibold text-primary hover:underline`}
    >
      {link.label}
    </a>
  );
};

export default GuidePointer;
