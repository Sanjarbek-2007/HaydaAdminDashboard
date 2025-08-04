import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  en: {
    translation: {
      // Authentication
      adminLogin: 'Admin Login',
      loginSubtitle: 'Enter your credentials to continue',
      email: 'Email',
      password: 'Password',
      login: 'Login',
      logout: 'Logout',
      
      // Navigation
      adminPanel: 'Admin Panel',
      allCars: 'All Cars',
      allUsers: 'All Users',
      reports: 'Reports',
      profile: 'Profile',
      
      // Common
      status: 'Status',
      actions: 'Actions',
      filters: 'Filters',
      clearFilters: 'Clear Filters',
      search: 'Search',
      add: 'Add',
      edit: 'Edit',
      delete: 'Delete',
      save: 'Save',
      cancel: 'Cancel',
      confirm: 'Confirm',
      yes: 'Yes',
      no: 'No',
      loading: 'Loading...',
      
      // Status values
      active: 'Active',
      inactive: 'Inactive',
      maintenance: 'Maintenance',
      suspended: 'Suspended',
      pending: 'Pending',
      resolved: 'Resolved',
      rejected: 'Rejected',
      
      // Cars
      carsManagement: 'Cars Management',
      addNewCar: 'Add New Car',
      addCar: 'Add Car',
      viewOnMap: 'View on Map',
      hideMap: 'Hide Map',
      realTimeCarLocations: 'Real-time Car Locations',
      carId: 'Car ID',
      model: 'Model',
      plateNumber: 'Plate Number',
      location: 'Location',
      make: 'Make',
      year: 'Year',
      color: 'Color',
      vin: 'VIN Number',
      notes: 'Notes',
      
      // Users
      usersManagement: 'Users Management',
      addNewUser: 'Add New User',
      addUser: 'Add User',
      userId: 'User ID',
      name: 'Name',
      role: 'Role',
      lastLogin: 'Last Login',
      searchUser: 'Search User',
      firstName: 'First Name',
      lastName: 'Last Name',
      phone: 'Phone',
      
      // Roles
      admin: 'Admin',
      driver: 'Driver',
      customer: 'Customer',
      
      // Reports
      reportsManagement: 'Reports Management',
      reportId: 'Report ID',
      user: 'User',
      category: 'Category',
      subject: 'Subject',
      date: 'Date',
      technical: 'Technical',
      service: 'Service',
      billing: 'Billing',
      dateFrom: 'Date From',
      dateTo: 'Date To',
      
      // Profile
      profileSettings: 'Profile Settings',
      editProfile: 'Edit Profile',
      updateProfile: 'Update Profile',
      changePassword: 'Change Password',
      currentPassword: 'Current Password',
      newPassword: 'New Password',
      confirmPassword: 'Confirm Password',
      preferredLanguage: 'Preferred Language',
      accountCreated: 'Account Created',
      permissions: 'Permissions',
      fullAccess: 'Full Access',
      
      // Pagination
      showing: 'Showing',
      to: 'to',
      of: 'of',
      results: 'results',
      previous: 'Previous',
      next: 'Next',
      
      // Filter options
      allStatuses: 'All Statuses',
      allRoles: 'All Roles',
      allCategories: 'All Categories',
      
      // Messages
      loginFailed: 'Login failed. Please check your credentials.',
      logoutSuccess: 'Logged out successfully',
      saveSuccess: 'Saved successfully',
      deleteSuccess: 'Deleted successfully',
      updateSuccess: 'Updated successfully',
      errorOccurred: 'An error occurred',
      confirmDelete: 'Are you sure you want to delete this item?',
      
      // Map
      mapPlaceholder: 'Interactive map will be integrated here',
    },
  },
  uz: {
    translation: {
      // Authentication
      adminLogin: 'Administrator tizimi',
      loginSubtitle: 'Davom etish uchun ma\'lumotlaringizni kiriting',
      email: 'Elektron pochta',
      password: 'Parol',
      login: 'Kirish',
      logout: 'Chiqish',
      
      // Navigation
      adminPanel: 'Administrator paneli',
      allCars: 'Barcha mashinalar',
      allUsers: 'Barcha foydalanuvchilar',
      reports: 'Hisobotlar',
      profile: 'Profil',
      
      // Common
      status: 'Holat',
      actions: 'Amallar',
      filters: 'Filtrlar',
      clearFilters: 'Filtrlarni tozalash',
      search: 'Qidirish',
      add: 'Qo\'shish',
      edit: 'Tahrirlash',
      delete: 'O\'chirish',
      save: 'Saqlash',
      cancel: 'Bekor qilish',
      confirm: 'Tasdiqlash',
      yes: 'Ha',
      no: 'Yo\'q',
      loading: 'Yuklanmoqda...',
      
      // Status values
      active: 'Faol',
      inactive: 'Nofaol',
      maintenance: 'Ta\'mirlash',
      suspended: 'To\'xtatilgan',
      pending: 'Kutilmoqda',
      resolved: 'Hal qilingan',
      rejected: 'Rad etilgan',
      
      // Cars
      carsManagement: 'Mashinalar boshqaruvi',
      addNewCar: 'Yangi mashina qo\'shish',
      addCar: 'Mashina qo\'shish',
      viewOnMap: 'Xaritada ko\'rish',
      hideMap: 'Xaritani yashirish',
      realTimeCarLocations: 'Mashinalarning real vaqt joylashuvi',
      carId: 'Mashina ID',
      model: 'Model',
      plateNumber: 'Davlat raqami',
      location: 'Joylashuv',
      make: 'Marka',
      year: 'Yil',
      color: 'Rang',
      vin: 'VIN raqam',
      notes: 'Izohlar',
      
      // Users
      usersManagement: 'Foydalanuvchilar boshqaruvi',
      addNewUser: 'Yangi foydalanuvchi qo\'shish',
      addUser: 'Foydalanuvchi qo\'shish',
      userId: 'Foydalanuvchi ID',
      name: 'Ism',
      role: 'Rol',
      lastLogin: 'Oxirgi kirish',
      searchUser: 'Foydalanuvchini qidirish',
      firstName: 'Ism',
      lastName: 'Familiya',
      phone: 'Telefon',
      
      // Roles
      admin: 'Administrator',
      driver: 'Haydovchi',
      customer: 'Mijoz',
      
      // Reports
      reportsManagement: 'Hisobotlar boshqaruvi',
      reportId: 'Hisobot ID',
      user: 'Foydalanuvchi',
      category: 'Kategoriya',
      subject: 'Mavzu',
      date: 'Sana',
      technical: 'Texnik',
      service: 'Xizmat',
      billing: 'Hisob-kitob',
      dateFrom: 'Sanadan',
      dateTo: 'Sanagacha',
      
      // Profile
      profileSettings: 'Profil sozlamalari',
      editProfile: 'Profilni tahrirlash',
      updateProfile: 'Profilni yangilash',
      changePassword: 'Parolni o\'zgartirish',
      currentPassword: 'Joriy parol',
      newPassword: 'Yangi parol',
      confirmPassword: 'Parolni tasdiqlash',
      preferredLanguage: 'Afzal til',
      accountCreated: 'Hisob yaratilgan',
      permissions: 'Ruxsatlar',
      fullAccess: 'To\'liq ruxsat',
      
      // Pagination
      showing: 'Ko\'rsatilmoqda',
      to: 'dan',
      of: 'jami',
      results: 'natija',
      previous: 'Oldingi',
      next: 'Keyingi',
      
      // Filter options
      allStatuses: 'Barcha holatlar',
      allRoles: 'Barcha rollar',
      allCategories: 'Barcha kategoriyalar',
      
      // Messages
      loginFailed: 'Kirish muvaffaqiyatsiz. Ma\'lumotlaringizni tekshiring.',
      logoutSuccess: 'Muvaffaqiyatli chiqildi',
      saveSuccess: 'Muvaffaqiyatli saqlandi',
      deleteSuccess: 'Muvaffaqiyatli o\'chirildi',
      updateSuccess: 'Muvaffaqiyatli yangilandi',
      errorOccurred: 'Xatolik yuz berdi',
      confirmDelete: 'Ushbu elementni o\'chirishni xohlaysizmi?',
      
      // Map
      mapPlaceholder: 'Interaktiv xarita bu yerda joylashadi',
    },
  },
  ru: {
    translation: {
      // Authentication
      adminLogin: 'Вход администратора',
      loginSubtitle: 'Введите ваши данные для продолжения',
      email: 'Электронная почта',
      password: 'Пароль',
      login: 'Войти',
      logout: 'Выйти',
      
      // Navigation
      adminPanel: 'Панель администратора',
      allCars: 'Все автомобили',
      allUsers: 'Все пользователи',
      reports: 'Отчёты',
      profile: 'Профиль',
      
      // Common
      status: 'Статус',
      actions: 'Действия',
      filters: 'Фильтры',
      clearFilters: 'Очистить фильтры',
      search: 'Поиск',
      add: 'Добавить',
      edit: 'Редактировать',
      delete: 'Удалить',
      save: 'Сохранить',
      cancel: 'Отмена',
      confirm: 'Подтвердить',
      yes: 'Да',
      no: 'Нет',
      loading: 'Загрузка...',
      
      // Status values
      active: 'Активный',
      inactive: 'Неактивный',
      maintenance: 'Техобслуживание',
      suspended: 'Приостановлен',
      pending: 'Ожидает',
      resolved: 'Решён',
      rejected: 'Отклонён',
      
      // Cars
      carsManagement: 'Управление автомобилями',
      addNewCar: 'Добавить новый автомобиль',
      addCar: 'Добавить автомобиль',
      viewOnMap: 'Показать на карте',
      hideMap: 'Скрыть карту',
      realTimeCarLocations: 'Местоположение автомобилей в реальном времени',
      carId: 'ID автомобиля',
      model: 'Модель',
      plateNumber: 'Номерной знак',
      location: 'Местоположение',
      make: 'Марка',
      year: 'Год',
      color: 'Цвет',
      vin: 'VIN номер',
      notes: 'Заметки',
      
      // Users
      usersManagement: 'Управление пользователями',
      addNewUser: 'Добавить нового пользователя',
      addUser: 'Добавить пользователя',
      userId: 'ID пользователя',
      name: 'Имя',
      role: 'Роль',
      lastLogin: 'Последний вход',
      searchUser: 'Поиск пользователя',
      firstName: 'Имя',
      lastName: 'Фамилия',
      phone: 'Телефон',
      
      // Roles
      admin: 'Администратор',
      driver: 'Водитель',
      customer: 'Клиент',
      
      // Reports
      reportsManagement: 'Управление отчётами',
      reportId: 'ID отчёта',
      user: 'Пользователь',
      category: 'Категория',
      subject: 'Тема',
      date: 'Дата',
      technical: 'Техническая',
      service: 'Сервис',
      billing: 'Биллинг',
      dateFrom: 'Дата с',
      dateTo: 'Дата по',
      
      // Profile
      profileSettings: 'Настройки профиля',
      editProfile: 'Редактировать профиль',
      updateProfile: 'Обновить профиль',
      changePassword: 'Изменить пароль',
      currentPassword: 'Текущий пароль',
      newPassword: 'Новый пароль',
      confirmPassword: 'Подтвердите пароль',
      preferredLanguage: 'Предпочитаемый язык',
      accountCreated: 'Аккаунт создан',
      permissions: 'Разрешения',
      fullAccess: 'Полный доступ',
      
      // Pagination
      showing: 'Показано',
      to: 'до',
      of: 'из',
      results: 'результатов',
      previous: 'Предыдущая',
      next: 'Следующая',
      
      // Filter options
      allStatuses: 'Все статусы',
      allRoles: 'Все роли',
      allCategories: 'Все категории',
      
      // Messages
      loginFailed: 'Вход не выполнен. Проверьте ваши данные.',
      logoutSuccess: 'Вы успешно вышли',
      saveSuccess: 'Успешно сохранено',
      deleteSuccess: 'Успешно удалено',
      updateSuccess: 'Успешно обновлено',
      errorOccurred: 'Произошла ошибка',
      confirmDelete: 'Вы уверены, что хотите удалить этот элемент?',
      
      // Map
      mapPlaceholder: 'Интерактивная карта будет размещена здесь',
    },
  },
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: localStorage.getItem('language') || 'en',
    fallbackLng: 'en',
    interpolation: {
      escapeValue: false,
    },
  });

export default i18n;
