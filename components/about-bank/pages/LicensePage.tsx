import { Card } from "../ui";

export default function LicensePage() {
  return (
    <Card compact>
      <div className="flex items-center gap-6 rounded-[20px] border border-[#E6E8EC] bg-white p-6">
        <span className="flex h-[52px] w-[88px] shrink-0 items-center justify-center rounded-[12px] bg-[#E2EBFB] text-[24px] font-normal leading-8 text-[#2D6EE3]">
          № 44
        </span>
        <p className="text-sm leading-5 text-[#110C30]">
          Лицензия Центрального банка Республики Узбекистан № 44 от 21.10.2017 на право осуществления банковской
          деятельности (первичная — № 44 от 21.06.1994).
        </p>
      </div>
    </Card>
  );
}
