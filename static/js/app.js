const { useState } = React;

const SoftComputingApp = () => {
  const [currentPage, setCurrentPage] = useState('home');
  const [drawerOpen, setDrawerOpen] = useState(true);

  const menuItems = [
    { id: 'home', label: 'Home', icon: 'Home' },
    { id: 'tugas1', label: 'Fuzzy Sugeno', icon: 'FileText' },
    { id: 'tugas2', label: 'Genetic Algorithm', icon: 'FileText' },
    { id: 'tugas3', label: 'TSP - Genetic Algorithm', icon: 'FileText' }
  ];

  // ============================================
  // COMPONENT: HomePage
  // ============================================
  const HomePage = () => (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold mb-4 text-gray-800">Soft Computing</h1>
        <p className="text-gray-700 leading-relaxed mb-4">
          Soft computing adalah pendekatan komputasi yang bertujuan untuk menangani ketidakpastian, 
          ketidaktepatan, dan pendekatan parsial terhadap kebenaran dengan bahasa yang mudah dipahami oleh bahasa manusia. Berbeda dengan hard computing 
          yang memerlukan presisi matematis, soft computing mentoleransi ketidaktepatan untuk 
          mendapatkan solusi yang praktis dan mudah diimplementasikan.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Fuzzy Logic</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Fuzzy logic adalah metode komputasi berbasis logika multi-nilai yang memungkinkan nilai 
          kebenaran berada di antara "benar sempurna" dan "salah sempurna". Sistem ini menggunakan 
          konsep himpunan fuzzy dimana keanggotaan suatu elemen dalam himpunan dinyatakan dalam 
          derajat keanggotaan antara 0 dan 1.
        </p>
        <div className="bg-gray-100 p-4 rounded border border-gray-300">
          <h3 className="font-semibold mb-2 text-gray-800">Komponen Utama:</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Fuzzification: Mengubah input crisp menjadi fuzzy</li>
            <li>Inference Engine: Menerapkan aturan fuzzy</li>
            <li>Defuzzification: Mengubah output fuzzy menjadi crisp</li>
          </ul>
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          Aplikasi fuzzy logic mencakup sistem kontrol otomatis, sistem pendukung keputusan, 
          pengenalan pola, dan sistem pakar. Keunggulannya adalah kemampuan menangani informasi 
          yang tidak pasti dan impresisi seperti yang sering ditemui dalam kehidupan nyata.
        </p>
      </div>

      <div>
        <h2 className="text-2xl font-bold mb-4 text-gray-800">Neural Network</h2>
        <p className="text-gray-700 leading-relaxed mb-4">
          Neural network atau jaringan syaraf tiruan adalah model komputasi yang terinspirasi dari 
          cara kerja otak manusia. Sistem ini terdiri dari unit-unit pemrosesan sederhana (neuron) 
          yang saling terhubung dan dapat belajar untuk melakukan tugas tertentu dengan menyesuaikan 
          bobot koneksi berdasarkan data pelatihan.
        </p>
        <div className="bg-gray-100 p-4 rounded border border-gray-300">
          <h3 className="font-semibold mb-2 text-gray-800">Arsitektur Dasar:</h3>
          <ul className="list-disc list-inside space-y-1 text-gray-700">
            <li>Input Layer: Menerima data input</li>
            <li>Hidden Layer: Memproses informasi</li>
            <li>Output Layer: Menghasilkan prediksi/klasifikasi</li>
          </ul>
        </div>
        <p className="text-gray-700 leading-relaxed mt-4">
          Neural network digunakan dalam berbagai aplikasi seperti pengenalan gambar, pemrosesan 
          bahasa alami, prediksi time series, dan klasifikasi data. Kekuatannya terletak pada 
          kemampuan untuk belajar pola kompleks dari data tanpa perlu pemrograman eksplisit.
        </p>
      </div>
    </div>
  );

  // ============================================
  // COMPONENT: FuzzySugenoPage
  // ============================================
  const FuzzySugenoPage = () => {
    const [pelayanan, setPelayanan] = useState(7);
    const [makanan, setMakanan] = useState(8);
    const [result, setResult] = useState(null);
    const [loading, setLoading] = useState(false);

    const calculateTip = async () => {
      setLoading(true);
      try {
        const response = await fetch('/api/fuzzy/calculate', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({
            pelayanan: pelayanan,
            makanan: makanan
          })
        });

        const data = await response.json();
        
        if (data.success) {
          setResult(data.result);
        } else {
          alert('Error: ' + data.error);
        }
      } catch (error) {
        alert('Terjadi kesalahan: ' + error.message);
      } finally {
        setLoading(false);
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Fuzzy Logic Sugeno</h1>
          <p className="text-gray-600">Studi Kasus: Sistem Perhitungan Tip Restoran</p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Tentang Studi Kasus</h3>
          <p className="text-blue-800 text-sm">
            Sistem ini menghitung besaran tip (dalam %) berdasarkan kualitas pelayanan dan makanan 
            menggunakan metode Fuzzy Sugeno. Output berupa nilai crisp langsung dari weighted average.
          </p>
        </div>

        {/* Input Section */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Input Parameter</h2>
          
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kualitas Pelayanan: <span className="text-blue-600">{pelayanan}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={pelayanan}
              onChange={(e) => setPelayanan(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0 (Buruk)</span>
              <span>5 (Sedang)</span>
              <span>10 (Sangat Baik)</span>
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Kualitas Makanan: <span className="text-blue-600">{makanan}</span>
            </label>
            <input
              type="range"
              min="0"
              max="10"
              step="0.5"
              value={makanan}
              onChange={(e) => setMakanan(parseFloat(e.target.value))}
              className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer"
            />
            <div className="flex justify-between text-xs text-gray-500 mt-1">
              <span>0 (Buruk)</span>
              <span>5 (Sedang)</span>
              <span>10 (Sangat Baik)</span>
            </div>
          </div>

          <button
            onClick={calculateTip}
            disabled={loading}
            className="w-full bg-blue-600 text-white py-3 rounded-lg font-semibold hover:bg-blue-700 transition-colors disabled:bg-gray-400"
          >
            {loading ? 'Menghitung...' : 'Hitung Tip'}
          </button>
        </div>

        {/* Result Section */}
        {result && (
          <div className="space-y-4">
            {/* Step 1: Fuzzification */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Step 1: Fuzzification</h3>
              <p className="text-sm text-gray-600 mb-4">Mengubah nilai crisp menjadi derajat keanggotaan fuzzy</p>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Pelayanan ({pelayanan})</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>μ Buruk:</span>
                      <span className="font-mono font-semibold">{result.pelayanan.buruk}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>μ Baik:</span>
                      <span className="font-mono font-semibold">{result.pelayanan.baik}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>μ Sangat Baik:</span>
                      <span className="font-mono font-semibold">{result.pelayanan.sangatBaik}</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h4 className="font-semibold text-gray-700 mb-2">Makanan ({makanan})</h4>
                  <div className="space-y-1 text-sm">
                    <div className="flex justify-between">
                      <span>μ Buruk:</span>
                      <span className="font-mono font-semibold">{result.makanan.buruk}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>μ Baik:</span>
                      <span className="font-mono font-semibold">{result.makanan.baik}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>μ Sangat Baik:</span>
                      <span className="font-mono font-semibold">{result.makanan.sangatBaik}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Step 2: Rules */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Step 2: Evaluasi Rules</h3>
              <p className="text-sm text-gray-600 mb-4">Menerapkan operator MIN pada antecedent dan menggunakan output Sugeno</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm">
                  <thead className="bg-gray-100">
                    <tr>
                      <th className="p-2 text-left">Rule</th>
                      <th className="p-2 text-center">α (MIN)</th>
                      <th className="p-2 text-center">z (Output)</th>
                    </tr>
                  </thead>
                  <tbody>
                    {result.rules.map((rule, idx) => (
                      rule.alpha > 0 && (
                        <tr key={idx} className="border-t">
                          <td className="p-2 text-xs">R{idx + 1}</td>
                          <td className="p-2 text-center font-mono font-semibold">{rule.alpha}</td>
                          <td className="p-2 text-center font-semibold">{rule.z}%</td>
                        </tr>
                      )
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Step 3: Defuzzification */}
            <div className="bg-white p-6 rounded-lg shadow-md">
              <h3 className="text-lg font-bold text-gray-800 mb-3">Step 3: Defuzzification (Weighted Average)</h3>
              <p className="text-sm text-gray-600 mb-4">Menghitung output crisp menggunakan metode Sugeno</p>
              
              <div className="bg-gray-50 p-4 rounded text-sm font-mono mb-4">
                <div>Tip = Σ(α × z) / Σα</div>
                <div className="mt-2 text-gray-600">
                  = ({result.rules.filter(r => r.alpha > 0).map(r => `${r.alpha}×${r.z}`).join(' + ')}) / 
                  ({result.rules.filter(r => r.alpha > 0).map(r => r.alpha).join(' + ')})
                </div>
              </div>

              <div className="bg-green-50 border-l-4 border-green-500 p-4">
                <div className="text-sm text-green-800 mb-1">Hasil Akhir:</div>
                <div className="text-3xl font-bold text-green-900">{result.tip}%</div>
                <div className="text-sm text-green-700 mt-1">
                  Tip yang disarankan untuk restoran ini
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Penjelasan Metode */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-gray-800 mb-3">Tentang Metode Sugeno</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <strong>Perbedaan dengan Mamdani:</strong> Pada Sugeno, output setiap rule adalah fungsi 
              (biasanya linear atau konstanta), bukan himpunan fuzzy.
            </p>
            <p>
              <strong>Defuzzification:</strong> Menggunakan weighted average dari semua output, 
              di mana weight-nya adalah derajat keanggotaan (α) dari rule tersebut.
            </p>
            <p>
              <strong>Keunggulan:</strong> Lebih efisien komputasi, cocok untuk aplikasi real-time, 
              dan mudah dioptimasi dengan machine learning.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // COMPONENT: GeneticAlgorithmPage
  // ============================================
  const GeneticAlgorithmPage = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [generationLogs, setGenerationLogs] = useState([]);
    const [finalResult, setFinalResult] = useState(null);
    const [params, setParams] = useState({
      popSize: 8,
      generations: 8,
      crossoverRate: 0.8,
      mutationRate: 0.1
    });

    const items = {
      'A': { weight: 7, value: 5 },
      'B': { weight: 2, value: 4 },
      'C': { weight: 1, value: 7 },
      'D': { weight: 9, value: 2 }
    };
    const capacity = 15;

    const runGeneticAlgorithm = async () => {
      setIsRunning(true);
      setGenerationLogs([]);
      setFinalResult(null);

      try {
        const response = await fetch('/api/ga/knapsack', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(params)
        });

        const data = await response.json();
        
        if (data.success) {
          setGenerationLogs(data.logs);
          setFinalResult(data.finalResult);
        } else {
          alert('Error: ' + data.error);
        }
      } catch (error) {
        alert('Terjadi kesalahan: ' + error.message);
      } finally {
        setIsRunning(false);
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">Genetic Algorithm</h1>
          <p className="text-gray-600">Studi Kasus: 0/1 Knapsack Problem</p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Tentang Studi Kasus</h3>
          <p className="text-blue-800 text-sm mb-2">
            Masalah Knapsack: Memilih item dengan berat dan nilai tertentu untuk memaksimalkan 
            nilai total tanpa melebihi kapasitas maksimal.
          </p>
          <div className="mt-3 bg-blue-100 p-3 rounded text-sm">
            <div className="font-semibold mb-2">Data Item:</div>
            <div className="grid grid-cols-2 gap-2">
              {Object.entries(items).map(([name, data]) => (
                <div key={name} className="flex justify-between">
                  <span>Item {name}:</span>
                  <span className="font-mono">Berat={data.weight}kg, Nilai=${data.value}</span>
                </div>
              ))}
            </div>
            <div className="mt-2 pt-2 border-t border-blue-200">
              <strong>Kapasitas Maksimal:</strong> {capacity} kg
            </div>
          </div>
        </div>

        {/* Parameter Settings */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Parameter Algoritma</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ukuran Populasi: <span className="text-blue-600">{params.popSize}</span>
              </label>
              <input
                type="range"
                min="4"
                max="20"
                step="2"
                value={params.popSize}
                onChange={(e) => setParams({...params, popSize: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jumlah Generasi: <span className="text-blue-600">{params.generations}</span>
              </label>
              <input
                type="range"
                min="5"
                max="20"
                step="1"
                value={params.generations}
                onChange={(e) => setParams({...params, generations: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Crossover Rate: <span className="text-blue-600">{params.crossoverRate}</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="1"
                step="0.1"
                value={params.crossoverRate}
                onChange={(e) => setParams({...params, crossoverRate: parseFloat(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mutation Rate: <span className="text-blue-600">{params.mutationRate}</span>
              </label>
              <input
                type="range"
                min="0.05"
                max="0.3"
                step="0.05"
                value={params.mutationRate}
                onChange={(e) => setParams({...params, mutationRate: parseFloat(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>
          </div>

          <button
            onClick={runGeneticAlgorithm}
            disabled={isRunning}
            className="w-full bg-green-600 text-white py-3 rounded-lg font-semibold hover:bg-green-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isRunning ? 'Memproses...' : 'Jalankan Algoritma Genetika'}
          </button>
        </div>

        {/* Generation Logs */}
        {generationLogs.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Hasil Per Generasi</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-2 text-left">Gen</th>
                    <th className="p-2 text-left">Kromosom</th>
                    <th className="p-2 text-left">Item</th>
                    <th className="p-2 text-center">Berat</th>
                    <th className="p-2 text-center">Nilai</th>
                    <th className="p-2 text-center">Fitness</th>
                  </tr>
                </thead>
                <tbody>
                  {generationLogs.map((log, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="p-2 font-semibold">{log.generation}</td>
                      <td className="p-2 font-mono text-xs">[{log.chromosome.join(', ')}]</td>
                      <td className="p-2">{log.items.join(', ') || '-'}</td>
                      <td className="p-2 text-center">{log.weight} kg</td>
                      <td className="p-2 text-center">${log.value}</td>
                      <td className="p-2 text-center font-semibold">{log.fitness}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Final Result */}
        {finalResult && (
          <div className="bg-green-50 border-l-4 border-green-500 p-6 rounded-lg">
            <h2 className="text-xl font-bold text-green-900 mb-4">Hasil Akhir (Solusi Optimal)</h2>
            <div className="space-y-3">
              <div className="bg-white p-4 rounded">
                <div className="text-sm text-gray-600 mb-1">Kromosom Terbaik:</div>
                <div className="font-mono text-lg font-semibold">[{finalResult.chromosome.join(', ')}]</div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-4">
                <div className="bg-white p-4 rounded">
                  <div className="text-sm text-gray-600">Item Terpilih:</div>
                  <div className="text-2xl font-bold text-green-700">
                    {finalResult.items.join(', ') || 'Tidak ada'}
                  </div>
                </div>
                
                <div className="bg-white p-4 rounded">
                  <div className="text-sm text-gray-600">Total Berat:</div>
                  <div className="text-2xl font-bold text-blue-700">{finalResult.weight} kg</div>
                  <div className="text-xs text-gray-500 mt-1">dari {capacity} kg kapasitas</div>
                </div>
              </div>

              <div className="bg-white p-4 rounded">
                <div className="text-sm text-gray-600 mb-1">Total Nilai (Fitness):</div>
                <div className="text-4xl font-bold text-green-700">${finalResult.value}</div>
              </div>
            </div>
          </div>
        )}

        {/* Penjelasan Algoritma */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-gray-800 mb-3">Tentang Algoritma Genetika</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <strong>Representasi Kromosom:</strong> Array biner [0,1,0,1] di mana 1 = item dipilih, 0 = tidak dipilih.
            </p>
            <p>
              <strong>Fitness Function:</strong> Total nilai item jika tidak melebihi kapasitas, 0 jika overweight.
            </p>
            <p>
              <strong>Seleksi:</strong> Roulette Wheel Selection - probabilitas terpilih proporsional dengan fitness.
            </p>
            <p>
              <strong>Crossover:</strong> Single-point crossover untuk mengkombinasikan dua parent.
            </p>
            <p>
              <strong>Mutasi:</strong> Bit-flip mutation untuk menjaga keragaman populasi.
            </p>
            <p>
              <strong>Elitism:</strong> Individu terbaik selalu dipertahankan ke generasi berikutnya.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // COMPONENT: TSPGeneticAlgorithmPage
  // ============================================
  const TSPGeneticAlgorithmPage = () => {
    const [isRunning, setIsRunning] = useState(false);
    const [generationLogs, setGenerationLogs] = useState([]);
    const [finalResult, setFinalResult] = useState(null);
    const [params, setParams] = useState({
      popSize: 50,
      generations: 100,
      tournamentK: 5,
      crossoverRate: 0.8,
      mutationRate: 0.2,
      eliteSize: 1
    });

    const cities = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H'];
    const distMatrix = [
      [0, 20, 42, 35, 28, 15, 30, 25],
      [20, 0, 30, 34, 28, 25, 20, 15],
      [42, 30, 0, 12, 45, 35, 28, 40],
      [35, 34, 12, 0, 22, 38, 42, 32],
      [28, 28, 45, 22, 0, 18, 25, 30],
      [15, 25, 35, 38, 18, 0, 20, 22],
      [30, 20, 28, 42, 25, 20, 0, 15],
      [25, 15, 40, 32, 30, 22, 15, 0]
    ];

    const runTSPGeneticAlgorithm = async () => {
      setIsRunning(true);
      setGenerationLogs([]);
      setFinalResult(null);

      try {
        const response = await fetch('/api/ga/tsp', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify(params)
        });

        const data = await response.json();
        
        if (data.success) {
          setGenerationLogs(data.logs);
          setFinalResult(data.finalResult);
        } else {
          alert('Error: ' + data.error);
        }
      } catch (error) {
        alert('Terjadi kesalahan: ' + error.message);
      } finally {
        setIsRunning(false);
      }
    };

    return (
      <div className="space-y-6">
        <div>
          <h1 className="text-3xl font-bold mb-2 text-gray-800">TSP - Genetic Algorithm</h1>
          <p className="text-gray-600">Studi Kasus: Travelling Salesman Problem</p>
        </div>

        <div className="bg-blue-50 border-l-4 border-blue-500 p-4">
          <h3 className="font-semibold text-blue-900 mb-2">Tentang Studi Kasus</h3>
          <p className="text-blue-800 text-sm mb-3">
            Travelling Salesman Problem (TSP): Menemukan rute terpendek yang mengunjungi semua kota 
            tepat satu kali dan kembali ke kota asal.
          </p>
          <div className="bg-blue-100 p-3 rounded text-sm">
            <div className="font-semibold mb-2">Kota yang Tersedia:</div>
            <div className="flex flex-wrap gap-2">
              {cities.map(city => (
                <span key={city} className="bg-white px-3 py-1 rounded font-mono font-semibold">
                  {city}
                </span>
              ))}
            </div>
            <div className="mt-3 text-xs text-blue-700">
              Total {cities.length} kota dengan matriks jarak simetris
            </div>
          </div>
        </div>

        {/* Distance Matrix Display */}
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Matriks Jarak Antar Kota</h2>
          <div className="overflow-x-auto">
            <table className="w-full text-xs border-collapse">
              <thead>
                <tr className="bg-gray-100">
                  <th className="border p-2 font-semibold">Dari/Ke</th>
                  {cities.map(city => (
                    <th key={city} className="border p-2 font-semibold">{city}</th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {cities.map((cityRow, i) => (
                  <tr key={cityRow}>
                    <td className="border p-2 font-semibold bg-gray-50">{cityRow}</td>
                    {distMatrix[i].map((dist, j) => (
                      <td 
                        key={j} 
                        className={`border p-2 text-center ${i === j ? 'bg-gray-200' : ''}`}
                      >
                        {dist}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Parameter Settings */}
        <div className="bg-white p-6 rounded-lg shadow-md space-y-4">
          <h2 className="text-xl font-bold text-gray-800 mb-4">Parameter Algoritma</h2>
          
          <div className="grid md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Ukuran Populasi: <span className="text-blue-600">{params.popSize}</span>
              </label>
              <input
                type="range"
                min="20"
                max="250"
                step="10"
                value={params.popSize}
                onChange={(e) => setParams({...params, popSize: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Jumlah Generasi: <span className="text-blue-600">{params.generations}</span>
              </label>
              <input
                type="range"
                min="50"
                max="200"
                step="10"
                value={params.generations}
                onChange={(e) => setParams({...params, generations: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tournament Size (K): <span className="text-blue-600">{params.tournamentK}</span>
              </label>
              <input
                type="range"
                min="2"
                max="10"
                step="1"
                value={params.tournamentK}
                onChange={(e) => setParams({...params, tournamentK: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Elite Size: <span className="text-blue-600">{params.eliteSize}</span>
              </label>
              <input
                type="range"
                min="1"
                max="5"
                step="1"
                value={params.eliteSize}
                onChange={(e) => setParams({...params, eliteSize: parseInt(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Crossover Rate: <span className="text-blue-600">{params.crossoverRate}</span>
              </label>
              <input
                type="range"
                min="0.5"
                max="1"
                step="0.1"
                value={params.crossoverRate}
                onChange={(e) => setParams({...params, crossoverRate: parseFloat(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Mutation Rate: <span className="text-blue-600">{params.mutationRate}</span>
              </label>
              <input
                type="range"
                min="0.05"
                max="0.5"
                step="0.05"
                value={params.mutationRate}
                onChange={(e) => setParams({...params, mutationRate: parseFloat(e.target.value)})}
                className="w-full"
                disabled={isRunning}
              />
            </div>
          </div>

          <button
            onClick={runTSPGeneticAlgorithm}
            disabled={isRunning}
            className="w-full bg-purple-600 text-white py-3 rounded-lg font-semibold hover:bg-purple-700 transition-colors disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {isRunning ? 'Memproses...' : 'Jalankan TSP Genetic Algorithm'}
          </button>
        </div>

        {/* Generation Progress */}
        {generationLogs.length > 0 && (
          <div className="bg-white p-6 rounded-lg shadow-md">
            <h2 className="text-xl font-bold text-gray-800 mb-4">Progress Evolusi</h2>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead className="bg-gray-100">
                  <tr>
                    <th className="p-3 text-left">Generasi</th>
                    <th className="p-3 text-left">Rute Terbaik</th>
                    <th className="p-3 text-center">Jarak Total</th>
                  </tr>
                </thead>
                <tbody>
                  {generationLogs.map((log, idx) => (
                    <tr key={idx} className="border-t hover:bg-gray-50">
                      <td className="p-3 font-semibold">Gen {log.generation}</td>
                      <td className="p-3 font-mono text-xs">
                        {log.route.join(' → ')} → {log.route[0]}
                      </td>
                      <td className="p-3 text-center font-bold text-blue-600">
                        {log.distance}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Final Result */}
        {finalResult && (
          <div className="bg-gradient-to-r from-purple-50 to-blue-50 border-l-4 border-purple-500 p-6 rounded-lg">
            <h2 className="text-2xl font-bold text-purple-900 mb-4">
              Solusi Optimal TSP
            </h2>
            
            <div className="space-y-4">
              <div className="bg-white p-5 rounded-lg shadow">
                <div className="text-sm text-gray-600 mb-2">Rute Terpendek:</div>
                <div className="font-mono text-lg font-bold text-purple-700 break-words">
                  {finalResult.route.join(' → ')} → {finalResult.route[0]}
                </div>
              </div>

              <div className="bg-white p-5 rounded-lg shadow">
                <div className="text-sm text-gray-600 mb-2">Total Jarak:</div>
                <div className="text-5xl font-bold text-purple-600">
                  {finalResult.distance}
                </div>
                <div className="text-sm text-gray-500 mt-1">unit jarak</div>
              </div>

              <div className="bg-white p-5 rounded-lg shadow">
                <div className="text-sm text-gray-600 mb-2">Urutan Kunjungan:</div>
                <div className="flex flex-wrap gap-2 mt-2">
                  {finalResult.route.map((city, idx) => (
                    <div key={idx} className="flex items-center">
                      <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-bold">
                        {idx + 1}. {city}
                      </span>
                      {idx < finalResult.route.length - 1 && (
                        <span className="mx-2 text-purple-400">→</span>
                      )}
                    </div>
                  ))}
                  <span className="mx-2 text-purple-400">→</span>
                  <span className="bg-purple-100 text-purple-800 px-4 py-2 rounded-lg font-bold">
                    {finalResult.route.length + 1}. {finalResult.route[0]}
                  </span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Algorithm Explanation */}
        <div className="bg-gray-50 p-6 rounded-lg">
          <h3 className="font-bold text-gray-800 mb-3">Tentang TSP Genetic Algorithm</h3>
          <div className="space-y-2 text-sm text-gray-700">
            <p>
              <strong>Representasi Kromosom:</strong> Permutasi dari indeks kota, contoh: [0,2,1,3,4] 
              merepresentasikan urutan kunjungan kota.
            </p>
            <p>
              <strong>Fitness Function:</strong> Total jarak yang ditempuh dalam rute (semakin kecil semakin baik).
            </p>
            <p>
              <strong>Seleksi:</strong> Tournament Selection - memilih k individu secara acak dan pilih yang terbaik.
            </p>
            <p>
              <strong>Crossover:</strong> Ordered Crossover (OX) - mempertahankan urutan dan posisi dari parent.
            </p>
            <p>
              <strong>Mutasi:</strong> Swap Mutation - menukar posisi dua kota secara acak untuk eksplorasi solusi baru.
            </p>
            <p>
              <strong>Elitism:</strong> Solusi terbaik dipertahankan ke generasi berikutnya untuk mencegah degradasi.
            </p>
            <p>
              <strong>Kompleksitas:</strong> TSP adalah NP-hard problem, GA memberikan solusi near-optimal 
              dalam waktu yang reasonable.
            </p>
          </div>
        </div>
      </div>
    );
  };

  // ============================================
  // RENDER CONTENT BASED ON CURRENT PAGE
  // ============================================
  const renderContent = () => {
    switch(currentPage) {
      case 'home':
        return <HomePage />;
      case 'tugas1':
        return <FuzzySugenoPage />;
      case 'tugas2':
        return <GeneticAlgorithmPage />;
      case 'tugas3':
        return <TSPGeneticAlgorithmPage />;
      default:
        return <HomePage />;
    }
  };

  // ============================================
  // MAIN RENDER
  // ============================================
  return (
    <div className="flex h-screen bg-gray-50">
      {/* Drawer / Sidebar */}
      <div 
        className={`${drawerOpen ? 'w-64' : 'w-16'} bg-gray-900 text-white transition-all duration-300 flex flex-col`}
      >
        {/* Header */}
        <div className="p-4 border-b border-gray-700 flex items-center justify-between">
          {drawerOpen && (
            <div className="flex items-center space-x-2">
              <svg xmlns="http://www.w3.org/2000/svg" className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
              </svg>
              <span className="font-bold text-lg">Soft Computing</span>
            </div>
          )}
          <button
            onClick={() => setDrawerOpen(!drawerOpen)}
            className="p-1 hover:bg-gray-800 rounded"
          >
            {drawerOpen ? (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
              </svg>
            ) : (
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
              </svg>
            )}
          </button>
        </div>

        {/* Menu Items */}
        <nav className="flex-1 p-2">
          {menuItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setCurrentPage(item.id)}
              className={`w-full flex items-center space-x-3 px-3 py-3 rounded mb-1 transition-colors ${
                currentPage === item.id
                  ? 'bg-gray-700 text-white'
                  : 'text-gray-300 hover:bg-gray-800'
              }`}
            >
              {item.icon === 'Home' && (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              )}
              {item.icon === 'FileText' && (
                <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z" />
                </svg>
              )}
              {drawerOpen && <span>{item.label}</span>}
            </button>
          ))}
        </nav>

        {/* Footer */}
        {drawerOpen && (
          <div className="p-4 border-t border-gray-700">
            <div className="text-sm text-gray-400">
              <p className="font-semibold">Martino Almaraldi</p>
              <p className="text-xs mt-1">2311016210016</p>
            </div>
          </div>
        )}
      </div>

      {/* Main Content */}
      <div className="flex-1 overflow-auto">
        <div className="max-w-4xl mx-auto p-8">
          {renderContent()}
        </div>
      </div>
    </div>
  );
};

// ============================================
// INITIALIZE APPLICATION
// ============================================
const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(<SoftComputingApp />);