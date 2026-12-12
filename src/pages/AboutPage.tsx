import { motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  CircleDashed,
  Cpu,
  Database,
  FlaskConical,
  Layers,
  Lock,
  Sparkles,
} from 'lucide-react'
import { LinkButton } from '@/components/ui/LinkButton'

const fadeUp = {
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-60px' },
  transition: { duration: 0.45, ease: 'easeOut' as const },
}

const principles = [
  {
    title: 'Experiment first',
    body: 'Interface harus mengundang percobaan kedua. Randomize, undo, bandingkan, dan coba hal yang salah dengan sengaja.',
  },
  {
    title: 'Real-time feedback',
    body: 'Perubahan parameter langsung terlihat di canvas. Tanpa render queue, tanpa tombol submit, tanpa ruang tunggu.',
  },
  {
    title: 'Creative freedom',
    body: 'Efek adalah layer dengan kontrol terbuka, bukan filter black-box. Urutan, seed, dan intensitas semuanya tetap di tanganmu.',
  },
  {
    title: 'Local-first',
    body: 'Gambarmu diproses di browser. Project hidup di IndexedDB perangkat ini sampai kamu memilih untuk mengekspornya.',
  },
]

const stack = [
  {
    label: 'Frontend',
    items: ['React', 'TypeScript', 'Vite', 'Tailwind CSS'],
  },
  {
    label: 'Interface',
    items: ['Zustand', 'Framer Motion', 'Lucide', 'Space Grotesk', 'JetBrains Mono'],
  },
  {
    label: 'Rendering',
    items: ['Canvas API', 'ImageData pipeline', 'Offscreen export'],
  },
  {
    label: 'Storage',
    items: ['IndexedDB', 'Local-first assets', 'PNG / JPG export'],
  },
]

const roadmap = [
  {
    phase: 'Phase 1',
    title: 'Foundation',
    status: 'Shipped',
    done: true,
    items: [
      'Setup React + TypeScript + Vite',
      'Engine canvas dan pipeline efek',
      'Upload gambar dengan validasi',
      'Enam efek visual yang bisa ditumpuk',
      'Kontrol parameter live dan export',
    ],
  },
  {
    phase: 'Phase 2',
    title: 'Creative tools',
    status: 'Shipped',
    done: true,
    items: [
      'Undo, redo, reset, dan enable/disable',
      'Perbandingan before / after',
      'Delapan preset pilihan',
      'Generator eksperimen random',
      'Export PNG dan JPG',
    ],
  },
  {
    phase: 'Phase 3',
    title: 'Generative lab',
    status: 'In progress',
    done: false,
    items: [
      'Particle field, orbital rings, signal lattice',
      'Visual reproducible berbasis seed',
      'Preview animasi dan export PNG',
      'Kirim hasil generatif ke Studio',
      'Generator GPU shader menyusul',
    ],
  },
  {
    phase: 'Phase 4',
    title: 'Project management',
    status: 'In progress',
    done: false,
    items: [
      'Penyimpanan project di IndexedDB',
      'Thumbnail dan penyimpanan source asset',
      'Buka dan hapus project tersimpan',
      'Versioning project dan helper validasi',
      'UI import / export JSON menyusul',
    ],
  },
]

