import { asset } from "../data/site";

type BrandProps = {
  onClick?: () => void;
};

export function Brand({ onClick }: BrandProps) {
  return (
    <a
      href="#top"
      onClick={onClick}
      className="flex shrink-0 items-center gap-2.5 sm:gap-3"
      aria-label="ЭкспертПро — перейти к началу страницы"
    >
      <img
        src={asset("logo/logo-mark.jpg")}
        alt=""
        className="h-10 w-auto sm:h-12"
        width="34"
        height="48"
      />
      <img
        src={asset("logo/logo-wordmark.png")}
        alt="ЭкспертПро. Инженерно-консалтинговый центр"
        className="h-8 w-auto sm:h-10"
        width="232"
        height="58"
      />
    </a>
  );
}
