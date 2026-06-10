import { ArrowRight, Check, Dumbbell, ShieldCheck, Star, Trophy, UserRound } from 'lucide-react'
import { plans, reviews, schedule, trainers } from '@/lib/data'

const nav = ['Главная', 'Расписание', 'Тренеры', 'Тарифы', 'Отзывы', 'Контакты']

function Logo() {
  return (
    <div className="flex items-center gap-3">
      <div className="relative h-11 w-11 overflow-hidden rounded-2xl border border-white/10 bg-white/10 shadow-glow">
        <div className="absolute left-2 top-3 h-5 w-8 -skew-x-12 rounded-br-3xl rounded-tl-3xl bg-shark-cyan" />
        <div className="absolute bottom-2 left-3 h-2 w-5 rounded-full bg-shark-black" />
      </div>
      <div>
        <div className="text-xl font-black tracking-[0.22em]">SHARK</div>
        <div className="text-[10px] uppercase tracking-[0.35em] text-shark-steel">Fitness Club</div>
      </div>
    </div>
  )
}

function SectionTitle({ eyebrow, title, text }: { eyebrow: string; title: string; text: string }) {
  return (
    <div className="mx-auto mb-12 max-w-3xl text-center">
      <p className="mb-3 text-sm font-bold uppercase tracking-[0.35em] text-shark-cyan">{eyebrow}</p>
      <h2 className="text-3xl font-black tracking-tight md:text-5xl">{title}</h2>
      <p className="mt-5 text-lg text-shark-steel">{text}</p>
    </div>
  )
}

