import footerLogo from "@/assets/images/Footer-Logo.png";
import { Button } from "@/shared/components/ui/button";
import { Globe, MessageCircleQuestionMark, Share2 } from "lucide-react";
import Image from "next/image";
function Footer() {
  return (
    <footer className="border-t fixed bottom-0 left-0 right-0 border-gray-200 lg:h-[369] bg-[#1C2638]">
      <div className="mx-auto max-w-7xl px-4 py-4 sm:px-6 lg:px-8">
        <div className="grid gap-2 md:gap-4 lg:gap-12 lg:grid-cols-4">
          {/* First Col */}
          <div className="max-w-md">
            <div className="flex gap-1 justify-center items-center mb-4 lg:mb-8">
              <Image
                src={footerLogo}
                alt=""
                width={40}
                height={32}
                className="mt-2"
              />
              <p className="mt-4 text-pretty text-white text-[24px]">
                عقار رود
              </p>
            </div>
            <p className="text-[#E9E3D0] w-67">
              المنصة العقارية الأكثر ثقة في مصر والشرق الاوسط ، نوفر لك حلولاً
              سكنية واستثمارية متكاملة بلمسة تقنية حديثة.
            </p>
          </div>
          {/* Second Col */}
          <div className="max-w-md">
            <div className="flex gap-2 items-center mb-8">
              <p className="mt-4 text-pretty text-white text-[22px] font-semibold">
                روابط سريعة
              </p>
            </div>
            <ul className="flex flex-col gap-1 text-[#E9E3D0] ">
              <li>
                <a href="">تعرف علينا</a>
              </li>
              <li>
                <a href="/privacy">سياسة الخصوصية</a>
              </li>
              <li>
                <a href="/terms-and-conditions">الشروط والأحكام</a>
              </li>
              <li>
                <a href="">اتصل بنا</a>
              </li>
            </ul>
          </div>
          {/* Third Col */}
          <div className="max-w-md">
            <div className="flex gap-2 items-center mb-6">
              <p className="mt-4 text-pretty text-white text-[22px] font-semibold">
                المشاريع
              </p>
            </div>
            <ul className="flex flex-col gap-1 text-[#E9E3D0] ">
              <li>
                <a href="">مشاريع العاصمة الإدارية الجديدة</a>
              </li>
              <li>
                <a href="">مشاريع العالمين الجديدة</a>
              </li>
              <li>
                <a href="">فلل للبيع </a>
              </li>
              <li>
                <a href=""> شقق للبيع</a>
              </li>
            </ul>
          </div>
          {/* Fourth Col */}
          <div className="max-w-md">
            <div className="flex gap-2 items-center mb-7">
              <p className="mt-4 text-pretty text-white text-[22px] font-semibold">
                النشرة البريدية
              </p>
            </div>
            <div className="flex flex-col">
              <p className="text-[#E9E3D0] text-[14px] mb-2">
                اشترك لتصلك أحدث المشاريع والعروض العقارية حصرياً.
              </p>
            </div>
            <div className="flex items-center">
              <input
                type="text"
                placeholder="بريدك الإلكتروني"
                className="border border-[#43474E] text-white p-1 rounded-sm outline-none focus:outline-none"
              />
              <Button className="text-white rounded-sm p-4 bg-[#6F643D]">
                اشترك
              </Button>
            </div>
          </div>
        </div>
        {/* Copyright Notice */}
        <div className="mt-12 flex flex-col gap-6 border-t border-[#B9A666] pt-8 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-[#E0E2E7]">
            © 2026 جميع الحقوق محفوظة عقار رود .
          </p>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:gap-8">
            <ul className="flex gap-4 text-[#E0E2E7]">
              <li>
                <a href="">
                  <Share2 />
                </a>
              </li>
              <li>
                <a href="">
                  <Globe />
                </a>
              </li>
              <li>
                <a href="">
                  <MessageCircleQuestionMark />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
