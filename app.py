from flask import Flask, render_template, jsonify
import os

app = Flask(__name__)

# ============================================
# KONFIGURASI
# ============================================

app.config['SECRET_KEY'] = 'soft-computing-2024'
app.config['JSON_AS_ASCII'] = False

# ============================================
# ROUTES - HALAMAN UTAMA
# ============================================

@app.route('/')
def index():
    """Halaman utama aplikasi"""
    return render_template('index.html')


# ============================================
# API ENDPOINTS - UTILITY
# ============================================

@app.route('/api/health', methods=['GET'])
def health_check():
    """Health check endpoint - untuk mengecek apakah server berjalan"""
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
    print("Halaman:")
    print("     → Home: http://localhost:5000")
    print()
    print("Health Check:")
    print("     → http://localhost:5000/api/health")
    print()
    print("=" * 60)
    print("CTRL+C untuk menghentikan server")
    print("=" * 60 + "\n")
    
    # Jalankan dengan konfigurasi yang lebih fleksibel
    try:
        app.run(
            host='0.0.0.0',  # Bisa diakses dari mana saja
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