import React, { useState } from 'react';
import {
  Check,
  Copy,
  ExternalLink,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import { OFFICE_ADDRESS, SUB_AGENTS } from '../data/travelData';

interface FormState {
  fullName: string;
  whatsapp: string;
  program: string;
  subAgentId: string;
  message: string;
}

interface FormErrors {
  fullName?: string;
  whatsapp?: string;
  message?: string;
}

const INITIAL_FORM: FormState = {
  fullName: '',
  whatsapp: '',
  program: 'Paket Umroh Reguler',
  subAgentId: SUB_AGENTS[0].id,
  message: '',
};

const PROGRAM_OPTIONS = [
  'Paket Umroh Reguler',
  'Paket Umroh Plus Turki',
  'Paket Umroh Plus Dubai',
  'Paket Wisata Halal',
  'Program Tabungan Umroh (Mulai Rp 500.000/bulan)',
  'Haji Plus Resmi',
];

export function KontakPage() {
  const [form, setForm] = useState<FormState>(INITIAL_FORM);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState<FormState | null>(null);
  const [addressCopied, setAddressCopied] = useState(false);
  const [summaryCopied, setSummaryCopied] = useState(false);

  const selectedAgent =
    SUB_AGENTS.find((a) => a.id === form.subAgentId) ?? SUB_AGENTS[0];

  const mapsUrl = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    OFFICE_ADDRESS
  )}`;

  const handleCopyAddress = async () => {
    try {
      await navigator.clipboard.writeText(OFFICE_ADDRESS);
      setAddressCopied(true);
      window.setTimeout(() => setAddressCopied(false), 2500);
    } catch {
      setAddressCopied(false);
    }
  };

  const handleSelectAgent = (agentId: string) => {
    setForm((prev) => ({ ...prev, subAgentId: agentId }));
    setSubmitted(null);
    const el = document.getElementById('formulir-konsultasi');
    if (el && window.innerWidth < 1024) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (form.fullName.trim().length < 2) {
      next.fullName = 'Mohon isi nama lengkap Anda.';
    }
    const cleanPhone = form.whatsapp.replace(/[^\d+]/g, '');
    if (cleanPhone.length < 9) {
      next.whatsapp = 'Masukkan nomor WhatsApp yang valid (minimal 9 digit).';
    }
    if (form.message.trim().length < 10) {
      next.message = 'Tuliskan rencana atau pertanyaan Anda minimal 10 karakter.';
    }
    return next;
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) return;
    setSubmitted({ ...form });
  };

  const buildSummaryText = (data: FormState) => {
    const agent = SUB_AGENTS.find((a) => a.id === data.subAgentId)?.name ?? 'Sub Agen 1';
    return `Assalamu'alaikum ${agent} Fandiego Travel Cikarang,\n\nNama: ${data.fullName}\nNo. WhatsApp: ${data.whatsapp}\nProgram Diminati: ${data.program}\nPesan: ${data.message}`;
  };

  const handleCopySummary = async () => {
    if (!submitted) return;
    try {
      await navigator.clipboard.writeText(buildSummaryText(submitted));
      setSummaryCopied(true);
      window.setTimeout(() => setSummaryCopied(false), 2500);
    } catch {
      setSummaryCopied(false);
    }
  };

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="border-b border-[#dfe3e7] bg-[#f4f5f6]">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-20">
          <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
            Kontak &amp; Layanan Jamaah
          </p>
          <h1 className="mt-3 max-w-2xl font-display text-[clamp(2.25rem,4vw,3.4rem)] leading-[1.08] font-semibold tracking-tight text-[#1e2226]">
            Yuk, Silaturahmi &amp; Konsultasi Langsung Rencana Ibadahmu
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#596169] sm:text-base">
            Kunjungi kantor cabang Cikarang kami atau pilih salah satu Sub Agen resmi
            untuk berkonsultasi mengenai jadwal, biaya paket, dan Program Tabungan Umroh.
          </p>
        </div>
      </section>

      {/* Main Content Grid */}
      <section className="bg-white">
        <div className="mx-auto max-w-6xl px-6 py-16 md:py-24">
          <div className="grid gap-12 lg:grid-cols-12">
            {/* Left column: Office Address + 5 Sub Agen */}
            <div className="space-y-10 lg:col-span-6">
              <div className="rounded-lg border border-[#dfe3e7] bg-[#f4f5f6] p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                  Alamat Kantor Cabang Cikarang
                </p>
                <div className="mt-4 flex items-start gap-3">
                  <MapPin
                    className="mt-1 h-5 w-5 shrink-0 text-[#d49b12]"
                    aria-hidden="true"
                  />
                  <p className="text-sm leading-relaxed font-medium text-[#1e2226] sm:text-base">
                    {OFFICE_ADDRESS}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap gap-3">
                  <button
                    type="button"
                    onClick={handleCopyAddress}
                    className="inline-flex items-center gap-2 rounded-md border border-[#cfd5db] bg-white px-4 py-2 text-xs font-semibold text-[#1e2226] transition-colors hover:bg-[#eef0f2]"
                  >
                    {addressCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#8a6200]" aria-hidden="true" />
                        <span>Alamat Tersalin</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Salin Alamat</span>
                      </>
                    )}
                  </button>
                  <a
                    href={mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-md bg-[#1e2226] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#343a40]"
                  >
                    <span>Buka Google Maps</span>
                    <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>

              {/* 5 WhatsApp Sub Agen */}
              <div>
                <h2 className="font-display text-2xl font-semibold text-[#1e2226] sm:text-3xl">
                  WhatsApp Sub Agen Resmi
                </h2>
                <p className="mt-2 text-sm text-[#596169]">
                  Pilih salah satu Sub Agen di bawah ini untuk langsung mengarahkan
                  pesan konsultasi Anda.
                </p>

                <div className="mt-6 divide-y divide-[#dfe3e7] rounded-lg border border-[#dfe3e7] bg-white">
                  {SUB_AGENTS.map((agent) => {
                    const isSelected = form.subAgentId === agent.id;
                    return (
                      <button
                        key={agent.id}
                        type="button"
                        onClick={() => handleSelectAgent(agent.id)}
                        className={`flex w-full items-center justify-between gap-4 px-5 py-4 text-left transition-colors ${
                          isSelected
                            ? 'bg-[#fcf6e4]'
                            : 'hover:bg-[#f4f5f6]'
                        }`}
                      >
                        <div className="flex items-start gap-3.5">
                          <div
                            className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-md ${
                              isSelected
                                ? 'bg-[#eab308] text-[#1e2226]'
                                : 'bg-[#f4f5f6] text-[#596169]'
                            }`}
                          >
                            <MessageCircle className="h-4 w-4" aria-hidden="true" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-[#1e2226]">
                              {agent.name}
                            </p>
                            <p className="mt-0.5 text-xs text-[#596169]">
                              {agent.area}
                            </p>
                            <p className="mt-0.5 text-[11px] text-[#788088]">
                              {agent.hours}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`text-xs font-semibold whitespace-nowrap shrink-0 ${
                            isSelected ? 'text-[#8a6200]' : 'text-[#596169]'
                          }`}
                        >
                          {isSelected ? 'Dipilih' : 'Pilih Agen'}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Right column: Consultation Form */}
            <div id="formulir-konsultasi" className="lg:col-span-6">
              <div className="rounded-lg border border-[#dfe3e7] bg-white p-6 sm:p-8">
                <p className="text-xs font-semibold tracking-wider text-[#8a6200]">
                  Formulir Konsultasi
                </p>
                <h2 className="mt-2 font-display text-3xl font-semibold text-[#1e2226]">
                  Kirim Pertanyaan ke {selectedAgent.name}
                </h2>
                <p className="mt-2 text-sm text-[#596169]">
                  Isi data singkat di bawah ini untuk menyiapkan pesan konsultasi
                  ibadah atau pendaftaran tabungan umroh.
                </p>

                {submitted ? (
                  <div className="mt-8 rounded-lg border border-[#dfe3e7] bg-[#fcf6e4] p-6">
                    <p className="text-xs font-semibold text-[#8a6200]">
                      Ringkasan Pesan Siap Dikirim
                    </p>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#1e2226]">
                      Terima kasih, {submitted.fullName}
                    </h3>
                    <p className="mt-2 text-xs leading-relaxed text-[#495057]">
                      Pesan konsultasi Anda untuk{' '}
                      <strong>
                        {SUB_AGENTS.find((a) => a.id === submitted.subAgentId)?.name}
                      </strong>{' '}
                      telah tersusun. Salin format pesan di bawah untuk langsung
                      dikirimkan melalui WhatsApp atau ditunjukkan saat berkunjung ke
                      kantor cabang Cikarang.
                    </p>

                    <pre className="mt-4 overflow-x-auto whitespace-pre-wrap rounded-md border border-[#dfe3e7] bg-white p-4 font-sans text-xs leading-relaxed text-[#1e2226]">
                      {buildSummaryText(submitted)}
                    </pre>

                    <div className="mt-5 flex flex-wrap gap-3">
                      <button
                        type="button"
                        onClick={handleCopySummary}
                        className="inline-flex items-center gap-2 rounded-md bg-[#1e2226] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[#343a40]"
                      >
                        {summaryCopied ? (
                          <>
                            <Check className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Pesan Tersalin</span>
                          </>
                        ) : (
                          <>
                            <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Salin Pesan</span>
                          </>
                        )}
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setSubmitted(null);
                          setForm(INITIAL_FORM);
                        }}
                        className="rounded-md border border-[#cfd5db] bg-white px-4 py-2.5 text-xs font-semibold text-[#1e2226] transition-colors hover:bg-[#f4f5f6]"
                      >
                        Buat Pertanyaan Baru
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate className="mt-8 space-y-5">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block text-xs font-semibold text-[#1e2226]"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        value={form.fullName}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, fullName: e.target.value }));
                          if (errors.fullName) setErrors((prev) => ({ ...prev, fullName: undefined }));
                        }}
                        placeholder="Contoh: Ahmad Fauzi"
                        className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-4 py-2.5 text-sm text-[#1e2226] placeholder:text-[#9aa3ac] focus:border-[#d49b12] focus:outline-none"
                      />
                      {errors.fullName && (
                        <p className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.fullName}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="contact-whatsapp"
                        className="block text-xs font-semibold text-[#1e2226]"
                      >
                        Nomor WhatsApp
                      </label>
                      <input
                        id="contact-whatsapp"
                        type="tel"
                        value={form.whatsapp}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, whatsapp: e.target.value }));
                          if (errors.whatsapp) setErrors((prev) => ({ ...prev, whatsapp: undefined }));
                        }}
                        placeholder="Contoh: 0812xxxxxxxx"
                        className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-4 py-2.5 text-sm text-[#1e2226] tabular-nums placeholder:text-[#9aa3ac] focus:border-[#d49b12] focus:outline-none"
                      />
                      {errors.whatsapp && (
                        <p className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.whatsapp}
                        </p>
                      )}
                    </div>

                    <div className="grid gap-5 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="contact-program"
                          className="block text-xs font-semibold text-[#1e2226]"
                        >
                          Program Diminati
                        </label>
                        <select
                          id="contact-program"
                          value={form.program}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, program: e.target.value }))
                          }
                          className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-3.5 py-2.5 text-sm text-[#1e2226] focus:border-[#d49b12] focus:outline-none"
                        >
                          {PROGRAM_OPTIONS.map((option) => (
                            <option key={option} value={option}>
                              {option}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="contact-agent"
                          className="block text-xs font-semibold text-[#1e2226]"
                        >
                          Tujuan Sub Agen
                        </label>
                        <select
                          id="contact-agent"
                          value={form.subAgentId}
                          onChange={(e) =>
                            setForm((prev) => ({ ...prev, subAgentId: e.target.value }))
                          }
                          className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-3.5 py-2.5 text-sm text-[#1e2226] focus:border-[#d49b12] focus:outline-none"
                        >
                          {SUB_AGENTS.map((agent) => (
                            <option key={agent.id} value={agent.id}>
                              {agent.name}
                            </option>
                          ))}
                        </select>
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-message"
                        className="block text-xs font-semibold text-[#1e2226]"
                      >
                        Pesan / Rencana Keberangkatan
                      </label>
                      <textarea
                        id="contact-message"
                        rows={4}
                        value={form.message}
                        onChange={(e) => {
                          setForm((prev) => ({ ...prev, message: e.target.value }));
                          if (errors.message) setErrors((prev) => ({ ...prev, message: undefined }));
                        }}
                        placeholder="Tuliskan perkiraan bulan keberangkatan, jumlah jamaah, atau pertanyaan seputar tabungan umroh..."
                        className="mt-2 w-full rounded-md border border-[#cfd5db] bg-white px-4 py-2.5 text-sm text-[#1e2226] placeholder:text-[#9aa3ac] focus:border-[#d49b12] focus:outline-none"
                      />
                      {errors.message && (
                        <p className="mt-1.5 text-xs font-medium text-[#b91c1c]">
                          {errors.message}
                        </p>
                      )}
                    </div>

                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-md bg-[#eab308] px-6 py-3.5 text-sm font-semibold text-[#1e2226] transition-colors hover:bg-[#d49b12]"
                    >
                      <Send className="h-4 w-4" aria-hidden="true" />
                      <span>Siapkan Pesan Konsultasi</span>
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
