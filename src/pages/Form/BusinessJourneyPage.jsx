import React, { useState } from 'react';
import Navbar from '../../components/Landing/Navbar';
import Footer from '../../components/Landing/Footer';
import fields from './journeyFields';

const endpoint =
  'https://script.google.com/macros/s/AKfycbyoUI5s06jRu7k1gRJ717mdbDfJSTSOizlyu21qv_Pugo-TqKypW66ugikEI2M7dy43/exec';

const hints = [
  'Full name / पूर्ण नाव',
  'Mobile number / मोबाइल नंबर',
  'Enter NA if unnamed / नाव नसल्यास NA लिहा',
  'Nashik / नाशिक',
  'e.g. Tailoring / शिवणकाम',
  'e.g. 3 years / ३ वर्षे',
  'What do you make or do? / तुम्ही काय बनवता किंवा कोणती सेवा देता?',
  '',
  'https://… or NA / लिंक नसल्यास NA लिहा',
  '',
];

const groups = [
  ['About you', 'तुमची माहिती', [0, 1]],
  ['Your business', 'तुमचा व्यवसाय', [2, 3, 4, 5, 6, 7, 8]],
  ['Your story', 'तुमचा प्रवास', [9]],
];

const inputStyle =
  'mt-2 block w-full rounded-xl border border-[#dacbc1] bg-white px-3.5 py-2.5 sm:px-4 sm:py-3 text-sm sm:text-base font-normal text-stone-900 placeholder:text-stone-400 transition-colors focus:border-[#8D4624] focus:outline-none focus:ring-2 focus:ring-[#8D4624]/20';

