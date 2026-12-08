import type { ProfileInfo } from "../types/portfolio";
import SectionHeading from "./SectionHeading";

interface AboutSectionProps {
  profile: ProfileInfo;
}

const WORK_PRINCIPLES = [
  {
    key: "01_arsitektur_terstruktur",
    detail:
      "Memisahkan logika bisnis, akses data, dan antarmuka untuk menghasilkan kode yang terorganisasi, mudah dipahami, dan mudah dikembangkan.",
  },
  {
    key: "02_keamanan_integritas_sistem",
    detail:
      "Mengutamakan validasi input, pengelolaan autentikasi, serta integritas data untuk membangun aplikasi yang aman dan dapat diandalkan.",
  },
  {
    key: "03_eksplorasi_kolaborasi",
    detail:
      "Terus mempelajari teknologi baru, mengeksplorasi Machine Learning melalui pengolahan dan analisis data, serta berbagi pengetahuan teknis melalui kegiatan praktikum dan kerja tim.",
  },
];

/**
 * About section combining background narrative with a terminal-styled engineering summary.
 */
function AboutSection({ profile }: AboutSectionProps) {
  return (
    <section
      id="tentang"
      className="scroll-mt-20 border-t border-zinc-200 py-16 sm:py-20 dark:border-zinc-800"
    >
      <SectionHeading
        number="01."
        title="Tentang"
        subtitle="Sekilas tentang diri saya, bidang yang saya tekuni, dan teknologi yang saya eksplorasi."
      />

      <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12">
        <div className="space-y-4 lg:col-span-7">
          {profile.aboutParagraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-justify text-[15px] leading-relaxed text-zinc-600 dark:text-zinc-400"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <div className="rounded-lg border border-zinc-200 bg-white p-5 font-mono text-xs lg:col-span-5 dark:border-zinc-800 dark:bg-[#111114]">
          <p className="text-zinc-500">// nilai &amp; cara kerja</p>

          <ul className="mt-3 space-y-3 text-justify">
            {WORK_PRINCIPLES.map((item) => (
              <li
                key={item.key}
                className="border-t border-zinc-200 pt-3 first:border-t-0 first:pt-0 dark:border-zinc-800"
              >
                <p className="text-emerald-600 dark:text-emerald-400">
                  {item.key}:
                </p>
                <p className="mt-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
                  {item.detail}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

export default AboutSection;
