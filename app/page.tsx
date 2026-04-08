import { sendLetter } from './actions';
export default function Home() {
  return (
    <main className="min-h-screen bg-[#FDFCF8] text-[#4A4F44] p-6 md:p-24 flex items-center justify-center font-sans">
      <div className="max-w-xl w-full bg-white rounded-3xl p-8 md:p-12 shadow-sm border border-[#E8E6E1]">
        
        <header className="text-center mb-12">
          <h1 className="text-3xl md:text-4xl font-serif text-[#2C3327] italic mb-3">RecoveryMail</h1>
          <p className="text-[#8A9280] font-light leading-relaxed italic">
            Write a message of kindness to your future self.
          </p>
        </header>

<form action={sendLetter} className="space-y-10">          <div className="space-y-4">
            <label className="text-xs uppercase tracking-[0.2em] text-[#8A9280] block ml-1 font-medium">Sanctuary Email</label>
            <input 
              name="email" 
              type="email" 
              placeholder="Where should this land?" 
              className="w-full bg-[#F9F8F6] border-none rounded-2xl p-4 outline-none focus:ring-1 focus:ring-[#C2C9B8] transition-all placeholder:text-[#C5C2BB]" 
            />
          </div>

          <div className="space-y-4">
  <label className="text-xs uppercase tracking-[0.2em] text-[#8A9280] block ml-1 font-medium">Arrival Time</label>
  <select name="delay" className="w-full bg-[#F9F8F6] border-none rounded-2xl p-4 outline-none focus:ring-1 focus:ring-[#C2C9B8] text-[#4A4F44] cursor-pointer">
    <option value="1m">A quiet moment (1 min test)</option>
    <option value="1h">In one hour</option>
    <option value="1d">In one day</option>
    <option value="180d">In six months</option>
    <option value="365d">In one year</option>
  </select>
</div>

          <div className="space-y-4">
            <label className="text-xs uppercase tracking-[0.2em] text-[#8A9280] block ml-1 font-medium">Your Intentions</label>
            <textarea 
              name="content" 
              placeholder="What does your soul need to hear today?" 
              className="w-full bg-[#F9F8F6] border-none rounded-2xl p-5 h-64 outline-none focus:ring-1 focus:ring-[#C2C9B8] resize-none italic leading-relaxed" 
            />
          </div>

          <button 
            type="submit" 
            className="w-full py-5 bg-[#7D8471] hover:bg-[#6A705F] text-white rounded-full text-lg font-medium transition-all shadow-md transform hover:-translate-y-0.5 active:scale-95"
          >
            Release to the Future
          </button>
        </form>

        <footer className="mt-12 text-center text-[10px] uppercase tracking-[0.3em] text-[#B8BDB0] font-medium">
          Breathe in. Breathe out.
        </footer>
      </div>
    </main>
  );
}