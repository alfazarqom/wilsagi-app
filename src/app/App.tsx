import type { ReactNode } from "react";
import { Link, NavLink, Route, Routes } from "react-router-dom";
import {
  ArrowRight,
  Gift,
  ShieldCheck,
  Trophy,
} from "lucide-react";

const navigation = [
  { to: "/", label: "Beranda", end: true },
  { to: "/giveaways", label: "Giveaway" },
  { to: "/winners", label: "Pemenang" },
];

function PageHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mb-8 max-w-2xl">
      <p className="mb-3 text-xs font-bold uppercase tracking-[0.22em] text-emerald-700">
        {eyebrow}
      </p>
      <h1 className="text-3xl font-bold tracking-tight text-slate-950 sm:text-4xl">
        {title}
      </h1>
      <p className="mt-3 leading-7 text-slate-600">{description}</p>
    </div>
  );
}

function HomePage() {
  return (
    <>
      <section className="overflow-hidden rounded-3xl bg-slate-950 px-6 py-12 text-white sm:px-10 sm:py-16">
        <div className="max-w-2xl">
          <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-emerald-300">
            Willie Salim Giveaway
          </p>
          <h1 className="text-4xl font-bold leading-tight tracking-tight sm:text-6xl">
            Berbagi kebahagiaan, <span className="text-emerald-300">buka kesempatan.</span>
          </h1>
          <p className="mt-5 max-w-xl leading-7 text-slate-300">
            Temukan giveaway, ikuti campaign yang tersedia, dan lihat pengumuman
            pemenang melalui satu tempat.
          </p>
          <Link
            to="/giveaways"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 font-semibold text-slate-950 transition hover:bg-emerald-300"
          >
            Jelajahi Giveaway <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <section className="mt-10 grid gap-4 sm:grid-cols-3">
        <FeatureCard
          icon={<Gift size={21} />}
          title="Campaign"
          description="Temukan informasi giveaway dan hadiah yang tersedia."
        />
        <FeatureCard
          icon={<ShieldCheck size={21} />}
          title="Partisipasi"
          description="Ikuti campaign dengan akun dan nomor telepon terverifikasi."
        />
        <FeatureCard
          icon={<Trophy size={21} />}
          title="Pemenang"
          description="Lihat pengumuman hasil giveaway secara transparan."
        />
      </section>
    </>
  );
}

function FeatureCard({
  icon,
  title,
  description,
}: {
  icon: ReactNode;
  title: string;
  description: string;
}) {
  return (
    <article className="rounded-2xl border border-slate-200 bg-white p-5">
      <div className="mb-4 inline-flex rounded-xl bg-emerald-50 p-3 text-emerald-700">
        {icon}
      </div>
      <h2 className="font-semibold text-slate-950">{title}</h2>
      <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
    </article>
  );
}

function PlaceholderPage({
  title,
  description,
}: {
  title: string;
  description: string;
}) {
  return (
    <section>
      <PageHeading eyebrow="WILSAGI" title={title} description={description} />
      <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-6 text-sm text-slate-500">
        Halaman ini termasuk dalam blueprint v1.0 dan akan diimplementasikan
        setelah integrasi backend serta aturan bisnis disiapkan.
      </div>
    </section>
  );
}

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-5 py-4">
          <Link to="/" className="flex items-center gap-2 font-bold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-slate-950 text-emerald-300">
              <Gift size={19} />
            </span>
            <span>WILSAGI</span>
          </Link>

          <nav aria-label="Navigasi utama" className="hidden items-center gap-7 sm:flex">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive
                    ? "text-sm font-semibold text-emerald-700"
                    : "text-sm font-medium text-slate-600 transition hover:text-slate-950"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>

          <Link
            to="/login"
            className="rounded-full border border-slate-300 px-4 py-2 text-sm font-semibold transition hover:border-slate-950"
          >
            Masuk
          </Link>
        </div>
        <div className="border-t border-slate-100 px-5 py-2 sm:hidden">
          <nav aria-label="Navigasi mobile" className="mx-auto flex max-w-6xl items-center gap-5">
            {navigation.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                className={({ isActive }) =>
                  isActive ? "text-xs font-semibold text-emerald-700" : "text-xs text-slate-600"
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
        </div>
      </header>

      <main className="mx-auto min-h-[calc(100vh-150px)] max-w-6xl px-5 py-8 sm:py-12">
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route
            path="/giveaways"
            element={
              <PlaceholderPage
                title="Jelajahi Giveaway"
                description="Daftar campaign giveaway yang tersedia akan ditampilkan di sini."
              />
            }
          />
          <Route
            path="/giveaways/:giveawayId"
            element={
              <PlaceholderPage
                title="Detail Giveaway"
                description="Informasi campaign, hadiah, jadwal, dan ketentuan partisipasi."
              />
            }
          />
          <Route
            path="/winners"
            element={
              <PlaceholderPage
                title="Daftar Pemenang"
                description="Pengumuman pemenang dari campaign yang telah selesai."
              />
            }
          />
          <Route path="/login" element={<PlaceholderPage title="Masuk" description="Autentikasi menggunakan nomor telepon dan OTP." />} />
          <Route path="/register" element={<PlaceholderPage title="Daftar" description="Buat akun WILSAGI menggunakan nomor telepon." />} />
          <Route path="/profile" element={<PlaceholderPage title="Profil" description="Informasi akun dan profil pengguna." />} />
          <Route path="/my-participations" element={<PlaceholderPage title="Partisipasi Saya" description="Riwayat keikutsertaan campaign." />} />
          <Route path="/admin" element={<PlaceholderPage title="Admin Dashboard" description="Ringkasan pengelolaan giveaway." />} />
          <Route path="/admin/giveaways" element={<PlaceholderPage title="Kelola Giveaway" description="Buat, ubah, dan kelola status campaign giveaway." />} />
          <Route path="/admin/prizes" element={<PlaceholderPage title="Kelola Hadiah" description="Kelola hadiah dan jumlah kuota untuk setiap giveaway." />} />
          <Route path="/admin/participants" element={<PlaceholderPage title="Kelola Peserta" description="Tinjau peserta yang terdaftar pada setiap giveaway." />} />
          <Route path="/admin/winners" element={<PlaceholderPage title="Kelola Pemenang" description="Kelola hasil pengundian dan publikasi pemenang." />} />
          <Route path="*" element={<PlaceholderPage title="Halaman tidak ditemukan" description="Halaman yang Anda cari tidak tersedia." />} />
        </Routes>
      </main>

      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-5 py-6 text-xs text-slate-500">
          <span>© {new Date().getFullYear()} WILSAGI</span>
          <span>Willie Salim Giveaway</span>
        </div>
      </footer>
    </div>
  );
}
