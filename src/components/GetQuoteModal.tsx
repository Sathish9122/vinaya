import React from "react";

interface GetQuoteModalProps {
  open: boolean;
  onClose: () => void;
  productTitle: string;
}

const GetQuoteModal: React.FC<GetQuoteModalProps> = ({ open, onClose, productTitle }) => {
  React.useEffect(() => {
    if (open) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "";
    }
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  if (!open) return null;

  const handleOverlayClick = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-md"
      onClick={handleOverlayClick}
    >
      <div
        className="relative w-full max-w-md mx-4 rounded-2xl p-8 flex flex-col"
        style={{
          background: `linear-gradient(rgba(26,18,11,0.98),rgba(35,23,15,0.98)), url('/src/assets/woodgrain.png') repeat-y center/cover`,
          boxShadow: '0 0 0 3px #C9A44B, 0 8px 32px rgba(0,0,0,0.18)',
          borderRadius: '1.25rem',
          border: '2.5px solid #C9A44B',
          position: 'relative',
          overflow: 'hidden',
        }}
      >
        <button
          className="absolute top-4 right-6 text-base font-body font-semibold text-[#C9A44B] hover:text-[#FFD700] transition-colors"
          onClick={onClose}
          style={{letterSpacing: '0.5px'}}
        >
          Close
        </button>
        <h2 className="font-display text-2xl mb-4" style={{color:'#D8C08A', fontWeight:600, letterSpacing:'0.5px'}}>Get a Quote</h2>
        <form className="space-y-4">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full bg-[#2A1F16] border border-[#3B2A1A] rounded-lg px-4 py-2 font-body text-base focus:outline-none focus:border-[#C9A44B] text-[#F5E9D6] placeholder-[#A98A58] shadow-inner"
            style={{boxShadow:'inset 0 1.5px 6px #1A120B'}}
            required
          />
          <input
            type="text"
            placeholder="Phone Number"
            className="w-full bg-[#2A1F16] border border-[#3B2A1A] rounded-lg px-4 py-2 font-body text-base focus:outline-none focus:border-[#C9A44B] text-[#F5E9D6] placeholder-[#A98A58] shadow-inner"
            style={{boxShadow:'inset 0 1.5px 6px #1A120B'}}
            required
          />
          <input
            type="email"
            placeholder="Email"
            className="w-full bg-[#2A1F16] border border-[#3B2A1A] rounded-lg px-4 py-2 font-body text-base focus:outline-none focus:border-[#C9A44B] text-[#F5E9D6] placeholder-[#A98A58] shadow-inner"
            style={{boxShadow:'inset 0 1.5px 6px #1A120B'}}
            required
          />
          <input
            type="text"
            value={productTitle}
            readOnly
            className="w-full bg-[#2A1F16] border border-[#3B2A1A] rounded-lg px-4 py-2 font-body text-base text-[#A98A58] cursor-not-allowed shadow-inner"
            style={{boxShadow:'inset 0 1.5px 6px #1A120B'}}
          />
          <textarea
            placeholder="Tell us what you’re looking for"
            className="w-full bg-[#2A1F16] border border-[#3B2A1A] rounded-lg px-4 py-2 font-body text-base min-h-[80px] focus:outline-none focus:border-[#C9A44B] text-[#F5E9D6] placeholder-[#A98A58] shadow-inner"
            style={{boxShadow:'inset 0 1.5px 6px #1A120B'}}
            required
          />
          <button
            type="submit"
            className="w-full font-body font-bold py-2 rounded-lg mt-2 shadow transition-transform transition-shadow duration-200"
            style={{
              background: 'linear-gradient(90deg, #0d0c0bff 0%, #D79922 100%)',
              color: '#fff',
              letterSpacing: '1px',
              boxShadow: '0 0 12px 0 #84662b55',
            }}
            onMouseOver={e => { e.currentTarget.style.transform = 'scale(1.04)'; e.currentTarget.style.boxShadow = '0 0 24px 0 #C9A44B99'; }}
            onMouseOut={e => { e.currentTarget.style.transform = 'scale(1)'; e.currentTarget.style.boxShadow = '0 0 12px 0 #C9A44B55'; }}
          >
            Submit →
          </button>
        </form>
      </div>
    </div>
  );
};

export default GetQuoteModal;