function Dancers() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 300 100"
      className="mx-auto w-48 sm:w-60 md:w-64 text-[#8D4624]"
      fill="currentColor"
    >
      <circle cx="150" cy="15" r="10" fill="#d99244" />
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${50 + i * 50} ${i % 2 ? 25 : 33})`}>
          <circle r="6" />
          <circle cx="-6" cy="-4" r="3" />
          <path d="M-11 9H11L0 25L14 43H-14L0 25Z" />
          <path
            d="M0 5V10 M-9 10L-16 19L-25 7 M9 10L16 19L25 7 M-5 43L-8 52L-15 57 M5 43L12 49L9 58"
            stroke="currentColor"
            strokeWidth="2"
            fill="none"
          />
        </g>
      ))}
      <path d="M15 96H285" stroke="currentColor" />
    </svg>
  );
}

export default function BusinessJourneyPage() {
  const [answers, setAnswers] = useState({});
  const [status, setStatus] = useState('idle');
  const [email, setEmail] = useState('');
  const last = React.useRef({});

  const busy = status === 'sending';
  const connected =
    endpoint.startsWith('https://script.google.com/macros/s/') &&
    endpoint.endsWith('/exec');

  async function proceed(event) {
    event.preventDefault();
    if (!connected || busy) return;

    const values = [
      email.trim(),
      ...fields.map((f) => (answers[f.key] || '').trim()),
    ];
    const signature = JSON.stringify(values);

    if (last.current.signature !== signature) {
      last.current = { signature, id: crypto.randomUUID() };
    }

    const id = last.current.id;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    setStatus('sending');

    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        credentials: 'omit',
        signal: controller.signal,
        headers: { 'Content-Type': 'text/plain;charset=utf-8' },
        body: JSON.stringify({ id, values }),
      });
      const result = await response.json();
      if (!response.ok || !result.ok || result.id !== id) {
        setStatus(result.error === 'invalid' ? 'invalid' : 'error');
        return;
      }
      setStatus('saved');
      last.current = {};
      setAnswers({});
      setEmail('');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    } catch {
      setStatus('error');
    } finally {
      clearTimeout(timer);
    }
  }

  return (
    <div className="min-h-screen bg-white overflow-x-clip">
      <Navbar />

      <main
        className={`relative z-10 bg-white rounded-b-2xl sm:rounded-b-3xl md:rounded-b-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.08)] px-4 sm:px-6 md:px-10 pb-16 sm:pb-24 pt-24 sm:pt-28 md:pt-32 text-[#442d22] page-fade-in ${
          status === 'saved' ? 'min-h-screen flex items-center justify-center' : ''
        }`}
      >
        {/* Editorial Header */}
        {status !== 'saved' && (
        <header className="mx-auto mb-10 sm:mb-12 max-w-3xl text-center">
          <Dancers />

          <h1 className="mt-4 sm:mt-6 font-playfair text-3xl sm:text-4xl md:text-5xl italic font-normal tracking-tight text-[#8D4624] leading-[1.15]">
            Share Your Business Journey
          </h1>

          <p
            lang="mr"
            className="mt-2.5 sm:mt-3 text-lg sm:text-xl font-medium text-[#8D4624]/85"
          >
            माझा व्यवसाय, माझा प्रवास
          </p>

          {/* Bilingual Intro Card */}
          <div className="mt-7 sm:mt-8 rounded-2xl sm:rounded-3xl border border-[#8D4624]/15 bg-[#fbf6ef]/60 p-5 sm:p-7 md:p-8 text-left">
            <div className="space-y-3 text-sm sm:text-base leading-relaxed text-[#442d22]/90">
              <p>
                We are looking to connect with women in Nashik who run
                businesses from home, sell products at exhibitions, own shops,
                boutiques or offices, or manage any kind of small enterprise.
              </p>
              <p>
                Saharohi, Nashik Engineering Clusters’s incubation, is a platform
                designed to support women entrepreneurs from idea to growth. As
                part of this initiative, we want to connect with women
                entrepreneurs and showcase their journeys through short
                video/audio interviews on social media.
              </p>
            </div>

            <div
              lang="mr"
              className="mt-5 pt-5 border-t border-[#8D4624]/15 space-y-3 text-sm sm:text-base leading-relaxed text-[#442d22]/85"
            >
              <p>
                ज्या महिला स्वतःचा व्यवसाय करतात, मग तो घरातून चालवला जाणारा
                व्यवसाय असो, प्रदर्शनांमध्ये उत्पादनांची विक्री असो, दुकान, बुटीक,
                ऑफिस किंवा इतर कोणताही छोटा व्यवसाय असो, अशा महिलांशी आम्हाला
                संवाद साधायचा आहे.
              </p>
              <p>
                सहआरोही, नाशिक इंजिनीरिंग क्लस्टर (NEC) च्या incubation तर्फे
                अशा महिलांना व्यवसायाच्या कल्पनेपासून ते व्यवसायाचा विस्तार
                करण्यासाठी लागणारे मार्गदर्शन आणि सहकार्यासाठी सुरू करण्यात आला
                आहे. या अंतर्गत महिला उद्योजकांचे अनुभव, प्रवास आणि मिळालेलं यश
                छोट्या व्हिडिओ किंवा ऑडिओ मुलाखतींच्या माध्यमातून सोशल
                मीडियातून लोकांपर्यंत पोहोचवायच्या आहेत.
              </p>
            </div>
          </div>
        </header>
        )}

        {/* Form Container */}
        <div className="mx-auto max-w-3xl">
          {status === 'saved' ? (
            <div
              role="status"
              className="rounded-3xl border border-[#8D4624]/15 bg-[#fbf6ef]/60 p-8 sm:p-12 text-center"
            >
              <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-[#8D4624]/10 text-[#8D4624]">
                <svg
                  className="h-6 w-6"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    d="M5 13l4 4L19 7"
                  />
                </svg>
              </div>
              <h2 className="font-playfair text-2xl sm:text-3xl italic text-[#8D4624]">
                Thank you! Your response has been saved.
              </h2>
              <p className="mt-2 text-base sm:text-lg text-[#442d22]/80" lang="mr">
                धन्यवाद! तुमची माहिती नोंदवली आहे.
              </p>

              <div className="mx-auto mt-6 max-w-2xl space-y-4 border-t border-[#8D4624]/15 pt-6 text-sm sm:text-base leading-relaxed text-[#442d22]/90">
                <p>
                  We appreciate your willingness to share your business journey, experiences and achievements. We look forward to connecting with you and sharing your inspiring story with others.
                </p>
                <p lang="mr">
                  आपल्या व्यवसायाचा प्रवास, अनुभव आणि यश इतरांपर्यंत पोहोचवण्यासाठी आपण दिलेल्या सहकार्याबद्दल आम्ही आभारी आहोत. लवकरच आपल्याशी संवाद साधण्यास आम्हाला आनंद होईल.
                </p>
              </div>

              <div className="mt-6 space-y-1 text-sm sm:text-base text-[#442d22]">
                <p className="font-semibold text-[#8D4624]">Team Saharohi (सहआरोही)</p>
                <p className="text-[#442d22]/80">Nashik Engineering Cluster (NEC) – Incubation</p>
              </div>

              <p className="mt-5 text-sm text-[#442d22]/80">
                For any questions, contact us at{' '}
                <a
                  href="mailto:saharohi.in@gmail.com"
                  className="font-medium text-[#8D4624] underline underline-offset-2 hover:text-[#70351b] transition-colors"
                >
                  saharohi.in@gmail.com
                </a>
              </p>

              <a
                href="/"
                className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#8D4624] px-6 py-2.5 text-sm font-medium text-white transition-colors hover:bg-[#70351b]"
              >
                ← Back to Saharohi
              </a>
            </div>
          ) : (
            <form onSubmit={proceed}>
              <fieldset disabled={busy} className="min-w-0 space-y-6 sm:space-y-8">
                <div className="flex items-center justify-center gap-2 text-xs sm:text-sm text-[#8D4624]/85">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#8D4624]" />
                  <span>
                    All fields are required. / सर्व प्रश्नांची उत्तरे आवश्यक आहेत.
                  </span>
                </div>

                {groups.map(([title, mr, indices], n) => (
                  <section
                    key={title}
                    className="rounded-2xl sm:rounded-3xl border border-[#8D4624]/15 bg-[#fbf6ef]/45 p-5 sm:p-7 md:p-9"
                  >
                    {/* Section Header */}
                    <div className="mb-5 sm:mb-7 pb-3.5 border-b border-[#8D4624]/12 flex flex-wrap items-baseline justify-between gap-2">
                      <h2 className="flex flex-wrap items-baseline gap-2.5 text-[#8D4624]">
                        <span className="text-xs font-semibold tracking-widest uppercase text-[#8D4624]/65">
                          0{n + 1}
                        </span>
                        <span className="font-playfair text-2xl sm:text-3xl italic">
                          {title}
                        </span>
                      </h2>
                      <span
                        lang="mr"
                        className="text-sm sm:text-base font-medium text-[#8D4624]/80"
                      >
                        {mr}
                      </span>
                    </div>

                    {/* Responsive Field Grid */}
                    <div className="grid grid-cols-1 gap-5 sm:gap-6 sm:grid-cols-2">
                      {n === 0 && (
                        <label className="block text-sm sm:text-base font-medium leading-snug text-[#442d22] sm:col-span-2">
                          Email / ईमेल
                          <input
                            className={inputStyle}
                            type="email"
                            required
                            autoComplete="email"
                            placeholder="you@example.com"
                            maxLength={254}
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                          />
                        </label>
                      )}

                      {indices.map((i) => {
                        const { key, label, options } = fields[i];
                        const update = (e) => {
                          e.target.setCustomValidity(
                            e.target.value.trim()
                              ? ''
                              : 'Please enter an answer / उत्तर लिहा'
                          );
                          setAnswers({ ...answers, [key]: e.target.value });
                        };

                        const props = {
                          name: key,
                          maxLength: i === 6 ? 3000 : 500,
                          required: true,
                          value: answers[key] || '',
                          onChange: update,
                          placeholder: hints[i],
                          className: inputStyle,
                        };

                        if (options.length) {
                          return (
                            <fieldset
                              key={key}
                              className="min-w-0 sm:col-span-2"
                            >
                              <legend className="mb-3 text-sm sm:text-base font-medium leading-snug text-[#442d22]">
                                {label}
                              </legend>
                              <div className="grid grid-cols-1 gap-2.5 sm:gap-3 sm:grid-cols-2">
                                {options.map((option) => {
                                  const selected = answers[key] === option;
                                  return (
                                    <label
                                      key={option}
                                      className={`flex min-h-[48px] cursor-pointer items-center gap-3 rounded-xl border px-3.5 py-2.5 text-sm sm:text-base transition-all ${
                                        selected
                                          ? 'border-[#8D4624] bg-[#fcf1e5] font-medium text-[#8D4624]'
                                          : 'border-stone-200 bg-white text-[#442d22] hover:border-[#8D4624]/45'
                                      }`}
                                    >
                                      <input
                                        required
                                        type="radio"
                                        name={key}
                                        value={option}
                                        checked={selected}
                                        onChange={update}
                                        className="h-4 w-4 shrink-0 accent-[#8D4624]"
                                      />
                                      <span className="leading-snug">
                                        {option}
                                      </span>
                                    </label>
                                  );
                                })}
                              </div>
                            </fieldset>
                          );
                        }

                        const isFullWidth = i >= 6;
                        return (
                          <label
                            key={key}
                            className={`block text-sm sm:text-base font-medium leading-snug text-[#442d22] ${
                              isFullWidth ? 'sm:col-span-2' : ''
                            }`}
                          >
                            {label}
                            {i === 6 ? (
                              <textarea {...props} rows={4} />
                            ) : (
                              <input
                                {...props}
                                type={i === 1 ? 'tel' : 'text'}
                                autoComplete={
                                  [
                                    'name',
                                    'tel',
                                    'organization',
                                    'address-level2',
                                  ][i]
                                }
                                pattern={
                                  i === 1
                                    ? '(?:[+]91[ ]?|0)?[0-9]{10}'
                                    : undefined
                                }
                                title={
                                  i === 1
                                    ? '10 digits, optionally preceded by +91 or 0'
                                    : undefined
                                }
                              />
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </section>
                ))}

                {/* Status & Validation Alerts */}
                {!connected && (
                  <p
                    role="alert"
                    className="rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-center text-sm text-amber-900"
                  >
                    Preview only. Configure the Apps Script URL before publishing.
                  </p>
                )}

                {status === 'error' && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-800"
                  >
                    We couldn’t confirm your response. Retry without changing
                    your answers. / खात्री करता आली नाही. उत्तरे न बदलता पुन्हा
                    प्रयत्न करा.
                  </p>
                )}

                {status === 'invalid' && (
                  <p
                    role="alert"
                    className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-center text-sm text-red-800"
                  >
                    Check your email, phone and answers. / ईमेल, फोन नंबर व
                    उत्तरे तपासा.
                  </p>
                )}

                {/* Submit CTA */}
                <div className="pt-2">
                  <button
                    disabled={!connected || busy}
                    className="w-full min-h-[52px] rounded-full bg-[#8D4624] px-6 py-3.5 text-sm sm:text-base font-medium tracking-wide text-white shadow-sm transition-all duration-300 hover:bg-[#70351b] active:scale-[0.99] disabled:opacity-60 cursor-pointer"
                  >
                    {busy ? 'Saving… / जतन करत आहोत…' : 'Submit / पाठवा →'}
                  </button>
                </div>
              </fieldset>
            </form>
          )}
        </div>
      </main>

      <Footer reveal />
    </div>
  );
}