import { ArrowRight, CheckCircle2, CircleDashed } from 'lucide-react'
import { LinkButton } from '@/components/ui/LinkButton'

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
    status: 'Shipped',
    done: true,
    items: [
      'Particle field, orbital rings, signal lattice',
      'Visual reproducible berbasis seed',
      'Preview animasi dan export PNG',
      'Kirim hasil generatif ke Studio',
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

const loop = ['Create', 'Experiment', 'Adjust', 'Preview', 'Save', 'Export']

export function AboutPage() {
  return (
    <div>
      <section className="border-b border-white/10">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-16 sm:px-6 lg:grid-cols-[1.45fr_0.55fr] lg:gap-16 lg:py-24">
          <div>
            <h1 className="max-w-3xl text-3xl font-semibold leading-[1.05] tracking-[-0.03em] text-bone-50 sm:text-5xl">
              Tempat untuk bereksperimen, mengganggu sinyal, dan menciptakan sesuatu yang tak
              terduga.
            </h1>
            <p className="mt-5 max-w-2xl text-sm leading-relaxed text-bone-400 sm:text-base">
              Glitch Lab adalah playground kreatif interaktif untuk manipulasi gambar dan seni
              generatif. Upload sumbermu sendiri atau bangun visual dari seed, tumpuk efek digital,
              atur semuanya secara real-time, lalu bawa hasilnya pergi.
            </p>
          </div>

          <dl className="self-end border-t border-white/10 text-[13px]">
            {[
              ['Rendering', 'Canvas 2D'],
              ['Storage', 'IndexedDB'],
              ['Effects', '6 stackable'],
              ['Presets', '8 curated'],
              ['Backend', 'None'],
            ].map(([label, value]) => (
              <div
                key={label}
                className="flex items-baseline justify-between gap-4 border-b border-white/10 py-2.5"
              >
                <dt className="text-bone-500">{label}</dt>
                <dd className="font-mono text-[12px] tabular-nums text-bone-200">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-24">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
          <h2 className="text-3xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-4xl">
            Bukan aplikasi filter.
          </h2>
          <div>
            <p className="text-[15px] leading-relaxed text-bone-400">
              Bukan juga design suite lengkap. Glitch Lab ada di antara keduanya: bench fokus untuk
              interferensi visual, tempat effect stack terlihat jelas, parameter jujur, dan setiap
              hasil bisa dibongkar lagi.
            </p>
            <p className="mt-4 text-[15px] leading-relaxed text-bone-400">
              Produk ini dibangun di sekitar satu loop. Semua yang ada di interface melayani loop
              itu.
            </p>
            <div className="mt-7 flex flex-wrap items-center gap-x-2 gap-y-1 border-t border-white/10 pt-5 text-[12px] text-bone-300">
              {loop.map((step, index) => (
                <span key={step} className="flex items-center gap-2">
                  <span>{step}</span>
                  {index < loop.length - 1 ? (
                    <ArrowRight className="h-3 w-3 text-bone-600" aria-hidden="true" />
                  ) : null}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20 lg:py-20">
          <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-3xl">
            Setiap efek adalah layer terisolasi.
          </h2>
          <div>
            <p className="text-[15px] leading-relaxed text-bone-400">
              Setiap efek punya parameter dan status enabled-nya sendiri. Satu efek yang gagal akan
              ditangkap dan dilewati, bukan menjatuhkan render.
            </p>
            <ul className="mt-6 border-t border-white/10">
              {[
                'Urutan berpengaruh — geser layer naik atau turun',
                'Setting tetap tersimpan saat efek dimatikan',
                'Riwayat undo mencakup perubahan struktur dan parameter',
              ].map((item) => (
                <li
                  key={item}
                  className="flex gap-3 border-b border-white/10 py-3 text-[13px] leading-relaxed text-bone-300"
                >
                  <span
                    className="mt-2 h-1 w-1 shrink-0 rounded-full bg-acid-400"
                    aria-hidden="true"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-3xl">
          Empat aturan yang selalu jadi pegangan produk ini.
        </h2>
        <div className="mt-8 border-t border-white/10">
          {principles.map((principle) => (
            <div
              key={principle.title}
              className="grid gap-2 border-b border-white/10 py-6 sm:grid-cols-[240px_1fr] sm:gap-8"
            >
              <h3 className="text-[15px] font-semibold text-bone-50">{principle.title}</h3>
              <p className="text-sm leading-relaxed text-bone-400">{principle.body}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40">
        <div className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
          <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
            <div>
              <h2 className="text-2xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-3xl">
                Stack kecil, alat tajam.
              </h2>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-bone-400">
                Canvas 2D membuat MVP tetap mudah dipahami dan cukup cepat untuk editing live.
                Pipeline efek dipisahkan dari interface, jadi renderer WebGL bisa ditambahkan nanti
                tanpa menulis ulang editor.
              </p>
              <p className="mt-5 border-t border-white/10 pt-4 text-[12px] leading-relaxed text-bone-500">
                Export dirender hingga 4096 px. Preview dibatasi terpisah agar slider tetap
                responsif.
              </p>
            </div>

            <dl className="border-t border-white/10">
              {stack.map((group) => (
                <div
                  key={group.label}
                  className="grid gap-1 border-b border-white/10 py-4 sm:grid-cols-[110px_1fr] sm:gap-5"
                >
                  <dt className="text-[12px] font-semibold text-bone-500">{group.label}</dt>
                  <dd className="text-[13px] leading-relaxed text-bone-300">
                    {group.items.join(' · ')}
                  </dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:py-20">
        <h2 className="max-w-2xl text-2xl font-semibold leading-tight tracking-[-0.02em] text-bone-50 sm:text-3xl">
          Apa yang sudah jadi, apa yang berikutnya.
        </h2>

        <div className="mt-8 border-t border-white/10">
          {roadmap.map((phase) => {
            const status = (
              <span
                className={
                  phase.done
                    ? 'flex items-start gap-1.5 text-[11px] font-medium text-acid-300'
                    : 'flex items-start gap-1.5 text-[11px] font-medium text-neon-300'
                }
              >
                {phase.done ? (
                  <CheckCircle2 className="mt-px h-3 w-3" aria-hidden="true" />
                ) : (
                  <CircleDashed className="mt-px h-3 w-3" aria-hidden="true" />
                )}
                {phase.status}
              </span>
            )

            return (
              <div
                key={phase.phase}
                className="grid gap-5 border-b border-white/10 py-6 lg:grid-cols-[150px_1fr_110px] lg:gap-10"
              >
                <div className="flex items-start justify-between gap-4 lg:block">
                  <div>
                    <p className="text-[11px] font-semibold text-bone-500">{phase.phase}</p>
                    <h3 className="mt-1 text-[15px] font-semibold text-bone-50">{phase.title}</h3>
                  </div>
                  <div className="lg:hidden">{status}</div>
                </div>
                <ul className="grid gap-x-8 gap-y-1.5 sm:grid-cols-2">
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
                <div className="hidden lg:block lg:justify-self-end">{status}</div>
              </div>
            )
          })}
        </div>
        <p className="mt-5 max-w-2xl text-[12px] leading-relaxed text-bone-500">
          Catatan: generator GPU shader belum dikerjakan dan tetap terbuka di luar Phase 3.
        </p>
      </section>

      <section className="border-y border-white/10 bg-ink-900/40">
        <div className="mx-auto grid w-full max-w-7xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-2 md:gap-16 lg:py-20">
          <div>
            <h2 className="text-lg font-semibold text-bone-50">Privacy and data</h2>
            <p className="mt-3 text-sm leading-relaxed text-bone-400">
              Di versi ini, gambar tidak pernah meninggalkan perangkatmu. Tidak ada akun, tidak ada
              endpoint upload, dan tidak ada analytics yang terikat ke karyamu. Project tersimpan di
              browser dan bisa hilang kalau site data dibersihkan.
            </p>
          </div>
          <div className="border-t border-white/10 pt-8 md:border-t-0 md:pt-0">
            <h2 className="text-lg font-semibold text-bone-50">Storage, honestly</h2>
            <p className="mt-3 text-sm leading-relaxed text-bone-400">
              Local storage punya batas. Alur simpan melaporkan kegagalan alih-alih berpura-pura
              project sudah ditulis, dan gambar sumber dikompres sebelum disimpan. Export gambar
              final kapan pun hasilnya penting.
            </p>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-7xl px-4 py-14 sm:px-6 lg:py-20">
        <div className="flex flex-wrap items-end justify-between gap-6 border-t border-white/10 pt-8">
          <div>
            <h2 className="text-2xl font-semibold tracking-[-0.02em] text-bone-50">
              Cukup baca-bacanya. Ayo rusak sesuatu.
            </h2>
            <p className="mt-1.5 text-sm text-bone-400">
              Canvas sudah menunggu, dan undo ada bukan tanpa alasan.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            <LinkButton to="/studio" variant="primary">
              Open Studio
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </LinkButton>
            <LinkButton to="/generative" variant="secondary">
              Generative Lab
            </LinkButton>
          </div>
        </div>
      </section>
    </div>
  )
}
