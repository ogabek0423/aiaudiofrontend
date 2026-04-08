import { Download, Music, Wand2 } from 'lucide-react';

interface Props {
  result: any;
}

const ResultSection = ({ result }: Props) => {
  return (
    <div className="mt-12 space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
      <div className="grid md:grid-cols-2 gap-6">
        {/* Original Audio */}
        <div className="bg-slate-900/50 p-6 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-2 mb-4 text-slate-400">
            <Music size={18} />
            <span className="font-medium">Asl Audio</span>
          </div>
          <audio controls className="w-full" src={result.original_url} />
        </div>

        {/* Enhanced Audio */}
        <div className="bg-purple-500/10 p-6 rounded-2xl border border-purple-500/30">
          <div className="flex items-center gap-2 mb-4 text-purple-400">
            <Wand2 size={18} />
            <span className="font-medium">Tozalangan Audio (AI)</span>
          </div>
          <audio controls className="w-full" src={result.enhanced_url} />
        </div>
      </div>

      <div className="flex justify-center">
        <a
          href={result.enhanced_url}
          download
          className="flex items-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white px-8 py-3 rounded-xl transition-all font-bold"
        >
          <Download size={20} />
          Tozalangan faylni yuklab olish
        </a>
      </div>
    </div>
  );
};

export default ResultSection;