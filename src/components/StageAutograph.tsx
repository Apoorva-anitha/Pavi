import { useCallback, useEffect, useRef, useState } from 'react';
import {
  Check,
  Download,
  Feather,
  MessageCircleHeart,
  RotateCcw,
  Share2,
} from 'lucide-react';
import { BIRTHDAY_CONFIG } from '../config/birthdayConfig';

type InkColor = '#111A36' | '#B8862D';

export function StageAutograph() {
  const { whatsappNumber } = BIRTHDAY_CONFIG;
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const containerRef = useRef<HTMLDivElement | null>(null);
  const isDrawingRef = useRef(false);
  const lastPointRef = useRef<{ x: number; y: number } | null>(null);

  const [inkColor, setInkColor] = useState<InkColor>('#111A36');
  const [hasSigned, setHasSigned] = useState(false);
  const [isSealed, setIsSealed] = useState(false);
  const [shareNote, setShareNote] = useState('');
  const [canShareFiles, setCanShareFiles] = useState(false);

  useEffect(() => {
    try {
      if (typeof navigator !== 'undefined' && 'canShare' in navigator) {
        const testFile = new File([''], 'test.png', { type: 'image/png' });
        setCanShareFiles(navigator.canShare({ files: [testFile] }));
      }
    } catch {
      setCanShareFiles(false);
    }
  }, []);

  const setupCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    const container = containerRef.current;
    if (!canvas || !container) return;

    const rect = container.getBoundingClientRect();
    const width = Math.max(280, Math.floor(rect.width));
    const height = 220;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    let snapshot: HTMLCanvasElement | null = null;
    if (canvas.width > 0 && canvas.height > 0 && hasSigned) {
      snapshot = document.createElement('canvas');
      snapshot.width = canvas.width;
      snapshot.height = canvas.height;
      const snapCtx = snapshot.getContext('2d');
      snapCtx?.drawImage(canvas, 0, 0);
    }

    canvas.width = width * dpr;
    canvas.height = height * dpr;
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

    if (snapshot) {
      ctx.drawImage(snapshot, 0, 0, width, height);
    }
  }, [hasSigned]);

  useEffect(() => {
    setupCanvas();
    window.addEventListener('resize', setupCanvas);
    return () => window.removeEventListener('resize', setupCanvas);
  }, [setupCanvas]);

  const getPointerPos = (clientX: number, clientY: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return { x: 0, y: 0 };
    const rect = canvas.getBoundingClientRect();
    return {
      x: clientX - rect.left,
      y: clientY - rect.top,
    };
  };

  const startStroke = (clientX: number, clientY: number) => {
    isDrawingRef.current = true;
    const pos = getPointerPos(clientX, clientY);
    lastPointRef.current = pos;
    setHasSigned(true);
    setIsSealed(false);
    setShareNote('');

    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx) return;

    ctx.fillStyle = inkColor;
    ctx.beginPath();
    ctx.arc(pos.x, pos.y, 1.6, 0, Math.PI * 2);
    ctx.fill();
  };

  const moveStroke = (clientX: number, clientY: number) => {
    if (!isDrawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!ctx || !lastPointRef.current) return;

    const pos = getPointerPos(clientX, clientY);
    const midX = (lastPointRef.current.x + pos.x) / 2;
    const midY = (lastPointRef.current.y + pos.y) / 2;

    ctx.strokeStyle = inkColor;
    ctx.lineWidth = 3.2;
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';

    ctx.beginPath();
    ctx.moveTo(lastPointRef.current.x, lastPointRef.current.y);
    ctx.quadraticCurveTo(lastPointRef.current.x, lastPointRef.current.y, midX, midY);
    ctx.lineTo(pos.x, pos.y);
    ctx.stroke();

    lastPointRef.current = pos;
  };

  const endStroke = () => {
    isDrawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearAutograph = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    ctx.clearRect(0, 0, canvas.width, canvas.height);
    setHasSigned(false);
    setIsSealed(false);
    setShareNote('');
  };

  const buildKeepsakeCanvas = (): HTMLCanvasElement | null => {
    const sigCanvas = canvasRef.current;
    if (!sigCanvas) return null;

    const exportCanvas = document.createElement('canvas');
    const width = 900;
    const height = 520;
    exportCanvas.width = width;
    exportCanvas.height = height;

    const ctx = exportCanvas.getContext('2d');
    if (!ctx) return null;

    ctx.fillStyle = '#FBF7F0';
    ctx.fillRect(0, 0, width, height);

    ctx.strokeStyle = '#C79B4B';
    ctx.lineWidth = 4;
    ctx.strokeRect(22, 22, width - 44, height - 44);

    ctx.fillStyle = '#7A5B23';
    ctx.font = '600 18px Poppins, sans-serif';
    ctx.textAlign = 'center';
    ctx.fillText('AUTOGRAPH COLLECTOR EDITION · CHENNAI TO SWITZERLAND', width / 2, 74);

    ctx.fillStyle = '#111A36';
    ctx.font = 'italic 600 30px Georgia, serif';
    ctx.fillText('“Oru autograph kidaikuma, my favourite writer?”', width / 2, 122);

    const sigTargetW = 680;
    const sigTargetH = 220;
    ctx.drawImage(
      sigCanvas,
      (width - sigTargetW) / 2,
      155,
      sigTargetW,
      sigTargetH
    );

    ctx.strokeStyle = 'rgba(17, 26, 54, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(180, 392);
    ctx.lineTo(720, 392);
    ctx.stroke();

    ctx.fillStyle = 'rgba(17, 26, 54, 0.72)';
    ctx.font = '500 16px Poppins, sans-serif';
    ctx.fillText('Signed with warmth · Author Pavi', width / 2, 430);

    return exportCanvas;
  };

  const downloadAutographCard = () => {
    const exportCanvas = buildKeepsakeCanvas();
    if (!exportCanvas) return;

    const dataUrl = exportCanvas.toDataURL('image/png');
    const link = document.createElement('a');
    link.download = 'Pavi_Autograph_Keepsake.png';
    link.href = dataUrl;
    link.click();
    setIsSealed(true);
  };

  const handleNativeShareImage = async () => {
    const exportCanvas = buildKeepsakeCanvas();
    if (!exportCanvas) return;

    exportCanvas.toBlob(async (blob) => {
      if (!blob) return;
      const file = new File([blob], 'Pavi_Autograph_Keepsake.png', {
        type: 'image/png',
      });
      try {
        await navigator.share({
          files: [file],
          title: 'Autograph for You — Author Pavi',
          text: 'Here is my autograph for my #1 fan in Chennai! ✒️',
        });
        setIsSealed(true);
        setShareNote('Autograph image shared!');
      } catch {
        // User dismissed share sheet
      }
    }, 'image/png');
  };

  const handleWhatsAppClick = () => {
    downloadAutographCard();
    setShareNote(
      'Autograph card saved to your device — attach Pavi_Autograph_Keepsake.png in WhatsApp!'
    );
  };

  const whatsappAutographUrl = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
    'Hey! Here is my autograph from your "My Favourite Writer" page ✒️ (Sending my signed card right after this!)'
  )}`;

  return (
    <section
      id="autograph"
      aria-label="Favourite Writer Autograph Pad"
      className="relative z-10 mx-auto w-full max-w-5xl px-4 py-10 sm:px-6"
    >
      <div className="overflow-hidden rounded-3xl border border-[#E8C27A]/25 bg-[#0F172E]/85 p-6 shadow-2xl shadow-black/40 backdrop-blur-md sm:p-10">
        <div className="text-center">
          <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8C27A]/15 text-[#E8C27A]">
            <Feather className="h-6 w-6" aria-hidden="true" />
          </div>
          <p className="text-xs font-medium tracking-[0.18em] text-[#E8C27A] uppercase">
            05 · Fan Moment
          </p>
          <h2 className="mt-2 font-display text-3xl font-semibold text-[#FBF7F0] sm:text-4xl">
            Oru Autograph Kidaikuma, My Favourite Writer?
          </h2>
          <p className="mx-auto mt-2.5 max-w-xl text-sm leading-relaxed text-[#FBF7F0]/80 sm:text-base">
            Before your books travel the world, drop your signature right here for
            your #1 fan in Chennai and send it straight to me.
          </p>
        </div>

        {/* Parchment Autograph Book Page */}
        <div className="mx-auto mt-7 max-w-2xl">
          <div
            ref={containerRef}
            className="relative overflow-hidden rounded-2xl border-2 border-[#E8C27A]/60 bg-[#FBF7F0] shadow-inner"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 flex flex-col justify-end px-8 pb-8"
            >
              <div className="border-b border-dashed border-[#111A36]/25 pb-2 text-right text-xs font-medium text-[#111A36]/45">
                {!hasSigned ? 'Sign here with your finger or mouse' : 'Author Signature'}
              </div>
            </div>

            <canvas
              ref={canvasRef}
              onMouseDown={(e) => startStroke(e.clientX, e.clientY)}
              onMouseMove={(e) => moveStroke(e.clientX, e.clientY)}
              onMouseUp={endStroke}
              onMouseLeave={endStroke}
              onTouchStart={(e) => {
                const t = e.touches[0];
                if (t) startStroke(t.clientX, t.clientY);
              }}
              onTouchMove={(e) => {
                const t = e.touches[0];
                if (t) moveStroke(t.clientX, t.clientY);
              }}
              onTouchEnd={endStroke}
              className="relative z-10 block h-[220px] w-full cursor-crosshair touch-none"
            />
          </div>

          {/* Pen Ink & Primary Controls */}
          <div className="mt-5 flex flex-col items-center justify-between gap-4 sm:flex-row">
            <div
              role="group"
              aria-label="Pen ink color"
              className="flex items-center gap-1 rounded-xl border border-[#E8C27A]/20 bg-[#070B1A]/75 p-1"
            >
              <button
                type="button"
                onClick={() => setInkColor('#111A36')}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  inkColor === '#111A36'
                    ? 'bg-[#FBF7F0] text-[#111A36]'
                    : 'text-[#FBF7F0]/70 hover:text-[#FBF7F0]'
                }`}
              >
                Midnight Ink
              </button>
              <button
                type="button"
                onClick={() => setInkColor('#B8862D')}
                className={`min-h-[40px] cursor-pointer rounded-lg px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors ${
                  inkColor === '#B8862D'
                    ? 'bg-[#E8C27A] text-[#070B1A]'
                    : 'text-[#FBF7F0]/70 hover:text-[#FBF7F0]'
                }`}
              >
                Gold Ink
              </button>
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={clearAutograph}
                disabled={!hasSigned}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8C27A]/25 bg-[#16213E]/80 px-4 py-2 text-xs font-medium text-[#FBF7F0]/85 transition-colors hover:border-[#E8C27A] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Clear</span>
              </button>

              <button
                type="button"
                onClick={() => setIsSealed(true)}
                disabled={!hasSigned}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl bg-gradient-to-r from-[#E8C27A] to-[#F4A98B] px-5 py-2 text-xs font-semibold text-[#070B1A] shadow-md shadow-[#E8C27A]/15 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-45 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#F6D89B]"
              >
                <Check className="h-4 w-4" aria-hidden="true" />
                <span>Seal Autograph</span>
              </button>

              <button
                type="button"
                onClick={downloadAutographCard}
                disabled={!hasSigned}
                className="inline-flex min-h-[44px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E8C27A]/35 bg-[#070B1A]/70 px-4 py-2 text-xs font-medium text-[#E8C27A] transition-colors hover:border-[#E8C27A] disabled:cursor-not-allowed disabled:opacity-40 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E8C27A]"
              >
                <Download className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Keepsake</span>
              </button>
            </div>
          </div>

          {/* Direct Send Autograph Through WhatsApp */}
          <div className="mt-5 flex flex-col items-center justify-center gap-3 sm:flex-row">
            {hasSigned ? (
              <a
                href={whatsappAutographUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={handleWhatsAppClick}
                className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1FA855] px-6 py-3 text-sm font-semibold text-[#041B0D] shadow-lg shadow-emerald-500/20 transition-transform duration-150 hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-300 sm:w-auto"
              >
                <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                <span>Send Autograph via WhatsApp 💚</span>
              </a>
            ) : (
              <button
                type="button"
                disabled
                className="flex min-h-[48px] w-full cursor-not-allowed items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-[#25D366] to-[#1FA855] px-6 py-3 text-sm font-semibold text-[#041B0D] opacity-40 sm:w-auto"
              >
                <MessageCircleHeart className="h-4 w-4" aria-hidden="true" />
                <span>Sign Above to Send via WhatsApp 💚</span>
              </button>
            )}

            {canShareFiles && (
              <button
                type="button"
                onClick={() => void handleNativeShareImage()}
                disabled={!hasSigned}
                className="flex min-h-[48px] w-full cursor-pointer items-center justify-center gap-2 rounded-2xl border border-[#E8C27A]/35 bg-[#16213E]/85 px-5 py-3 text-sm font-medium text-[#F6D89B] transition-colors hover:border-[#E8C27A] disabled:cursor-not-allowed disabled:opacity-40 sm:w-auto"
              >
                <Share2 className="h-4 w-4" aria-hidden="true" />
                <span>Share Image Directly</span>
              </button>
            )}
          </div>

          {shareNote && (
            <p className="mt-3 text-center text-xs text-[#F4A98B]">
              {shareNote}
            </p>
          )}

          {isSealed && hasSigned && !shareNote && (
            <p className="mt-4 rounded-xl border border-[#E8C27A]/30 bg-[#16213E]/85 px-4 py-3 text-center text-sm font-medium text-[#F6D89B]">
              Frame-worthy! Officially my favourite writer’s autograph. ✒️
            </p>
          )}
        </div>
      </div>
    </section>
  );
}
