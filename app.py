from flask import Flask, render_template, jsonify, request
import random

app = Flask(__name__)

# ============================================
# KONFIGURASI
# ============================================

app.config['SECRET_KEY'] = 'soft-computing-2024'
app.config['JSON_AS_ASCII'] = False

# ============================================
# FUZZY SUGENO LOGIC
# ============================================

def calculate_fuzzy_sugeno(pelayanan, makanan):
    """Menghitung tip menggunakan Fuzzy Sugeno"""
    # Fuzzification - Pelayanan
    pelayanan_buruk = 1 if pelayanan <= 4 else (6 - pelayanan) / 2 if pelayanan < 6 else 0
    pelayanan_baik = 0 if pelayanan <= 4 else (pelayanan - 4) / 2 if pelayanan < 6 else 1 if pelayanan <= 8 else (10 - pelayanan) / 2 if pelayanan < 10 else 0
    pelayanan_sangat_baik = 0 if pelayanan <= 8 else (pelayanan - 8) / 2 if pelayanan < 10 else 1

    # Fuzzification - Makanan
    makanan_buruk = 1 if makanan <= 4 else (7 - makanan) / 3 if makanan < 7 else 0
    makanan_baik = 0 if makanan <= 4 else (makanan - 4) / 3 if makanan < 7 else 1 if makanan <= 9 else 0
    makanan_sangat_baik = 0 if makanan <= 7 else (makanan - 7) / 2 if makanan < 9 else 1

    # Rules dengan Sugeno
    rules = [
        {'antecedent': min(pelayanan_buruk, makanan_buruk), 'output': 5},
        {'antecedent': min(pelayanan_buruk, makanan_baik), 'output': 10},
        {'antecedent': min(pelayanan_baik, makanan_buruk), 'output': 10},
        {'antecedent': min(pelayanan_baik, makanan_baik), 'output': 15},
        {'antecedent': min(pelayanan_baik, makanan_sangat_baik), 'output': 20},
        {'antecedent': min(pelayanan_sangat_baik, makanan_baik), 'output': 20},
        {'antecedent': min(pelayanan_sangat_baik, makanan_sangat_baik), 'output': 25}
    ]

    # Defuzzification dengan Weighted Average
    numerator = sum(rule['antecedent'] * rule['output'] for rule in rules)
    denominator = sum(rule['antecedent'] for rule in rules)
    
    tip = 0 if denominator == 0 else numerator / denominator

    return {
        'pelayanan': {
            'buruk': round(pelayanan_buruk, 3),
            'baik': round(pelayanan_baik, 3),
            'sangatBaik': round(pelayanan_sangat_baik, 3)
        },
        'makanan': {
            'buruk': round(makanan_buruk, 3),
            'baik': round(makanan_baik, 3),
            'sangatBaik': round(makanan_sangat_baik, 3)
        },
        'rules': [{'alpha': round(r['antecedent'], 3), 'z': r['output']} for r in rules],
        'tip': round(tip, 2)
    }

# ============================================
# GENETIC ALGORITHM - KNAPSACK
# ============================================

