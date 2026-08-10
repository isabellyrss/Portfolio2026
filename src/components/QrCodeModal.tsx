import { X, Smartphone, QrCode, Info, Wifi, MessageCircle } from 'lucide-react';

interface QrCodeModalProps {
  isOpen: boolean;
  onClose: () => void;
  url: string;
  title: string;
  type?: 'expo' | 'whatsapp' | 'generic';
}

export default function QrCodeModal({ isOpen, onClose, url, title, type = 'expo' }: QrCodeModalProps) {
  if (!isOpen) return null;

  // Use qrserver.com to generate a beautiful, clean QR Code on the fly
  const qrCodeUrl = `https://api.qrserver.com/v1/create-qr-code/?size=250x250&data=${encodeURIComponent(url)}&color=0f172a&bgcolor=ffffff`;

  const isWhatsApp = type === 'whatsapp';

  return (
    <div className="fixed inset-0 z-100 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
      <div className="relative w-full max-w-sm rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl text-center animate-scale-in dark:border-white/10 dark:bg-slate-900">
        
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 dark:bg-slate-800 dark:text-slate-400 dark:hover:bg-slate-750"
        >
          <X className="h-4 w-4" />
        </button>

        <div className={`mx-auto flex h-12 w-12 items-center justify-center rounded-2xl mb-4 ${
          isWhatsApp ? 'bg-emerald-500/10 text-emerald-600' : 'bg-pink-500/10 text-pink-500'
        }`}>
          {isWhatsApp ? <MessageCircle className="h-6 w-6" /> : <Smartphone className="h-6 w-6" />}
        </div>

        <h3 className="text-lg font-bold text-slate-900 dark:text-white">
          {isWhatsApp ? 'QR Code do WhatsApp' : 'Executar no Expo Go'}
        </h3>
        <p className="mt-1 text-xs text-slate-500 dark:text-slate-400 font-semibold px-2">
          {title}
        </p>

        {/* QR Code Container styled like a modern smartphone screen segment */}
        <div className={`mt-5 mx-auto w-60 h-60 rounded-2xl bg-white p-3 shadow-inner flex items-center justify-center border ${
          isWhatsApp ? 'border-emerald-500/20' : 'border-slate-200 dark:border-slate-800'
        }`}>
          <img
            src={qrCodeUrl}
            alt={`QR Code para ${title}`}
            className="w-full h-full object-contain"
            referrerPolicy="no-referrer"
          />
        </div>

        {/* Instructions */}
        <div className="mt-5 text-left rounded-xl bg-slate-50 p-4 border border-slate-100 dark:bg-slate-950/40 dark:border-transparent">
          <div className="flex gap-2.5 items-start">
            <Info className={`h-4 w-4 mt-0.5 shrink-0 ${isWhatsApp ? 'text-emerald-500' : 'text-pink-500'}`} />
            <div className="space-y-1">
              <h4 className="text-xs font-bold text-slate-800 dark:text-slate-300 uppercase tracking-widest">Como escanear:</h4>
              {isWhatsApp ? (
                <>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    1. Abra a câmera do seu celular ou qualquer leitor de QR Code.
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    2. Aponte para a tela para abrir o link e iniciar a conversa direto no <strong className="text-emerald-600 dark:text-emerald-400">WhatsApp</strong>.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    1. Instale o aplicativo <strong className="text-pink-550 dark:text-pink-400">Expo Go</strong> na App Store ou Google Play.
                  </p>
                  <p className="text-[11px] leading-relaxed text-slate-600 dark:text-slate-400">
                    2. Abra a câmera do seu celular (iOS) ou a ferramenta de QR Code do Expo Go (Android) e aponte para a tela.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-center gap-1.5 text-[10px] text-slate-500 font-mono">
          <Wifi className={`h-3 w-3 animate-pulse ${isWhatsApp ? 'text-emerald-500' : 'text-pink-500'}`} />
          <span>{isWhatsApp ? 'WHATSAPP CONEXÃO ATIVA' : 'SNACK.EXPO.DEV CONEXÃO ATIVA'}</span>
        </div>

      </div>
    </div>
  );
}