export function AboutPage() {
  return (
    <div>
      <section className="relative overflow-hidden border-b border-white/5">
        <div
          className="grid-lines pointer-events-none absolute inset-0 opacity-60"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -right-24 top-0 h-96 w-96 rounded-full opacity-40 blur-[110px]"
          style={{ background: 'radial-gradient(circle, rgba(139,92,246,0.35), transparent 70%)' }}
          aria-hidden="true"
        />
        <div className="relative mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
          <motion.div {...fadeUp} className="max-w-3xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
              About Glitch Lab
            </p>
            <h1 className="mt-3 text-3xl font-semibold leading-tight tracking-tight text-bone-50 sm:text-5xl">
              Tempat untuk bereksperimen, mengganggu sinyal, dan menciptakan sesuatu yang tak
              terduga.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-bone-400 sm:text-base">
              Glitch Lab adalah playground kreatif interaktif untuk manipulasi gambar dan seni
              generatif. Upload sumbermu sendiri atau bangun visual dari seed, tumpuk efek digital,
              atur semuanya secara real-time, lalu bawa hasilnya pergi.
            </p>
          </motion.div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-white/5 bg-ink-900/50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-ink-950 text-acid-400">
                <FlaskConical className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold text-bone-50">What it is</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bone-400">
              Bukan aplikasi filter. Bukan juga design suite lengkap. Glitch Lab ada di antara
              keduanya: bench fokus untuk interferensi visual, tempat effect stack terlihat jelas,
              parameter jujur, dan setiap hasil bisa dibongkar lagi.
            </p>
            <p className="mt-3 text-sm leading-relaxed text-bone-400">
              Produk ini dibangun di sekitar satu loop. Semua yang ada di interface melayani loop
              itu.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-1.5">
              {['Create', 'Experiment', 'Adjust', 'Preview', 'Save', 'Export'].map(
                (step, index) => (
                  <span key={step} className="flex items-center gap-1.5">
                    <span className="rounded-md border border-white/10 bg-ink-950 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.12em] text-bone-300">
                      {step}
                    </span>
                    {index < 5 ? (
                      <ArrowRight className="h-3 w-3 text-bone-600" aria-hidden="true" />
                    ) : null}
                  </span>
                ),
              )}
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            className="rounded-2xl border border-white/5 bg-ink-900/50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-ink-950 text-neon-400">
                <Layers className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold text-bone-50">Built around the stack</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bone-400">
              Setiap efek adalah layer terisolasi dengan parameter dan status enabled-nya sendiri.
              Satu efek yang gagal akan ditangkap dan dilewati, bukan menjatuhkan render.
            </p>
            <ul className="mt-4 space-y-2 text-[13px] text-bone-400">
              {[
                'Urutan berpengaruh — geser layer naik atau turun',
                'Setting tetap tersimpan saat efek dimatikan',
                'Riwayat undo mencakup perubahan struktur dan parameter',
              ].map((item) => (
                <li key={item} className="flex gap-2">
                  <span
                    className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-acid-400"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-900/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
              Principles
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-bone-50 sm:text-3xl">
              Empat aturan yang selalu jadi pegangan produk ini.
            </h2>
          </motion.div>
          <div className="mt-8 grid gap-3 sm:grid-cols-2">
            {principles.map((principle, index) => (
              <motion.div
                key={principle.title}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.05 }}
                className="rounded-xl border border-white/5 bg-ink-950/50 p-5"
              >
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-600">
                  0{index + 1}
                </p>
                <h3 className="mt-2 text-base font-semibold text-bone-50">{principle.title}</h3>
                <p className="mt-1.5 text-[13px] leading-relaxed text-bone-400">{principle.body}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <motion.div {...fadeUp}>
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-neon-400">
              Technology
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-bone-50 sm:text-3xl">
              Stack kecil, alat tajam.
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-bone-400">
              Canvas 2D membuat MVP tetap mudah dipahami dan cukup cepat untuk editing live.
              Pipeline efek dipisahkan dari interface, jadi renderer WebGL bisa ditambahkan nanti
              tanpa menulis ulang editor.
            </p>
            <div className="mt-6 flex items-center gap-2 rounded-xl border border-white/5 bg-ink-900/50 px-4 py-3">
              <Cpu className="h-4 w-4 shrink-0 text-acid-400" aria-hidden="true" />
              <p className="text-[12px] leading-relaxed text-bone-400">
                Export dirender hingga 4096 px. Preview dibatasi terpisah agar slider tetap
                responsif.
              </p>
            </div>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            className="grid gap-3 sm:grid-cols-2"
          >
            {stack.map((group) => (
              <div key={group.label} className="rounded-xl border border-white/5 bg-ink-900/50 p-4">
                <p className="font-mono text-[9px] uppercase tracking-[0.18em] text-bone-500">
                  {group.label}
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/10 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-bone-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="border-y border-white/5 bg-ink-900/30">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <motion.div {...fadeUp} className="max-w-2xl">
            <p className="font-mono text-[10px] uppercase tracking-[0.22em] text-acid-400">
              Roadmap
            </p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight text-bone-50 sm:text-3xl">
              Apa yang sudah jadi, apa yang berikutnya.
            </h2>
          </motion.div>

          <div className="mt-8 grid gap-3 md:grid-cols-2">
            {roadmap.map((phase, index) => (
              <motion.div
                key={phase.phase}
                {...fadeUp}
                transition={{ ...fadeUp.transition, delay: index * 0.05 }}
                className="rounded-xl border border-white/5 bg-ink-950/50 p-5"
              >
                <div className="flex items-center justify-between gap-3">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-bone-500">
                    {phase.phase}
                  </p>
                  <span
                    className={
                      phase.done
                        ? 'inline-flex items-center gap-1 rounded-full border border-acid-400/30 bg-acid-400/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-acid-300'
                        : 'inline-flex items-center gap-1 rounded-full border border-neon-400/30 bg-neon-500/10 px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.12em] text-neon-300'
                    }
                  >
                    {phase.done ? (
                      <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    ) : (
                      <CircleDashed className="h-3 w-3" aria-hidden="true" />
                    )}
                    {phase.status}
                  </span>
                </div>
                <h3 className="mt-2 text-base font-semibold text-bone-50">{phase.title}</h3>
                <ul className="mt-3 space-y-1.5">
                  {phase.items.map((item) => (
                    <li key={item} className="flex gap-2 text-[12px] leading-relaxed text-bone-400">
                      <span
                        className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-bone-600"
                        aria-hidden="true"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="grid gap-4 lg:grid-cols-[1fr_1fr]">
          <motion.div
            {...fadeUp}
            className="rounded-2xl border border-white/5 bg-ink-900/50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-ink-950 text-acid-400">
                <Lock className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold text-bone-50">Privacy and data</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bone-400">
              Di versi ini, gambar tidak pernah meninggalkan perangkatmu. Tidak ada akun, tidak ada
              endpoint upload, dan tidak ada analytics yang terikat ke karyamu. Project tersimpan di
              browser dan bisa hilang kalau site data dibersihkan.
            </p>
          </motion.div>

          <motion.div
            {...fadeUp}
            transition={{ ...fadeUp.transition, delay: 0.08 }}
            className="rounded-2xl border border-white/5 bg-ink-900/50 p-6 sm:p-8"
          >
            <div className="flex items-center gap-2.5">
              <span className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-ink-950 text-neon-400">
                <Database className="h-4 w-4" aria-hidden="true" />
              </span>
              <h2 className="text-lg font-semibold text-bone-50">Storage, honestly</h2>
            </div>
            <p className="mt-4 text-sm leading-relaxed text-bone-400">
              Local storage punya batas. Alur simpan melaporkan kegagalan alih-alih berpura-pura
              project sudah ditulis, dan gambar sumber dikompres sebelum disimpan. Export gambar
              final kapan pun hasilnya penting.
            </p>
          </motion.div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-white/10 bg-ink-900/70 p-6 sm:p-8">
          <div>
            <h2 className="text-xl font-semibold text-bone-50">
              Cukup baca-bacanya. Ayo rusak sesuatu.
            </h2>
            <p className="mt-1.5 text-sm text-bone-400">
              Canvas sudah menunggu, dan undo ada bukan tanpa alasan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LinkButton
              to="/studio"
              variant="primary"
              leadingIcon={<Sparkles className="h-4 w-4" aria-hidden="true" />}
            >
              Open Studio
            </LinkButton>
            <LinkButton
              to="/generative"
              variant="secondary"
              leadingIcon={<FlaskConical className="h-4 w-4" aria-hidden="true" />}
            >
              Generative Lab
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  )
}