class KnapsackGA:
    def __init__(self, items, capacity, pop_size=8, generations=8, 
                 crossover_rate=0.8, mutation_rate=0.1):
        self.items = items
        self.item_list = list(items.keys())
        self.capacity = capacity
        self.n_items = len(items)
        self.pop_size = pop_size
        self.generations = generations
        self.crossover_rate = crossover_rate
        self.mutation_rate = mutation_rate
        
    def decode(self, chromosome):
        """Decode kromosom menjadi item, weight, value"""
        total_weight = 0
        total_value = 0
        chosen_items = []
        
        for gene, item_name in zip(chromosome, self.item_list):
            if gene == 1:
                total_weight += self.items[item_name]['weight']
                total_value += self.items[item_name]['value']
                chosen_items.append(item_name)
        
        return chosen_items, total_weight, total_value
    
    def fitness(self, chromosome):
        """Hitung fitness"""
        _, total_weight, total_value = self.decode(chromosome)
        return total_value if total_weight <= self.capacity else 0
    
    def roulette_selection(self, population, fitnesses):
        """Roulette wheel selection"""
        total_fit = sum(fitnesses)
        if total_fit == 0:
            return random.choice(population)
        
        pick = random.random() * total_fit
        current = 0
        
        for i, fit in enumerate(fitnesses):
            current += fit
            if current >= pick:
                return population[i]
        
        return population[-1]
    
    def crossover(self, p1, p2):
        """Single-point crossover"""
        point = random.randint(1, self.n_items - 1)
        child1 = p1[:point] + p2[point:]
        child2 = p2[:point] + p1[point:]
        return child1, child2
    
    def mutate(self, chromosome):
        """Bit-flip mutation"""
        return [1 - gene if random.random() < self.mutation_rate else gene 
                for gene in chromosome]
    
    def run(self):
        """Jalankan algoritma genetika"""
        # Inisialisasi populasi
        population = [[random.choice([0, 1]) for _ in range(self.n_items)] 
                     for _ in range(self.pop_size)]
        
        logs = []
        
        # Iterasi generasi
        for gen in range(self.generations):
            # Hitung fitness
            fitnesses = [self.fitness(ch) for ch in population]
            
            # Cari yang terbaik
            best_idx = fitnesses.index(max(fitnesses))
            best_chrom = population[best_idx]
            best_fit = fitnesses[best_idx]
            chosen_items, total_weight, total_value = self.decode(best_chrom)
            
            logs.append({
                'generation': gen + 1,
                'chromosome': best_chrom[:],
                'items': chosen_items[:],
                'weight': total_weight,
                'value': total_value,
                'fitness': best_fit
            })
            
            # Buat generasi baru
            new_population = [best_chrom[:]]  # Elitism
            
            while len(new_population) < self.pop_size:
                # Seleksi
                parent1 = self.roulette_selection(population, fitnesses)
                parent2 = self.roulette_selection(population, fitnesses)
                
                # Crossover
                if random.random() < self.crossover_rate:
                    child1, child2 = self.crossover(parent1, parent2)
                else:
                    child1, child2 = parent1[:], parent2[:]
                
                # Mutasi
                child1 = self.mutate(child1)
                child2 = self.mutate(child2)
                
                new_population.extend([child1, child2])
            
            population = new_population[:self.pop_size]
        
        # Hasil akhir
        final_fitnesses = [self.fitness(ch) for ch in population]
        final_best_idx = final_fitnesses.index(max(final_fitnesses))
        final_best_chrom = population[final_best_idx]
        final_items, final_weight, final_value = self.decode(final_best_chrom)
        
        final_result = {
            'chromosome': final_best_chrom,
            'items': final_items,
            'weight': final_weight,
            'value': final_value,
            'fitness': self.fitness(final_best_chrom)
        }
        
        return logs, final_result

# ============================================
# TSP GENETIC ALGORITHM
# ============================================