export default function Home() {
  return (
    <main className="min-h-screen overflow-hidden bg-shark-black text-shark-ice">
      <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-shark-black/75 backdrop-blur-xl">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4">
          <Logo />
          <nav className="hidden items-center gap-7 text-sm font-semibold text-shark-steel lg:flex">
            {nav.map((item) => (
              <a key={item} href={`#${item.toLowerCase()}`} className="transition hover:text-white">{item}</a>
            ))}
          </nav>
          <a href="#пробная" className="rounded-full bg-shark-cyan px-5 py-3 text-sm font-black text-shark-black transition hover:scale-105">Пробная тренировка</a>
        </div>
      </header>

      <section id="главная" className="relative bg-grid pt-32">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_70%_15%,rgba(41,211,255,.25),transparent_35%),linear-gradient(180deg,transparent,#050608_88%)]" />
        <div className="relative mx-auto grid max-w-7xl items-center gap-12 px-5 pb-24 pt-14 lg:grid-cols-[1.05fr_.95fr]">
          <div>
            <div className="mb-6 inline-flex rounded-full border border-white/10 bg-white/5 px-4 py-2 text-sm text-shark-steel">
              Премиальный фитнес-клуб для сильных, уверенных и успешных
            </div>
            <h1 className="text-5xl font-black leading-[0.95] tracking-tight md:text-7xl">
              Стань сильнее. <span className="text-gradient">Двигайся как SHARK.</span>
            </h1>
            <p className="mt-7 max-w-2xl text-xl leading-8 text-shark-steel">
              SHARK Fitness Club — это тренажерный зал, групповые программы, персональные тренеры, семейные тарифы и личный кабинет для контроля результата.
            </p>
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">
              <a href="#тарифы" className="inline-flex items-center justify-center gap-2 rounded-full bg-white px-7 py-4 font-black text-shark-black transition hover:scale-105">Купить абонемент <ArrowRight size={18} /></a>
              <a href="#пробная" className="inline-flex items-center justify-center gap-2 rounded-full border border-white/15 px-7 py-4 font-black text-white transition hover:bg-white/10">Записаться на пробное</a>
            </div>
            <div className="mt-10 grid max-w-xl grid-cols-3 gap-4">
              {[['24/7', 'доступ'], ['14+', 'возраст'], ['3', 'зоны клуба']].map(([num, label]) => (
                <div key={num} className="card rounded-3xl p-5 text-center">
                  <div className="text-3xl font-black">{num}</div>
                  <div className="text-sm text-shark-steel">{label}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="relative">
            <div className="absolute -inset-8 rounded-[3rem] bg-shark-cyan/10 blur-3xl" />
            <div className="card relative overflow-hidden rounded-[3rem] p-6">
              <div className="h-[520px] rounded-[2rem] bg-[linear-gradient(135deg,rgba(41,211,255,.25),rgba(255,255,255,.03)),url('https://images.unsplash.com/photo-1534438327276-14e5300c3a48?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center" />
              <div className="absolute bottom-10 left-10 right-10 rounded-3xl border border-white/10 bg-shark-black/80 p-6 backdrop-blur-xl">
                <p className="text-sm uppercase tracking-[0.35em] text-shark-cyan">Performance</p>
                <p className="mt-2 text-2xl font-black">Тренировки, которые продают результат</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-5 py-20">
        <div className="grid gap-5 md:grid-cols-3">
          {[
            [Dumbbell, 'Сила и форма', 'Зал с базовыми и современными тренажерами для прогресса без лишнего пафоса.'],
            [ShieldCheck, 'Безопасность', 'Тренеры помогают с техникой и нагрузкой, особенно новым клиентам и подросткам 14+.'],
            [Trophy, 'Результат', 'Личный кабинет, расписание и контроль посещений помогают удерживать мотивацию.'],
          ].map(([Icon, title, text]: any) => (
            <div key={title} className="card rounded-[2rem] p-7">
              <Icon className="mb-5 text-shark-cyan" size={34} />
              <h3 className="text-2xl font-black">{title}</h3>
              <p className="mt-3 text-shark-steel">{text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="расписание" className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Расписание" title="Тренировки на неделю" text="Быстрая запись на занятия, понятные направления и удобное расписание для клиентов клуба." />
        <div className="overflow-hidden rounded-[2rem] border border-white/10">
          {schedule.map((row) => (
            <div key={row.join('-')} className="grid grid-cols-2 gap-4 border-b border-white/10 bg-white/[0.03] p-5 last:border-b-0 md:grid-cols-4">
              <strong>{row[0]}</strong><span className="text-shark-cyan">{row[1]}</span><span>{row[2]}</span><span className="text-shark-steel">{row[3]}</span>
            </div>
          ))}
        </div>
      </section>

      <section id="тренеры" className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Команда" title="Тренеры SHARK" text="Лица клуба: уверенные, экспертные, внимательные к технике и результату клиента." />
        <div className="grid gap-5 md:grid-cols-3">
          {trainers.map((trainer) => (
            <div key={trainer.name} className="card rounded-[2rem] p-7">
              <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-3xl bg-shark-cyan/15 text-shark-cyan"><UserRound size={34} /></div>
              <h3 className="text-2xl font-black">{trainer.name}</h3>
              <p className="mt-1 font-bold text-shark-cyan">{trainer.role} · {trainer.experience}</p>
              <p className="mt-4 text-shark-steel">{trainer.text}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="тарифы" className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Тарифы" title="Абонементы, которые легко купить онлайн" text="MVP уже содержит блок тарифов и CTA. Следующим шагом можно подключить оплату и личный кабинет." />
        <div className="grid gap-5 lg:grid-cols-3">
          {plans.map((plan) => (
            <div key={plan.name} className={`card rounded-[2rem] p-8 ${plan.name === 'Shark Pro' ? 'border-shark-cyan shadow-glow' : ''}`}>
              <div className="mb-4 inline-flex rounded-full bg-white/10 px-4 py-2 text-sm font-bold text-shark-cyan">{plan.tag}</div>
              <h3 className="text-3xl font-black">{plan.name}</h3>
              <div className="mt-4 text-4xl font-black">{plan.price}<span className="text-base text-shark-steel"> / мес.</span></div>
              <ul className="mt-7 space-y-3">
                {plan.features.map((feature) => (
                  <li key={feature} className="flex gap-3 text-shark-steel"><Check className="mt-1 shrink-0 text-shark-cyan" size={18} />{feature}</li>
                ))}
              </ul>
              <a href="#пробная" className="mt-8 inline-flex w-full items-center justify-center rounded-full bg-shark-cyan px-6 py-4 font-black text-shark-black transition hover:scale-105">Выбрать тариф</a>
            </div>
          ))}
        </div>
      </section>

      <section id="отзывы" className="mx-auto max-w-7xl px-5 py-20">
        <SectionTitle eyebrow="Отзывы" title="Клиенты чувствуют атмосферу" text="Блок доверия для продаж: отзывы, результаты, истории трансформации и социальное доказательство." />
        <div className="grid gap-5 md:grid-cols-3">
          {reviews.map((review) => (
            <div key={review.name} className="card rounded-[2rem] p-7">
              <div className="mb-4 flex gap-1 text-shark-gold">{Array.from({ length: 5 }).map((_, i) => <Star key={i} fill="currentColor" size={18} />)}</div>
              <p className="text-shark-steel">“{review.text}”</p>
              <p className="mt-5 font-black">{review.name}</p>
            </div>
          ))}
        </div>
      </section>

      <section id="пробная" className="mx-auto max-w-5xl px-5 py-20">
        <div className="card rounded-[3rem] p-8 md:p-12">
          <SectionTitle eyebrow="Пробная тренировка" title="Оставь заявку — менеджер свяжется с тобой" text="Форма пока демонстрационная. Позже подключим отправку заявок в базу данных, Telegram или CRM." />
          <form className="grid gap-4 md:grid-cols-3">
            <input className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none focus:border-shark-cyan" placeholder="Имя" />
            <input className="rounded-2xl border border-white/10 bg-white/5 px-5 py-4 outline-none focus:border-shark-cyan" placeholder="Телефон" />
            <button className="rounded-2xl bg-white px-5 py-4 font-black text-shark-black transition hover:scale-105">Записаться</button>
          </form>
        </div>
      </section>

      <footer id="контакты" className="border-t border-white/10 px-5 py-12">
        <div className="mx-auto flex max-w-7xl flex-col gap-6 md:flex-row md:items-center md:justify-between">
          <Logo />
          <div className="text-shark-steel">Москва, ул. Сильных, 7 · +7 999 000-00-00 · hello@sharkfit.ru</div>
        </div>
      </footer>
    </main>
  )
}
