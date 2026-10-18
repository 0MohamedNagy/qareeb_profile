import React, { useState } from 'react'
import { Card3D } from './Card3D'
import { soundFx } from '../../lib/soundFx'
import {
  IconPalm,
  IconTree,
  IconSprout,
  IconCow,
  IconBird,
  IconZap,
  IconDroplets,
  IconTrendingUp,
  IconShieldCheck,
} from '../Icons'

export function FarmSimulator3D() {
  const [farmType, setFarmType] = useState('palm') // 'palm' | 'alfalfa' | 'cattle' | 'poultry'
  const [scale, setScale] = useState(30) // acres or heads or thousands of birds
  const [level, setLevel] = useState('hybrid') // 'basic' | 'hybrid' | 'smart'

  // Dynamic calculations based on farm type
  let typeConfig = {
    scaleLabel: 'مساحة بستان النخيل والفاكهة',
    unit: 'فدان',
    min: 5,
    max: 200,
    step: 5,
    card1Label: 'كفاءة ترشيد مياه الري بالتنقيط',
    card1Value: level === 'basic' ? '%25' : level === 'hybrid' ? '%42' : '%58',
    card1Badge: 'توفير مائي',
    card2Label: 'دقة الكشف المبكر لسوسة النخيل',
    card2Value: level === 'basic' ? '%55' : level === 'hybrid' ? '%88' : '%99',
    card2Badge: 'حماية المحصول',
    card3Label: 'العائد السنوي التقديري الإضافي',
    card3Value: `${(scale * (level === 'basic' ? 2200 : level === 'hybrid' ? 5400 : 8800)).toLocaleString()} ج.م`,
    card3Sub: 'عبر زيادة جودة التمر والفاكهة وتقليل فاقد الأشجار ومصروفات الديزل.',
    card4Label: 'المجسات الميدانية المقترحة',
    card4Value: `${Math.round(scale * (level === 'basic' ? 2 : level === 'hybrid' ? 5 : 9))} نقطة IoT`,
    card4Sub: 'مجسات رطوبة جذور، مصائد سوسة ذكية، ومحطة طقس محلية.',
  }

  if (farmType === 'alfalfa') {
    typeConfig = {
      scaleLabel: 'مساحة حقول البرسيم الحجازي والأعلاف',
      unit: 'فدان',
      min: 10,
      max: 300,
      step: 10,
      card1Label: 'كفاءة توزيع الرشاش المحوري البيفوت',
      card1Value: level === 'basic' ? '%60' : level === 'hybrid' ? '%85' : '%96',
      card1Badge: 'انتظام ري',
      card2Label: 'زيادة نسبة البروتين في الحشة',
      card2Value: level === 'basic' ? '%17' : level === 'hybrid' ? '%20.5' : '%23',
      card2Badge: 'جودة العلف',
      card3Label: 'العائد السنوي الإضافي من المحصول',
      card3Value: `${(scale * (level === 'basic' ? 3100 : level === 'hybrid' ? 7200 : 11500)).toLocaleString()} ج.م`,
      card3Sub: 'بناءً على جدولة موعد الحش المثالي وزيادة عدد الحشات السنوية.',
      card4Label: 'المستشعرات وأجهزة البيفوت',
      card4Value: `${Math.max(1, Math.round(scale / 40))} بيفوت ذكي`,
      card4Sub: 'مع مجسات ملوحة ورطوبة التربة وعداد التدفق الكهرومغناطيسي.',
    }
  } else if (farmType === 'cattle') {
    typeConfig = {
      scaleLabel: 'حجم قطيع الأبقار والأغنام',
      unit: 'رأس ماشية',
      min: 20,
      max: 500,
      step: 10,
      card1Label: 'زيادة إنتاجية الحليب اليومية',
      card1Value: level === 'basic' ? '+8%' : level === 'hybrid' ? '+18%' : '+28%',
      card1Badge: 'إنتاج إضافي',
      card2Label: 'دقة اكتشاف الشبق والأمراض قبل 24 س',
      card2Value: level === 'basic' ? '%50' : level === 'hybrid' ? '%86' : '%98',
      card2Badge: 'صحة القطيع',
      card3Label: 'التوفير في تكاليف العلاج والأعلاف',
      card3Value: `${(scale * (level === 'basic' ? 850 : level === 'hybrid' ? 2400 : 4200)).toLocaleString()} ج.م`,
      card3Sub: 'تقليل أيام الفقد التناسلي وخفض استهلاك المضادات الحيوية.',
      card4Label: 'الأطواق والأقراط الذكية',
      card4Value: `${scale} طوق / حلق RFID`,
      card4Sub: 'رصد لحظي لمعدل الاجترار والحرارة وتتبع الوزن الأوتوماتيكي.',
    }
  } else if (farmType === 'poultry') {
    typeConfig = {
      scaleLabel: 'سعة عنبر الدواجن (تسمين / بياض)',
      unit: 'ألف طائر',
      min: 5,
      max: 100,
      step: 5,
      card1Label: 'تحسين معامل التحويل الغذائي FCR',
      card1Value: level === 'basic' ? '1.65' : level === 'hybrid' ? '1.52' : '1.44',
      card1Badge: 'كفاءة علف',
      card2Label: 'خفض معدل النفوق في الدورة',
      card2Value: level === 'basic' ? '%4.8' : level === 'hybrid' ? '%2.5' : '%1.2',
      card2Badge: 'أمان حيوي',
      card3Label: 'صافي الوفر المحقق للدورة الواحدة',
      card3Value: `${(scale * (level === 'basic' ? 4500 : level === 'hybrid' ? 12000 : 21000)).toLocaleString()} ج.م`,
      card3Sub: 'من خلال ضبط تبريد العنابر وتقليل هدر الأعلاف واستقرار الأوزان.',
      card4Label: 'حساسات العنابر والصوامع',
      card4Value: `${Math.round(scale * 1.5 + 4)} حساس رقمي`,
      card4Sub: 'غاز الأمونيا، الحرارة، الرطوبة، وموازين السحب اللحظي للعلف.',
    }
  }

  return (
    <div className="sim-3d-section">
      <div className="sim-header">
        <span className="sim-tag">محاكي الإنتاجية وعائد الاستثمار الزراعي</span>
        <h2 className="sim-title">
          اختر نوع مزرعتك وشاهد القيمة الرقمية المباشرة
        </h2>
        <p className="sim-desc">
          نحن في «قريب» لا نبيع برامج نظرية؛ بل نبني أنظمة مخصصة لطبيعة محصولك ومواشيك لزيادة الإنتاجية وتقليل التكاليف.
        </p>

        {/* Farm Type Selector Buttons */}
        <div className="sim-farm-types-row">
          {[
            { id: 'palm', label: 'نخيل وفواكه', icon: IconPalm, desc: 'سوسة، ري، إنتاجية' },
            { id: 'alfalfa', label: 'برسيم وأعلاف', icon: IconSprout, desc: 'بيفوت، حش، بروتين' },
            { id: 'cattle', label: 'أبقار وأغنام', icon: IconCow, desc: 'حليب، تسمين، أطواق' },
            { id: 'poultry', label: 'دواجن وتسمين', icon: IconBird, desc: 'عنابر، أمونيا، FCR' },
          ].map((item) => {
            const Icon = item.icon
            const isSel = farmType === item.id
            return (
              <button
                key={item.id}
                type="button"
                className={`sim-type-btn ${isSel ? 'active' : ''}`}
                onClick={() => {
                  setFarmType(item.id)
                  soundFx.playWarp()
                  if (item.id === 'palm' || item.id === 'alfalfa') setScale(30)
                  else if (item.id === 'cattle') setScale(80)
                  else if (item.id === 'poultry') setScale(25)
                }}
              >
                <div className="sim-type-icon-box">
                  <Icon size={22} />
                </div>
                <strong>{item.label}</strong>
                <small>{item.desc}</small>
              </button>
            )
          })}
        </div>
      </div>

      <div className="sim-grid">
        {/* Controls Column */}
        <div className="sim-controls">
          {/* Slider for Farm Scale */}
          <div className="sim-control-box">
            <div className="sim-control-head">
              <label htmlFor="sim-scale-slider">{typeConfig.scaleLabel}</label>
              <span className="sim-val">
                {scale} {typeConfig.unit}
              </span>
            </div>
            <input
              id="sim-scale-slider"
              type="range"
              min={typeConfig.min}
              max={typeConfig.max}
              step={typeConfig.step}
              value={scale}
              onChange={(e) => {
                setScale(Number(e.target.value))
                soundFx.playClick()
              }}
              className="sim-slider"
            />
            <div className="sim-range-labels">
              <span>{typeConfig.min} {typeConfig.unit}</span>
              <span>{Math.round((typeConfig.min + typeConfig.max) / 2)} {typeConfig.unit}</span>
              <span>{typeConfig.max}+ {typeConfig.unit}</span>
            </div>
          </div>

          {/* Level Switcher */}
          <div className="sim-control-box">
            <label className="sim-lbl-block">مستوى الأتمتة والربط المطلوب</label>
            <div className="sim-level-tabs">
              {[
                { id: 'basic', label: 'بداية تحول', desc: 'متابعة وتنبيهات' },
                { id: 'hybrid', label: 'تشغيل هجين', desc: 'أجهزة + سحابة' },
                { id: 'smart', label: 'أتمتة متكاملة', desc: 'تحكم وذكاء AI' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  type="button"
                  className={`sim-level-btn ${level === tab.id ? 'active' : ''}`}
                  onClick={() => {
                    setLevel(tab.id)
                    soundFx.playWarp()
                  }}
                >
                  <strong>{tab.label}</strong>
                  <small>{tab.desc}</small>
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Live Output 3D Cards */}
        <div className="sim-results">
          <div className="sim-cards-row">
            <Card3D className="sim-card">
              <div className="sim-card-icon emerald">
                <IconZap size={22} />
              </div>
              <span className="sim-card-lbl">{typeConfig.card1Label}</span>
              <div className="sim-card-num-row">
                <strong className="sim-card-num emerald-text">{typeConfig.card1Value}</strong>
                <span className="sim-card-badge">{typeConfig.card1Badge}</span>
              </div>
            </Card3D>

            <Card3D className="sim-card">
              <div className="sim-card-icon cyan">
                <IconDroplets size={22} />
              </div>
              <span className="sim-card-lbl">{typeConfig.card2Label}</span>
              <div className="sim-card-num-row">
                <strong className="sim-card-num cyan-text">{typeConfig.card2Value}</strong>
                <span className="sim-card-badge">{typeConfig.card2Badge}</span>
              </div>
            </Card3D>
          </div>

          <div className="sim-cards-row">
            <Card3D className="sim-card highlight">
              <div className="sim-card-icon amber">
                <IconTrendingUp size={22} />
              </div>
              <span className="sim-card-lbl">{typeConfig.card3Label}</span>
              <div className="sim-card-num-row">
                <strong className="sim-card-num amber-text">
                  {typeConfig.card3Value}
                </strong>
              </div>
              <p className="sim-card-sub">{typeConfig.card3Sub}</p>
            </Card3D>

            <Card3D className="sim-card">
              <div className="sim-card-icon purple">
                <IconShieldCheck size={22} />
              </div>
              <span className="sim-card-lbl">{typeConfig.card4Label}</span>
              <div className="sim-card-num-row">
                <strong className="sim-card-num purple-text">{typeConfig.card4Value}</strong>
              </div>
              <p className="sim-card-sub">{typeConfig.card4Sub}</p>
            </Card3D>
          </div>

          <div className="sim-bottom-notice">
            <IconShieldCheck size={18} className="emerald-text" />
            <span>
              أنظمة «قريب» تبدأ معك بحلول عملية وملموسة على مقاس مشروعك وميزانيتك، وتتوسع مع زيادة إنتاجيتك دون إعادة هيكلة.
            </span>
          </div>
        </div>
      </div>
    </div>
  )
}