class TSPGA:
    def __init__(self, cities, dist_matrix, pop_size=50, generations=100,
                 tournament_k=5, crossover_rate=0.8, mutation_rate=0.2, elite_size=1):
        self.cities = cities
        self.dist_matrix = dist_matrix
        self.n_cities = len(cities)
        self.pop_size = pop_size
        self.generations = generations
        self.tournament_k = tournament_k
        self.crossover_rate = crossover_rate
        self.mutation_rate = mutation_rate
        self.elite_size = elite_size
    
    def route_distance(self, route):
        """Hitung jarak total rute"""
        total = 0
        for i in range(len(route)):
            from_city = route[i]
            to_city = route[(i + 1) % len(route)]
            total += self.dist_matrix[from_city][to_city]
        return total
    
    def create_individual(self):
        """Buat individu acak"""
        ind = list(range(self.n_cities))
        random.shuffle(ind)
        return ind
    
    def initial_population(self):
        """Inisialisasi populasi"""
        return [self.create_individual() for _ in range(self.pop_size)]
    
    def tournament_selection(self, population):
        """Tournament selection"""
        tournament = random.sample(population, self.tournament_k)
        return min(tournament, key=self.route_distance)
    
    def ordered_crossover(self, p1, p2):
        """Ordered Crossover (OX)"""
        n = len(p1)
        start = random.randint(0, n - 1)
        end = random.randint(0, n - 1)
        if start > end:
            start, end = end, start
        
        child = [-1] * n
        
        # Copy segment dari parent1
        for i in range(start, end + 1):
            child[i] = p1[i]
        
        # Fill dari parent2
        p2_idx = 0
        for i in range(n):
            if child[i] == -1:
                while p2[p2_idx] in child:
                    p2_idx += 1
                child[i] = p2[p2_idx]
        
        return child
    
    def swap_mutation(self, ind):
        """Swap mutation"""
        mutated = ind[:]
        i, j = random.sample(range(len(mutated)), 2)
        mutated[i], mutated[j] = mutated[j], mutated[i]
        return mutated
    
    def run(self):
        """Jalankan TSP GA"""
        population = self.initial_population()
        
        best_ever = population[0]
        best_ever_dist = self.route_distance(best_ever)
        
        logs = []
        
        # Main loop
        for gen in range(self.generations):
            # Sort by fitness
            population.sort(key=self.route_distance)
            
            # Update best
            current_best = population[0]
            current_best_dist = self.route_distance(current_best)
            
            if current_best_dist < best_ever_dist:
                best_ever = current_best[:]
                best_ever_dist = current_best_dist
            
            # Log setiap 10 generasi
            if gen % 10 == 0 or gen == self.generations - 1:
                logs.append({
                    'generation': gen + 1,
                    'route': [self.cities[idx] for idx in best_ever],
                    'distance': round(best_ever_dist, 2)
                })
            
            # Create new population
            new_pop = []
            
            # Elitism
            for i in range(self.elite_size):
                new_pop.append(population[i][:])
            
            # Generate offspring
            while len(new_pop) < self.pop_size:
                p1 = self.tournament_selection(population)
                p2 = self.tournament_selection(population)
                
                if random.random() < self.crossover_rate:
                    child = self.ordered_crossover(p1, p2)
                else:
                    child = p1[:]
                
                if random.random() < self.mutation_rate:
                    child = self.swap_mutation(child)
                
                new_pop.append(child)
            
            population = new_pop[:self.pop_size]
        
        # Final result
        final_result = {
            'route': [self.cities[idx] for idx in best_ever],
            'routeIndices': best_ever,
            'distance': round(best_ever_dist, 2)
        }
        
        return logs, final_result

# ============================================
# ROUTES - HALAMAN UTAMA
# ============================================

@app.route('/')
def index():
    """Halaman utama aplikasi"""
    return render_template('index.html')

# ============================================
# API ENDPOINTS - FUZZY SUGENO
# ============================================

