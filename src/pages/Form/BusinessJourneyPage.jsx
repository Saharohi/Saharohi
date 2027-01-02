import React, { useState } from 'react';
import Navbar from '../../components/Landing/Navbar';
import Footer from '../../components/Landing/Footer';
import fields from './journeyFields';

const endpoint = 'https://script.google.com/macros/s/AKfycbyoUI5s06jRu7k1gRJ717mdbDfJSTSOizlyu21qv_Pugo-TqKypW66ugikEI2M7dy43/exec';
const hints = [
  'Full name / पूर्ण नाव', 'Mobile number / मोबाइल नंबर',
  'Enter NA if unnamed / नाव नसल्यास NA लिहा', 'Nashik / नाशिक',
  'e.g. Tailoring / शिवणकाम', 'e.g. 3 years / ३ वर्षे',
  'What do you make or do? / तुम्ही काय बनवता किंवा कोणती सेवा देता?',
  '', 'https://… or NA / लिंक नसल्यास NA लिहा', ''
];
const groups = [
  ['About you', 'तुमची माहिती', [0,1]],
  ['Your business', 'तुमचा व्यवसाय', [2,3,4,5,6,7,8]],
  ['Your story', 'तुमचा प्रवास', [9]]
];
const inputStyle = 'mt-2 block w-full rounded-xl border border-[#dacbc1] bg-[#fffdfa] px-4 py-3 text-base font-normal text-stone-900 placeholder:text-stone-500 focus:outline-none focus:ring-2 focus:ring-[#8D4624]';

function Dancers() {
  return <svg aria-hidden="true" viewBox="0 0 300 100" className="mx-auto w-64 text-[#8D4624]" fill="currentColor">
    <circle cx="150" cy="15" r="10" fill="#d99244"/>
    {[0,1,2,3,4].map(i => <g key={i} transform={'translate('+(50+i*50)+' '+(i%2?25:33)+')'}>
      <circle r="6"/><circle cx="-6" cy="-4" r="3"/>
      <path d="M-11 9H11L0 25L14 43H-14L0 25Z"/>
      <path d="M0 5V10 M-9 10L-16 19L-25 7 M9 10L16 19L25 7 M-5 43L-8 52L-15 57 M5 43L12 49L9 58" stroke="currentColor" strokeWidth="2" fill="none"/>
    </g>)}
    <path d="M15 96H285" stroke="currentColor"/>
  </svg>;
}

