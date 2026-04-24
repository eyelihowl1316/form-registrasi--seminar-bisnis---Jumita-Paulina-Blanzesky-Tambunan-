import { useState, useEffect } from 'react';
import { useForm } from 'react-hook-form';

const BusinessSeminarRegistration = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);
  
  const validatePassword = (value) => {
    const hasNumber = /\d/.test(value);
    const hasSymbol = /[!@#$%^&*(),.?":{}|<>]/.test(value);
    const minLength = value.length >= 8;
    
    if (!minLength) return "Password harus minimal 8 karakter";
    if (!hasNumber) return "Password harus mengandung angka";
    if (!hasSymbol) return "Password harus mengandung simbol";
    
    return true;
  };

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    watch
  } = useForm({
    mode: 'onChange',
    defaultValues: {
      fullName: '',
      username: '',
      email: '',
      password: '',
      age: '',
      ticketType: '',
      websiteUrl: '',
      businessExperience: '',
      agreeToTerms: false
    }
  });

  
  useEffect(() => {
    if (isSubmitted) {
      const timer = setTimeout(() => {
        setIsSubmitted(false);
        reset();
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [isSubmitted, reset, watch]);

  const onSubmit = (data) => {
    console.log('🎉 REGISTRASI BERHASIL - SEMINAR BISNIS 2024', {
      namaLengkap: data.fullName,
      username: data.username,
      email: data.email,
      umur: data.age,
      tipeTiket: data.ticketType,
      pengalamanBisnis: data.businessExperience,
      website: data.websiteUrl || 'Tidak diisi',
      timestamp: new Date().toLocaleString('id-ID')
    });
    
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-2xl mx-auto">
        
        <div className="text-center mb-12">
          <div className="inline-flex items-center px-6 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-purple-600 text-white shadow-xl mb-8">
            <svg className="w-6 h-6 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
            </svg>
            <h1 className="text-2xl font-bold">Seminar Bisnis Digital 2024</h1>
          </div>
          <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-900 to-gray-700 bg-clip-text text-transparent mb-4">
            Daftar Sekarang
          </h2>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Bergabunglah dengan 500+ entrepreneur untuk mempelajari strategi bisnis masa depan
          </p>
        </div>

        
        {isSubmitted && (
          <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
            <div className="bg-gradient-to-r from-emerald-500 to-emerald-600 text-white rounded-3xl shadow-2xl p-8 max-w-md w-full mx-4 transform animate-bounce">
              <div className="flex items-center space-x-4">
                <svg className="w-16 h-16" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                  </svg>
                  <div>
                    <h3 className="text-2xl md:text-3xl font-bold mb-2">Registrasi Berhasil!</h3>
                    <p className="text-xl md:text-2xl opacity-90">
                      <span className="font-semibold">Jumita Paulina Blanzesky Tambunan</span> - 
                      <span className="font-bold text-yellow-200 ml-2">NusaHealthTech</span>
                    </p>
                  </div>
              </div>
            </div>
          </div>
        )}

        
        <div className="bg-white/80 backdrop-blur-xl shadow-2xl rounded-3xl p-8 md:p-12 border border-white/50">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Nama Lengkap <span className="text-red-500">*</span>
              </label>
              <input
                {...register('fullName', { 
                  required: 'Nama lengkap wajib diisi' 
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.fullName 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Masukkan nama lengkap Anda"
              />
              {errors.fullName && (
                <p className="mt-1 text-sm text-red-600 flex items-center">
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" />
                  </svg>
                  {errors.fullName.message}
                </p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Username <span className="text-red-500">*</span>
              </label>
              <input
                {...register('username', { 
                  required: 'Username wajib diisi',
                  minLength: {
                    value: 6,
                    message: 'Username minimal 6 karakter'
                  },
                  maxLength: {
                    value: 20,
                    message: 'Username maksimal 20 karakter'
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.username 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="contoh: john_doe"
              />
              {errors.username && (
                <p className="mt-1 text-sm text-red-600">{errors.username.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                {...register('email', { 
                  required: 'Email wajib diisi',
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: 'Format email tidak valid'
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.email 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="email@contoh.com"
              />
              {errors.email && (
                <p className="mt-1 text-sm text-red-600">{errors.email.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password <span className="text-red-500">*</span>
              </label>
              <input
                type="password"
                {...register('password', { 
                  required: 'Password wajib diisi',
                  validate: validatePassword
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.password 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="Buat password kuat"
              />
              {errors.password && (
                <p className="mt-1 text-sm text-red-600">{errors.password.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Umur <span className="text-red-500">*</span>
              </label>
              <input
                type="number"
                {...register('age', { 
                  required: 'Umur wajib diisi',
                  min: {
                    value: 18,
                    message: 'Peserta harus berusia minimal 18 tahun'
                  },
                  max: {
                    value: 100,
                    message: 'Umur maksimal 100 tahun'
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.age 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="0"
              />
              {errors.age && (
                <p className="mt-1 text-sm text-red-600">{errors.age.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Tipe Tiket <span className="text-red-500">*</span>
              </label>
              <select
                {...register('ticketType', { 
                  required: 'Anda harus memilih tipe tiket' 
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.ticketType 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Pilih tipe tiket...</option>
                <option value="vip">VIP - Rp 500.000 (Akses Full + Networking)</option>
                <option value="regular">Regular - Rp 250.000 (Seminar + Materi)</option>
                <option value="earlybird">Early Bird - Rp 199.000 (Promo Terbatas)</option>
                <option value="team">Team (5+ orang) - Rp 175.000/orang</option>
              </select>
              {errors.ticketType && (
                <p className="mt-1 text-sm text-red-600">{errors.ticketType.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Situs Web / Portofolio
              </label>
              <input
                type="url"
                {...register('websiteUrl', { 
                  pattern: {
                    value: /^https?:\/\/[^\s$.?#].[^\s]*$/,
                    message: 'Format URL tidak valid'
                  }
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.websiteUrl 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
                placeholder="https://portfolio.com"
              />
              {errors.websiteUrl && (
                <p className="mt-1 text-sm text-red-600">{errors.websiteUrl.message}</p>
              )}
            </div>

            
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Pengalaman Bisnis Anda <span className="text-red-500">*</span>
              </label>
              <select
                {...register('businessExperience', { 
                  required: 'Pengalaman bisnis wajib dipilih' 
                })}
                className={`w-full px-4 py-3 rounded-xl border-2 transition-all duration-200 focus:ring-4 focus:ring-indigo-500/20 focus:border-indigo-500 bg-white/50 backdrop-blur-sm ${
                  errors.businessExperience 
                    ? 'border-red-400 bg-red-50' 
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <option value="">Pilih pengalaman bisnis Anda...</option>
                <option value="pemula">Pemula (&lt; 1 tahun)</option>
                <option value="menengah">Menengah (1-3 tahun)</option>
                <option value="expert">Expert (3-5 tahun)</option>
                <option value="veteran">Veteran (&gt; 5 tahun)</option>
              </select>
              {errors.businessExperience && (
                <p className="mt-1 text-sm text-red-600">{errors.businessExperience.message}</p>
              )}
            </div>

            
            <div className="flex items-start space-x-3">
              <label className="flex items-start space-x-3 cursor-pointer group">
                <input
                  type="checkbox"
                  {...register('agreeToTerms', { 
                    required: 'Anda harus menyetujui syarat dan ketentuan' 
                  })}
                  className={`mt-1 h-5 w-5 text-indigo-600 focus:ring-indigo-500 border-2 rounded border-gray-300 ${
                    errors.agreeToTerms ? 'border-red-400' : ''
                  }`}
                />
                <span className="text-sm text-gray-700">
                  Saya setuju dengan <span className="text-indigo-600 font-semibold hover:underline">Syarat & Ketentuan</span> dan <span className="text-indigo-600 font-semibold hover:underline">Kebijakan Privasi</span> <span className="text-red-500">*</span>
                </span>
              </label>
            </div>
            {errors.agreeToTerms && (
              <p className="text-sm text-red-600 ml-8 mt-1">{errors.agreeToTerms.message}</p>
            )}

            
            <button
              type="submit"
              disabled={isSubmitted}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700 disabled:from-gray-400 disabled:to-gray-500 text-white font-bold py-4 px-8 rounded-2xl shadow-xl hover:shadow-2xl transform hover:-translate-y-1 transition-all duration-200 text-lg flex items-center justify-center space-x-2"
            >
              <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
              </svg>
              <span>{isSubmitted ? 'Diterima!' : 'Daftar Seminar'}</span>
            </button>
          </form>
        </div>

        <div className="text-center mt-8 text-sm text-gray-500">
          <p>🛡️ Data Anda aman dan terenkripsi</p>
        </div>
      </div>
    </div>
  );
};

export default BusinessSeminarRegistration;