import React, { useState, useEffect } from 'react'
import { CinematicFarmStage } from './CinematicFarmStage'
import { Card3D } from './Card3D'
import { FarmSimulator3D } from './FarmSimulator3D'
import { hotspotInfo } from '../../data/telemetryData'
import { soundFx } from '../../lib/soundFx'
import {
  IconSparkles,
  IconArrowLeft,
  IconLayers,
  IconPhone,
  IconMessageCircle,
  IconPalm,
  IconTree,
  IconSprout,
  IconCow,
  IconBird,
  IconSheep,
} from '../Icons'
import '../../styles/scene3d.css'

export function MainExperience3D() {
  const [activeScene, setActiveScene] = useState('palm') // 'palm' | 'alfalfa' | 'cattle' | 'poultry'
  const [wireframe, setWireframe] = useState(false)
  const [lightingMode, setLightingMode] = useState('day')
  const [autoSpin, setAutoSpin] = useState(true)
  const [exploded, setExploded] = useState(false)
  const [audioMuted, setAudioMuted] = useState(false)
  const [selectedHotspotId, setSelectedHotspotId] = useState(null)
  const [scrolled, setScrolled] = useState(false)

  // Track window scroll
  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const handleSelectHotspot = (id) => {
    soundFx.playBlip()
    setSelectedHotspotId(id)
  }

  const selectedHotspotData = selectedHotspotId ? hotspotInfo[selectedHotspotId] : null

  // Scene labels for cycler button
  const sceneNameMap = {
    palm: 'نخيل وفاكهة',
    alfalfa: 'برسيم وبيفوت',
    cattle: 'أبقار وأغنام',
    poultry: 'عنابر دواجن',
  }

  const cycleScene = () => {
    const list = ['palm', 'alfalfa', 'cattle', 'poultry']
    const nextIdx = (list.indexOf(activeScene) + 1) % list.length
    setActiveScene(list[nextIdx])
    soundFx.playWarp()
  }

  return (
    <div className="site-3d-wrapper">
      {/* Ambient Radial Lighting Overlay */}
      <div className="site-3d-ambient-glow" aria-hidden="true" />

      {/* Header */}
      <header className={`site-3d-header ${scrolled ? 'scrolled' : ''}`}>
        <a href="#hero" className="header-brand" onClick={() => soundFx.playClick()}>
          <div className="brand-symbol-3d">
            <IconPalm size={22} />
          </div>
          <div className="brand-text-col">
            <span className="brand-name">قريب</span>
            <span className="brand-sub">QAREEB · 3D SMART FARMS</span>
          </div>
        </a>

        <nav className="header-nav">
          <a href="#hero" className="nav-link-3d" onClick={() => soundFx.playClick()}>
            الرئيسية
          </a>
          <a href="#systems" className="nav-link-3d" onClick={() => soundFx.playClick()}>
            أنظمة المزارع
          </a>
          <a href="#simulator" className="nav-link-3d" onClick={() => soundFx.playClick()}>
            محاكي الإنتاجية 3D
          </a>
          <a href="#who" className="nav-link-3d" onClick={() => soundFx.playClick()}>
            لمن المنظومة؟
          </a>
          <a href="#contact" className="nav-link-3d" onClick={() => soundFx.playClick()}>
            تواصل
          </a>
        </nav>

        <div className="header-actions">
          <a
            href="#contact"
            className="header-cta-btn"
            onClick={() => soundFx.playWarp()}
          >
            طلب استشارة وتجربة
          </a>
        </div>
      </header>

      <main>
        {/* ==================================================================
            HERO 3D VIEWPORT SECTION
            ================================================================== */}
        <section id="hero" className="hero-3d-section">
          <div className="hero-3d-grid">
            {/* Copy Column */}
            <div className="hero-copy-col">
              <div className="hero-badge-row">
                <span className="pulse-dot-3d" />
                <span className="hero-badge-text">
                  نظام تشغيل وإدارة المزارع النباتية والحيوانية والدواجن
                </span>
              </div>

              <h1 className="hero-title-3d">
                أنظمة ذكية لمزرعتك…
                <span className="hero-gradient-text">
                  نخيل · فاكهة · برسيم · دواجن · مواشي
                </span>
              </h1>

              <p className="hero-lead-p">
                منظومة «قريب» تبني لك أنظمة تشغيل ومتابعة حية بالمجسات والتحليلات الرقمية:
                من مكافحة سوسة النخيل وجدولة ري الجوافة، إلى إدارة البيفوت المحوري للبرسيم،
                ورصد أوزان الأغنام وحرارة عنابر الدواجن وأطواق الأبقار.
              </p>

              <div className="hero-ctas-row">
                <a
                  href="#contact"
                  className="btn-3d-primary"
                  onClick={() => soundFx.playWarp()}
                >
                  <span>استشر خبير قريب</span>
                  <IconArrowLeft size={18} />
                </a>

                <button
                  type="button"
                  className="btn-3d-ghost"
                  onClick={cycleScene}
                >
                  <IconSparkles size={18} className="emerald-text" />
                  <span>
                    بدّل مشهد المزرعة 3D ({sceneNameMap[activeScene]})
                  </span>
                </button>
              </div>

              {/* Quick metrics ticker tailored to agriculture & livestock */}
              <div className="hero-quick-stats">
                <div className="hero-quick-stat">
                  <strong>99%</strong>
                  <span>كشف مبكر لسوسة النخيل والأمراض</span>
                </div>
                <div className="hero-quick-stat">
                  <strong>+35%</strong>
                  <span>ترشيد في مياه الري والأعلاف</span>
                </div>
                <div className="hero-quick-stat">
                  <strong>متابعة 24/7</strong>
                  <span>تنبيهات فورية على هاتفك والواتساب</span>
                </div>
              </div>
            </div>

            {/* 3D Viewport Column */}
            <div className="hero-viewport-col">
              <CinematicFarmStage
                activeScene={activeScene}
                onSceneChange={(id) => {
                  setActiveScene(id)
                }}
                audioMuted={audioMuted}
                setAudioMuted={setAudioMuted}
              />

              <div className="viewport-watermark" aria-hidden="true">
                <span />
                <span>CINEMATIC 3D PARALLAX · اسحب وحرّك الماوس للتفاعل واستكشاف الحساسات</span>
              </div>
            </div>
          </div>
        </section>

        {/* ==================================================================
            SYSTEMS SECTION (3D Perspective Tilt Cards for Real Farm Types)
            ================================================================== */}
        <section id="systems" className="systems-3d-section">
          <div className="sec-head-center">
            <span className="sec-pill-tag">حلول مخصصة لكل قطاع</span>
            <h2 className="sec-main-title">أنظمة تشغيل مصممة لطبيعة مزرعتك</h2>
            <p className="sec-lead-desc">
              لا نقدّم قوالب جاهزة؛ بل نجهّز المنظومة وفقاً لاحتياجات أرضك ونوع محصولك ومواشيك.
            </p>
          </div>

          <div className="systems-cards-grid">
            {/* Card 1: Date Palms & Guava Orchards */}
            <Card3D
              className="system-tilt-card"
              onClick={() => {
                setActiveScene('palm')
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                soundFx.playWarp()
              }}
            >
              <div className="sys-card-media">
                <img src="/images/palm_orchard.jpg" alt="بساتين النخيل والجوافة" />
                <div className="sys-card-media-overlay" />
              </div>
              <div className="sys-card-header">
                <span className="sys-number">
                  <IconPalm size={26} className="emerald-text" />
                </span>
                <span className="sys-tag">نخيل وبساتين</span>
              </div>
              <h3 className="sys-card-title">مزارع النخيل وشجر الفاكهة (الجوافة والموالح)</h3>
              <p className="sys-card-desc">
                مجسات صوتية وحرارية لكشف سوسة النخيل الحمراء مبكراً، مجسات رطوبة جذور عميقة لجدولة الري بالتنقيط بدقة، ومراقبة تفتح الطلع وجودة التمور والإنتاجية.
              </p>
              <div className="sys-card-metric">
                <span>التركيز الأساسي</span>
                <strong>حماية من السوسة وترشيد الري</strong>
              </div>
            </Card3D>

            {/* Card 2: Alfalfa & Center Pivot */}
            <Card3D
              className="system-tilt-card"
              onClick={() => {
                setActiveScene('alfalfa')
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                soundFx.playWarp()
              }}
            >
              <div className="sys-card-media">
                <img src="/images/alfalfa_pivot.jpg" alt="البرسيم الحجازي والبيفوت" />
                <div className="sys-card-media-overlay" />
              </div>
              <div className="sys-card-header">
                <span className="sys-number">
                  <IconSprout size={26} className="emerald-text" />
                </span>
                <span className="sys-tag">أعلاف ومحاصيل</span>
              </div>
              <h3 className="sys-card-title">حقول البرسيم الحجازي ورشاشات البيفوت</h3>
              <p className="sys-card-desc">
                التحكم الذكي في أبراج الرشاش المحوري عن بُعد، قياس ملوحة ورطوبة التربة الحبيبية، وتتبع النمو الخضري لتحديد توقيت الحشة المثالي لأعلى نسبة بروتين خام.
              </p>
              <div className="sys-card-metric">
                <span>التركيز الأساسي</span>
                <strong>أعلى بروتين وجدولة الحش</strong>
              </div>
            </Card3D>

            {/* Card 3: Cattle & Sheep Livestock */}
            <Card3D
              className="system-tilt-card"
              onClick={() => {
                setActiveScene('cattle')
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                soundFx.playWarp()
              }}
            >
              <div className="sys-card-media">
                <img src="/images/cattle_sheep.jpg" alt="الأبقار والأغنام" />
                <div className="sys-card-media-overlay" />
              </div>
              <div className="sys-card-header">
                <span className="sys-number">
                  <IconCow size={26} className="emerald-text" />
                </span>
                <span className="sys-tag">إنتاج حيواني</span>
              </div>
              <h3 className="sys-card-title">مزارع الأبقار والحلاب وتسمين الأغنام</h3>
              <p className="sys-card-desc">
                أطواق استشعار حيوي ترصد ساعات الاجترار، حرارة الجسم، وتنبيهات الشبق الفورية للأبقار، مع أقراط RFID إلكترونية لمتابعة أوزان الأغنام وجداول التطعيم.
              </p>
              <div className="sys-card-metric">
                <span>التركيز الأساسي</span>
                <strong>صحة القطيع وإنتاجية الحليب</strong>
              </div>
            </Card3D>

            {/* Card 4: Poultry & Broiler Houses */}
            <Card3D
              className="system-tilt-card"
              onClick={() => {
                setActiveScene('poultry')
                document.getElementById('hero')?.scrollIntoView({ behavior: 'smooth' })
                soundFx.playWarp()
              }}
            >
              <div className="sys-card-media">
                <img src="/images/poultry_farm.jpg" alt="عنابر الدواجن" />
                <div className="sys-card-media-overlay" />
              </div>
              <div className="sys-card-header">
                <span className="sys-number">
                  <IconBird size={26} className="emerald-text" />
                </span>
                <span className="sys-tag">دواجن وتسمين</span>
              </div>
              <h3 className="sys-card-title">عنابر الدواجن والتسمين والبياض الحديثة</h3>
              <p className="sys-card-desc">
                تحكم آلي متكامل بمناخ العنبر، حساسات لغاز الأمونيا وثاني أكسيد الكربون، موازين إلكترونية لصوامع العلف لمتابعة معامل التحويل FCR وخفض نسبة النفوق.
              </p>
              <div className="sys-card-metric">
                <span>التركيز الأساسي</span>
                <strong>تحسين معامل FCR والأمان الحيوي</strong>
              </div>
            </Card3D>
          </div>
        </section>

        {/* ==================================================================
            INTERACTIVE 3D FARM SIMULATOR SECTION
            ================================================================== */}
        <section id="simulator">
          <FarmSimulator3D />
        </section>

        {/* ==================================================================
            WHO IS QAREEB FOR (لمن قريب)
            ================================================================== */}
        <section id="who" className="who-3d-section">
          <div className="sec-head-center">
            <span className="sec-pill-tag">القطاعات المستفيدة</span>
            <h2 className="sec-main-title">من يخدم نظام «قريب»؟</h2>
            <p className="sec-lead-desc">
              صُمم النظام لأصحاب المزارع الحقيقية والمشروعات الاستثمارية التي تريد الانتقال من الإدارة العشوائية إلى التشغيل الرقمي المربح.
            </p>
          </div>

          <div className="who-cards-grid">
            <Card3D className="who-card-3d">
              <span className="who-card-tag">#01 ORCHARDS & DATES</span>
              <h3 className="who-card-title">أصحاب مزارع النخيل وبساتين الفواكه</h3>
              <p className="who-card-desc">
                من يعانون من هدر مياه الري، صعوبة متابعة سوسة النخيل في المساحات الشاسعة، أو يرغبون في تحسين تصنيف وجودة تمورهم وثمار الجوافة للتصدير.
              </p>
            </Card3D>

            <Card3D className="who-card-3d">
              <span className="who-card-tag">#02 FORAGE & PIVOTS</span>
              <h3 className="who-card-title">مزارعو الأعلاف والبرسيم ومشاريع البيفوت</h3>
              <p className="who-card-desc">
                من يملكون رشاشات محورية ومساحات مفتوحة ويحتاجون لإدارتها والتحكم في ضخ المياه وتسميد الحشات دون الحاجة للتواجد الميداني الدائم.
              </p>
            </Card3D>

            <Card3D className="who-card-3d">
              <span className="who-card-tag">#03 LIVESTOCK & POULTRY</span>
              <h3 className="who-card-title">منتجو الثروة الحيوانية والدواجن</h3>
              <p className="who-card-desc">
                أصحاب محالب الأبقار، مزارع الأغنام، وعنابر الدواجن الراغبون في السيطرة على تكاليف الأعلاف المتصاعدة، منع تفشي الأوبئة، وضمان أعلى ربحية لكل دورة.
              </p>
            </Card3D>
          </div>
        </section>

        {/* ==================================================================
            CONTACT & CTA SECTION
            ================================================================== */}
        <section id="contact" className="contact-3d-section">
          <div className="contact-3d-box">
            <span className="sec-pill-tag">تواصل معنا اليوم</span>
            <h2 className="contact-3d-title">جاهز تبدأ التشغيل الرقمي لمزرعتك؟</h2>
            <p className="contact-3d-p">
              تحدث مباشرة مع مهندسينا الزراعيين والتقنيين لمناقشة تفاصيل مزرعتك
              (المساحة، نوع المحصول أو الحيوانات) وتجهيز عرض تجريبي مخصص لمشروعك.
            </p>

            <div className="contact-channels-row">
              <a
                href="https://wa.me/201017400508?text=%D8%A7%D9%84%D8%B3%D9%84%D8%A7%D9%85%20%D8%B9%D9%84%D9%8A%D9%83%D9%85%D8%8C%20%D9%85%D9%87%D8%AA%D9%85%20%D8%A8%D8%AA%D8%B4%D8%BA%D9%8A%D9%84%20%D9%86%D8%B8%D8%A7%D9%85%20%D9%82%D8%B1%D9%8A%D8%A8%20%D8%A7%D9%84%D8%B0%D9%83%D9%8A%20%D9%84%D9%85%D8%B2%D8%B1%D8%B9%D8%AA%D9%8A"
                target="_blank"
                rel="noopener noreferrer"
                className="contact-btn-wa"
                onClick={() => soundFx.playClick()}
              >
                <IconMessageCircle size={20} />
                <span>تحدث معنا عبر واتساب</span>
              </a>

              <a
                href="tel:01017400508"
                className="contact-btn-tel"
                onClick={() => soundFx.playClick()}
              >
                <IconPhone size={18} />
                <span>01017400508</span>
              </a>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="site-3d-footer">
        <div>
          <strong>قريب — Qareeb</strong> &nbsp;|&nbsp; أنظمة التحول الرقمي الزراعي والحيواني الذكي
        </div>
        <div>
          جميع الحقوق محفوظة &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  )
}
