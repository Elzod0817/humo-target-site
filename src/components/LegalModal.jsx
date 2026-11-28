import React, { useEffect } from 'react';
import { X, ShieldCheck, FileText } from 'lucide-react';
import { APP_CONFIG } from '../config';

export default function LegalModal({ isOpen, type, onClose, lang }) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'auto';
    }
    return () => {
      document.body.style.overflow = 'auto';
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const isUz = lang === 'uz';

  const content = {
    privacy: {
      title: isUz ? "Maxfiylik siyosati" : "Политика конфиденциальности",
      badge: "Humo Logistics Privacy Policy",
      updated: isUz ? "Oxirgi yangilanish: Yanvar 2026" : "Последнее обновление: Январь 2026",
      sections: isUz ? [
        {
          heading: "1. Umumiy qoidalar",
          body: "Mazkur Maxfiylik siyosati «Humo Logistics» mobil ilovasi va rasmiy veb-sayti foydalanuvchilarining shaxsiy ma'lumotlarini to'plash, qayta ishlash va himoya qilish tartibini belgilaydi. Biz foydalanuvchilarimizning shaxsiy daxlsizligini qadrlaymiz va ma'lumotlar xavfsizligini ta'minlashga qat'iy rioya qilamiz."
        },
        {
          heading: "2. To'planadigan ma'lumotlar",
          body: "Ilovada ro'yxatdan o'tish va xizmatlardan to'liq foydalanish jarayonida quyidagi ma'lumotlar talab qilinishi mumkin: telefon raqami, ism yoki kompaniya nomi, e'lon qilingan yuk yoki transport vositasi parametrlari, marshrut ma'lumotlari."
        },
        {
          heading: "3. Ma'lumotlardan foydalanish maqsadi",
          body: "To'plangan ma'lumotlar faqatgina: foydalanuvchini autentifikatsiya qilish, yuk egasi va haydovchi o'rtasida to'g'ridan-to'g'ri aloqa o'rnatish, platforma xizmat sifatini oshirish va xavfsizlikni ta'minlash maqsadlarida ishlatiladi."
        },
        {
          heading: "4. Ma'lumotlarni uchinchi shaxslarga uzatmaslik",
          body: "Humo Logistics foydalanuvchilarning shaxsiy ma'lumotlarini uchinchi shaxslarga sotmaydi, ijaraga bermaydi va begona tijoriy maqsadlarda foydalanmaydi. Istisno holatlar faqat O'zbekiston Respublikasining amaldagi qonunchiligi talab qilgan hollarda amalga oshiriladi."
        },
        {
          heading: "5. Ma'lumotlar xavfsizligi",
          body: "Barcha ma'lumotlar zamonaviy SSL/TLS shifrlash protokollari orqali himoyalangan serverlarda saqlanadi. Ma'lumotlarga ruxsatsiz kirish, ularni o'zgartirish yoki yo'q qilishdan himoya qilish uchun barcha texnik va tashkiliy choralar ko'rilgan."
        },
        {
          heading: "6. Bog'lanish",
          body: `Maxfiylik siyosati yuzasidan har qanday savollar bo'yicha bizning qo'llab-quvvatlash xizmatimiz bilan bog'lanishingiz mumkin: Telegram: ${APP_CONFIG.TELEGRAM_SUPPORT_URL}`
        }
      ] : [
        {
          heading: "1. Общие положения",
          body: "Настоящая Политика конфиденциальности регулирует порядок сбора, обработки и защиты персональной информации пользователей мобильного приложения и веб-ресурсов «Humo Logistics». Мы гарантируем защиту персональных данных и прозрачность их использования."
        },
        {
          heading: "2. Собираемая информация",
          body: "Для регистрации и доступа к сервисам приложения могут запрашиваться следующие данные: номер мобильного телефона, имя или наименование компании, параметры груза/транспорта, маршруты перевозок."
        },
        {
          heading: "3. Цели обработки данных",
          body: "Персональные данные используются исключительно для: идентификации пользователей, обеспечения прямой связи между заказчиками и водителями, улучшения функционала и безопасности платформы."
        },
        {
          heading: "4. Передача третьим лицам",
          body: "Humo Logistics никогда не передает, не сдает в аренду и не продает персональные данные третьим лицам в маркетинговых целях. Раскрытие информации возможно только в случаях, предусмотренных действующим законодательством Республики Узбекистан."
        },
        {
          heading: "5. Безопасность данных",
          body: "Вся информация передается по защищенным протоколам шифрования SSL/TLS и хранится на защищенных серверах. Мы используем современные стандарты информационной безопасности."
        },
        {
          heading: "6. Контакты службы поддержки",
          body: `По всем вопросам, касающимся обработки персональных данных, обращайтесь в службу поддержки: Telegram: ${APP_CONFIG.TELEGRAM_SUPPORT_URL}`
        }
      ]
    },
    terms: {
      title: isUz ? "Foydalanish shartlari" : "Условия использования",
      badge: "Humo Logistics Terms of Service",
      updated: isUz ? "Oxirgi yangilanish: Yanvar 2026" : "Последнее обновление: Январь 2026",
      sections: isUz ? [
        {
          heading: "1. Xizmat mohiyati",
          body: "«Humo Logistics» — yuk egalari, mustaqil haydovchilar va Cargo kompaniyalar o'rtasida axborot almashish va to'g'ridan-to'g'ri aloqa o'rnatishga xizmat qiluvchi axborot-texnologik platformadir."
        },
        {
          heading: "2. Vositachilik va to'lovlar",
          body: "Humo Logistics platformasi orqali amalga oshiriladigan tashuv kelishuvlari uchun 0% vositachilik olinadi. Barcha hisob-kitoblar va tashish narxlari tomonlar (yuk egasi va haydovchi) o'rtasida mustaqil ravishda, to'g'ridan-to'g'ri kelishiladi."
        },
        {
          heading: "3. Foydalanuvchining majburiyatlari",
          body: "Foydalanuvchi taqdim etayotgan ma'lumotlarning to'g'riligi va haqqoniyligi uchun shaxsan javobgardir. Qonunga xilof, taqiqlangan yoki noqonuniy yuklar bo'yicha e'lonlar joylashtirish qat'iyan man etiladi va bunday profillar darhol bloklanadi."
        },
        {
          heading: "4. Javobgarlikni cheklash",
          body: "Platforma tomonlar o'rtasida tuzilgan shartnomalarning ijrosi, yukning butunligi yoki transport vositalarining texnik holati bo'yicha kafillik bermaydi. Tomonlar barcha kelishuvlarni o'zaro ishonch va yuridik shartnomalar asosida amalga oshirishlari tavsiya etiladi."
        },
        {
          heading: "5. Shartlarning o'zgarishi",
          body: "Humo Logistics istalgan vaqtda mazkur Foydalanish shartlariga o'zgartirishlar kiritish huquqiga ega. Yangilangan shartlar veb-saytda va ilovada e'lon qilingan paytdan boshlab kuchga kiradi."
        }
      ] : [
        {
          heading: "1. Предмет соглашения",
          body: "Сервис «Humo Logistics» является информационной платформой, предоставляющей техническую возможность прямого взаимодействия грузовладельцев, водителей и логистических (Карго) компаний."
        },
        {
          heading: "2. Комиссия и расчеты",
          body: "Сервис не взимает комиссию со сделок (0% комиссии). Все финансовые взаиморасчеты и условия перевозки определяются исключительно по прямой договоренности между заказчиком и исполнителем."
        },
        {
          heading: "3. Обязанности сторон",
          body: "Пользователь обязуется указывать достоверные данные о грузах, транспорте и контактах. Запрещается публикация объявлений о перевозке запрещенных законодательством грузов. Нарушители подлежат немедленной блокировке."
        },
        {
          heading: "4. Ограничение ответственности",
          body: "Платформа не является стороной договора перевозки и не несет материальной ответственности за исполнение обязательств участниками сделки. Сторонам рекомендуется оформлять официальные документы на перевозку."
        },
        {
          heading: "5. Изменение условий",
          body: "Администрация оставляет за собой право вносить изменения в настоящие Условия в любое время. Изменения вступают в силу с момента их публикации в приложении и на сайте."
        }
      ]
    }
  };

  const activeContent = type === 'terms' ? content.terms : content.privacy;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-black/75 backdrop-blur-md animate-fadeIn">
      <div 
        className="relative w-full max-w-2xl bg-white dark:bg-[#131822] border border-slate-200 dark:border-white/10 rounded-3xl shadow-2xl overflow-hidden my-auto flex flex-col max-h-[85vh] transition-colors duration-200"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-center justify-between px-6 py-5 border-b border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#181F2C]/60 sticky top-0 z-10 backdrop-blur">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 rounded-xl bg-[#FF6B00]/10 border border-[#FF6B00]/20 flex items-center justify-center text-[#FF6B00]">
              {type === 'terms' ? <FileText className="w-5 h-5" /> : <ShieldCheck className="w-5 h-5" />}
            </div>
            <div>
              <h3 className="text-lg font-bold text-slate-900 dark:text-white leading-tight">
                {activeContent.title}
              </h3>
              <p className="text-xs text-slate-500 dark:text-gray-400 mt-0.5">
                {activeContent.updated}
              </p>
            </div>
          </div>
          <button 
            type="button"
            onClick={onClose}
            className="w-9 h-9 rounded-full bg-slate-100 hover:bg-slate-200 text-slate-500 hover:text-slate-900 dark:bg-white/5 dark:hover:bg-white/10 dark:text-gray-400 dark:hover:text-white flex items-center justify-center transition-colors cursor-pointer"
            aria-label="Yopish"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="px-6 py-6 overflow-y-auto space-y-6 text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
          {activeContent.sections.map((sec, idx) => (
            <div key={idx} className="p-4 rounded-2xl bg-slate-50 dark:bg-white/[0.02] border border-slate-200/80 dark:border-white/5">
              <h4 className="text-base font-semibold text-slate-900 dark:text-white mb-2 flex items-center space-x-2">
                <span className="text-[#FF6B00]">•</span>
                <span>{sec.heading}</span>
              </h4>
              <p className="text-slate-600 dark:text-gray-300">
                {sec.body}
              </p>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="px-6 py-4 border-t border-slate-200 dark:border-white/10 bg-slate-50/90 dark:bg-[#181F2C]/40 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-6 py-2.5 rounded-xl bg-[#FF6B00] hover:bg-[#E55F00] text-white font-semibold text-sm transition-colors shadow-lg shadow-[#FF6B00]/20 cursor-pointer"
          >
            {isUz ? "Tushunarli" : "Понятно"}
          </button>
        </div>
      </div>
    </div>
  );
}
