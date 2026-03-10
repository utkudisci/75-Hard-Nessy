/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export const tr = {
  // App
  app: {
    name: '75 HARD',
    tagline: 'Zihinsel Dayanıklılık Mücadelesi',
    attempt: 'Deneme',
  },

  // Navigation
  nav: {
    today: 'Bugün',
    stats: 'İstatistik',
    days: 'Günler',
    photos: 'Fotoğraflar',
    badges: 'Rozetler',
    history: 'Geçmiş',
    settings: 'Ayarlar',
  },

  // Tasks
  tasks: {
    workout1: {
      label: 'Antrenman 1',
      description: '45 dakika (kapalı veya açık alan)',
    },
    workout2: {
      label: 'Antrenman 2',
      description: '45 dakika (açık alanda olmalı)',
    },
    diet: {
      label: 'Diyet',
      description: 'Diyet planına uy, hile yok',
    },
    water: {
      label: 'Su',
      description: '3.78 litre (1 galon) iç',
      goal: 'Hedef: 3.78L',
    },
    reading: {
      label: 'Okuma',
      description: '10 sayfa kurgu dışı kitap oku',
    },
    photo: {
      label: 'İlerleme Fotoğrafı',
      description: 'Günlük ilerleme fotoğrafı çek',
    },
  },

  // Dashboard
  dashboard: {
    day: 'Gün',
    completed: 'Tamamlanan',
    of: '/',
    streak: 'Seri',
    totalWater: 'Toplam Su',
    days: 'gün',
    liters: 'litre',
  },

  // Statistics
  stats: {
    title: 'İstatistikler',
    completedDays: 'Tamamlanan Gün',
    totalWater: 'Toplam Su',
    currentStreak: 'Mevcut Seri',
    successRate: 'Başarı Oranı',
    completion: 'tamamlama',
    consumed: 'tüketilen',
    days: 'gün',
  },

  // Calendar
  calendar: {
    title: 'Günler',
    completed: 'Tamamlandı',
    current: 'Bugün',
    missed: 'Kaçırıldı',
    upcoming: 'Gelecek',
  },

  // Gallery
  gallery: {
    title: 'Fotoğraflar',
    currentAttempt: 'Mevcut Deneme',
    archived: 'Arşivlenmiş',
    addNote: 'Not ekle...',
    save: 'Kaydet',
    noPhotos: 'Henüz fotoğraf yok',
    takePhoto: 'İlk ilerleme fotoğrafını çek',
  },

  // Badges
  badges: {
    title: 'Rozetler',
    subtitle: 'Başarımlarını ve ilerlemeni takip et',
    unlocked: 'Açıldı',
    locked: 'Kilitli',
    days: 'gün',
    newBadge: 'Yeni Rozet Açıldı!',
    progress: 'İlerleme',
    complete: 'Tamamlandı',
    unlockedSection: 'Kazanılan Rozetler',
    lockedSection: 'Kilitli Rozetler',
    secretHint: 'Gizli başarım - Koşulları keşfet!',
    filter: {
      all: 'Tümü',
    },
    category: {
      milestone: 'Kilometre Taşı',
      streak: 'Seri',
      task: 'Görev Ustası',
      challenge: 'Mücadele',
      failure: 'Ders Çıkarılan',
      special: 'Özel',
      secret: 'Gizli',
    },
  },

  // History
  history: {
    title: 'Geçmiş',
    completed: 'Tamamlandı',
    abandoned: 'Bırakıldı',
    daysCompleted: 'gün tamamlandı',
    successRate: 'Başarı oranı',
    longestStreak: 'En uzun seri',
    totalWater: 'Toplam su',
    badgesEarned: 'Kazanılan rozetler',
    noHistory: 'Henüz mücadele geçmişi yok',
    attempt: 'Deneme',
    empty: 'Henüz deneme geçmişi yok',
  },

  // Settings
  settings: {
    title: 'Ayarlar',
    notifications: 'Bildirimler',
    masterSwitch: 'Tüm bildirimler için ana anahtar',
    enableNotifications: 'Bildirimleri Etkinleştir',
    app: 'Uygulama',
    soundEffects: 'Ses Efektleri',
    soundDesc: 'Arayüz sesleri',
    hapticFeedback: 'Dokunsal Geri Bildirim',
    hapticDesc: 'Etkileşimlerde titreşim',
    language: 'Dil',
    languageDesc: 'Tercih ettiğiniz dili seçin',
    selectLanguage: 'Dil Seçin',
    english: 'English',
    turkish: 'Türkçe',
    about: 'Hakkında',
    version: 'Sürüm 1.0.0',
  },

  // Notification Settings
  notifications: {
    workout1: 'Antrenman 1',
    workout1Desc: 'İlk 45 dk antrenman',
    workout2: 'Antrenman 2',
    workout2Desc: 'Açık hava antrenmanı',
    water: 'Su Hatırlatıcıları',
    waterDesc: 'Hidrasyon uyarıları',
    reading: 'Okuma Hatırlatıcısı',
    readingDesc: 'Günlük 10 sayfa',
    finalCall: 'Son Çağrı',
    finalCallDesc: 'Tamamlanmamış görev uyarısı',
    interval: 'saat',
  },

  // Reset
  reset: {
    title: 'Mücadeleyi Sıfırla',
    confirm: 'Mücadele sıfırlansın mı?\n\nDeneme #{attempt} geçmişe kaydedilecek.',
    button: 'Sıfırla',
  },

  // Debug
  debug: {
    title: 'Hata Ayıklama Araçları',
    addDay: '1 Gün Ekle',
    addDayDesc: 'Rastgele veri ile yeni gün oluştur',
    nextDay: 'Sonraki Gün',
    nextDayDesc: 'Bir sonraki güne atla (zamanı simüle et)',
    complete3Weeks: '3 Haftayı Tamamla',
    complete3WeeksDesc: 'Anında 21 günü tamamla',
    completeToday: 'Bugünü Tamamla',
    completeTodayDesc: 'Bugünün tüm görevlerini tamamla',
    randomHistory: 'Rastgele Geçmiş Oluştur',
    randomHistoryDesc: '30 günlük rastgele veri oluştur',
    completeAll: 'Tüm 75 Günü Tamamla',
    completeAllDesc: 'Hile modu - mücadeleyi bitir',
    resetDB: 'Veritabanını Sıfırla',
    resetDBDesc: 'Tüm verileri temizle',
  },

  // Common
  common: {
    save: 'Kaydet',
    cancel: 'İptal',
    delete: 'Sil',
    edit: 'Düzenle',
    close: 'Kapat',
    loading: 'Yükleniyor...',
    error: 'Hata',
    success: 'Başarılı',
  },
};