@app.route('/api/fuzzy/calculate', methods=['POST'])
def fuzzy_calculate():
    """API untuk menghitung Fuzzy Sugeno"""
    try:
        data = request.get_json()
        pelayanan = float(data.get('pelayanan', 7))
        makanan = float(data.get('makanan', 8))
        
        result = calculate_fuzzy_sugeno(pelayanan, makanan)
        
        return jsonify({
            'success': True,
            'result': result
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

# ============================================
# API ENDPOINTS - GENETIC ALGORITHM KNAPSACK
# ============================================

@app.route('/api/ga/knapsack', methods=['POST'])
def ga_knapsack():
    """API untuk menjalankan GA Knapsack"""
    try:
        data = request.get_json()
        
        # Data items
        items = {
            'A': {'weight': 7, 'value': 5},
            'B': {'weight': 2, 'value': 4},
            'C': {'weight': 1, 'value': 7},
            'D': {'weight': 9, 'value': 2}
        }
        capacity = 15
        
        # Parameters
        pop_size = int(data.get('popSize', 8))
        generations = int(data.get('generations', 8))
        crossover_rate = float(data.get('crossoverRate', 0.8))
        mutation_rate = float(data.get('mutationRate', 0.1))
        
        # Run GA
        ga = KnapsackGA(items, capacity, pop_size, generations, 
                       crossover_rate, mutation_rate)
        logs, final_result = ga.run()
        
        return jsonify({
            'success': True,
            'logs': logs,
            'finalResult': final_result
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

# ============================================
# API ENDPOINTS - TSP GENETIC ALGORITHM
# ============================================

@app.route('/api/ga/tsp', methods=['POST'])
def ga_tsp():
    """API untuk menjalankan TSP GA"""
    try:
        data = request.get_json()
        
        # Data kota dan matriks jarak
        cities = ['A', 'B', 'C', 'D', 'E', 'F', 'G', 'H']
        dist_matrix = [
            [0, 20, 42, 35, 28, 15, 30, 25],
            [20, 0, 30, 34, 28, 25, 20, 15],
            [42, 30, 0, 12, 45, 35, 28, 40],
            [35, 34, 12, 0, 22, 38, 42, 32],
            [28, 28, 45, 22, 0, 18, 25, 30],
            [15, 25, 35, 38, 18, 0, 20, 22],
            [30, 20, 28, 42, 25, 20, 0, 15],
            [25, 15, 40, 32, 30, 22, 15, 0]
        ]
        
        # Parameters
        pop_size = int(data.get('popSize', 50))
        generations = int(data.get('generations', 100))
        tournament_k = int(data.get('tournamentK', 5))
        crossover_rate = float(data.get('crossoverRate', 0.8))
        mutation_rate = float(data.get('mutationRate', 0.2))
        elite_size = int(data.get('eliteSize', 1))
        
        # Run TSP GA
        tsp = TSPGA(cities, dist_matrix, pop_size, generations,
                   tournament_k, crossover_rate, mutation_rate, elite_size)
        logs, final_result = tsp.run()
        
        return jsonify({
            'success': True,
            'logs': logs,
            'finalResult': final_result
        })
    except Exception as e:
        return jsonify({
            'success': False,
            'error': str(e)
        }), 400

# ============================================
# API ENDPOINTS - UTILITY
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint"""
    return jsonify({
        'status': 'healthy',
        'message': 'Server berjalan dengan baik',
        'app': 'Soft Computing Web'
    })

# ============================================
# ERROR HANDLERS
# ============================================

@app.errorhandler(404)
def not_found(error):
    """Handler untuk halaman tidak ditemukan"""
    return jsonify({
        'success': False,
        'error': 'Halaman tidak ditemukan',
        'code': 404
    }), 404

@app.errorhandler(500)
def internal_error(error):
    """Handler untuk internal server error"""
    return jsonify({
        'success': False,
        'error': 'Terjadi kesalahan pada server',
        'code': 500
    }), 500

# ============================================
# MAIN
# ============================================

if __name__ == '__main__':
    print("\n" + "=" * 60)
    print(" " * 15 + "🚀 SOFT COMPUTING WEB SERVER")
    print("=" * 60)
    print()
    print("Server running at:")
    print("     → http://localhost:5000")
    print("     → http://127.0.0.1:5000")
    print()
    print("API Endpoints:")
    print("     → POST /api/fuzzy/calculate")
    print("     → POST /api/ga/knapsack")
    print("     → POST /api/ga/tsp")
    print("     → GET  /api/health")
    print()
    print("=" * 60)
    print("CTRL+C untuk menghentikan server")
    print("=" * 60 + "\n")
    
    try:
        app.run(
            host='0.0.0.0',
            port=5000,
            debug=True,
            threaded=True
        )
    except OSError as e:
        if "Address already in use" in str(e):
            print("\n❌ ERROR: Port 5000 sudah digunakan!")
            print("Coba matikan aplikasi lain yang menggunakan port 5000")
            print("Atau coba port lain dengan mengganti angka 5000 di atas\n")
        else:
            print(f"\n❌ ERROR: {e}\n")