export default function BusinessJourneyPage() {
  const [answers, setAnswers] = useState({});
  const [status,setStatus] = useState('idle');
  const [email,setEmail] = useState('');
  const last = React.useRef({});
  const busy = status === 'sending';
  const connected = endpoint.startsWith('https://script.google.com/macros/s/') && endpoint.endsWith('/exec');
  async function proceed(event) {
    event.preventDefault();
    if (!connected || busy) return;
    const values = [email.trim(), ...fields.map(f => (answers[f.key] || '').trim())];
    const signature = JSON.stringify(values);
    if (last.current.signature !== signature) {
      last.current = {signature, id: crypto.randomUUID()};
    }
    const id = last.current.id;
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    setStatus('sending');
    try {
      const response = await fetch(endpoint, {
        method:'POST', credentials:'omit', signal:controller.signal,
        headers:{'Content-Type':'text/plain;charset=utf-8'},
        body:JSON.stringify({id,values})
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
      window.scrollTo(0,0);
    } catch {
      setStatus('error');
    } finally { clearTimeout(timer); }
  }
  return (
    <div className="min-h-screen bg-[#fbf6ef] overflow-x-clip">
      <Navbar />
      <main className="relative z-10 bg-[#fbf6ef] rounded-b-2xl sm:rounded-b-3xl md:rounded-b-[3rem] shadow-[0_20px_50px_rgba(0,0,0,0.12)] px-4 pb-20 pt-28 text-[#442d22] page-fade-in">
      <header className="mx-auto mb-9 max-w-2xl text-center">
        <Dancers />
        <h1 className="mt-5 font-playfair text-4xl italic text-[#8D4624] md:text-5xl">Share Your Business Journey</h1>
        <p lang="mr" className="mt-4 text-xl">माझा व्यवसाय, माझा प्रवास</p>
        <p className="mt-5 leading-7">Do you run a business in Nashik? Tell Saharohi what you do and whether you’d like to share your story in a short audio or video interview on social media.</p>
        <p lang="mr" className="mt-2 leading-7">नाशिकमध्ये व्यवसाय करता? तुमच्या व्यवसायाबद्दल सांगा. सह आरोहीच्या सोशल मीडियासाठी छोटी मुलाखत द्यायची की नाही हे तुम्ही ठरवू शकता.</p>
      </header>
      <div className="mx-auto max-w-3xl">
        {status === 'saved' ? <div role="status" className="rounded-3xl bg-white p-10 text-center">
          <h2 className="font-playfair text-3xl text-[#8D4624]">Thank you! Your response has been saved.</h2>
          <p className="mt-4" lang="mr">धन्यवाद! तुमची माहिती नोंदवली आहे.</p>
          <a href="/" className="mt-6 inline-block underline">Back to Saharohi</a>
        </div> : <form onSubmit={proceed}><fieldset disabled={busy} className="min-w-0 space-y-6">
          <p className="text-sm">All fields are required. / सर्व प्रश्नांची उत्तरे आवश्यक आहेत.</p>
          {groups.map(([title,mr,indices],n) => <section key={title} className="rounded-3xl border border-[#8D4624]/15 bg-white p-5 shadow-sm md:p-9">
            <h2 className="mb-6 flex flex-wrap items-baseline gap-3 text-[#8D4624]">
              <span className="text-sm">0{n+1}</span>
              <span className="font-playfair text-3xl italic">{title}</span>
              <span lang="mr">{mr}</span>
            </h2>
            <div className="grid gap-6 md:grid-cols-2">
              {n===0 && <label className="block font-medium leading-7 md:col-span-2">Email / ईमेल
                <input className={inputStyle} type="email" required autoComplete="email" maxLength={254}
                  value={email} onChange={e=>setEmail(e.target.value)}/>
              </label>}
              {indices.map(i => {
                const {key,label,options} = fields[i];
                const update = e => {
                  e.target.setCustomValidity(e.target.value.trim() ? '' : 'Please enter an answer / उत्तर लिहा');
                  setAnswers({...answers,[key]:e.target.value});
                };
                const props = {name:key,maxLength:i===6?3000:500,required:true,value:answers[key] || '',onChange:update,placeholder:hints[i],className:inputStyle};
                if (options.length) return <fieldset key={key} className="min-w-0 md:col-span-2">
                  <legend className="mb-3 font-medium leading-7">{label}</legend>
                  <div className="grid gap-3 sm:grid-cols-2">
                    {options.map(option => <label key={option} className={'flex cursor-pointer items-center gap-3 rounded-xl border p-3 '+(answers[key]===option?'border-[#8D4624] bg-[#fcf1e5]':'border-stone-200')}>
                      <input required type="radio" name={key} value={option} checked={answers[key]===option} onChange={update} className="h-4 w-4 accent-[#8D4624]"/>{option}
                    </label>)}
                  </div>
                </fieldset>;
                return <label key={key} className={'block font-medium leading-7 '+(i>=6?'md:col-span-2':'')}>
                  {label}
                  {i===6 ? <textarea {...props} rows={4}/> :
                    <input {...props} type={i===1?'tel':'text'} autoComplete={['name','tel','organization','address-level2'][i]}
                      pattern={i===1?'(?:[+]91[ ]?|0)?[0-9]{10}':undefined}
                      title={i===1?'10 digits, optionally preceded by +91 or 0':undefined}/>}
                </label>;
              })}
            </div>
          </section>)}
          <p className="text-sm leading-6">Saharohi will save your details in Google Sheets to contact you about your business. Your interview preference is recorded separately.</p>
          <p lang="mr">तुमच्या व्यवसायाबद्दल संपर्क साधण्यासाठी सह आरोही तुमची माहिती Google Sheets मध्ये जतन करेल.</p>
          {!connected && <p role="alert">Preview only. Configure the Apps Script URL before publishing.</p>}
          {status==='error' && <p role="alert">We couldn’t confirm your response. Retry without changing your answers. / खात्री करता आली नाही. उत्तरे न बदलता पुन्हा प्रयत्न करा.</p>}
          {status==='invalid' && <p role="alert">Check your email, phone and answers. / ईमेल, फोन नंबर व उत्तरे तपासा.</p>}
          <button disabled={!connected || busy} className="disabled:opacity-60 w-full rounded-full bg-[#8D4624] px-5 py-4 font-medium text-white hover:bg-[#70351b]">{busy ? 'Saving… / जतन करत आहोत…' : 'Submit / पाठवा →'}</button>
        </fieldset></form>}
      </div>
    </main>
    <Footer reveal />
  </div>
  );
}
