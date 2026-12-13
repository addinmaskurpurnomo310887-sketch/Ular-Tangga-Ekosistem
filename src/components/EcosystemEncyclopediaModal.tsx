import React, { useState } from 'react';
import { QUESTIONS_DATA } from '../data/questionsData';

interface EcosystemEncyclopediaModalProps {
  onClose: () => void;
}

export const EcosystemEncyclopediaModal: React.FC<EcosystemEncyclopediaModalProps> = ({
  onClose,
}) => {
  const [activeTab, setActiveTab] = useState<'peran' | 'contoh' | 'aturan' | 'soal60'>('peran');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEcosystem, setSelectedEcosystem] = useState<string>('all');

  const filteredQuestions = QUESTIONS_DATA.filter((q) => {
    const matchesSearch =
      q.question.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.explanation.toLowerCase().includes(searchQuery.toLowerCase()) ||
      q.cellNumber.toString() === searchQuery.trim();
    const matchesEco =
      selectedEcosystem === 'all' || q.ecosystem === selectedEcosystem;
    return matchesSearch && matchesEco;
  });

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-4 bg-black/60 backdrop-blur-xs animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl bg-white rounded-3xl shadow-2xl border-4 border-emerald-600 overflow-hidden flex flex-col max-h-[92vh]">
        {/* Header */}
        <div className="px-5 py-4 bg-gradient-to-r from-emerald-700 via-teal-700 to-emerald-800 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="text-3xl">📚</span>
            <div>
              <h2 className="text-base sm:text-lg font-bold font-['Fredoka']">
                Buku Pintar IPAS: Ekosistem & Rantai Makanan
              </h2>
              <p className="text-xs text-emerald-200">
                Materi Pokok Kurikulum Merdeka Kelas 5 SD
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/20 hover:bg-white/30 flex items-center justify-center text-white text-sm font-bold cursor-pointer"
          >
            ✕
          </button>
        </div>

        {/* Tab Navigation */}
        <div className="flex border-b border-slate-200 bg-slate-50 px-4 pt-2 gap-2 overflow-x-auto">
          <button
            onClick={() => setActiveTab('peran')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'peran'
                ? 'border-emerald-600 text-emerald-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            🌱 Peran Makhluk Hidup
          </button>
          <button
            onClick={() => setActiveTab('contoh')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'contoh'
                ? 'border-emerald-600 text-emerald-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            🏞️ Contoh Rantai Ekosistem
          </button>
          <button
            onClick={() => setActiveTab('aturan')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'aturan'
                ? 'border-emerald-600 text-emerald-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            📜 Aturan Main Game
          </button>
          <button
            onClick={() => setActiveTab('soal60')}
            className={`px-4 py-2 text-xs sm:text-sm font-bold border-b-2 transition-colors cursor-pointer whitespace-nowrap ${
              activeTab === 'soal60'
                ? 'border-emerald-600 text-emerald-700 bg-white rounded-t-lg'
                : 'border-transparent text-slate-600 hover:text-slate-900'
            }`}
          >
            📋 Bank 60 Soal & Jawaban
          </button>
        </div>

        {/* Tab Contents */}
        <div className="p-4 sm:p-6 overflow-y-auto space-y-4 text-slate-800 text-xs sm:text-sm flex-1">
          {activeTab === 'peran' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200">
                <h4 className="font-bold text-emerald-900 flex items-center gap-1.5 text-sm mb-1">
                  <span>🌱</span> 1. Produsen (Autotrof)
                </h4>
                <p className="leading-relaxed text-emerald-950">
                  Makhluk hidup yang dapat membuat makanannya sendiri melalui fotosintesis dengan bantuan sinar matahari, air, dan karbon dioksida. 
                  Contoh: <strong>Padi, Rumput, Lumut, Alga, Fitoplankton</strong>. Selalu berada di dasar rantai makanan (Tingkat Trofik I).
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-lime-50 border border-lime-200">
                <h4 className="font-bold text-lime-900 flex items-center gap-1.5 text-sm mb-1">
                  <span>🦗</span> 2. Konsumen Tingkat I (Herbivora)
                </h4>
                <p className="leading-relaxed text-lime-950">
                  Hewan yang memakan tumbuhan produsen secara langsung.
                  Contoh: <strong>Belalang, Ulat, Tikus, Kelinci, Sapi, Rusa, Zooplankton</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-amber-50 border border-amber-200">
                <h4 className="font-bold text-amber-900 flex items-center gap-1.5 text-sm mb-1">
                  <span>🐸</span> 3. Konsumen Tingkat II (Karnivora/Insektivora)
                </h4>
                <p className="leading-relaxed text-amber-950">
                  Hewan yang memakan konsumen tingkat I.
                  Contoh: <strong>Katak, Burung pemakan serangga, Ayam, Kadal, Musang, Ikan kecil</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-orange-50 border border-orange-200">
                <h4 className="font-bold text-orange-900 flex items-center gap-1.5 text-sm mb-1">
                  <span>🦅</span> 4. Konsumen Tingkat III / Puncak
                </h4>
                <p className="leading-relaxed text-orange-950">
                  Predator tingkat tinggi yang memangsa konsumen tingkat II dan jarang memiliki pemangsa alami.
                  Contoh: <strong>Burung Elang, Ular, Harimau, Singa, Hiu</strong>.
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-rose-50 border border-rose-200">
                <h4 className="font-bold text-rose-900 flex items-center gap-1.5 text-sm mb-1">
                  <span>🍄</span> 5. Pengurai (Dekomposer) & Detritivor
                </h4>
                <p className="leading-relaxed text-rose-950">
                  Organisme yang menguraikan bangkai hewan dan tumbuhan mati menjadi zat hara penyubur tanah.
                  Contoh: <strong>Jamur, Bakteri pembusuk, Cacing tanah</strong>.
                </p>
              </div>
            </div>
          )}

          {activeTab === 'contoh' && (
            <div className="space-y-4">
              <div className="p-3.5 rounded-xl bg-lime-50 border border-lime-200 space-y-2">
                <h4 className="font-bold text-lime-900 text-sm">🌾 Rantai Makanan Ekosistem Sawah</h4>
                <div className="p-2 bg-white rounded-lg border border-lime-200 font-mono text-xs text-lime-950">
                  Tanaman Padi ➔ Belalang ➔ Katak Sawah ➔ Ular Sawah ➔ Burung Elang ➔ Jamur Pengurai
                </div>
                <p className="text-xs text-slate-600">
                  Jika petani memburu ular, tikus akan merajalela dan padi gagal panen!
                </p>
              </div>

              <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-200 space-y-2">
                <h4 className="font-bold text-emerald-900 text-sm">🌲 Rantai Makanan Ekosistem Hutan</h4>
                <div className="p-2 bg-white rounded-lg border border-emerald-200 font-mono text-xs text-emerald-950">
                  Tumbuhan Hijau / Tunas ➔ Rusa ➔ Harimau Sumatera ➔ Bakteri & Cacing Pengurai
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-sky-50 border border-sky-200 space-y-2">
                <h4 className="font-bold text-sky-900 text-sm">🌊 Rantai Makanan Ekosistem Laut</h4>
                <div className="p-2 bg-white rounded-lg border border-sky-200 font-mono text-xs text-sky-950">
                  Fitoplankton ➔ Zooplankton ➔ Ikan Kecil ➔ Ikan Tuna ➔ Hiu Puncak ➔ Dekomposer Laut
                </div>
              </div>

              <div className="p-3.5 rounded-xl bg-teal-50 border border-teal-200 space-y-2">
                <h4 className="font-bold text-teal-900 text-sm">🪷 Rantai Makanan Ekosistem Kolam</h4>
                <div className="p-2 bg-white rounded-lg border border-teal-200 font-mono text-xs text-teal-950">
                  Alga / Lumut Air ➔ Larva Nyamuk ➔ Ikan Mujair ➔ Burung Bangau
                </div>
              </div>
            </div>
          )}

          {activeTab === 'aturan' && (
            <div className="space-y-3">
              <div className="p-3 bg-amber-50 rounded-xl border border-amber-200">
                <h4 className="font-bold text-amber-900 text-sm mb-1">🎲 Cara & Aturan Bermain</h4>
                <ol className="list-decimal list-inside space-y-1.5 text-xs text-slate-800 leading-relaxed">
                  <li><strong>Lempar Dadu:</strong> Pemain melempar dadu (1-6) secara bergiliran.</li>
                  <li><strong>Langkah Pion:</strong> Pion melangkah maju sejumlah angka dadu.</li>
                  <li><strong>Jawab Pertanyaan IPAS:</strong> Di kotak berhenti, sebuah pertanyaan ekosistem akan muncul.</li>
                  <li><strong>Jawaban Benar (✅):</strong> Tetap aman di posisi tersebut! Bila kotak itu memiliki tangga, kamu langsung menaikinya ke kotak atas! 🪜</li>
                  <li><strong>Jawaban Salah (❌):</strong> Dihukum mundur 2 langkah! Waspada, jika setelah mundur terkena kepala ular, kamu akan tergelincir turun! 🐍</li>
                  <li><strong>Kotak Bintang Tantangan (⭐):</strong> Menghadirkan soal tantangan tingkat tinggi dengan poin kehormatan!</li>
                  <li><strong>Pemenang:</strong> Pemain pertama yang mencapai <strong>Kotak 60 (FINISH)</strong> dinobatkan sebagai <strong>Juara Ekosistem! 🏆</strong></li>
                </ol>
              </div>

              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="p-3 bg-emerald-50 rounded-xl border border-emerald-200">
                  <h5 className="font-bold text-emerald-900 mb-1">🪜 Posisi 5 Tangga Naik:</h5>
                  <ul className="space-y-0.5 text-emerald-950">
                    <li>• Kotak 2 ➔ Kotak 19</li>
                    <li>• Kotak 14 ➔ Kotak 27</li>
                    <li>• Kotak 20 ➔ Kotak 41</li>
                    <li>• Kotak 35 ➔ Kotak 56</li>
                    <li>• Kotak 44 ➔ Kotak 58</li>
                  </ul>
                </div>
                <div className="p-3 bg-rose-50 rounded-xl border border-rose-200">
                  <h5 className="font-bold text-rose-900 mb-1">🐍 Posisi 5 Ular Turun:</h5>
                  <ul className="space-y-0.5 text-rose-950">
                    <li>• Kotak 17 ➔ Kotak 4</li>
                    <li>• Kotak 31 ➔ Kotak 10</li>
                    <li>• Kotak 40 ➔ Kotak 21</li>
                    <li>• Kotak 51 ➔ Kotak 34</li>
                    <li>• Kotak 57 ➔ Kotak 43</li>
                  </ul>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'soal60' && (
            <div className="space-y-3">
              {/* Filter controls */}
              <div className="flex flex-col sm:flex-row gap-2 items-center justify-between bg-slate-50 p-2.5 rounded-xl border border-slate-200">
                <input
                  type="text"
                  placeholder="Cari nomor kotak, soal, atau penjelasan..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full sm:w-72 px-3 py-1.5 rounded-lg border border-slate-300 bg-white text-xs text-slate-800 focus:outline-none focus:border-emerald-500"
                />

                <div className="flex items-center gap-1 overflow-x-auto w-full sm:w-auto">
                  {['all', 'sawah', 'hutan', 'kolam', 'laut', 'umum'].map((eco) => (
                    <button
                      key={eco}
                      onClick={() => setSelectedEcosystem(eco)}
                      className={`px-2.5 py-1 rounded-lg text-xs font-semibold capitalize cursor-pointer transition-colors ${
                        selectedEcosystem === eco
                          ? 'bg-emerald-600 text-white'
                          : 'bg-white border border-slate-200 text-slate-600 hover:bg-slate-100'
                      }`}
                    >
                      {eco === 'all' ? 'Semua' : eco}
                    </button>
                  ))}
                </div>
              </div>

              {/* Question list */}
              <div className="space-y-2.5 max-h-[50vh] overflow-y-auto pr-1">
                {filteredQuestions.map((q) => (
                  <div
                    key={q.cellNumber}
                    className="p-3 rounded-xl border border-slate-200 bg-white hover:border-emerald-300 transition-colors space-y-1.5"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-2">
                        <span className="font-mono font-bold bg-emerald-100 text-emerald-800 px-2 py-0.5 rounded text-xs">
                          Kotak #{q.cellNumber}
                        </span>
                        <span className="text-xs text-slate-500 capitalize">
                          {q.animalIcon} Ekosistem {q.ecosystem}
                        </span>
                        {q.isChallenge && (
                          <span className="text-[10px] font-bold bg-amber-100 text-amber-800 px-1.5 py-0.5 rounded-full">
                            ⭐ Tantangan
                          </span>
                        )}
                      </div>
                      <span className="text-xs font-bold text-emerald-700">
                        Kunci: {String.fromCharCode(65 + q.correctIndex)}
                      </span>
                    </div>

                    <p className="font-semibold text-xs sm:text-sm text-slate-900">
                      {q.question}
                    </p>

                    <div className="text-xs text-slate-700 bg-slate-50 p-2 rounded-lg border border-slate-100">
                      <strong className="text-emerald-800">Jawaban Benar:</strong>{' '}
                      {q.options[q.correctIndex]}
                    </div>

                    <p className="text-[11px] text-slate-500 leading-relaxed italic">
                      💡 {q.explanation}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* Footer */}
        <div className="p-4 bg-slate-50 border-t border-slate-200 flex justify-end">
          <button
            onClick={onClose}
            className="px-5 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-xl text-xs font-bold transition-colors cursor-pointer"
          >
            Tutup Buku Pintar
          </button>
        </div>
      </div>
    </div>
  );
};
