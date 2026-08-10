import React, { useState } from 'react';
import { Phone, MapPin, Clock, Send, Check, Instagram } from 'lucide-react';

export default function SchoolMap() {
  const [nome, setNome] = useState('');
  const [telefone, setTelefone] = useState('');
  const [mensagem, setMensagem] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!nome || !telefone || !mensagem) return;
    setSent(true);
    setTimeout(() => {
      setNome('');
      setTelefone('');
      setMensagem('');
    }, 2500);
  };

  return (
    <div className="grid gap-8 lg:grid-cols-12 rounded-2xl border border-slate-200 bg-white p-6 backdrop-blur-md shadow-sm dark:border-white/5 dark:bg-slate-900/40">
      
      {/* Contact info & form */}
      <div className="lg:col-span-5 space-y-6 flex flex-col justify-between">
        <div>
          <h3 className="text-xl font-bold text-slate-900 dark:text-white">
            Fale Conosco Diretamente
          </h3>
          <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
            Seja para dúvidas de matrícula, transferências ou informações técnicas.
          </p>
 
          <div className="mt-6 space-y-4">
            <div className="flex gap-3 items-start">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                <MapPin className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-400">Localização</h4>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  Rua Pavão, 831, Centro
                </p>
                <p className="text-xs text-slate-500 dark:text-slate-400">
                  Arapongas - PR, CEP 86700-215
                </p>
              </div>
            </div>
 
            <div className="flex gap-3 items-start">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                <Phone className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-400">Telefones</h4>
                <p className="text-sm font-medium text-slate-800 dark:text-slate-200">
                  (43) 3274-4471
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                <Instagram className="h-5 w-5" />
              </div>
              <div>
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-400">Instagram</h4>
                <p className="text-sm font-medium text-slate-800 hover:text-indigo-600 transition-colors dark:text-slate-200 dark:hover:text-indigo-400">
                  <a
                    href="https://www.instagram.com/colegiounidadepolo/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="cursor-pointer"
                  >
                    @colegiounidadepolo
                  </a>
                </p>
              </div>
            </div>

            <div className="flex gap-3 items-start">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-indigo-500/10 text-indigo-400 shrink-0">
                <Clock className="h-5 w-5" />
              </div>
              <div className="w-full">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-450 dark:text-slate-400">Horário de Funcionamento</h4>
                <div className="mt-1.5 text-xs text-slate-800 dark:text-slate-200 space-y-1">
                  <div className="flex justify-between border-b border-dashed border-slate-100 dark:border-white/5 pb-1">
                    <span className="font-bold text-slate-900 dark:text-white">Segunda a Sexta:</span>
                    <span>07:30–11:30, 13:00–17:00</span>
                  </div>
                  <div className="flex justify-between pb-0.5">
                    <span className="font-bold text-slate-900 dark:text-white">Sábado e Domingo:</span>
                    <span className="text-rose-500 dark:text-rose-400 font-bold">Fechado</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
 
        {/* Contact Form */}
        <form onSubmit={handleSubmit} className="mt-6 pt-6 border-t border-slate-100 dark:border-white/5 space-y-3">
          {sent ? (
            <div className="rounded-xl bg-emerald-500/10 border border-emerald-500/20 p-4 text-center text-emerald-400 animate-scale-in">
              <Check className="h-6 w-6 mx-auto mb-2 text-emerald-500" />
              <p className="text-xs font-bold uppercase tracking-wider">Sua mensagem foi enviada!</p>
              <p className="text-[11px] text-emerald-500/80 mt-1">Responderemos no telefone fornecido em breve.</p>
            </div>
          ) : (
            <>
              <div className="grid gap-3 sm:grid-cols-2">
                <input
                  type="text"
                  placeholder="Seu Nome"
                  value={nome}
                  onChange={(e) => setNome(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-600 transition-all dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
                />
                <input
                  type="tel"
                  placeholder="Seu Telefone"
                  value={telefone}
                  onChange={(e) => setTelefone(e.target.value)}
                  required
                  className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-600 transition-all dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
                />
              </div>
              <textarea
                placeholder="Como podemos ajudar você hoje?"
                rows={3}
                value={mensagem}
                onChange={(e) => setMensagem(e.target.value)}
                required
                className="w-full rounded-lg border border-slate-200 bg-slate-50 p-2.5 text-xs text-slate-900 outline-none focus:border-indigo-600 transition-all dark:border-white/10 dark:bg-slate-950/40 dark:text-white"
              />
              <button
                type="submit"
                className="cursor-pointer w-full flex items-center justify-center gap-1.5 rounded-lg bg-indigo-600 hover:bg-indigo-500 transition-colors px-4 py-2 text-xs font-bold text-white shadow-md shadow-indigo-600/10"
              >
                <Send className="h-3.5 w-3.5" />
                <span>Enviar Mensagem</span>
              </button>
            </>
          )}
        </form>
      </div>
 
      {/* Map iframe element */}
      <div className="lg:col-span-7 h-[340px] lg:h-[400px] overflow-hidden rounded-xl border border-slate-200 bg-slate-50 dark:border-white/5 dark:bg-slate-950/20">
        <iframe
          src="https://maps.google.com/maps?q=Rua%20Pav%C3%A3o,%20831,%20Arapongas&t=&z=15&ie=UTF8&iwloc=&output=embed"
          className="w-full h-full border-0 brightness-110 dark:brightness-90 contrast-95"
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          title="Mapa de Localização do Colégio"
        />
      </div>

    </div>
  );
}
