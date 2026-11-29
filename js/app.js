// ==================== СЛОВАРЬ ПЕРЕВОДОВ (RU / ÖZ на новом алфавите) ====================
const I18N = {
  ru: {
    auth_title: "Вход в рабочее пространство",
    auth_desc: "Единая платформа тюторов с синхронизацией HEMIS и Google Drive.",
    login_label: "ЛОГИН ПРОФИЛЯ",
    pass_label: "ПАРОЛЬ",
    login_btn: "Войти",
    nav_dashboard: "Обзор",
    nav_students: "Студенты",
    nav_telegram: "Telegram и Отчеты",
    nav_diaries: "Дневники",
    nav_profile: "Профиль и CV",
    nav_calendar: "Календарь и Блог",
    nav_users: "Пользователи",
    drive_synced: "Google Drive синхронизирован",
    menu_edit_profile: "Редактировать профиль и CV",
    menu_logout: "Выйти из профиля",
    dash_sub: "Сводная аналитика воспитательной и тюторской деятельности",
    kpi_students: "ВСЕГО СТУДЕНТОВ",
    kpi_posts: "ПОСТЫ В TELEGRAM",
    kpi_channel: "Канал: studlifeuniv",
    kpi_gdoc_ready: "Готово к Google Doc",
    kpi_volunteers: "ВОЛОНТЕРЫ",
    kpi_vol_tags: "Направления волонтерства",
    kpi_monitoring: "МОНИТОРИНГ / СОЦРЕЕСТР",
    chart_activity_title: "Активность постов и мероприятий",
    chart_activity_sub: "Динамика публикаций и воспитательной работы по месяцам",
    chart_dist_title: "Распределение студентов",
    dist_housing: "По жилью",
    dist_social: "По соцреестру",
    dist_gender: "По полу (М/Ж)",
    dist_employment: "По работе",
    dist_study_form: "По форме обучения",
    dist_volunteers: "По волонтерству",
    dist_region: "По регионам",
    dist_marital: "Семейный статус",
    upload_st_photo: "Загрузить фото студента",
    remove_photo: "Удалить фото",
    st_photo_hint: "JPG / PNG • Сохраняется в карточке студента",
    sec_marital: "СЕМЕЙНЫЙ СТАТУС",
    lbl_marital_status: "Семейное положение",
    lbl_spouse_name: "Ф.И.О. супруга(и)",
    lbl_spouse_birth: "Дата рождения супруга(и)",
    lbl_children_count: "Количество детей",
    lbl_mon_partner: "Поиск второй половинки (студент)",
    ph_mon_partner_search: "Введите Ф.И.О. или группу студента...",
    students_title: "Студенты и HEMIS",
    btn_sync_hemis: "Синхронизировать с tyutor.hemis.uz",
    btn_add_student: "Добавить студента",
    sub_all_students: "Все студенты",
    sub_housing: "Жилье",
    sub_social: "Социальный реестр",
    sub_volunteers: "Волонтеры",
    sub_employment: "Трудоустройство",
    sub_schedule: "Расписание (HEMIS)",
    ph_room_search: "Поиск комнаты № (напр. 401)",
    ph_st_search_short: "Поиск студента...",
    tg_title: "Telegram-архив и Генератор отчетов",
    tg_sub: "Импорт постов из t.me/studlifeuniv с сортировкой по датам и выгрузкой в Google Docs",
    tg_add_post: "Добавить пост по ссылке",
    btn_load_post: "Загрузить пост",
    lbl_tg_author: "Автор поста",
    lbl_tg_groups: "Группы (теги)",
    lbl_tg_collab: "Совместно с (коллаборация)",
    tg_edit_modal_title: "Редактирование поста Telegram",
    lbl_tg_url: "Ссылка на пост",
    lbl_tg_date: "Дата публикации",
    lbl_tg_text: "Текст публикации",
    lbl_tg_tags: "Теги публикации",
    ph_tg_text: "Текст поста (подтянется автоматически через Cloudflare Worker или вставьте вручную для предпросмотра)...",
    report_builder: "Конструктор отчета (Google Doc)",
    report_sub: "Отбор публикаций строго в рамках выбранного периода и категорий",
    period_from: "ПЕРИОД С",
    period_to: "ПЕРИОД ПО",
    report_tag_filter: "КАТЕГОРИЯ ТЕГОВ",
    btn_send_gdoc: "Перенести в Google Doc",
    btn_open_gdoc: "Открыть мой отчет",
    diaries_title: "Дневники мониторинга и работы с родителями",
    diaries_sub: "Индивидуальная воспитательная работа, фиксация результатов и архив наблюдений",
    tab_monitoring: "Мониторинг студентов",
    tab_parents: "Работа с родителями",
    tab_dorm_logs: "Записи по общежитию",
    tab_rent_logs: "Заметки по съемным квартирам",
    rent_modal_title: "Фиксация изучения съемной квартиры",
    lbl_rent_student: "Студент (съемное жилье) *",
    lbl_rent_address: "Адрес съемной квартиры",
    lbl_rent_landlord: "Владелец квартиры (Ф.И.О., тел.)",
    lbl_rent_relocation: "Комментарий по переселению",
    ph_rent_relocation: "Новый адрес или причина переселения...",
    lbl_rent_conflict: "Конфликт с... (свободный ввод)",
    ph_rent_conflict: "Укажите с кем возник конфликт (владелец, сосед и т.д.)...",
    lbl_mon_debt: "Сумма долга по контракту (UZS)",
    dorm_modal_title: "Фиксация изучения комнаты общежития",
    lbl_dorm_room: "Комната общежития *",
    lbl_dorm_date: "Дата проверки",
    lbl_dorm_cat: "Категория проверки *",
    lbl_dorm_problem_res: "Выберите жильцов (мультивыбор)",
    lbl_dorm_relocation: "Желаемая комната / комментарий по переселению",
    ph_dorm_relocation: "Например: Комната 305 или причина переселения...",
    lbl_dorm_collab: "Совместная работа (участники беседы)",
    lbl_dorm_conflict: "Конфликт со студентом (поиск по всей базе)",
    lbl_dorm_notes: "Текст дневника проверки *",
    ph_dorm_notes: "Опишите результаты проверки, замечания и принятые меры...",
    profile_title: "Личный профиль и Авто-CV",
    profile_sub: "Данные синхронизируются с Google Drive и автоматически формируют резюме",
    btn_print_cv: "Печать / PDF CV",
    profile_form_title: "Анкета сотрудника / тютора",
    upload_photo: "Загрузить фото",
    photo_hint: "JPG / PNG • Сохраняется в папку Google Drive",
    lbl_fio: "Ф.И.О.",
    lbl_position: "Должность",
    lbl_dept: "Факультет / Отдел",
    lbl_phone: "Телефон",
    lbl_email: "Email",
    lbl_edu: "Образование / Степень",
    lbl_bio: "Опыт работы и достижения",
    cal_title: "Календарь событий и Личный дневник",
    cal_sub: "Планирование мероприятий, напоминания и свободные заметки тютора",
    btn_add_event: "Добавить событие",
    btn_today: "Сегодня",
    blog_title: "Личный мини-блог и To-Do",
    mode_note: "Заметка / Блог",
    mode_todo: "Список дел (To-Do)",
    ph_note_title: "Заголовок заметки или идеи...",
    ph_note_body: "Запишите мысли, план работы со студентами или задачи...",
    ph_todo_task: "Новая задача (например: Проверить общежитие)...",
    btn_add_todo: "Добавить",
    btn_save_note: "Сохранить запись",
    users_title: "Управление профилями и паролями",
    users_sub: "Создание новых кабинетов, привязка папок Google Drive и сброс паролей",
    btn_new_user: "Открыть новый профиль",
    lbl_st_fio: "Ф.И.О. студента *",
    lbl_st_group: "Группа *",
    lbl_st_course: "Курс",
    lbl_st_gender: "Пол",
    lbl_st_phone: "Телефон студента",
    lbl_st_tutor: "Закрепленный тютор",
    lbl_st_study_form: "Форма обучения",
    lbl_st_passport: "Паспортные данные",
    lbl_st_pinfl: "ПИНФЛ (JŞŞIR)",
    lbl_st_hemis_id: "HEMIS ID",
    sec_origin: "ДАННЫЕ О ПРОИСХОЖДЕНИИ",
    lbl_st_region: "Регион / Область",
    sec_housing: "ДАННЫЕ О ПРОЖИВАНИИ",
    lbl_housing_type: "Тип жилья",
    sec_employment: "РАБОТА И ТРУДОУСТРОЙСТВО",
    lbl_emp_status: "Статус занятости",
    lbl_emp_org: "Наименование организации",
    ph_emp_org: "ООО / Гостиница / Организация...",
    lbl_emp_position: "Должность",
    ph_emp_position: "Например: Администратор / Официант",
    lbl_emp_address: "Адрес места работы",
    ph_emp_address: "г. Самарканд, ул. ...",
    lbl_emp_boss: "Ф.И.О. руководителя",
    ph_emp_boss: "Каримов Алишер Ботирович",
    lbl_emp_boss_phone: "Номер телефона руководителя",
    lbl_emp_from: "Время работы (с)",
    lbl_emp_to: "Время работы (до)",
    lbl_emp_salary: "Зарплата (UZS)",
    sec_family: "ДАННЫЕ О РОДИТЕЛЯХ И РОДСТВЕННИКАХ",
    sec_achievements: "ДОСТИЖЕНИЯ, СЕРТИФИКАТЫ И СТИПЕНДИИ",
    btn_add_short: "Добавить",
    lbl_soc_cats: "Социальные категории",
    lbl_vol_dir: "Волонтерское направление",
    lbl_vol_langs: "Владение языками",
    btn_cancel: "Отмена",
    btn_delete: "Удалить",
    btn_save_changes: "Сохранить изменения",
    btn_save: "Сохранить",
    mon_modal_title: "Поставить студента на мониторинг",
    lbl_student: "Студент",
    lbl_mon_cat: "Категория мониторинга",
    lbl_mon_custom: "Укажите категорию вручную",
    lbl_mon_note: "Первичная запись в дневнике",
    hemis_desc: "Вставьте список студентов из выгрузки HEMIS (каждый с новой строки в формате: Ф.И.О. | Группа | Курс | Пол (М/Ж) | Телефон) или подключите токен API HEMIS.",
    lbl_hemis_url: "API Токен / Ссылка профиля tyutor.hemis.uz",
    lbl_hemis_bulk: "Пакетный импорт списка студентов",
    btn_import_db: "Импортировать в базу",
    btn_summary_excel: "Сводный отчёт",
    btn_monthly_docx: "Отчёт DOCX",
    lbl_birth_date: "Дата рождения",
    btn_attach_visit_photo: "Прикрепить фото обхода",
    btn_take_gps: "Взять GPS-координаты",
    lbl_hemis_excel: "Импорт из Excel / CSV файла (tyutor.hemis.uz)",
    hemis_drop_title: "Перетащите файл .xlsx / .csv сюда или нажмите для выбора",
    hemis_drop_sub: "Автораспознавание столбцов: Ф.И.О., Группа, Курс, Пол, Телефон, ПИНФЛ, HEMIS ID",
    ev_modal_title: "Новое событие календаря",
    lbl_ev_title: "Название события",
    lbl_ev_time: "Время",
    lbl_ev_color: "Цветовая метка",
    lbl_ev_desc: "Описание / Место проведения",
    btn_save_event: "Сохранить событие",
    lbl_nu_name: "Ф.И.О. сотрудника",
    lbl_nu_login: "Логин",
    lbl_nu_pass: "Пароль",
    lbl_nu_role: "Роль",
    lbl_nu_course: "Курс",
    lbl_nu_groups: "Закрепленные группы",
    btn_create_cabinet: "Создать кабинет",
    lbl_partial_admin: "Частичные права администратора",
    desc_partial_admin: "Полный доступ к управлению и удалению данных",
    lbl_show_kpi_bonus: "Показывать графу надбавок в KPI",
    desc_show_kpi_bonus: "Отображать столбец «Надбавка» в рейтинге тюторов (ПКМ №656)",
    chat_btn_label: "Чат и Задания",
    chat_btn_title: "Открыть чат и задания",
    ttl_toggle_pass: "Показать / скрыть пароль",
    login_cyrillic_warn: "Включена кириллическая раскладка! Переключите клавиатуру на латиницу.",
    ttl_summary_excel: "Скачать сводный отчёт (Excel .xlsx)",
    ttl_leader_toggle: "Отметить как старосту группы",
    chat_att_photo: "Фото / Изображение",
    chat_att_file: "Документ / Файл",
    chat_att_poll: "Создать опрос",
    chat_ph_msg: "Сообщение...",
    chat_new_modal_title: "Новый чат или группа",
    chat_mode_direct: "Личный чат",
    chat_mode_group: "Создать группу",
    chat_lbl_group_name: "Название группы",
    chat_lbl_members: "Выберите собеседников",
    chat_btn_create: "Создать",
    task_modal_title: "Новое задание",
    task_lbl_title: "Наименование задачи *",
    task_lbl_deadline: "Дедлайн",
    task_lbl_priority: "Важность (цвет)",
    task_lbl_assignees: "Исполнители (мультивыбор) *",
    task_lbl_todos: "Пункты задачи (To-Do)",
    task_btn_assign: "Назначить задание",
    poll_modal_title: "Создать опрос",
    poll_lbl_question: "Вопрос *",
    poll_lbl_options: "Варианты ответа",
    poll_btn_add_opt: "Добавить вариант",
    poll_lbl_multi: "Несколько вариантов ответа",
    poll_desc_multi: "Участники смогут выбрать сразу несколько пунктов",
    poll_btn_send: "Отправить опрос",
    ph_st_fio: "Иванов Иван Иванович",
    ph_fio: "Ф.И.О.",
    ph_mon_custom: "Например: Систематические опоздания...",
    ph_mon_debt: "Например: 3500000",
    ph_mon_note: "Опишите ситуацию и проведенную беседу...",
    ph_session_notes: "Опишите содержание беседы, наблюдения и рекомендации...",
    ph_auto_student: "Автоматически из карточки студента...",
    ph_hemis_bulk: "Азизбек Тошпулатов | TR-101 | 1 | М | +998 90 411 22 01\nНилуфар Бобоева | MH-202 | 2 | Ж | +998 90 911 77 07",
    ph_ev_title: "Кураторский час в группе TR-101",
    ph_ev_desc: "Аудитория 204, главный корпус...",
    ph_nu_name: "А. Каримов",
    ph_chat_group_name: "Например: Тюторы 1 курса",
    ph_chat_member_search: "Поиск пользователя...",
    ph_task_title: "Например: Проверить посещаемость в общежитии",
    ph_task_todo: "Добавить пункт...",
    ph_poll_q: "Задайте вопрос...",
    ttl_theme: "Сменить тему",
    ttl_sync_drive: "Обновить базу из Google Drive",
    ttl_new_chat: "Новый чат / Группа",
    ttl_notifs: "Уведомления",
    ttl_close: "Закрыть",
    ttl_attach: "Прикрепить",
    ttl_emoji: "Эмодзи",
    ttl_send: "Отправить",
    ttl_global_search: "Глобальный поиск (Ctrl+K)",
    ttl_monthly_docx: "Скачать ежемесячный отчёт тютора (DOCX)",
    ph_global_search: "Поиск по студентам, комнатам, постам Telegram, дневникам, задачам...",
    desc_qalqon_member: "Членство в группе Qalqon",
    btn_attach_photos_10: "Фото (до 10)",
    btn_attach_files: "Файлы / Протокол",
    st_tab_form: "Анкета",
    st_tab_history: "История"
  },
  oz: {
    auth_title: "Kabinetga kiriş",
    auth_desc: "HEMIS va Google Drive bilan sinxronlaşgan yagona tyutorlar platformasi.",
    login_label: "PROFIL LOGINI",
    pass_label: "PAROL",
    login_btn: "Kiriş",
    nav_dashboard: "Umumiy köriniş",
    nav_students: "Talabalar",
    nav_telegram: "Telegram va Hisobotlar",
    nav_diaries: "Kundaliklar",
    nav_profile: "Profil va CV",
    nav_calendar: "Taqvim va Blog",
    nav_users: "Foydalanuvçilar",
    drive_synced: "Google Drive sinxronlaşgan",
    menu_edit_profile: "Profil va CV ni tahrirlaş",
    menu_logout: "Profildan çiqiş",
    dash_sub: "Tarbiyaviy va tyutorlik faoliyatining yiğma tahlili",
    kpi_students: "JAMI TALABALAR",
    kpi_posts: "TELEGRAM POSTLARI",
    kpi_channel: "Kanal: studlifeuniv",
    kpi_gdoc_ready: "Google Doc uçun tayyor",
    kpi_volunteers: "VOLONTYORLAR",
    kpi_vol_tags: "Volontyorlik yönalişlari",
    kpi_monitoring: "MONITORING / IJTIMOIY REESTR",
    chart_activity_title: "Postlar va tadbirlar faolligi",
    chart_activity_sub: "Oylar böyiça naşrlar va tarbiyaviy işlar dinamikasi",
    chart_dist_title: "Talabalar taqsimoti",
    dist_housing: "Turar joy böyiça",
    dist_social: "Ijtimoiy reestr",
    dist_gender: "Jinsi böyiça (E/A)",
    dist_employment: "Iş bilan bandlik",
    dist_study_form: "Ta’lim şakli böyiça",
    dist_volunteers: "Volontyorlik böyiça",
    dist_region: "Hududlar böyiça",
    dist_marital: "Oilaviy holati",
    upload_st_photo: "Talaba rasmini yuklaş",
    remove_photo: "Rasmni öçiriş",
    st_photo_hint: "JPG / PNG • Talaba kartasida saqlanadi",
    sec_marital: "OILAVIY HOLATI",
    lbl_marital_status: "Oilaviy holati",
    lbl_spouse_name: "Turmuş örtoğining F.I.Ş.",
    lbl_spouse_birth: "Turmuş örtoğining tuğilgan sanasi",
    lbl_children_count: "Farzandlar soni",
    lbl_mon_partner: "Ikkinçi yarmini qidiriş (talaba)",
    ph_mon_partner_search: "Talabaning F.I.Ş. yoki guruhini kiriting...",
    students_title: "Talabalar va HEMIS",
    btn_sync_hemis: "tyutor.hemis.uz bilan sinxronlaş",
    btn_add_student: "Talaba qöşiş",
    sub_all_students: "Barça talabalar",
    sub_housing: "Turar joy",
    sub_social: "Ijtimoiy reestr",
    sub_volunteers: "Volontyorlar",
    sub_employment: "Bandlik / Iş",
    sub_schedule: "Dars jadvali (HEMIS)",
    ph_room_search: "Xona № qidiriş (masalan, 401)",
    ph_st_search_short: "Talabani qidiriş...",
    tg_title: "Telegram arxivi va Hisobotlar konstruktori",
    tg_sub: "t.me/studlifeuniv postlarini sanalar böyiça saralaş va Google Docs ga çiqariş",
    tg_add_post: "Havola orqali post qöşiş",
    btn_load_post: "Postni yuklaş",
    lbl_tg_author: "Post muallifi",
    lbl_tg_groups: "Guruhlar (teglar)",
    lbl_tg_collab: "Hamkorlikda (kollaboratsiya)",
    tg_edit_modal_title: "Telegram postini tahrirlaş",
    lbl_tg_url: "Post havolasi",
    lbl_tg_date: "Naşr sanasi",
    lbl_tg_text: "Post matni",
    lbl_tg_tags: "Post teglari",
    ph_tg_text: "Post matni (Cloudflare Worker orqali avtomatik yuklanadi yoki qölda kiriting)...",
    report_builder: "Hisobot konstruktori (Google Doc)",
    report_sub: "Tanlangan davr va toifalar doirasida postlarni saralaş",
    period_from: "DAVR (DAN)",
    period_to: "DAVR (GAÇA)",
    report_tag_filter: "TEGLAR TOIFASI",
    btn_send_gdoc: "Google Doc ga ötkaziş",
    btn_open_gdoc: "Hisobotimni oçiş",
    diaries_title: "Monitoring va ota-onalar bilan işlaş kundaliklari",
    diaries_sub: "Individual tarbiyaviy işlar, natijalarni qayd etiş va kuzatuvlar arxivi",
    tab_monitoring: "Talabalar monitoringi",
    tab_parents: "Ota-onalar bilan işlaş",
    tab_dorm_logs: "Yotoqxona qaydlari",
    tab_rent_logs: "Ijara xonadon qaydlari",
    rent_modal_title: "Ijara xonadonni örganişni qayd etiş",
    lbl_rent_student: "Talaba (ijara xonadon) *",
    lbl_rent_address: "Ijara xonadon manzili",
    lbl_rent_landlord: "Uy egasi (F.I.Ş., telefon)",
    lbl_rent_relocation: "Köçiş böyiça izoh",
    ph_rent_relocation: "Yangi manzil yoki köçiş sababi...",
    lbl_rent_conflict: "... bilan nizo (erkin matn)",
    ph_rent_conflict: "Kim bilan nizo çiqqanini yozing (uy egasi, qöşni va h.k.)...",
    lbl_mon_debt: "Kontrakt qarzi summasi (UZS)",
    dorm_modal_title: "Yotoqxona xonasini örganişni qayd etiş",
    lbl_dorm_room: "Yotoqxona xonasi *",
    lbl_dorm_date: "Tekşiruv sanasi",
    lbl_dorm_cat: "Tekşiruv toifasi *",
    lbl_dorm_problem_res: "Xonadoşlarni tanlang (bir neçta)",
    lbl_dorm_relocation: "Köçiş xonasi / izoh",
    ph_dorm_relocation: "Masalan: 305-xona yoki köçiş sababi...",
    lbl_dorm_collab: "Hamkorlikda (suhbat iştirokçilari)",
    lbl_dorm_conflict: "Talaba bilan nizo (baza böyiça qidiriş)",
    lbl_dorm_notes: "Tekşiruv kundaligi matni *",
    ph_dorm_notes: "Tekşiruv natijalari, kamçiliklar va körilgan çoralarni yozing...",
    profile_title: "Şaxsiy profil va Avto-CV",
    profile_sub: "Ma’lumotlar Google Drive bilan sinxronlanadi va avtomatik CV yaratadi",
    btn_print_cv: "Çop etiş / PDF CV",
    profile_form_title: "Xodim / tyutor anketasi",
    upload_photo: "Rasm yuklaş",
    photo_hint: "JPG / PNG • Google Drive papkasiga saqlanadi",
    lbl_fio: "F.I.Ş.",
    lbl_position: "Lavozim",
    lbl_dept: "Fakultet / Bölim",
    lbl_phone: "Telefon",
    lbl_email: "Email",
    lbl_edu: "Ma’lumoti / Ilmiy daraja",
    lbl_bio: "Iş tajribasi va yutuqlar",
    cal_title: "Tadbirlar taqvimi va Şaxsiy kundalik",
    cal_sub: "Tadbirlarni rejalaştiriş, eslatmalar va tyutorning erkin qaydlari",
    btn_add_event: "Tadbir qöşiş",
    btn_today: "Bugun",
    blog_title: "Şaxsiy mini-blog va To-Do",
    mode_note: "Qayd / Blog",
    mode_todo: "Işlar röyxati (To-Do)",
    ph_note_title: "Qayd yoki ğoya sarlavhasi...",
    ph_note_body: "Fikrlar, talabalar bilan işlaş rejasi yoki vazifalarni yozing...",
    ph_todo_task: "Yangi vazifa (masalan: Yotoqxonani tekşiriş)...",
    btn_add_todo: "Qöşiş",
    btn_save_note: "Qaydni saqlaş",
    users_title: "Profillar va parollarni boşqariş",
    users_sub: "Yangi kabinetlar oçiş, Google Drive papkalarini biriktiriş va parollarni tiklaş",
    btn_new_user: "Yangi profil oçiş",
    lbl_st_fio: "Talabaning F.I.Ş. *",
    lbl_st_group: "Guruh *",
    lbl_st_course: "Kurs",
    lbl_st_gender: "Jinsi",
    lbl_st_phone: "Talaba telefoni",
    lbl_st_tutor: "Biriktirilgan tyutor",
    lbl_st_study_form: "Ta’lim şakli",
    lbl_st_passport: "Pasport ma’lumotlari",
    lbl_st_pinfl: "JŞŞIR (PINFL)",
    lbl_st_hemis_id: "HEMIS ID",
    sec_origin: "KELIB ÇIQIŞI (HUDUD)",
    lbl_st_region: "Viloyat / Şahar",
    sec_housing: "TURAR JOY MA’LUMOTLARI",
    lbl_housing_type: "Turar joy turi",
    sec_employment: "IŞ VA BANDLIK MA’LUMOTLARI",
    lbl_emp_status: "Bandlik holati",
    lbl_emp_org: "Taşkilot nomi",
    ph_emp_org: "MÇJ / Mehmonxona / Taşkilot...",
    lbl_emp_position: "Lavozimi",
    ph_emp_position: "Masalan: Administrator / Ofitsiant",
    lbl_emp_address: "Iş joyi manzili",
    ph_emp_address: "Samarqand ş., ... köçasi",
    lbl_emp_boss: "Rahbarning F.I.Ş.",
    ph_emp_boss: "Karimov Alişer Botiroviç",
    lbl_emp_boss_phone: "Rahbar telefon raqami",
    lbl_emp_from: "Iş vaqti (dan)",
    lbl_emp_to: "Iş vaqti (gaça)",
    lbl_emp_salary: "Oylik maoş (UZS)",
    sec_family: "OTA-ONALAR VA QARINDOŞLAR MA’LUMOTLARI",
    sec_achievements: "YUTUQLAR, SERTIFIKATLAR VA STIPENDIYALAR",
    btn_add_short: "Qöşiş",
    lbl_soc_cats: "Ijtimoiy toifalar",
    lbl_vol_dir: "Volontyorlik yönalişi",
    lbl_vol_langs: "Til bilişi",
    btn_cancel: "Bekor qiliş",
    btn_delete: "Öçiriş",
    btn_save_changes: "Özgarişlarni saqlaş",
    btn_save: "Saqlaş",
    mon_modal_title: "Talabani monitoringga qöyiş",
    lbl_student: "Talaba",
    lbl_mon_cat: "Monitoring toifasi",
    lbl_mon_custom: "Toifani qölda kiriting",
    lbl_mon_note: "Kundalikdagi dastlabki qayd",
    hemis_desc: "HEMIS tizimidan talabalar röyxatini joylaştiring (har bir qatorda: F.I.Ş. | Guruh | Kurs | Jinsi (E/A) | Telefon) yoki HEMIS API tokenini ulang.",
    lbl_hemis_url: "API Token / tyutor.hemis.uz profil havolasi",
    lbl_hemis_bulk: "Talabalar röyxatini ommaviy import qiliş",
    btn_import_db: "Bazaga import qiliş",
    btn_summary_excel: "Yiğma hisobot",
    btn_monthly_docx: "Oylik DOCX",
    lbl_birth_date: "Tuğilgan sana",
    btn_attach_visit_photo: "Tekşiruv rasmini biriktiriş",
    btn_take_gps: "GPS koordinata oliş",
    lbl_hemis_excel: "Excel / CSV fayldan import (tyutor.hemis.uz)",
    hemis_drop_title: ".xlsx / .csv faylni bu yerga taşlang yoki tanlaş uçun bosing",
    hemis_drop_sub: "Ustunlarni avtomatik taniş: F.I.Ş., Guruh, Kurs, Jinsi, Telefon, JŞŞIR, HEMIS ID",
    ev_modal_title: "Taqvimda yangi tadbir",
    lbl_ev_title: "Tadbir nomi",
    lbl_ev_time: "Vaqti",
    lbl_ev_color: "Rang belgisi",
    lbl_ev_desc: "Tavsif / Ötkaziliş joyi",
    btn_save_event: "Tadbirni saqlaş",
    lbl_nu_name: "Xodimning F.I.Ş.",
    lbl_nu_login: "Login",
    lbl_nu_pass: "Parol",
    lbl_nu_role: "Rol",
    lbl_nu_course: "Kurs",
    lbl_nu_groups: "Biriktirilgan guruhlar",
    btn_create_cabinet: "Kabinet oçiş",
    lbl_partial_admin: "Qisman administrator huquqlari",
    desc_partial_admin: "Ma’lumotlarni boşqariş va öçirişga töliq ruxsat",
    lbl_show_kpi_bonus: "KPI da ustama ustunini körsatiş",
    desc_show_kpi_bonus: "Tyutorlar reytingida «Ustama» ustunini körsatiş (VM 656-son qarori)",
    chat_btn_label: "Çat va Vazifalar",
    chat_btn_title: "Çat va vazifalarni oçiş",
    ttl_toggle_pass: "Parolni körsatiş / yaşiriş",
    login_cyrillic_warn: "Kirill klaviaturasi yoqilgan! Klaviaturani lotin alifbosiga ötkazing.",
    ttl_summary_excel: "Yiğma hisobotni yuklab oliş (Excel .xlsx)",
    ttl_leader_toggle: "Guruh sardori sifatida belgilaş",
    chat_att_photo: "Rasm / Foto",
    chat_att_file: "Hujjat / Fayl",
    chat_att_poll: "Sörovnoma yaratiş",
    chat_ph_msg: "Xabar...",
    chat_new_modal_title: "Yangi çat yoki guruh",
    chat_mode_direct: "Şaxsiy çat",
    chat_mode_group: "Guruh yaratiş",
    chat_lbl_group_name: "Guruh nomi",
    chat_lbl_members: "Suhbatdoşlarni tanlang",
    chat_btn_create: "Yaratiş",
    task_modal_title: "Yangi vazifa",
    task_lbl_title: "Vazifa nomi *",
    task_lbl_deadline: "Muddat (dedlayn)",
    task_lbl_priority: "Muhimlik darajasi (rang)",
    task_lbl_assignees: "Ijroçilar (bir neçta tanlaş) *",
    task_lbl_todos: "Vazifa bandlari (To-Do)",
    task_btn_assign: "Vazifa biriktiriş",
    poll_modal_title: "Sörovnoma yaratiş",
    poll_lbl_question: "Savol *",
    poll_lbl_options: "Javob variantlari",
    poll_btn_add_opt: "Variant qöşiş",
    poll_lbl_multi: "Bir neçta javob tanlaş",
    poll_desc_multi: "Iştirokçilar bir vaqtda bir neçta bandni tanlaşi mumkin",
    poll_btn_send: "Sörovnomani yuboriş",
    ph_st_fio: "Karimov Alişer Botiroviç",
    ph_fio: "F.I.Ş.",
    ph_mon_custom: "Masalan: Muntazam keçikişlar...",
    ph_mon_debt: "Masalan: 3500000",
    ph_mon_note: "Vaziyat va ötkazilgan suhbatni yozing...",
    ph_session_notes: "Suhbat mazmuni, kuzatuvlar va tavsiyalarni yozing...",
    ph_auto_student: "Talaba kartasidan avtomatik olinadi...",
    ph_hemis_bulk: "Azizbek Toşpölatov | TR-101 | 1 | E | +998 90 411 22 01\nNilufar Boboyeva | MH-202 | 2 | A | +998 90 911 77 07",
    ph_ev_title: "TR-101 guruhida tyutorlik soati",
    ph_ev_desc: "204-auditoriya, asosiy bino...",
    ph_nu_name: "A. Karimov",
    ph_chat_group_name: "Masalan: 1-kurs tyutorlari",
    ph_chat_member_search: "Foydalanuvçini qidiriş...",
    ph_task_title: "Masalan: Yotoqxonada davomatni tekşiriş",
    ph_task_todo: "Band qöşiş...",
    ph_poll_q: "Savol kiriting...",
    ttl_theme: "Mavzuni özgartiriş",
    ttl_sync_drive: "Bazani Google Drive dan yangilaş",
    ttl_new_chat: "Yangi çat / Guruh",
    ttl_notifs: "Bildirişnomalar",
    ttl_close: "Yopiş",
    ttl_attach: "Fayl biriktiriş",
    ttl_emoji: "Emozi",
    ttl_send: "Yuboriş",
    ttl_global_search: "Global qidiriş (Ctrl+K)",
    ttl_monthly_docx: "Tyutorning oylik hisobotini yuklab oliş (DOCX)",
    ph_global_search: "Talabalar, xonalar, Telegram postlar, kundaliklar, vazifalar böyiça qidiriş...",
    desc_qalqon_member: "Qalqon guruhiga a’zolik",
    btn_attach_photos_10: "Rasmlar (10 taça)",
    btn_attach_files: "Fayllar / Bayonnoma",
    st_tab_form: "Anketa",
    st_tab_history: "Tarix"
  }
};


// ==================== КОНСТАНТЫ SVG-ИКОНОК ====================
const EXCEL_ICON_SVG = `<svg class="brand-svg-icon excel-btn-icon" width="18" height="18" viewBox="0 0 486 500" aria-hidden="true"><defs><radialGradient id="microsoft_excel__a" cx="-746.66" cy="781.44" r="13.89" fx="-746.66" fy="781.44" gradientTransform="matrix(-28.32596 -29.80763 -23.11916 21.97986 -2596.39 -38900.31)" gradientUnits="userSpaceOnUse"><stop offset=".06" stop-color="#379539"/><stop offset=".42" stop-color="#297c2d"/><stop offset=".7" stop-color="#15561c"/></radialGradient><radialGradient id="microsoft_excel__b" cx="-773.19" cy="771.25" r="13.89" fx="-773.19" fy="771.25" gradientTransform="matrix(-11.97612 -11.58137 -8.95853 9.26806 -2155.12 -15858.88)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#073b10"/><stop offset=".99" stop-color="#084a13" stop-opacity="0"/></radialGradient><radialGradient id="microsoft_excel__f" cx="-824.11" cy="810.99" r="13.89" fx="-824.11" fy="810.99" gradientTransform="matrix(-9.02 0 0 19.09 -7120.4 -15378.69)" gradientUnits="userSpaceOnUse"><stop offset=".29" stop-color="#4eb43b"/><stop offset="1" stop-color="#72cc61" stop-opacity="0"/></radialGradient><radialGradient id="microsoft_excel__h" cx="-769.14" cy="808.9" r="13.89" fx="-769.14" fy="808.9" gradientTransform="matrix(-16.9077 -13.68182 13.64112 -16.86345 -23523.37 3309.71)" gradientUnits="userSpaceOnUse"><stop offset=".44" stop-color="#79e96d"/><stop offset="1" stop-color="#d0eb76"/></radialGradient><radialGradient id="microsoft_excel__i" cx="-675.64" cy="793.28" r="13.89" fx="-675.64" fy="793.28" gradientTransform="matrix(15.99196 15.99755 45.54153 -45.54797 -25315.85 47178.18)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#20a85e"/><stop offset=".94" stop-color="#09442a"/></radialGradient><radialGradient id="microsoft_excel__j" cx="-657.62" cy="853.99" r="13.89" fx="-657.62" fy="853.99" gradientTransform="matrix(0 11.2 12.9 0 -10902.85 7734.8)" gradientUnits="userSpaceOnUse"><stop offset=".58" stop-color="#33a662" stop-opacity="0"/><stop offset=".97" stop-color="#98f0b0"/></radialGradient><linearGradient id="microsoft_excel__c" x1="69.43" x2="260.84" y1="210.33" y2="210.33" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#52d17c"/><stop offset=".33" stop-color="#4aa647"/></linearGradient><linearGradient id="microsoft_excel__d" x1="194.4" x2="194.4" y1="335.33" y2="161.68" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#29852f"/><stop offset=".5" stop-color="#4aa647" stop-opacity="0"/></linearGradient><linearGradient id="microsoft_excel__e" x1="80.49" x2="311.45" y1="297.22" y2="497.54" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#66d052"/><stop offset="1" stop-color="#85e972"/></linearGradient><linearGradient id="microsoft_excel__g" x1="182.11" x2="69.43" y1="377" y2="377" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#c0e075" stop-opacity="0"/><stop offset="1" stop-color="#d1eb95"/></linearGradient></defs><path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style="fill:url(#microsoft_excel__a)"/><path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style="fill:url(#microsoft_excel__b);fill-opacity:.7"/><path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style="fill:url(#microsoft_excel__c)"/><path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style="fill:url(#microsoft_excel__d);fill-opacity:.3"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#microsoft_excel__e)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#microsoft_excel__f)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#microsoft_excel__g)"/><rect width="208.29" height="166.67" x="277.71" rx="41.66" ry="41.66" style="fill:url(#microsoft_excel__h)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#microsoft_excel__i)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill-opacity:.3;fill:url(#microsoft_excel__j)"/><path d="M169.48 410.71h-34.25l-21.5-40.47c-.77-1.42-1.36-2.54-1.77-3.37-.35-.88-.74-1.89-1.15-3.01h-.35c-.53 1.42-1.03 2.57-1.5 3.45-.47.89-1.03 1.98-1.68 3.28l-22.3 40.11h-32.3l38.76-63.58-36.1-63.4h33.8l19.11 36.13c.77 1.48 1.42 2.78 1.95 3.9.59 1.06 1.18 2.33 1.77 3.81h.35l1.95-4.07c.53-1 1.24-2.33 2.12-3.98l19.82-35.77h32.21l-36.63 62.43 37.7 64.55Z" style="fill:#fff"/></svg>`;

const WORD_ICON_SVG = `<svg class="brand-svg-icon word-btn-icon" width="16" height="16" viewBox="0 0 486 500" aria-hidden="true"><defs><radialGradient id="microsoft_word__a" cx="-689.34" cy="753.93" r="13.89" fx="-689.34" fy="753.93" gradientTransform="matrix(47.56 0 0 -20.15 33260.63 15691.18)" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#1657f4"/><stop offset=".57" stop-color="#0036c4"/></radialGradient><radialGradient id="microsoft_word__c" cx="-730.97" cy="806.4" r="13.89" fx="-730.97" fy="806.4" gradientTransform="matrix(-20.22495 21.28288 52.40647 49.82267 -56559.12 -24498.36)" gradientUnits="userSpaceOnUse"><stop offset=".14" stop-color="#d471ff"/><stop offset=".83" stop-color="#509df5" stop-opacity="0"/></radialGradient><radialGradient id="microsoft_word__d" cx="-682.21" cy="801.86" r="13.89" fx="-682.21" fy="801.86" gradientTransform="matrix(0 18.62 101.62 0 -81063.08 13022.32)" gradientUnits="userSpaceOnUse"><stop offset=".28" stop-color="#4f006f" stop-opacity="0"/><stop offset="1" stop-color="#4f006f"/></radialGradient><radialGradient id="microsoft_word__f" cx="-749.58" cy="798.74" r="13.89" fx="-749.58" fy="798.74" gradientTransform="matrix(-28.7167 6.70901 16.06567 68.78884 -33867.69 -49911.37)" gradientUnits="userSpaceOnUse"><stop offset=".06" stop-color="#e4a7fe"/><stop offset=".54" stop-color="#e4a7fe" stop-opacity="0"/></radialGradient><radialGradient id="microsoft_word__g" cx="-675.64" cy="797.48" r="13.89" fx="-675.64" fy="797.48" gradientTransform="matrix(15.99196 15.99755 15.99476 -15.99476 -1949 23805.98)" gradientUnits="userSpaceOnUse"><stop offset=".08" stop-color="#367af2"/><stop offset=".87" stop-color="#001a8f"/></radialGradient><radialGradient id="microsoft_word__h" cx="-657.62" cy="854.65" r="13.89" fx="-657.62" fy="854.65" gradientTransform="matrix(0 11.2 12.76 0 -10796.09 7734.8)" gradientUnits="userSpaceOnUse"><stop offset=".59" stop-color="#2763e5" stop-opacity="0"/><stop offset=".97" stop-color="#58aafe"/></radialGradient><linearGradient id="microsoft_word__b" x1="69.43" x2="388.45" y1="238.11" y2="238.11" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#66c0ff"/><stop offset=".26" stop-color="#0094f0"/></linearGradient><linearGradient id="microsoft_word__e" x1="69.48" x2="485.94" y1="380.04" y2="373.16" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9deaff"/><stop offset=".2" stop-color="#3bd5ff"/></linearGradient></defs><path d="m69.43 376.25 194.4-237.36L486 293.13v158.26c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31-37.31-83.31-83.33v-40.42Z" style="fill:url(#microsoft_word__a)"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#microsoft_word__b)"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#microsoft_word__c);fill-opacity:.6"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#microsoft_word__d);fill-opacity:.1"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0H437.4C464.24 0 486 21.76 486 48.61v69.44c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#microsoft_word__e)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0H437.4C464.24 0 486 21.76 486 48.61v69.44c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#microsoft_word__f);fill-opacity:.8"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#microsoft_word__g)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#microsoft_word__h);fill-opacity:.65"/><path d="M187.26 283.73 159.92 410.7l-32.69.02-16.14-76.19-16.9 76.19h-33L34.91 283.75h26.95l16.21 83.79 16.11-83.79h33.04l16.87 83.79 15.82-83.79 27.34-.02Z" style="fill:#fff"/></svg>`;

const GDRIVE_ICON_SVG = `<svg class="brand-svg-icon gdrive-btn-icon" width="18" height="18" viewBox="0 0 192 192" fill="none" aria-hidden="true"><mask id="drive__gdrive-a" width="168" height="154" x="12" y="18" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#b43333" d="M63.09 37c14.626-25.333 51.193-25.334 65.819 0l45.033 78c14.626 25.334-3.657 57.001-32.91 57.001H50.967c-29.253 0-47.536-31.667-32.91-57.001z"/></mask><g mask="url(#drive__gdrive-a)"><path fill="url(#drive__gdrive-b)" d="M206.905 172.02h-91.888l-19.015-32.934 45.944-79.578z"/><path fill="url(#drive__gdrive-c)" d="M-14.919 172.006 50.04 59.494v.002L31.032 92.422h38.02L115 172.004l-129.918.001z"/><path fill="url(#drive__gdrive-d)" d="M96.007-20.085 141.954 59.5l-19.011 32.928H31.048z"/></g><defs><linearGradient id="drive__gdrive-b" x1="193.6" x2="103.09" y1="165.6" y2="111.21" gradientUnits="userSpaceOnUse"><stop offset=".09" stop-color="#ffe921"/><stop offset="1" stop-color="#fec700"/></linearGradient><linearGradient id="drive__gdrive-c" x1="114.4" x2="15.53" y1="181.61" y2="121.8" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#a9a8ff"/><stop offset=".33" stop-color="#6d97ff"/><stop offset=".48" stop-color="#3186ff"/></linearGradient><linearGradient id="drive__gdrive-d" x1="128.88" x2="28.7" y1="37.88" y2="84.64" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#0ebc5f"/><stop offset=".85" stop-color="#78c9ff"/></linearGradient></defs></svg>`;

const TELEGRAM_ICON_SVG = `<svg class="brand-svg-icon telegram-btn-icon" width="17" height="17" viewBox="0 0 256 256" preserveAspectRatio="xMidYMid" aria-hidden="true"><defs><linearGradient id="telegram__a" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2AABEE"/><stop offset="100%" stop-color="#229ED9"/></linearGradient></defs><path fill="url(#telegram__a)" d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.038 128.038 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51 0-33.934-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0Z"/><path fill="#FFF" d="M57.94 126.648c37.32-16.256 62.2-26.974 74.64-32.152 35.56-14.786 42.94-17.354 47.76-17.441 1.06-.017 3.42.245 4.96 1.49 1.28 1.05 1.64 2.47 1.82 3.467.16.996.38 3.266.2 5.038-1.92 20.24-10.26 69.356-14.5 92.026-1.78 9.592-5.32 12.808-8.74 13.122-7.44.684-13.08-4.912-20.28-9.63-11.26-7.386-17.62-11.982-28.56-19.188-12.64-8.328-4.44-12.906 2.76-20.386 1.88-1.958 34.64-31.748 35.26-34.45.08-.338.16-1.598-.6-2.262-.74-.666-1.84-.438-2.64-.258-1.14.256-19.12 12.152-54 35.686-5.1 3.508-9.72 5.218-13.88 5.128-4.56-.098-13.36-2.584-19.9-4.708-8-2.606-14.38-3.984-13.82-8.41.28-2.304 3.46-4.662 9.52-7.072Z"/></svg>`;

function getBrandIconSvg(type, w = 18, h = 18) {
  const uid = `svg_${type}_${Math.random().toString(36).slice(2, 7)}`;
  if (type === "excel") {
    return `<svg class="brand-svg-icon excel-btn-icon" width="${w}" height="${h}" viewBox="0 0 486 500" style="width:${w}px;height:${h}px;min-width:${w}px;display:inline-block;flex-shrink:0;" aria-hidden="true"><defs><radialGradient id="${uid}_a" cx="-746.66" cy="781.44" r="13.89" fx="-746.66" fy="781.44" gradientTransform="matrix(-28.32596 -29.80763 -23.11916 21.97986 -2596.39 -38900.31)" gradientUnits="userSpaceOnUse"><stop offset=".06" stop-color="#379539"/><stop offset=".42" stop-color="#297c2d"/><stop offset=".7" stop-color="#15561c"/></radialGradient><radialGradient id="${uid}_b" cx="-773.19" cy="771.25" r="13.89" fx="-773.19" fy="771.25" gradientTransform="matrix(-11.97612 -11.58137 -8.95853 9.26806 -2155.12 -15858.88)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#073b10"/><stop offset=".99" stop-color="#084a13" stop-opacity="0"/></radialGradient><radialGradient id="${uid}_f" cx="-824.11" cy="810.99" r="13.89" fx="-824.11" fy="810.99" gradientTransform="matrix(-9.02 0 0 19.09 -7120.4 -15378.69)" gradientUnits="userSpaceOnUse"><stop offset=".29" stop-color="#4eb43b"/><stop offset="1" stop-color="#72cc61" stop-opacity="0"/></radialGradient><radialGradient id="${uid}_h" cx="-769.14" cy="808.9" r="13.89" fx="-769.14" fy="808.9" gradientTransform="matrix(-16.9077 -13.68182 13.64112 -16.86345 -23523.37 3309.71)" gradientUnits="userSpaceOnUse"><stop offset=".44" stop-color="#79e96d"/><stop offset="1" stop-color="#d0eb76"/></radialGradient><radialGradient id="${uid}_i" cx="-675.64" cy="793.28" r="13.89" fx="-675.64" fy="793.28" gradientTransform="matrix(15.99196 15.99755 45.54153 -45.54797 -25315.85 47178.18)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#20a85e"/><stop offset=".94" stop-color="#09442a"/></radialGradient><radialGradient id="${uid}_j" cx="-657.62" cy="853.99" r="13.89" fx="-657.62" fy="853.99" gradientTransform="matrix(0 11.2 12.9 0 -10902.85 7734.8)" gradientUnits="userSpaceOnUse"><stop offset=".58" stop-color="#33a662" stop-opacity="0"/><stop offset=".97" stop-color="#98f0b0"/></radialGradient><linearGradient id="${uid}_c" x1="69.43" x2="260.84" y1="210.33" y2="210.33" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#52d17c"/><stop offset=".33" stop-color="#4aa647"/></linearGradient><linearGradient id="${uid}_d" x1="194.4" x2="194.4" y1="335.33" y2="161.68" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#29852f"/><stop offset=".5" stop-color="#4aa647" stop-opacity="0"/></linearGradient><linearGradient id="${uid}_e" x1="80.49" x2="311.45" y1="297.22" y2="497.54" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#66d052"/><stop offset="1" stop-color="#85e972"/></linearGradient><linearGradient id="${uid}_g" x1="182.11" x2="69.43" y1="377" y2="377" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#c0e075" stop-opacity="0"/><stop offset="1" stop-color="#d1eb95"/></linearGradient></defs><path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style="fill:url(#${uid}_a)"/><path d="M69.43 159.72c0-34.52 27.98-62.5 62.49-62.5h354.09v361.11c0 23.01-18.65 41.67-41.66 41.67H152.74c-46.01 0-83.31-37.31-83.31-83.33V159.72Z" style="fill:url(#${uid}_b);fill-opacity:.7"/><path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style="fill:url(#${uid}_c)"/><path d="M69.43 229.17c0-34.52 27.98-62.5 62.49-62.5h187.46c-23.01 0-41.66 18.66-41.66 41.67v83.33c0 23.01-18.65 41.67-41.66 41.67h-83.31c-46.01 0-83.31 37.31-83.31 83.33v-187.5Z" style="fill:url(#${uid}_d);fill-opacity:.3"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#${uid}_e)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#${uid}_f)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0h166.63v166.67H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#${uid}_g)"/><rect width="208.29" height="166.67" x="277.71" rx="41.66" ry="41.66" style="fill:url(#${uid}_h)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#${uid}_i)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill-opacity:.3;fill:url(#${uid}_j)"/><path d="M169.48 410.71h-34.25l-21.5-40.47c-.77-1.42-1.36-2.54-1.77-3.37-.35-.88-.74-1.89-1.15-3.01h-.35c-.53 1.42-1.03 2.57-1.5 3.45-.47.89-1.03 1.98-1.68 3.28l-22.3 40.11h-32.3l38.76-63.58-36.1-63.4h33.8l19.11 36.13c.77 1.48 1.42 2.78 1.95 3.9.59 1.06 1.18 2.33 1.77 3.81h.35l1.95-4.07c.53-1 1.24-2.33 2.12-3.98l19.82-35.77h32.21l-36.63 62.43 37.7 64.55Z" style="fill:#fff"/></svg>`;
  }
  if (type === "word") {
    return `<svg class="brand-svg-icon word-btn-icon" width="${w}" height="${h}" viewBox="0 0 486 500" style="width:${w}px;height:${h}px;min-width:${w}px;display:inline-block;flex-shrink:0;" aria-hidden="true"><defs><radialGradient id="${uid}_a" cx="-689.34" cy="753.93" r="13.89" fx="-689.34" fy="753.93" gradientTransform="matrix(47.56 0 0 -20.15 33260.63 15691.18)" gradientUnits="userSpaceOnUse"><stop offset=".18" stop-color="#1657f4"/><stop offset=".57" stop-color="#0036c4"/></radialGradient><radialGradient id="${uid}_c" cx="-730.97" cy="806.4" r="13.89" fx="-730.97" fy="806.4" gradientTransform="matrix(-20.22495 21.28288 52.40647 49.82267 -56559.12 -24498.36)" gradientUnits="userSpaceOnUse"><stop offset=".14" stop-color="#d471ff"/><stop offset=".83" stop-color="#509df5" stop-opacity="0"/></radialGradient><radialGradient id="${uid}_d" cx="-682.21" cy="801.86" r="13.89" fx="-682.21" fy="801.86" gradientTransform="matrix(0 18.62 101.62 0 -81063.08 13022.32)" gradientUnits="userSpaceOnUse"><stop offset=".28" stop-color="#4f006f" stop-opacity="0"/><stop offset="1" stop-color="#4f006f"/></radialGradient><radialGradient id="${uid}_f" cx="-749.58" cy="798.74" r="13.89" fx="-749.58" fy="798.74" gradientTransform="matrix(-28.7167 6.70901 16.06567 68.78884 -33867.69 -49911.37)" gradientUnits="userSpaceOnUse"><stop offset=".06" stop-color="#e4a7fe"/><stop offset=".54" stop-color="#e4a7fe" stop-opacity="0"/></radialGradient><radialGradient id="${uid}_g" cx="-675.64" cy="797.48" r="13.89" fx="-675.64" fy="797.48" gradientTransform="matrix(15.99196 15.99755 15.99476 -15.99476 -1949 23805.98)" gradientUnits="userSpaceOnUse"><stop offset=".08" stop-color="#367af2"/><stop offset=".87" stop-color="#001a8f"/></radialGradient><radialGradient id="${uid}_h" cx="-657.62" cy="854.65" r="13.89" fx="-657.62" fy="854.65" gradientTransform="matrix(0 11.2 12.76 0 -10796.09 7734.8)" gradientUnits="userSpaceOnUse"><stop offset=".59" stop-color="#2763e5" stop-opacity="0"/><stop offset=".97" stop-color="#58aafe"/></radialGradient><linearGradient id="${uid}_b" x1="69.43" x2="388.45" y1="238.11" y2="238.11" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#66c0ff"/><stop offset=".26" stop-color="#0094f0"/></linearGradient><linearGradient id="${uid}_e" x1="69.48" x2="485.94" y1="380.04" y2="373.16" gradientTransform="matrix(1 0 0 -1 0 502)" gradientUnits="userSpaceOnUse"><stop offset="0" stop-color="#9deaff"/><stop offset=".2" stop-color="#3bd5ff"/></linearGradient></defs><path d="m69.43 376.25 194.4-237.36L486 293.13v158.26c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31-37.31-83.31-83.33v-40.42Z" style="fill:url(#${uid}_a)"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#${uid}_b)"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#${uid}_c);fill-opacity:.6"/><path d="M69.43 208.87c0-34.52 27.98-62.5 62.49-62.5h283.11L486 111.11v173.61c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33v-207.8Z" style="fill:url(#${uid}_d);fill-opacity:.1"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0H437.4C464.24 0 486 21.76 486 48.61v69.44c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#${uid}_e)"/><path d="M69.43 83.33C69.43 37.31 106.73 0 152.74 0H437.4C464.24 0 486 21.76 486 48.61v69.44c0 26.85-21.76 48.61-48.6 48.61H152.74c-46.01 0-83.31 37.31-83.31 83.33V83.33Z" style="fill:url(#${uid}_f);fill-opacity:.8"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#${uid}_g)"/><rect width="222.17" height="222.22" y="236.11" rx="45.13" ry="45.13" style="fill:url(#${uid}_h);fill-opacity:.65"/><path d="M187.26 283.73 159.92 410.7l-32.69.02-16.14-76.19-16.9 76.19h-33L34.91 283.75h26.95l16.21 83.79 16.11-83.79h33.04l16.87 83.79 15.82-83.79 27.34-.02Z" style="fill:#fff"/></svg>`;
  }
  if (type === "gdrive") {
    return `<svg class="brand-svg-icon gdrive-btn-icon" width="${w}" height="${h}" viewBox="0 0 192 192" fill="none" style="width:${w}px;height:${h}px;min-width:${w}px;display:inline-block;flex-shrink:0;" aria-hidden="true"><mask id="${uid}_m" width="168" height="154" x="12" y="18" maskUnits="userSpaceOnUse" style="mask-type:alpha"><path fill="#b43333" d="M63.09 37c14.626-25.333 51.193-25.334 65.819 0l45.033 78c14.626 25.334-3.657 57.001-32.91 57.001H50.967c-29.253 0-47.536-31.667-32.91-57.001z"/></mask><g mask="url(#${uid}_m)"><path fill="url(#${uid}_b)" d="M206.905 172.02h-91.888l-19.015-32.934 45.944-79.578z"/><path fill="url(#${uid}_c)" d="M-14.919 172.006 50.04 59.494v.002L31.032 92.422h38.02L115 172.004l-129.918.001z"/><path fill="url(#${uid}_d)" d="M96.007-20.085 141.954 59.5l-19.011 32.928H31.048z"/></g><defs><linearGradient id="${uid}_b" x1="193.6" x2="103.09" y1="165.6" y2="111.21" gradientUnits="userSpaceOnUse"><stop offset=".09" stop-color="#ffe921"/><stop offset="1" stop-color="#fec700"/></linearGradient><linearGradient id="${uid}_c" x1="114.4" x2="15.53" y1="181.61" y2="121.8" gradientUnits="userSpaceOnUse"><stop offset=".15" stop-color="#a9a8ff"/><stop offset=".33" stop-color="#6d97ff"/><stop offset=".48" stop-color="#3186ff"/></linearGradient><linearGradient id="${uid}_d" x1="128.88" x2="28.7" y1="37.88" y2="84.64" gradientUnits="userSpaceOnUse"><stop offset=".55" stop-color="#0ebc5f"/><stop offset=".85" stop-color="#78c9ff"/></linearGradient></defs></svg>`;
  }
  return `<svg class="brand-svg-icon telegram-btn-icon" width="${w}" height="${h}" viewBox="0 0 256 256" preserveAspectRatio="xMidYMid" style="width:${w}px;height:${h}px;min-width:${w}px;display:inline-block;flex-shrink:0;" aria-hidden="true"><defs><linearGradient id="${uid}_a" x1="50%" x2="50%" y1="0%" y2="100%"><stop offset="0%" stop-color="#2AABEE"/><stop offset="100%" stop-color="#229ED9"/></linearGradient></defs><path fill="url(#${uid}_a)" d="M128 0C94.06 0 61.48 13.494 37.5 37.49A128.038 128.038 0 0 0 0 128c0 33.934 13.5 66.514 37.5 90.51C61.48 242.506 94.06 256 128 256s66.52-13.494 90.5-37.49c24-23.996 37.5-56.576 37.5-90.51 0-33.934-13.5-66.514-37.5-90.51C194.52 13.494 161.94 0 128 0Z"/><path fill="#FFF" d="M57.94 126.648c37.32-16.256 62.2-26.974 74.64-32.152 35.56-14.786 42.94-17.354 47.76-17.441 1.06-.017 3.42.245 4.96 1.49 1.28 1.05 1.64 2.47 1.82 3.467.16.996.38 3.266.2 5.038-1.92 20.24-10.26 69.356-14.5 92.026-1.78 9.592-5.32 12.808-8.74 13.122-7.44.684-13.08-4.912-20.28-9.63-11.26-7.386-17.62-11.982-28.56-19.188-12.64-8.328-4.44-12.906 2.76-20.386 1.88-1.958 34.64-31.748 35.26-34.45.08-.338.16-1.598-.6-2.262-.74-.666-1.84-.438-2.64-.258-1.14.256-19.12 12.152-54 35.686-5.1 3.508-9.72 5.218-13.88 5.128-4.56-.098-13.36-2.584-19.9-4.708-8-2.606-14.38-3.984-13.82-8.41.28-2.304 3.46-4.662 9.52-7.072Z"/></svg>`;
}


function t(ruText, ozText) {
  return currentLang === "oz" ? ozText : ruText;
}

const STORAGE_KEY = "mytutors_uz_state_v3";
const SESSION_USER_KEY = "mytutors_uz_session_user_v1";
const SESSION_TOKEN_KEY = "mytutors_uz_session_token_v1";
const CHAT_KEY_STORAGE = "mytutors_uz_chat_key_v1";
const APPS_SCRIPT_URL = "https://script.google.com/macros/s/AKfycbyTLIm6lvnKEE2Ol1JlylHM3QCuhJu_-7Cz0eB_8xBhsFdOhBUQmQ8FrZR4b2hPUq4y/exec";
let sessionToken = localStorage.getItem(SESSION_TOKEN_KEY) || "";
let chatEncryptionSecret = localStorage.getItem(CHAT_KEY_STORAGE) || "";

// Учетные записи хранятся исключительно на сервере (users.json в Google Drive)
const DEFAULT_USERS = [];

const TG_TAGS = [
  "#Ma’rifatUlaşib", "#YaşilMakon", "#HealthWeek", "#BeşTaşabbus",
  "#Munozara", "#YoşlarKuni", "#TalabalarHayoti", "#Ekologiya", "#Sport"
];

const SOCIAL_CATEGORIES = [
  { value: "Сироты", ru: "Сироты", oz: "Yetimlar" },
  { value: "Инвалидность", ru: "Инвалидность", oz: "Nogironligi bor" },
  { value: "Железная тетрадь", ru: "Железная тетрадь", oz: "Temir daftar" },
  { value: "Женская тетрадь", ru: "Женская тетрадь", oz: "Ayollar daftari" },
  { value: "Малообеспеченные", ru: "Малообеспеченные", oz: "Kam ta’minlangan" }
];


const STUDY_FORMS = [
  { value: "full_grant", ru: "Полный грант", oz: "Töliq grant" },
  { value: "half_grant", ru: "50% грант", oz: "50% grant" },
  { value: "privileged_grant", ru: "Льготный грант", oz: "Imtiyozli grant" },
  { value: "contract", ru: "Контрактная основа", oz: "Tölov-kontrakt" }
];


const UZ_REGIONS = [
  "Qoraqalpoğiston Respublikasi",
  "Andijon viloyati",
  "Buxoro viloyati",
  "Farğona viloyati",
  "Jizzax viloyati",
  "Namangan viloyati",
  "Navoiy viloyati",
  "Qaşqadaryo viloyati",
  "Samarqand viloyati",
  "Samarqand şahri",
  "Sirdaryo viloyati",
  "Surxondaryo viloyati",
  "Toşkent viloyati",
  "Toşkent şahri",
  "Xorazm viloyati"
];

let regionSearchQuery = "";
let _cachedCountries = null;

// Загружаем точный международный справочник стран (ISO-3166) без опечаток
function getWorldCountriesList() {
  if (_cachedCountries) return _cachedCountries;
  const list = [
    ["Afğoniston", "афганистан afghanistan"],
    ["AQŞ", "сша америка usa united states"],
    ["Armaniston", "армения armenia"],
    ["Avstraliya", "австралия australia"],
    ["Avstriya", "австрия austria"],
    ["Bahrayn", "бахрейн bahrain"],
    ["Bangladeş", "бангладеш bangladesh"],
    ["Belarus", "беларусь белоруссия belarus"],
    ["Belgiya", "бельгия belgium"],
    ["Birlaşgan Arab Amirliklari (BAA)", "оаэ эмираты uae dubai"],
    ["Bolgariya", "болгария bulgaria"],
    ["Braziliya", "бразилия brazil"],
    ["Buyuk Britaniya", "великобритания англия uk britain"],
    ["Çexiya", "чехия czech"],
    ["Daniya", "дания denmark"],
    ["Eron", "иран iran"],
    ["Estoniya", "эстония estonia"],
    ["Filippin", "филиппины philippines"],
    ["Finlandiya", "финляндия finland"],
    ["Fransiya", "франция france"],
    ["Germaniya", "германия germany"],
    ["Gretsiya", "греция greece"],
    ["Gruziya", "грузия georgia"],
    ["Hindiston", "индия india"],
    ["Indoneziya", "индонезия indonesia"],
    ["Iordaniya", "иордания jordan"],
    ["Iroq", "ирак iraq"],
    ["Irlandiya", "ирландия ireland"],
    ["Ispaniya", "испания spain"],
    ["Isroil", "израиль israel"],
    ["Italiya", "италия italy"],
    ["Janubiy Koreya", "южная корея south korea"],
    ["Kanada", "канада canada"],
    ["Kipr", "кипр cyprus"],
    ["Kuba", "куба cuba"],
    ["Kuvayt", "кувейт kuwait"],
    ["Latviya", "латвия latvia"],
    ["Litva", "литва lithuania"],
    ["Livan", "ливан lebanon"],
    ["Malayziya", "малайзия malaysia"],
    ["Marokaş", "марокко morocco"],
    ["Meksika", "мексика mexico"],
    ["Misr", "египет egypt"],
    ["Moldova", "молдова moldova"],
    ["Möğuliston", "монголия mongolia"],
    ["Nepal", "непал nepal"],
    ["Niderlandiya", "нидерланды голландия netherlands"],
    ["Norvegiya", "норвегия norway"],
    ["Ozarbayjon", "азербайджан azerbaijan"],
    ["Pokiston", "пакистан pakistan"],
    ["Polşa", "польша poland"],
    ["Portugaliya", "португалия portugal"],
    ["Qatar", "катар qatar"],
    ["Qirğiziston", "кыргызстан киргизия kyrgyzstan"],
    ["Qozoğiston", "казахстан kazakhstan"],
    ["Rossiya", "россия russia"],
    ["Ruminiya", "румыния romania"],
    ["Saudiya Arabistoni", "саудовская аравия saudi arabia"],
    ["Serbiya", "сербия serbia"],
    ["Singapur", "сингапур singapore"],
    ["Slovakiya", "словакия slovakia"],
    ["Sloveniya", "словения slovenia"],
    ["Suriya", "сирия syria"],
    ["Şimoliy Koreya", "северная корея north korea"],
    ["Şvetsariya", "швейцария switzerland"],
    ["Şvetsiya", "швеция sweden"],
    ["Tailand", "таиланд thailand"],
    ["Tojikiston", "таджикистан tajikistan"],
    ["Tunis", "тунис tunisia"],
    ["Turkiya", "турция turkey"],
    ["Turkmaniston", "туркменистан туркмения turkmenistan"],
    ["Ukraina", "украина ukraine"],
    ["Ummon", "оман oman"],
    ["Vengriya", "венгрия hungary"],
    ["Vyetnam", "вьетнам vietnam"],
    ["Xitoy", "китай china"],
    ["Xorvatiya", "хорватия croatia"],
    ["Yaman", "йемен yemen"],
    ["Yangi Zelandiya", "новая зеландия new zealand"],
    ["Yaponiya", "япония japan"]
  ];
  _cachedCountries = list.map(([uz, kw]) => ({
    value: uz,
    label: uz,
    search: `${uz} ${kw}`.toLowerCase()
  }));
  return _cachedCountries;
}

function renderStudentRegionSelect() {
  const wrap = document.getElementById("stRegionSelectWrap");
  if (!wrap) return;
  const currentLabel = modalStudentState.region || t("Выберите регион или страну...", "Hudud yoki davlatni tanlang...");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('stRegionSelectWrap'); setTimeout(() => { const i = document.getElementById('regionSearchInput'); if(i) i.focus(); }, 30);">
      <span>${currentLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="padding: 8px;" onclick="event.stopPropagation()">
      <input type="text" id="regionSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск области или страны (напр. Xitoy, Hindiston)...", "Viloyat yoki davlat qidiriş (masalan: Xitoy, Hindiston)...")}" value="${regionSearchQuery}" oninput="renderRegionOptionsList()" />
      <div id="regionOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  renderRegionOptionsList();
}

function renderRegionOptionsList() {
  const listEl = document.getElementById("regionOptionsList");
  const inp = document.getElementById("regionSearchInput");
  if (!listEl) return;

  regionSearchQuery = inp ? inp.value : "";
  const q = regionSearchQuery.trim().toLowerCase();
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  const uzMatches = q
    ? UZ_REGIONS.filter(r => r.toLowerCase().includes(q))
    : UZ_REGIONS;

  const countries = getWorldCountriesList();
  const countryMatches = q
    ? countries.filter(c => c.search.includes(q))
    : countries;

  let html = "";
  if (uzMatches.length) {
    html += `<div class="cs-divider-label">${t("Узбекистан", "Özbekiston")}</div>`;
    html += uzMatches.map(r => `
      <div class="cs-option ${modalStudentState.region === r ? 'selected' : ''}" onclick="selectStudentRegion('${r.replace(/'/g, "\\'")}')">
        <span>${r}</span>
        ${modalStudentState.region === r ? checkSvg : ''}
      </div>
    `).join("");
  }

  if (countryMatches.length) {
    html += `<div class="cs-divider-label">${t("Зарубежные страны", "Xorijiy davlatlar")}</div>`;
    html += countryMatches.slice(0, q ? 20 : 15).map(c => `
      <div class="cs-option ${modalStudentState.region === c.value ? 'selected' : ''}" onclick="selectStudentRegion('${c.value.replace(/'/g, "\\'")}')">
        <span>${c.label}</span>
        ${modalStudentState.region === c.value ? checkSvg : ''}
      </div>
    `).join("");
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function selectStudentRegion(val) {
  modalStudentState.region = val;
  regionSearchQuery = "";
  const wrap = document.getElementById("stRegionSelectWrap");
  if (wrap) wrap.classList.remove("open");
  renderStudentRegionSelect();
}

const VOLUNTEER_DIRECTIONS = [
  { value: "Не состоит", ru: "Не состоит", oz: "A’zo emas" },
  { value: "Эко-волонтеры", ru: "Эко-волонтеры", oz: "Eko-volontyorlar" },
  { value: "Волонтеры Приемной кампании", ru: "Волонтеры Приемной кампании", oz: "Qabul komissiyasi volontyorlari" },
  { value: "Медиа-волонтеры", ru: "Медиа-волонтеры", oz: "Media-volontyorlar" },
  { value: "Культурно-массовый сектор", ru: "Культурно-массовый сектор", oz: "Madaniy-ommaviy sektor" }
];



const VOLUNTEER_LANGUAGES = [
  { value: "Узбекский", ru: "Узбекский", oz: "Özbek tili" },
  { value: "Русский", ru: "Русский", oz: "Rus tili" },
  { value: "Английский", ru: "Английский", oz: "Ingliz tili" },
  { value: "Немецкий", ru: "Немецкий", oz: "Nemis tili" },
  { value: "Французский", ru: "Французский", oz: "Fransuz tili" },
  { value: "Итальянский", ru: "Итальянский", oz: "Italyan tili" },
  { value: "Испанский", ru: "Испанский", oz: "Ispan tili" },
  { value: "Японский", ru: "Японский", oz: "Yapon tili" },
  { value: "Китайский", ru: "Китайский", oz: "Xitoy tili" },
  { value: "Корейский", ru: "Корейский", oz: "Koreys tili" },
  { value: "Казахский", ru: "Казахский", oz: "Qozoq tili" },
  { value: "Каракалпакский", ru: "Каракалпакский", oz: "Qoraqalpoq tili" },
  { value: "Кыргызский", ru: "Кыргызский", oz: "Qirğiz tili" },
  { value: "Таджикский", ru: "Таджикский", oz: "Tojik tili" },
  { value: "Туркменский", ru: "Туркменский", oz: "Turkman tili" },
  { value: "Украинский", ru: "Украинский", oz: "Ukrain tili" },
  { value: "Арабский", ru: "Арабский", oz: "Arab tili" },
  { value: "Фарси", ru: "Фарси", oz: "Fors tili" },
  { value: "Индонезийский", ru: "Индонезийский", oz: "Indonez tili" },
  { value: "Малайский", ru: "Малайский", oz: "Malay tili" }
];

function getStudentLanguages(s) {
  if (!s) return [];
  const raw = Array.isArray(s.languages) ? s.languages : (s.languages ? [s.languages] : []);
  return [...new Set(raw.map(v => String(v || "").trim()).filter(Boolean))];
}

function getAllVolunteerLanguages() {
  const baseVals = new Set(VOLUNTEER_LANGUAGES.map(l => l.value));
  const list = VOLUNTEER_LANGUAGES.map(l => ({ value: l.value, label: currentLang === "oz" ? l.oz : l.ru }));
  const customSet = new Set(appState.customLanguages || []);
  (appState.students || []).forEach(s => {
    getStudentLanguages(s).forEach(lang => {
      if (!baseVals.has(lang)) customSet.add(lang);
    });
  });
  customSet.forEach(c => {
    if (c && !baseVals.has(c)) list.push({ value: c, label: c });
  });
  return list;
}

function getStudentVolunteers(s) {
  if (!s) return [];
  const raw = Array.isArray(s.volunteer)
    ? s.volunteer
    : (Array.isArray(s.volunteers) ? s.volunteers : (s.volunteer ? [s.volunteer] : []));
  return [...new Set(raw.map(v => String(v || "").trim()).filter(v => v && v !== "Не состоит"))];
}

const MONITORING_CATEGORIES = [
  { value: "Курение", ru: "Курение", oz: "Çekiş" },
  { value: "Хиджаб", ru: "Хиджаб", oz: "Römolli" },
  { value: "Борода", ru: "Борода", oz: "Soqol" },
  { value: "Прогулы", ru: "Прогулы", oz: "Dars qoldiriş" },
  { value: "Долг по контракту", ru: "Долг по контракту", oz: "Kontrakt qarzi" },
  { value: "В отношениях с...", ru: "В отношениях с...", oz: "Munosabatda...", adminOnly: true },
  { value: "Другое...", ru: "Другое...", oz: "Boşqa..." }
];

const DORM_CHECK_CATEGORIES = [
  { value: "Санитарно-гигиеническая ситуация", ru: "Санитарно-гигиеническая ситуация", oz: "Sanitariya-gigiyena holati" },
  { value: "Коммунальные проблемы", ru: "Коммунальные проблемы", oz: "Kommunal muammolar" },
  { value: "Проблема с конкретными жильцами", ru: "Проблема с конкретным(и) жильцами", oz: "Ayrim xonadoşlar bilan muammo" },
  { value: "Неуплата за жильё", ru: "Неуплата за жильё", oz: "Turar joy tölovi qarzi" },
  { value: "Запрос о переселении", ru: "Запрос о переселении", oz: "Köçiriş sörovi" },
  { value: "Профилактическая беседа", ru: "Профилактическая беседа", oz: "Profilaktik suhbat" },
  { value: "Конфликт с...", ru: "Конфликт с...", oz: "... bilan nizo", adminOnly: true },
  { value: "Свободный текст", ru: "Свободный текст", oz: "Erkin matn" }
];

const PSYCH_SESSION_TYPES = [
  { value: "Адаптация и стресс", ru: "Адаптация и учебный стресс", oz: "Moslaşuv va öqiş stressi" },
  { value: "Тревожность и выгорание", ru: "Тревожность и эмоциональное выгорание", oz: "Xavotir va emotsional çarqoq" },
  { value: "Межличностные конфликты", ru: "Межличностные отношения и конфликты", oz: "Şaxslararo munosabatlar va nizolar" },
  { value: "Семейные трудности", ru: "Семейные и личные трудности", oz: "Oilaviy va şaxsiy muammolar" },
  { value: "Самооценка и мотивация", ru: "Самооценка и учебная мотивация", oz: "Öziga işonç va öqiş motivatsiyasi" },
  { value: "Психодиагностика", ru: "Психодиагностика / тестирование", oz: "Psixodiagnostika / testlaş" },
  { value: "Кризисная поддержка", ru: "Кризисная / экстренная поддержка", oz: "Inqirozli / şoşilinç yordam" },
  { value: "Индивидуальная консультация", ru: "Индивидуальная консультация", oz: "Individual maslahat" }
];

const PREVENTIVE_SESSION_TYPES = [
  { value: "Профилактика правонарушений", ru: "Профилактика правонарушений", oz: "Huquqbuzarliklar profilaktikasi" },
  { value: "Внутренний распорядок и дресс-код", ru: "Внутренний распорядок и дресс-код", oz: "Içki tartib-qoida va kiyiniş madaniyati" },
  { value: "Вредные привычки", ru: "Профилактика вредных привычек", oz: "Zararli odatlar profilaktikasi" },
  { value: "Кибербезопасность", ru: "Кибербезопасность и цифровая гигиена", oz: "Kiberxavfsizlik va raqamli gigiyena" },
  { value: "Предупреждение конфликтов", ru: "Предупреждение конфликтов и буллинга", oz: "Nizolar va bullingning oldini oliş" },
  { value: "Посещаемость и дисциплина", ru: "Посещаемость и учебная дисциплина", oz: "Davomat va öquv intizomi" },
  { value: "Безопасность проживания", ru: "Безопасность проживания (общежитие/аренда)", oz: "Yaşaş joyi xavfsizligi (yotoqxona/ijara)" },
  { value: "Индивидуальная беседа", ru: "Индивидуальная профилактическая беседа", oz: "Individual profilaktik suhbat" }
];

const RELATIVE_TYPES = [
  { value: "Мать", ru: "Мать", oz: "Onasi" },
  { value: "Отец", ru: "Отец", oz: "Otasi" },
  { value: "Дедушка", ru: "Дедушка", oz: "Bobosi" },
  { value: "Бабушка", ru: "Бабушка", oz: "Buvisi" },
  { value: "Тётя", ru: "Тётя", oz: "Xolasi / Ammasi" },
  { value: "Дядя", ru: "Дядя", oz: "Toğasi / Amakisi" },
  { value: "Брат", ru: "Брат", oz: "Akasi / Ukasi" },
  { value: "Сестра", ru: "Сестра", oz: "Opasi / Singlisi" },
  { value: "Отчим", ru: "Отчим", oz: "Ögay otasi" },
  { value: "Мачеха", ru: "Мачеха", oz: "Ögay onasi" },
  { value: "Другое...", ru: "Другое...", oz: "Boşqa..." }
];

function getLabelFromDict(dictArr, val) {
  const found = dictArr.find(x => x.value === val);
  if (!found) return val;
  return currentLang === "oz" ? found.oz : found.ru;
}

const ROLE_COLOR_PALETTE = [
  { hex: "#2563eb", name: "Royal Blue" },
  { hex: "#ff6b3d", name: "Vibrant Orange" },
  { hex: "#7c3aed", name: "Electric Violet" },
  { hex: "#059669", name: "Emerald" },
  { hex: "#d97706", name: "Amber" },
  { hex: "#db2777", name: "Rose Pink" },
  { hex: "#0891b2", name: "Cyan" },
  { hex: "#4f46e5", name: "Indigo" },
  { hex: "#dc2626", name: "Crimson" },
  { hex: "#65a30d", name: "Lime" },
  { hex: "#0284c7", name: "Sky Blue" },
  { hex: "#475569", name: "Slate" }
];

const USER_ROLES = [
  { value: "tutor", ru: "Тютор", oz: "Tyutor", color: "#2563eb" },
  { value: "management", ru: "Руководство / Отдел", oz: "Rahbariyat / Bölim", color: "#7c3aed" },
  { value: "psychologist", ru: "Психолог", oz: "Psixolog", color: "#059669" },
  { value: "inspector", ru: "Инспектор", oz: "Inspektor", color: "#d97706" },
  { value: "womens_council", ru: "Женский совет", oz: "Xotin-qizlar kengaşi", color: "#db2777" },
  { value: "admin", ru: "Главный администратор", oz: "Boş administrator", color: "#ff6b3d" }
];

function getAllRoles() {
  const customList = Array.isArray(appState && appState.customRoles) ? appState.customRoles : [];
  const customMap = new Map();
  customList.forEach(r => {
    if (r && r.value) customMap.set(r.value, r);
  });

  const result = USER_ROLES.map(sys => {
    const ov = customMap.get(sys.value);
    return {
      value: sys.value,
      label: (ov && ov.name) ? ov.name : (currentLang === "oz" ? sys.oz : sys.ru),
      color: (ov && ov.color) ? ov.color : sys.color,
      isSystem: true
    };
  });

  const sysVals = new Set(USER_ROLES.map(r => r.value));
  customList.forEach(r => {
    if (r && r.value && !sysVals.has(r.value)) {
      result.push({
        value: r.value,
        label: r.name || r.value,
        color: r.color || "#2563eb",
        isSystem: false
      });
    }
  });
  return result;
}

function getRoleMeta(roleVal) {
  const all = getAllRoles();
  return all.find(r => r.value === roleVal) || { value: roleVal, label: roleVal || "—", color: "#475569", isSystem: false };
}

function hexToRgba(hex, alpha = 0.12) {
  const clean = String(hex || "#2563eb").replace("#", "");
  if (clean.length !== 6) return `rgba(37, 99, 235, ${alpha})`;
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${alpha})`;
}

function localizeRoleTitle(role, fallbackTitle) {
  const all = getAllRoles();
  const found = all.find(r => r.value === role);
  if (found) return found.label;
  return fallbackTitle || (role === "tutor" ? t("Тютор", "Tyutor") : "");
}

function isFullAdmin(user = currentUser) {
  return !!(user && user.role === "admin");
}

function hasAdminPrivileges(user = currentUser) {
  return !!(user && (user.role === "admin" || user.partialAdmin === true));
}

function isTutorOnly(user = currentUser) {
  return !!(user && user.role === "tutor" && !user.partialAdmin);
}


function isLeadershipRole(user = currentUser) {
  return !!(user && (user.role === "admin" || user.role === "management"));
}

function canEditStudent(st = null, user = currentUser) {
  if (!user) return false;
  if (isLeadershipRole(user)) return true;
  if (user.role === "tutor") {
    if (!st) return true;
    const effIds = getEffectiveTutorIdsForUser(user.id);
    return effIds.includes(st.tutorId);
  }
  return false;
}

function canEditTgPost(post, user = currentUser) {
  if (!user || !post) return false;
  if (isLeadershipRole(user)) return true;
  if (post.authorId === user.id) return true;
  return Array.isArray(post.collaborators) && post.collaborators.some(c => c && c.type === "user" && c.id === user.id);
}

function isUserInvolvedInSession(rec, uid) {
  if (!rec || !uid) return false;
  if (rec.tutorId === uid || rec.authorId === uid) return true;
  return Array.isArray(rec.entries) && rec.entries.some(e =>
    e && (e.authorId === uid || (Array.isArray(e.collaborators) && e.collaborators.some(c => c && c.type === "user" && c.id === uid)))
  );
}

function isUserInvolvedInLog(rec, uid) {
  if (!rec || !uid) return false;
  const effIds = getEffectiveTutorIdsForUser(uid);
  if (effIds.includes(rec.tutorId) || rec.authorId === uid) return true;
  if (Array.isArray(rec.collaborators) && rec.collaborators.some(c => c && c.type === "user" && c.id === uid)) return true;
  return Array.isArray(rec.entries) && rec.entries.some(e =>
    e && (e.authorId === uid || (Array.isArray(e.collaborators) && e.collaborators.some(c => c && c.type === "user" && c.id === uid)))
  );
}

function toggleLoginPasswordVisibility() {
  const inp = document.getElementById("loginPassword");
  const eyeOpen = document.getElementById("loginEyeOpen");
  const eyeClosed = document.getElementById("loginEyeClosed");
  if (!inp) return;
  const show = inp.type === "password";
  inp.type = show ? "text" : "password";
  if (eyeOpen) eyeOpen.classList.toggle("hidden", show);
  if (eyeClosed) eyeClosed.classList.toggle("hidden", !show);
}

function checkLoginCyrillic(val) {
  const warn = document.getElementById("loginCyrillicWarning");
  if (!warn) return;
  const uVal = (document.getElementById("loginUsername")?.value || "");
  const pVal = (document.getElementById("loginPassword")?.value || "");
  const hasCyr = /[А-Яа-яЁё]/.test(uVal) || /[А-Яа-яЁё]/.test(pVal) || /[А-Яа-яЁё]/.test(val || "");
  warn.classList.toggle("hidden", !hasCyr);
}

function canDeleteData(ownerId) {
  if (!currentUser) return false;
  if (hasAdminPrivileges(currentUser)) return true;
  if (isTutorOnly()) {
    return ownerId === currentUser.id;
  }
  return false;
}



// ==================== ПАГИНАЦИЯ (СТРАНИЦЫ ДЛЯ ТАБЛИЦ И ЛЕНТ) ====================
const PAGE_LIMITS = {
  students: 30,
  telegram: 10,
  monitoring: 10,
  users: 20
};

const paginationState = {
  students: 1,
  telegram: 1,
  monitoring: 1,
  users: 1
};

function paginateList(list, key) {
  const limit = PAGE_LIMITS[key] || 20;
  const total = list.length;
  const totalPages = Math.max(1, Math.ceil(total / limit));
  let page = Number(paginationState[key]) || 1;
  if (page < 1) page = 1;
  if (page > totalPages) page = totalPages;
  paginationState[key] = page;
  const start = (page - 1) * limit;
  const items = list.slice(start, start + limit);
  return { items, page, totalPages, total, start, limit };
}

function renderPaginationBar(key, pageInfo, onPageFnName) {
  if (!pageInfo || pageInfo.totalPages <= 1) return "";
  const { page, totalPages, total, start, items } = pageInfo;
  const fromNum = start + 1;
  const toNum = start + items.length;

  const pages = [];
  for (let p = 1; p <= totalPages; p++) {
    if (p === 1 || p === totalPages || Math.abs(p - page) <= 1) {
      pages.push(p);
    } else if (pages[pages.length - 1] !== "...") {
      pages.push("...");
    }
  }

  return `
    <div class="pagination-bar">
      <div class="pagination-info">${t("Показано", "Körsatilmoqda")}: ${fromNum}–${toNum} ${t("из", "dan")} ${total}</div>
      <div class="pagination-btns">
        <button type="button" class="page-btn" ${page <= 1 ? "disabled" : ""} onclick="${onPageFnName}(${page - 1})" title="${t("Предыдущая страница", "Oldingi sahifa")}">←</button>
        ${pages.map(p => p === "..."
          ? `<span class="page-ellipsis">…</span>`
          : `<button type="button" class="page-btn ${p === page ? 'active' : ''}" onclick="${onPageFnName}(${p})">${p}</button>`
        ).join("")}
        <button type="button" class="page-btn" ${page >= totalPages ? "disabled" : ""} onclick="${onPageFnName}(${page + 1})" title="${t("Следующая страница", "Keyingi sahifa")}">→</button>
      </div>
    </div>
  `;
}

function goToStudentsPage(p) {
  paginationState.students = p;
  renderStudentsAllTable();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToTelegramPage(p) {
  paginationState.telegram = p;
  renderTelegramSection();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToMonitoringPage(p) {
  paginationState.monitoring = p;
  renderMonitoringCardsList();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function goToUsersPage(p) {
  paginationState.users = p;
  renderUsersAdminTableRows();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

// ==================== МОБИЛЬНОЕ ГАМБУРГЕР-МЕНЮ ====================
let mobileMenuOpen = false;

function toggleMobileMenu(forceState) {
  const drawer = document.getElementById("mobileDrawer");
  const backdrop = document.getElementById("mobileDrawerBackdrop");
  const iconOpen = document.getElementById("mobileMenuIconOpen");
  const iconClose = document.getElementById("mobileMenuIconClose");
  if (!drawer || !backdrop) return;

  mobileMenuOpen = typeof forceState === "boolean" ? forceState : !mobileMenuOpen;
  drawer.classList.toggle("open", mobileMenuOpen);
  backdrop.classList.toggle("hidden", !mobileMenuOpen);
  drawer.setAttribute("aria-hidden", mobileMenuOpen ? "false" : "true");
  if (iconOpen) iconOpen.classList.toggle("hidden", mobileMenuOpen);
  if (iconClose) iconClose.classList.toggle("hidden", !mobileMenuOpen);
}

function mobileNavAction(tabName) {
  toggleMobileMenu(false);
  switchTab(tabName);
}

function toggleMobileProfileSubmenu() {
  const block = document.getElementById("mobileProfileBlock");
  const sub = document.getElementById("mobileProfileSubmenu");
  if (!block || !sub) return;
  const isHidden = sub.classList.toggle("hidden");
  block.classList.toggle("open", !isHidden);
}

// ==================== КАСТОМНЫЙ ПЛАВНЫЙ ТУЛТИП (СЛЕДУЕТ ЗА КУРСОРОМ) ====================
(function initSmartTooltip() {
  let activeEl = null;
  let lastX = 0;
  let lastY = 0;

  function getTipEl() {
    return document.getElementById("smartTooltip");
  }

  function positionTip(x, y) {
    const tip = getTipEl();
    if (!tip || tip.classList.contains("hidden")) return;
    const pad = 12;
    const offset = 14;
    const rect = tip.getBoundingClientRect();
    const vw = window.innerWidth;
    const vh = window.innerHeight;

    let left = x + offset;
    let top = y + offset;

    if (left + rect.width + pad > vw) {
      left = x - rect.width - offset;
    }
    if (left < pad) left = pad;

    if (top + rect.height + pad > vh) {
      top = y - rect.height - offset;
    }
    if (top < pad) top = pad;

    tip.style.transform = `translate3d(${Math.round(left)}px, ${Math.round(top)}px, 0) scale(1)`;
  }

  function showTip(el, text, x, y) {
    const tip = getTipEl();
    if (!tip || !text) return;
    activeEl = el;
    tip.textContent = text;
    tip.classList.remove("hidden");
    positionTip(x, y);
    requestAnimationFrame(() => tip.classList.add("visible"));
  }

  function hideTip() {
    const tip = getTipEl();
    activeEl = null;
    if (!tip) return;
    tip.classList.remove("visible");
    tip.classList.add("hidden");
  }

  document.addEventListener("mouseover", (e) => {
    const target = e.target.closest("[title], [data-smart-title]");
    if (!target) {
      if (activeEl) hideTip();
      return;
    }
    const nativeTitle = target.getAttribute("title");
    if (nativeTitle) {
      target.setAttribute("data-smart-title", nativeTitle);
      target.removeAttribute("title");
    }
    const text = target.getAttribute("data-smart-title");
    if (!text) return;
    lastX = e.clientX;
    lastY = e.clientY;
    showTip(target, text, lastX, lastY);
  }, true);

  document.addEventListener("mousemove", (e) => {
    if (!activeEl) return;
    lastX = e.clientX;
    lastY = e.clientY;
    positionTip(lastX, lastY);
  }, true);

  document.addEventListener("mouseout", (e) => {
    if (!activeEl) return;
    const related = e.relatedTarget;
    if (!related || !activeEl.contains(related)) {
      hideTip();
    }
  }, true);

  window.addEventListener("scroll", hideTip, true);
  document.addEventListener("mousedown", hideTip, true);
  document.addEventListener("touchstart", hideTip, true);
})();

// ==================== ОНЛАЙН-СТАТУС И РОЛЕВЫЕ ПЛАШКИ ПОЛЬЗОВАТЕЛЕЙ ====================
let onlineUserIds = new Set();

function isUserOnline(userId) {
  if (!userId) return false;
  if (currentUser && userId === currentUser.id) return true;
  return onlineUserIds.has(userId);
}

function renderOnlineDotHtml(userId) {
  return isUserOnline(userId) ? '<span class="online-pulse-dot" title="Online"></span>' : '';
}

function renderUserBadgeHtml(userOrId, opts = {}) {
  const user = typeof userOrId === "string"
    ? (appState.users || []).find(u => u.id === userOrId)
    : userOrId;
  if (!user) {
    const fallback = opts.fallback || "—";
    return `<span class="st-meta">${fallback}</span>`;
  }
  const role = user.role || "tutor";
  const dot = renderOnlineDotHtml(user.id);
  const extraCls = [
    "user-role-pill",
    `role-${role}`,
    opts.clickable ? "clickable" : "",
    opts.active ? "active" : "",
    opts.extraClass || ""
  ].filter(Boolean).join(" ");
  const label = opts.prefix ? `${opts.prefix}${user.name}` : user.name;
  const roleMeta = getRoleMeta(role);
  const rc = roleMeta.color || "#2563eb";
  const styleAttr = ` style="--rc:${rc}; --rc-bg:${hexToRgba(rc, 0.1)}; --rc-bd:${hexToRgba(rc, 0.28)};"`;
  const resolvedTitle = opts.title || localizeRoleTitle(role, user.roleTitle);
  const titleAttr = resolvedTitle ? ` title="${String(resolvedTitle).replace(/"/g, '&quot;')}"` : "";
  if (opts.onclick) {
    return `<button type="button" class="${extraCls} role-custom-colored" onclick="${opts.onclick}"${styleAttr}${titleAttr}>${dot}<span>${label}</span></button>`;
  }
  return `<span class="${extraCls} role-custom-colored"${styleAttr}${titleAttr}>${dot}<span>${label}</span></span>`;
}

// ==================== СОСТОЯНИЕ И СИНХРОНИЗАЦИЯ БЕЗ ДУБЛИКАТОВ ====================
let appState = loadState();
let currentUser = null;
let currentLang = "ru";
let activeTab = "dashboard";
let activeStudentSubtab = "all";
let activeHousingFilter = "all";
let activeDormViewMode = "cards";
let activeRentViewMode = "cards";
let activeHousingTutorFilter = "all";
let activeEmploymentFilter = "all";
let activeEmploymentTutorFilter = "all";
let activeSocialFilter = "all";
let activeSocialTutorFilter = "all";
let socialFilterSearchQuery = "";
let activeVolunteerFilter = "all";
let activeVolunteerTutorFilter = "all";
let activeVolunteerLangFilter = "all";
let volFilterSearchQuery = "";
let volLangFilterSearchQuery = "";
let stLangSearchQuery = "";
let activeDiarySubtab = "monitoring";
let activeMonitoringFilter = "active";
let activeTgTagFilter = "all";
let selectedNewPostTags = ["#TalabalarHayoti"];
let distChartMode = "housing";
let distSelectedGroup = "all";
let blogActiveMode = "note";

let dashFilters = { tutor: "all", course: "all", group: "all", gender: "all" };
let studentListFilters = { search: "", leadersOnly: false, qalqonOnly: false, tutors: [], course: "all", group: "all", gender: "all", risk: "all" };
let stFilterTutorSearch = "";
const _initToday = new Date();
let calYear = _initToday.getFullYear();
let calMonth = _initToday.getMonth();
let selectedCalDate = `${_initToday.getFullYear()}-${String(_initToday.getMonth() + 1).padStart(2, "0")}-${String(_initToday.getDate()).padStart(2, "0")}`;

let activityChartInstance = null;
let distChartInstance = null;
let tempFamilyMembers = [];
let tempStudentAchievements = [];
let selectedStudentIds = new Set();

function deduplicateById(arr) {
  if (!Array.isArray(arr)) return [];
  const seen = new Set();
  const res = [];
  for (const item of arr) {
    if (!item || typeof item !== "object") continue;
    const key = item.id || JSON.stringify(item);
    if (!seen.has(key)) {
      seen.add(key);
      res.push(item);
    }
  }
  return res;
}

function mergeCustomRolesArrays(...arrays) {
  const map = new Map();
  arrays.forEach(arr => {
    if (!Array.isArray(arr)) return;
    arr.forEach(r => {
      if (r && r.value) {
        map.set(r.value, { value: String(r.value), name: String(r.name || "").trim(), color: String(r.color || "#2563eb") });
      }
    });
  });
  return [...map.values()];
}

function sanitizeAppState(rawObj) {
  const base = rawObj || {};
  return {
    users: deduplicateById(base.users || JSON.parse(JSON.stringify(DEFAULT_USERS))),
    students: deduplicateById(base.students || []),
    tgPosts: deduplicateById(base.tgPosts || []),
    monitoring: deduplicateById(base.monitoring || []),
    parentMeetings: deduplicateById(base.parentMeetings || []),
    dormLogs: deduplicateById(base.dormLogs || []),
    rentLogs: deduplicateById(base.rentLogs || []),
    psychLogs: deduplicateById(base.psychLogs || []),
    preventiveLogs: deduplicateById(base.preventiveLogs || []),
    sportLogs: deduplicateById(base.sportLogs || []),
    dormPedagogueLogs: deduplicateById(base.dormPedagogueLogs || []),
    womensCouncilLogs: deduplicateById(base.womensCouncilLogs || []),
    schedule: deduplicateById(base.schedule || []),
    calendarEvents: deduplicateById(base.calendarEvents || []),
    blogPosts: deduplicateById(base.blogPosts || []),
    todos: deduplicateById(base.todos || []),
    customTags: Array.isArray(base.customTags) ? [...new Set(base.customTags.filter(Boolean))] : [],
    recentTags: Array.isArray(base.recentTags) ? [...new Set(base.recentTags.filter(Boolean))] : [],
    customVolunteers: Array.isArray(base.customVolunteers) ? [...new Set(base.customVolunteers.filter(Boolean))] : [],
    customLanguages: Array.isArray(base.customLanguages) ? [...new Set(base.customLanguages.filter(Boolean))] : [],
    customSocialCategories: Array.isArray(base.customSocialCategories) ? [...new Set(base.customSocialCategories.filter(Boolean))] : [],
    chats: deduplicateById(base.chats || []),
    tasks: deduplicateById(base.tasks || []),
    notifications: deduplicateById(base.notifications || []),
    auditLog: deduplicateById(base.auditLog || []).slice(0, 300),
    taskTemplates: deduplicateById(base.taskTemplates || []),
    customRoles: Array.isArray(base.customRoles) ? base.customRoles.filter(r => r && r.value) : [],
    kpiHistory: Array.isArray(base.kpiHistory) ? deduplicateById(base.kpiHistory) : [],
    tutorSubstitutions: deduplicateById(base.tutorSubstitutions || []),
    trash: deduplicateById(base.trash || []).filter(tr => !tr.deletedAt || (Date.now() - tr.deletedAt) <= 30 * 86400000)
  };
}

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      return sanitizeAppState(JSON.parse(raw));
    }
  } catch (e) {}
  return sanitizeAppState(null);
}

// Изолированная отправка данных: каждый тютор сохраняет в папку user_<id> ТОЛЬКО свои записи,
// а админ — полный снимок (или свои записи + реестр пользователей), чтобы удаленные записи не воскресали!
function buildPayloadForCurrentUser() {
  if (!currentUser) return appState;
  if (isTutorOnly()) {
    return {
      students: appState.students.filter(s => s.tutorId === currentUser.id),
      tgPosts: appState.tgPosts.filter(p => p.authorId === currentUser.id),
      monitoring: appState.monitoring.filter(m => m.tutorId === currentUser.id),
      parentMeetings: appState.parentMeetings.filter(m => m.tutorId === currentUser.id),
      dormLogs: appState.dormLogs.filter(d => d.tutorId === currentUser.id),
      rentLogs: appState.rentLogs.filter(r => r.tutorId === currentUser.id),
    sportLogs: appState.sportLogs || [],
    dormPedagogueLogs: appState.dormPedagogueLogs || [],
    womensCouncilLogs: appState.womensCouncilLogs || [],
      psychLogs: appState.psychLogs.filter(x => x.tutorId === currentUser.id || x.authorId === currentUser.id),
      preventiveLogs: appState.preventiveLogs.filter(x => x.tutorId === currentUser.id || x.authorId === currentUser.id),
      sportLogs: (appState.sportLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
      dormPedagogueLogs: (appState.dormPedagogueLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
      womensCouncilLogs: (appState.womensCouncilLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
      schedule: appState.schedule.filter(sc => !sc.tutorId || sc.tutorId === currentUser.id),
      calendarEvents: appState.calendarEvents.filter(ev => ev.userId === currentUser.id),
      blogPosts: appState.blogPosts.filter(b => b.userId === currentUser.id),
      todos: appState.todos.filter(td => td.userId === currentUser.id),
    auditLog: (appState.auditLog || []).slice(0, 150),
    taskTemplates: appState.taskTemplates || [],
      customTags: appState.customTags || [],
      recentTags: appState.recentTags || [],
      customVolunteers: appState.customVolunteers || [],
    customLanguages: appState.customLanguages || [],
      customLanguages: appState.customLanguages || [],
      customSocialCategories: appState.customSocialCategories || [],
      customRoles: appState.customRoles || []
    };
  }
  // Для админа/руководства: сохраняем их личные записи (календарь, блог, todo, посты без привязки к тютору)
  return {
    users: appState.users,
    students: appState.students.filter(s => s.tutorId === currentUser.id),
    tgPosts: appState.tgPosts.filter(p => p.authorId === currentUser.id),
    monitoring: appState.monitoring.filter(m => m.tutorId === currentUser.id),
    parentMeetings: appState.parentMeetings.filter(m => m.tutorId === currentUser.id),
    dormLogs: appState.dormLogs.filter(d => d.tutorId === currentUser.id),
    rentLogs: appState.rentLogs.filter(r => r.tutorId === currentUser.id),
    schedule: appState.schedule,
    calendarEvents: appState.calendarEvents.filter(ev => ev.userId === currentUser.id),
    blogPosts: appState.blogPosts.filter(b => b.userId === currentUser.id),
    todos: appState.todos.filter(td => td.userId === currentUser.id),
    auditLog: (appState.auditLog || []).slice(0, 150),
    taskTemplates: appState.taskTemplates || [],
    customTags: appState.customTags || [],
    recentTags: appState.recentTags || [],
    customVolunteers: appState.customVolunteers || [],
    customLanguages: appState.customLanguages || [],
    customSocialCategories: appState.customSocialCategories || [],
      customRoles: appState.customRoles || [],
    kpiHistory: appState.kpiHistory || [],
    tutorSubstitutions: appState.tutorSubstitutions || [],
    trash: appState.trash || []
  };
}

function safeSaveLocalState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
  } catch (e) {
    // Если localStorage переполнен тяжелыми вложениями чата, сохраняем облегченную копию без dataUrl
    try {
      const lite = {
        ...appState,
        chats: (appState.chats || []).map(c => ({
          ...c,
          messages: (c.messages || []).slice(-40).map(m => ({
            ...m,
            images: [],
            files: []
          }))
        }))
      };
      localStorage.setItem(STORAGE_KEY, JSON.stringify(lite));
    } catch (_) {}
  }
}

function saveState(skipCloudSync = false) {
  appState = sanitizeAppState(appState);
  safeSaveLocalState();

  if (!skipCloudSync && currentUser && APPS_SCRIPT_URL.includes("/exec")) {
    const scopedData = buildPayloadForCurrentUser();
    fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "saveUserData",
        token: sessionToken,
        userId: currentUser.id,
        data: scopedData
      })
    }).catch(() => {});
  }
}

// Если админ отредактировал или удалил студента/пост конкретного тютора — синхронизируем и папку этого тютора
function syncSpecificTutorFolder(tutorId) {
  if (!tutorId || !APPS_SCRIPT_URL.includes("/exec")) return;
  if (currentUser && currentUser.id === tutorId) return; // Уже синхронизируется через saveState()

  const tutorPayload = {
    students: appState.students.filter(s => s.tutorId === tutorId),
    tgPosts: appState.tgPosts.filter(p => p.authorId === tutorId),
    monitoring: appState.monitoring.filter(m => m.tutorId === tutorId),
    parentMeetings: appState.parentMeetings.filter(m => m.tutorId === tutorId),
    dormLogs: appState.dormLogs.filter(d => d.tutorId === tutorId),
    rentLogs: appState.rentLogs.filter(r => r.tutorId === tutorId),
    psychLogs: appState.psychLogs.filter(x => x.tutorId === tutorId || x.authorId === tutorId),
    preventiveLogs: appState.preventiveLogs.filter(x => x.tutorId === tutorId || x.authorId === tutorId),
    sportLogs: (appState.sportLogs || []).filter(x => isUserInvolvedInLog(x, tutorId)),
    dormPedagogueLogs: (appState.dormPedagogueLogs || []).filter(x => isUserInvolvedInLog(x, tutorId)),
    womensCouncilLogs: (appState.womensCouncilLogs || []).filter(x => isUserInvolvedInLog(x, tutorId)),
    schedule: appState.schedule.filter(sc => !sc.tutorId || sc.tutorId === tutorId),
    calendarEvents: appState.calendarEvents.filter(ev => ev.userId === tutorId),
    blogPosts: appState.blogPosts.filter(b => b.userId === tutorId),
    todos: appState.todos.filter(td => td.userId === tutorId),
    auditLog: (appState.auditLog || []).slice(0, 150),
    taskTemplates: appState.taskTemplates || []
  };

  fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify({
      action: "saveUserData",
      token: sessionToken,
      userId: tutorId,
      data: tutorPayload
    })
  }).catch(() => {});
}

// ==================== УНИВЕРСАЛЬНОЕ ПОДТВЕРЖДЕНИЕ ПЕРЕД УДАЛЕНИЕМ ====================
let pendingDeleteCallback = null;

function askConfirmDelete(anchorBtn, onConfirm, customMessage) {
  const popover = document.getElementById("confirmPopover");
  const textEl = document.getElementById("confirmPopoverText");
  textEl.textContent = customMessage || t("Вы точно хотите удалить?", "Rostdan ham öçirmoqçimisiz?");
  document.getElementById("confirmYesBtn").textContent = t("Да", "Ha");
  document.getElementById("confirmNoBtn").textContent = t("Нет", "Yöq");
  pendingDeleteCallback = onConfirm;

  popover.classList.remove("hidden");
  const rect = anchorBtn.getBoundingClientRect();
  const popWidth = 220;
  let left = rect.left + rect.width / 2 - popWidth / 2;
  if (left < 12) left = 12;
  if (left + popWidth > window.innerWidth - 12) left = window.innerWidth - popWidth - 12;

  let top = rect.top - popover.offsetHeight - 8;
  if (top < 12) top = rect.bottom + 8;

  popover.style.left = `${left}px`;
  popover.style.top = `${top}px`;
}

document.getElementById("confirmYesBtn").addEventListener("click", () => {
  document.getElementById("confirmPopover").classList.add("hidden");
  if (typeof pendingDeleteCallback === "function") {
    pendingDeleteCallback();
    pendingDeleteCallback = null;
  }
});

document.getElementById("confirmNoBtn").addEventListener("click", () => {
  document.getElementById("confirmPopover").classList.add("hidden");
  pendingDeleteCallback = null;
});

document.addEventListener("click", (e) => {
  const popover = document.getElementById("confirmPopover");
  if (!popover.classList.contains("hidden") && !popover.contains(e.target) && !e.target.closest("[data-del-trigger]")) {
    popover.classList.add("hidden");
    pendingDeleteCallback = null;
  }
  if (!e.target.closest(".custom-select")) {
    document.querySelectorAll(".custom-select.open").forEach(el => el.classList.remove("open"));
  }
  if (!e.target.closest("#userDropdownWrap")) {
    closeUserDropdown();
  }
  if (!e.target.closest(".tg-all-tags-dropdown")) {
    document.querySelectorAll(".tg-all-tags-dropdown.open").forEach(el => el.classList.remove("open"));
  }
  if (!e.target.closest(".custom-tag-inline-wrap")) {
    const ac = document.getElementById("customTagAutocomplete");
    if (ac) ac.classList.add("hidden");
    const eac = document.getElementById("editTgCustomTagAutocomplete");
    if (eac) eac.classList.add("hidden");
    const sac = document.getElementById("customSocialAutocomplete");
    if (sac) sac.classList.add("hidden");
  }
  if (!e.target.closest("#chatAttachWrap")) {
    const am = document.getElementById("chatAttachMenu"); if (am) am.classList.add("hidden");
  }
  if (!e.target.closest("#chatEmojiWrap")) {
    const ep = document.getElementById("chatEmojiPopover"); if (ep) ep.classList.add("hidden");
  }
  if (!e.target.closest("#chatNotifWrap")) {
    const nd = document.getElementById("chatNotifDropdown"); if (nd) nd.classList.add("hidden");
  }
  if (!e.target.closest(".chat-dd-wrap")) {
    document.querySelectorAll(".chat-dd-menu").forEach(m => m.classList.add("hidden"));
  }
  if (!e.target.closest(".chat-react-wrap")) {
    document.querySelectorAll(".chat-reaction-picker").forEach(p => p.classList.add("hidden"));
    document.querySelectorAll(".chat-msg-row.picker-open").forEach(r => r.classList.remove("picker-open"));
  }
  if (!e.target.closest(".chat-react-filter-wrap")) {
    const rfm = document.getElementById("chatReactFilterMenu");
    if (rfm) rfm.classList.add("hidden");
  }
  if (!e.target.closest(".social-other-dropdown")) {
    document.querySelectorAll(".social-other-dropdown.open").forEach(el => el.classList.remove("open"));
  }
  if (!e.target.closest("#kpiUserPopover") && !e.target.closest(".kpi-user-pill-trigger")) {
    const pop = document.getElementById("kpiUserPopover");
    if (pop) pop.classList.add("hidden");
  }
});

// ==================== ВЫПАДАЮЩЕЕ МЕНЮ ПРОФИЛЯ В ШАПКЕ ====================
function toggleUserDropdown(e) {
  if (e) e.stopPropagation();
  const wrap = document.getElementById("userDropdownWrap");
  const menu = document.getElementById("userDropdownMenu");
  if (!wrap || !menu) return;
  const isOpen = !menu.classList.contains("hidden");
  if (isOpen) {
    closeUserDropdown();
  } else {
    menu.classList.remove("hidden");
    wrap.classList.add("open");
  }
}

function closeUserDropdown() {
  const wrap = document.getElementById("userDropdownWrap");
  const menu = document.getElementById("userDropdownMenu");
  if (menu) menu.classList.add("hidden");
  if (wrap) wrap.classList.remove("open");
}

// ==================== ЯЗЫК И ТЕМА ====================
function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("mytutors_lang_v1", lang);
  const slider = document.getElementById("langSlider");
  slider.style.transform = lang === "oz" ? "translateX(38px)" : "translateX(0)";
  const mSlider = document.getElementById("mobileLangSlider");
  if (mSlider) mSlider.style.transform = lang === "oz" ? "translateX(38px)" : "translateX(0)";
  document.querySelectorAll(".lang-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });

  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.dataset.i18n;
    if (I18N[lang] && I18N[lang][key]) {
      el.textContent = I18N[lang][key];
    }
  });

  document.querySelectorAll("[data-i18n-placeholder]").forEach(el => {
    const key = el.dataset.i18nPlaceholder;
    if (I18N[lang] && I18N[lang][key]) {
      el.setAttribute("placeholder", I18N[lang][key]);
    }
  });

  document.querySelectorAll("[data-i18n-title]").forEach(el => {
    const key = el.dataset.i18nTitle;
    if (I18N[lang] && I18N[lang][key]) {
      const txt = I18N[lang][key];
      if (el.hasAttribute("data-smart-title")) {
        el.setAttribute("data-smart-title", txt);
      } else {
        el.setAttribute("title", txt);
      }
    }
  });

  if (currentUser) {
    updateHeaderAndGreeting();
    renderAllViews();
    positionNavSlider();
  }
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const isDark = document.body.classList.contains("dark");
  document.getElementById("themeIconMoon").classList.toggle("hidden", isDark);
  document.getElementById("themeIconSun").classList.toggle("hidden", !isDark);
  const mMoon = document.getElementById("mobileThemeIconMoon");
  const mSun = document.getElementById("mobileThemeIconSun");
  if (mMoon) mMoon.classList.toggle("hidden", isDark);
  if (mSun) mSun.classList.toggle("hidden", !isDark);
  if (currentUser && activeTab === "dashboard") {
    renderCharts();
  }
}

function showToast(msg) {
  const toast = document.getElementById("toastMsg");
  toast.textContent = msg;
  toast.classList.remove("hidden");
  clearTimeout(window._toastTimer);
  window._toastTimer = setTimeout(() => toast.classList.add("hidden"), 3000);
}

// ==================== АВТОРИЗАЦИЯ И СИНХРОНИЗАЦИЯ ====================
function handleSessionExpired() {
  if (!currentUser) return;
  logout();
  showToast(t("Сессия истекла. Войдите снова.", "Sessiya muddati tugadi. Qayta kiring."));
}


let _isManualSyncing = false;
async function manualRefreshFromDrive() {
  if (_isManualSyncing || !currentUser) return;
  _isManualSyncing = true;
  const btns = [
    document.getElementById("syncDriveHeaderBtn"),
    document.getElementById("mobileSyncDriveBtn")
  ].filter(Boolean);
  btns.forEach(b => b.classList.add("syncing"));
  try {
    await loadFromGoogleDrive();
  } finally {
    btns.forEach(b => b.classList.remove("syncing"));
    _isManualSyncing = false;
  }
}

async function loadFromGoogleDrive() {
  if (!currentUser || !sessionToken || typeof APPS_SCRIPT_URL === "undefined" || !APPS_SCRIPT_URL.includes("/exec")) return;
  showToast(t("Загрузка базы из Google Drive...", "Google Drive dan ma’lumotlar yuklanmoqda..."));
  try {
    const url = `${APPS_SCRIPT_URL}?token=${encodeURIComponent(sessionToken)}&t=${Date.now()}`;
    const res = await fetch(url, { method: "GET", redirect: "follow" });
    const json = await res.json();
    if (json && json.status === "unauthorized") {
      handleSessionExpired();
      return;
    }

    if (json.status === "ok" && json.chatKey) {
      const nextKey = String(json.chatKey);
      if (nextKey !== chatEncryptionSecret) {
        chatEncryptionSecret = nextKey;
        localStorage.setItem(CHAT_KEY_STORAGE, chatEncryptionSecret);
        _cachedChatCryptoKey = null;
        if (typeof startChatHubPolling === "function") {
          startChatHubPolling();
        }
      }
    }
    if (json.status === "ok" && json.data) {
      const savedUsers = appState.users;
      const incoming = json.data;

      // Если заходит тютор — загружаем строго его актуальные данные, перезаписывая устаревший кэш
      if (isTutorOnly()) {
        appState = sanitizeAppState({
          users: savedUsers,
          students: (incoming.students || []).filter(s => s.tutorId === currentUser.id),
          tgPosts: (incoming.tgPosts || []).filter(p => p.authorId === currentUser.id),
          monitoring: (incoming.monitoring || []).filter(m => m.tutorId === currentUser.id),
          parentMeetings: (incoming.parentMeetings || []).filter(m => m.tutorId === currentUser.id),
          dormLogs: (incoming.dormLogs || []).filter(d => d.tutorId === currentUser.id),
          rentLogs: (incoming.rentLogs || []).filter(r => r.tutorId === currentUser.id),
          psychLogs: (incoming.psychLogs || []).filter(x => x.tutorId === currentUser.id || x.authorId === currentUser.id),
          preventiveLogs: (incoming.preventiveLogs || []).filter(x => x.tutorId === currentUser.id || x.authorId === currentUser.id),
          sportLogs: (incoming.sportLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
          dormPedagogueLogs: (incoming.dormPedagogueLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
          womensCouncilLogs: (incoming.womensCouncilLogs || []).filter(x => isUserInvolvedInLog(x, currentUser.id)),
          schedule: incoming.schedule || [],
          calendarEvents: (incoming.calendarEvents || []).filter(ev => ev.userId === currentUser.id),
          blogPosts: (incoming.blogPosts || []).filter(b => b.userId === currentUser.id),
          todos: (incoming.todos || []).filter(td => td.userId === currentUser.id),
          customTags: [...new Set([...(incoming.customTags || []), ...((json.sharedDicts && json.sharedDicts.customTags) || []), ...(appState.customTags || [])])],
          recentTags: incoming.recentTags || appState.recentTags || [],
          customVolunteers: [...new Set([...(incoming.customVolunteers || []), ...((json.sharedDicts && json.sharedDicts.customVolunteers) || []), ...(appState.customVolunteers || [])])],
          customLanguages: [...new Set([...(incoming.customLanguages || []), ...((json.sharedDicts && json.sharedDicts.customLanguages) || []), ...(appState.customLanguages || [])])],
          customSocialCategories: [...new Set([...(incoming.customSocialCategories || []), ...((json.sharedDicts && json.sharedDicts.customSocialCategories) || []), ...(appState.customSocialCategories || [])])],
          chats: appState.chats || [],
          tasks: appState.tasks || [],
          notifications: appState.notifications || [],
          auditLog: deduplicateById([...(incoming.auditLog || []), ...(appState.auditLog || [])]).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 300),
          taskTemplates: deduplicateById([...(incoming.taskTemplates || []), ...(appState.taskTemplates || [])]),
          customRoles: mergeCustomRolesArrays((json.sharedDicts && json.sharedDicts.customRoles) || [], incoming.customRoles || [], appState.customRoles || []),
          kpiHistory: deduplicateById([...(incoming.kpiHistory || []), ...(appState.kpiHistory || [])]).sort((a, b) => String(a.month || "").localeCompare(String(b.month || ""))),
          tutorSubstitutions: deduplicateById([...(incoming.tutorSubstitutions || []), ...(appState.tutorSubstitutions || [])]),
          trash: deduplicateById([...(incoming.trash || []), ...(appState.trash || [])])
        });
      } else {
        // Админ/руководство получает объединенный и дедуплицированный реестр по всем папкам
        appState = sanitizeAppState({
          users: (Array.isArray(incoming.users) && incoming.users.length) ? incoming.users : savedUsers,
          students: incoming.students || [],
          tgPosts: incoming.tgPosts || [],
          monitoring: incoming.monitoring || [],
          parentMeetings: incoming.parentMeetings || [],
          dormLogs: incoming.dormLogs || [],
          rentLogs: incoming.rentLogs || [],
          psychLogs: incoming.psychLogs || [],
          preventiveLogs: incoming.preventiveLogs || [],
          sportLogs: incoming.sportLogs || [],
          dormPedagogueLogs: incoming.dormPedagogueLogs || [],
          womensCouncilLogs: incoming.womensCouncilLogs || [],
          schedule: incoming.schedule || [],
          calendarEvents: (incoming.calendarEvents || []).filter(ev => ev.userId === currentUser.id),
          blogPosts: (incoming.blogPosts || []).filter(b => b.userId === currentUser.id),
          todos: (incoming.todos || []).filter(td => td.userId === currentUser.id),
          customTags: [...new Set([...(incoming.customTags || []), ...((json.sharedDicts && json.sharedDicts.customTags) || []), ...(appState.customTags || [])])],
          recentTags: incoming.recentTags || appState.recentTags || [],
          customVolunteers: [...new Set([...(incoming.customVolunteers || []), ...((json.sharedDicts && json.sharedDicts.customVolunteers) || []), ...(appState.customVolunteers || [])])],
          customLanguages: [...new Set([...(incoming.customLanguages || []), ...((json.sharedDicts && json.sharedDicts.customLanguages) || []), ...(appState.customLanguages || [])])],
          customSocialCategories: [...new Set([...(incoming.customSocialCategories || []), ...((json.sharedDicts && json.sharedDicts.customSocialCategories) || []), ...(appState.customSocialCategories || [])])],
          chats: appState.chats || [],
          tasks: appState.tasks || [],
          notifications: appState.notifications || [],
          auditLog: deduplicateById([...(incoming.auditLog || []), ...(appState.auditLog || [])]).sort((a, b) => (b.ts || 0) - (a.ts || 0)).slice(0, 300),
          taskTemplates: deduplicateById([...(incoming.taskTemplates || []), ...(appState.taskTemplates || [])]),
          customRoles: mergeCustomRolesArrays((json.sharedDicts && json.sharedDicts.customRoles) || [], incoming.customRoles || [], appState.customRoles || []),
          kpiHistory: deduplicateById([...(incoming.kpiHistory || []), ...(appState.kpiHistory || [])]).sort((a, b) => String(a.month || "").localeCompare(String(b.month || ""))),
          tutorSubstitutions: deduplicateById([...(incoming.tutorSubstitutions || []), ...(appState.tutorSubstitutions || [])]),
          trash: deduplicateById([...(incoming.trash || []), ...(appState.trash || [])])
        });
      }

      // Синхронизируем ссылку на currentUser (включая фото профиля)
      const refreshedMe = appState.users.find(u => u.id === currentUser.id);
      if (refreshedMe) {
        currentUser = refreshedMe;
      }

      localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));
      updateHeaderAndGreeting();
      loadProfileForm();
      renderAllViews();
      showToast(t("База синхронизирована с Google Drive", "Baza Google Drive dan sinxronlandi"));
      if (typeof checkTodayBirthdayNotifications === "function") checkTodayBirthdayNotifications();
      if (typeof checkForgottenCasesBellNotifications === "function") checkForgottenCasesBellNotifications();
    }
  } catch (err) {
    showToast(t("Работаем с локальной копией данных", "Lokal keşdan foydalanilmoqda"));
  }
}

async function handleLogin(e) {
  e.preventDefault();
  const login = document.getElementById("loginUsername").value.trim();
  const pass = document.getElementById("loginPassword").value.trim();
  const errEl = document.getElementById("loginError");
  const submitBtn = e.target.querySelector("button[type='submit']");

  errEl.classList.add("hidden");
  if (submitBtn) submitBtn.disabled = true;

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "login",
        login,
        pass
      })
    });
    const json = await res.json();

    if (!json || json.status !== "ok" || !json.token || !json.user) {
      errEl.textContent = t("Неверный логин или пароль профиля.", "Login yoki parol notöğri kiritildi.");
      errEl.classList.remove("hidden");
      return;
    }

    sessionToken = json.token;
    localStorage.setItem(SESSION_TOKEN_KEY, sessionToken);
    if (json.chatKey) {
      chatEncryptionSecret = String(json.chatKey);
      localStorage.setItem(CHAT_KEY_STORAGE, chatEncryptionSecret);
      _cachedChatCryptoKey = null;
    }
    currentUser = json.user;
    if (Array.isArray(json.users) && json.users.length) {
      appState.users = deduplicateById(json.users);
    } else {
      appState.users = [json.user];
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(appState));

    selectedPostAuthorId = currentUser.id;
    localStorage.setItem(SESSION_USER_KEY, currentUser.id);
    document.getElementById("authScreen").classList.add("hidden");
    document.getElementById("appShell").classList.remove("hidden");
    const chatLaunch = document.getElementById("floatingChatLauncher"); if (chatLaunch) chatLaunch.classList.remove("hidden");
    document.getElementById("navUsersBtn").classList.toggle("hidden", currentUser.role !== "admin");
    const mUsersBtn = document.getElementById("mobileNavUsersBtn"); if (mUsersBtn) mUsersBtn.classList.toggle("hidden", currentUser.role !== "admin");

    dashFilters = {
      tutor: isTutorOnly() ? currentUser.id : "all",
      course: "all",
      group: "all",
      gender: "all"
    };

    updateHeaderAndGreeting();
    loadProfileForm();
    switchTab("dashboard");
    loadFromGoogleDrive();
    startChatHubPolling();
  } catch (err) {
    errEl.textContent = t("Ошибка соединения с сервером авторизации.", "Avtorizatsiya serveri bilan ulanişda xatolik.");
    errEl.classList.remove("hidden");
  } finally {
    if (submitBtn) submitBtn.disabled = false;
  }
}

function logout() {
  const tokenToRevoke = sessionToken;
  if (tokenToRevoke && typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL.includes("/exec")) {
    fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({ action: "logout", token: tokenToRevoke })
    }).catch(() => {});
  }
  currentUser = null;
  sessionToken = "";
  chatEncryptionSecret = "";
  _cachedChatCryptoKey = null;
  localStorage.removeItem(SESSION_TOKEN_KEY);
  localStorage.removeItem(CHAT_KEY_STORAGE);
  localStorage.removeItem(SESSION_USER_KEY);
  localStorage.removeItem(STORAGE_KEY);
  appState = sanitizeAppState(null);

  document.getElementById("appShell").classList.add("hidden");
  const chatLaunch = document.getElementById("floatingChatLauncher"); if (chatLaunch) chatLaunch.classList.add("hidden");
  stopChatHubPolling();
  toggleChatDrawer(false);
  document.getElementById("authScreen").classList.remove("hidden");
  document.getElementById("loginPassword").value = "";
}

function restoreSession() {
  const savedLang = localStorage.getItem("mytutors_lang_v1");
  if (savedLang === "oz" || savedLang === "ru") {
    setLanguage(savedLang);
  }

  sessionToken = localStorage.getItem(SESSION_TOKEN_KEY) || "";
  const savedId = localStorage.getItem(SESSION_USER_KEY);
  if (!savedId || !sessionToken || !Array.isArray(appState.users)) return;

  const found = appState.users.find(u => u.id === savedId);
  if (!found) return;

  currentUser = found;
  selectedPostAuthorId = found.id;
  document.getElementById("authScreen").classList.add("hidden");
  document.getElementById("appShell").classList.remove("hidden");
  const chatLaunch = document.getElementById("floatingChatLauncher"); if (chatLaunch) chatLaunch.classList.remove("hidden");
  document.getElementById("navUsersBtn").classList.toggle("hidden", currentUser.role !== "admin");
    const mUsersBtn = document.getElementById("mobileNavUsersBtn"); if (mUsersBtn) mUsersBtn.classList.toggle("hidden", currentUser.role !== "admin");

  dashFilters = {
    tutor: isTutorOnly() ? currentUser.id : "all",
    course: "all",
    group: "all",
    gender: "all"
  };

  updateHeaderAndGreeting();
  loadProfileForm();
  switchTab("dashboard");
  if (typeof loadFromGoogleDrive === "function") {
    loadFromGoogleDrive();
  }
  startChatHubPolling();
}

function updateHeaderAndGreeting() {
  if (!currentUser) return;
  const initials = (currentUser.name || "UT").split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  const avatarEl = document.getElementById("headerUserAvatar");
  if (avatarEl) {
    avatarEl.innerHTML = currentUser.photo
      ? `<img src="${currentUser.photo}" alt="Avatar" />`
      : initials;
  }
  document.getElementById("headerUserName").innerHTML = `${renderOnlineDotHtml(currentUser.id)} ${currentUser.name}`;
  document.getElementById("headerUserRole").textContent = localizeRoleTitle(currentUser.role, currentUser.roleTitle);
  document.getElementById("driveTooltip").textContent = `Google Drive: ${currentUser.driveFolder}`;
  const mAv = document.getElementById("mobileUserAvatar");
  if (mAv) mAv.innerHTML = currentUser.photo ? `<img src="${currentUser.photo}" alt="Avatar" />` : initials;
  const mName = document.getElementById("mobileUserName");
  if (mName) mName.innerHTML = `${renderOnlineDotHtml(currentUser.id)} ${currentUser.name}`;
  const mRole = document.getElementById("mobileUserRole");
  if (mRole) mRole.textContent = localizeRoleTitle(currentUser.role, currentUser.roleTitle);
  const mDrive = document.getElementById("mobileDriveTooltip");
  if (mDrive) mDrive.textContent = `Google Drive: ${currentUser.driveFolder}`;

  const greetPrefix = t("Добро пожаловать", "Xuş kelibsiz");
  document.getElementById("welcomeGreeting").textContent = `${greetPrefix}, ${currentUser.name}`;
}

function getVisibleStudents() {
  let list = appState.students;
  if (isTutorOnly()) {
    const effIds = getEffectiveTutorIdsForUser(currentUser.id);
    list = list.filter(s => effIds.includes(s.tutorId));
  } else if (dashFilters.tutor !== "all") {
    list = list.filter(s => s.tutorId === dashFilters.tutor);
  }
  if (dashFilters.course !== "all") list = list.filter(s => String(s.course) === String(dashFilters.course));
  if (dashFilters.group !== "all") list = list.filter(s => s.group === dashFilters.group);
  if (dashFilters.gender !== "all") list = list.filter(s => s.gender === dashFilters.gender);
  return list;
}

function getRoleScopedStudents() {
  if (isTutorOnly()) {
    const effIds = getEffectiveTutorIdsForUser(currentUser.id);
    return appState.students.filter(s => effIds.includes(s.tutorId));
  }
  return appState.students;
}

// ==================== КАСТОМНЫЕ ВЫПАДАЮЩИЕ СПИСКИ ====================
function renderCustomSelect(containerId, options, selectedVal, onChange) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  const currentOpt = options.find(o => String(o.value) === String(selectedVal)) || options[0] || { label: "—", value: "" };

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('${containerId}')">
      <span>${currentOpt.label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu">
      ${options.map(opt => `
        <div class="cs-option ${String(opt.value) === String(selectedVal) ? 'selected' : ''} ${opt.disabled ? 'disabled' : ''}" data-val="${opt.value}" ${opt.disabled ? 'data-disabled="1"' : ''}>
          <span>${opt.label}</span>
          ${String(opt.value) === String(selectedVal) ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
        </div>
      `).join("")}
    </div>
  `;

  wrap.querySelectorAll(".cs-option").forEach(el => {
    if (el.dataset.disabled === "1") return;
    el.addEventListener("click", () => {
      wrap.classList.remove("open");
      onChange(el.dataset.val);
    });
  });
}

function toggleCustomSelect(id) {
  const target = document.getElementById(id);
  const wasOpen = target.classList.contains("open");
  document.querySelectorAll(".custom-select.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) target.classList.add("open");
}

// ==================== НАВИГАЦИЯ С ПЛАВНЫМ СЛАЙДЕРОМ ====================
function switchTab(tabName, subTab = null) {
  activeTab = tabName;
  document.querySelectorAll(".nav-item, .mobile-nav-item").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.tab === tabName);
  });
  document.querySelectorAll(".tab-view").forEach(sec => {
    sec.classList.toggle("active", sec.id === `view-${tabName}`);
  });
  positionNavSlider();

  if (tabName === "students" && subTab) {
    setStudentSubtab(subTab);
  } else {
    renderAllViews();
  }
}

function positionNavSlider() {
  const activeBtn = document.querySelector(".nav-item.active");
  const slider = document.getElementById("navPillSlider");
  if (!activeBtn || !slider) {
    if (slider) slider.style.width = "0px";
    return;
  }
  slider.style.width = `${activeBtn.offsetWidth}px`;
  slider.style.transform = `translateX(${activeBtn.offsetLeft - 4}px)`;
}

window.addEventListener("resize", positionNavSlider);

function renderAllViews() {
  if (!currentUser) return;
  if (activeTab === "dashboard") renderDashboard();
  if (activeTab === "students") renderStudentsSection();
  if (activeTab === "telegram") renderTelegramSection();
  if (activeTab === "diaries") renderDiariesSection();
  if (activeTab === "profile") syncProfileCV();
  if (activeTab === "calendar") renderCalendarAndBlog();
  if (activeTab === "users" && currentUser.role === "admin") renderUsersAdminTable();
  if (typeof updateChatIndicators === "function") updateChatIndicators();
}

// ==================== 1. DASHBOARD И ГРАФИКИ (2K PNG / SVG) ====================
function renderDashboard() {
  const allTutors = appState.users.filter(u => u.role === "tutor");
  const filterTutorWrap = document.getElementById("filterTutorWrap");
  const scopedStudents = getRoleScopedStudents();

  const invalidGroupLabels = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  const parseUserGroups = (u) => {
    if (!u || !u.groups) return [];
    return String(u.groups)
      .split(",")
      .map(g => g.trim())
      .filter(g => g && !invalidGroupLabels.has(g));
  };

  const getTutorCourse = (u) => {
    if (!u) return "";
    if (u.course) return String(u.course);
    const stCourses = [...new Set((appState.students || []).filter(s => s.tutorId === u.id && s.course).map(s => String(s.course)))];
    return stCourses.length === 1 ? stCourses[0] : "";
  };

  // Если выбрана конкретная группа — автоматически подтягиваем её тютора и курс
  if (dashFilters.group !== "all") {
    const ownerTutor = allTutors.find(tr => parseUserGroups(tr).includes(dashFilters.group));
    if (ownerTutor) {
      if (!isTutorOnly()) dashFilters.tutor = ownerTutor.id;
      const tc = getTutorCourse(ownerTutor);
      if (tc) dashFilters.course = tc;
    } else {
      const stMatch = (appState.students || []).find(s => s.group === dashFilters.group);
      if (stMatch) {
        if (!isTutorOnly() && stMatch.tutorId) dashFilters.tutor = stMatch.tutorId;
        if (stMatch.course) dashFilters.course = String(stMatch.course);
      }
    }
  }

  // 1. Фильтр тюторов: если выбран курс, показываем только тюторов этого курса
  const tutorsForFilter = (!isTutorOnly() && dashFilters.course !== "all")
    ? allTutors.filter(tr => {
        const tc = getTutorCourse(tr);
        if (tc) return tc === String(dashFilters.course);
        return (appState.students || []).some(s => s.tutorId === tr.id && String(s.course) === String(dashFilters.course));
      })
    : allTutors;

  if (!isTutorOnly() && dashFilters.tutor !== "all" && !tutorsForFilter.some(tr => tr.id === dashFilters.tutor)) {
    dashFilters.tutor = "all";
  }

  if (isTutorOnly()) {
    filterTutorWrap.classList.add("hidden");
  } else {
    filterTutorWrap.classList.remove("hidden");
    const tutorOpts = [{ value: "all", label: t("Все тюторы", "Barça tyutorlar") }]
      .concat(tutorsForFilter.map(tr => ({ value: tr.id, label: tr.name })));
    renderCustomSelect("filterTutorWrap", tutorOpts, dashFilters.tutor, (val) => {
      dashFilters.tutor = val;
      if (val === "all") {
        dashFilters.course = "all";
        dashFilters.group = "all";
      } else {
        const trObj = appState.users.find(u => u.id === val);
        const tc = getTutorCourse(trObj);
        dashFilters.course = tc || "all";
        const trGroups = parseUserGroups(trObj);
        if (dashFilters.group !== "all" && !trGroups.includes(dashFilters.group)) {
          dashFilters.group = "all";
        }
      }
      renderDashboard();
    });
  }

  // 2. Фильтр курсов: при выбранном тюторе его курс активен, остальные — неактивные
  const allCoursesList = ["1", "2", "3", "4"];
  let courseOpts = [];
  const activeTutorForCourse = isTutorOnly()
    ? currentUser
    : (dashFilters.tutor !== "all" ? appState.users.find(u => u.id === dashFilters.tutor) : null);

  if (activeTutorForCourse) {
    const tc = getTutorCourse(activeTutorForCourse);
    if (tc) {
      dashFilters.course = tc;
      courseOpts = allCoursesList.map(c => ({
        value: c,
        label: `${c} ${t("курс", "kurs")}`,
        disabled: c !== tc
      }));
    } else {
      const tutorCourses = [...new Set(scopedStudents.filter(s => s.tutorId === activeTutorForCourse.id && s.course).map(s => String(s.course)))].sort();
      if (tutorCourses.length === 1) {
        dashFilters.course = tutorCourses[0];
        courseOpts = allCoursesList.map(c => ({
          value: c,
          label: `${c} ${t("курс", "kurs")}`,
          disabled: c !== tutorCourses[0]
        }));
      } else {
        if (dashFilters.course !== "all" && tutorCourses.length && !tutorCourses.includes(String(dashFilters.course))) {
          dashFilters.course = "all";
        }
        courseOpts = [{ value: "all", label: t("Все курсы", "Barça kurslar") }]
          .concat(allCoursesList.map(c => ({
            value: c,
            label: `${c} ${t("курс", "kurs")}`,
            disabled: tutorCourses.length > 0 && !tutorCourses.includes(c)
          })));
      }
    }
  } else {
    courseOpts = [{ value: "all", label: t("Все курсы", "Barça kurslar") }]
      .concat(allCoursesList.map(c => ({ value: c, label: `${c} ${t("курс", "kurs")}` })));
  }

  renderCustomSelect("filterCourseWrap", courseOpts, dashFilters.course, (val) => {
    dashFilters.course = val;
    if (!isTutorOnly() && val !== "all") {
      if (dashFilters.tutor !== "all") {
        const curTr = appState.users.find(u => u.id === dashFilters.tutor);
        if (getTutorCourse(curTr) !== String(val)) {
          dashFilters.tutor = "all";
        }
      }
      if (dashFilters.group !== "all") {
        const ownerTr = allTutors.find(tr => parseUserGroups(tr).includes(dashFilters.group));
        if (!ownerTr || getTutorCourse(ownerTr) !== String(val)) {
          dashFilters.group = "all";
        }
      }
    } else if (val === "all") {
      dashFilters.group = "all";
    }
    renderDashboard();
  });

  // 3. Фильтр групп: синхронизирован и с тютором, и с курсом
  let uniqueGroups = [];
  if (isTutorOnly()) {
    uniqueGroups = [...new Set(parseUserGroups(currentUser))];
  } else if (dashFilters.tutor !== "all") {
    const selectedTutor = appState.users.find(u => u.id === dashFilters.tutor);
    uniqueGroups = [...new Set(parseUserGroups(selectedTutor))];
  } else {
    const allSet = new Set();
    tutorsForFilter.forEach(tr => {
      parseUserGroups(tr).forEach(g => allSet.add(g));
    });
    uniqueGroups = [...allSet].sort((a, b) => a.localeCompare(b));
  }

  if (dashFilters.group !== "all" && !uniqueGroups.includes(dashFilters.group)) {
    dashFilters.group = "all";
  }

  const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(uniqueGroups.map(g => ({ value: g, label: g })));
  renderCustomSelect("filterGroupWrap", groupOpts, dashFilters.group, (val) => {
    dashFilters.group = val;
    if (val !== "all") {
      const ownerTutor = allTutors.find(tr => parseUserGroups(tr).includes(val));
      if (ownerTutor) {
        if (!isTutorOnly()) dashFilters.tutor = ownerTutor.id;
        const tc = getTutorCourse(ownerTutor);
        if (tc) dashFilters.course = tc;
      }
    }
    renderDashboard();
  });

  const genderOpts = [
    { value: "all", label: t("Пол: Все", "Jinsi: Barça") },
    { value: "М", label: t("Мужской (М)", "Erkak (E)") },
    { value: "Ж", label: t("Женский (Ж)", "Ayol (A)") }
  ];
  renderCustomSelect("filterGenderWrap", genderOpts, dashFilters.gender, (val) => {
    dashFilters.gender = val;
    renderDashboard();
  });



  // KPI подсчеты на реальных данных
  const filtered = getVisibleStudents();
  const dormCount = filtered.filter(s => s.housingType === "dorm").length;
  const employedCount = filtered.filter(s => s.employed === true).length;

  const posts = !isLeadershipRole()
    ? appState.tgPosts.filter(p =>
        p.authorId === currentUser.id ||
        (p.collaborators || []).some(c => c.type === "user" && c.id === currentUser.id)
      )
    : (dashFilters.tutor !== "all"
        ? appState.tgPosts.filter(p => p.authorId === dashFilters.tutor || (p.collaborators || []).some(c => c.type === "user" && c.id === dashFilters.tutor))
        : appState.tgPosts);

  const volunteers = filtered.filter(s => getStudentVolunteers(s).length > 0);
  const volDirsSet = new Set();
  volunteers.forEach(s => getStudentVolunteers(s).forEach(d => volDirsSet.add(d)));
  const volDirsCount = volDirsSet.size;

  const activeMon = appState.monitoring.filter(m => {
    if (m.status !== "active") return false;
    if (isTutorOnly() && m.tutorId !== currentUser.id) return false;
    if (dashFilters.tutor !== "all" && m.tutorId !== dashFilters.tutor) return false;
    return true;
  });

  const socStudents = filtered.filter(s => Array.isArray(s.social) && s.social.length > 0);

  document.getElementById("kpiTotalStudents").textContent = filtered.length;
  document.getElementById("kpiDormCount").textContent = `${t("Общежитие", "Yotoqxona")}: ${dormCount}`;
  document.getElementById("kpiOwnHouseCount").textContent = `${t("Работают", "Işlaydi")}: ${employedCount}`;
  document.getElementById("kpiTotalPosts").textContent = posts.length;
  document.getElementById("kpiTotalVolunteers").textContent = volunteers.length;
  document.getElementById("kpiVolDirs").textContent = `${volDirsCount} ${t("направлений", "yönaliş")}`;
  document.getElementById("kpiMonSocValue").textContent = `${activeMon.length} / ${socStudents.length}`;
  document.getElementById("kpiOnControl").textContent = `${t("На контроле", "Nazoratda")}: ${activeMon.length}`;
  document.getElementById("kpiSocCats").textContent = `${t("Соц. категории", "Ijtimoiy toifa")}: ${socStudents.length}`;

  renderDistModeSelect();
  renderCharts();
  renderAttentionAlerts();
  renderBirthdaysWidget();
  renderVisitPhotosFeed();
  renderInspectionPlanWidget();
  renderRiskTrafficLight();
  renderTutorKpiRating();
  renderKpiHistoryChart();
  applyLeadershipCollapsibleWidgets();
}

function renderDistModeSelect() {
  const opts = [
    { value: "housing", label: t("По жилью", "Turar joy böyiça") },
    { value: "social", label: t("По соцреестру", "Ijtimoiy reestr") },
    { value: "employment", label: t("По работе", "Iş bilan bandlik") },
    { value: "studyForm", label: t("По форме обучения", "Ta’lim şakli böyiça") },
    { value: "volunteers", label: t("По волонтерству", "Volontyorlik böyiça") },
    { value: "region", label: t("По регионам", "Hududlar böyiça") },
    { value: "marital", label: t("Семейный статус", "Oilaviy holati") }
  ];
  renderCustomSelect("distModeSelectWrap", opts, distChartMode, (val) => {
    setDistMode(val);
  });
}

function setDistMode(mode) {
  distChartMode = mode;
  distSelectedGroup = "all";
  renderDistModeSelect();
  renderCharts();
}

function renderCharts() {
  const isDark = document.body.classList.contains("dark");
  const textColor = isDark ? "#9ca3af" : "#6b7280";

  // 1. График активности
  const months = ["2026-06", "2026-07", "2026-08", "2026-09", "2026-10", "2026-11"];
  const monthLabels = currentLang === "oz"
    ? ["Iyun", "Iyul", "Avg", "Sen", "Okt", "Noy"]
    : ["Июн", "Июл", "Авг", "Сен", "Окт", "Ноя"];

  const visiblePosts = !isLeadershipRole()
    ? (appState.tgPosts || []).filter(p =>
        p.authorId === currentUser.id ||
        (p.collaborators || []).some(c => c && c.type === "user" && c.id === currentUser.id)
      )
    : (dashFilters.tutor !== "all"
        ? (appState.tgPosts || []).filter(p =>
            p.authorId === dashFilters.tutor ||
            (p.collaborators || []).some(c => c && c.type === "user" && c.id === dashFilters.tutor)
          )
        : (appState.tgPosts || []));

  const postsPerMonth = months.map(m => visiblePosts.filter(p => (p.date || "").startsWith(m)).length);

  const talksPerMonth = months.map(m => {
    let count = 0;
    if (currentUser && currentUser.role === "psychologist") {
      (appState.psychLogs || []).filter(x => isUserInvolvedInSession(x, currentUser.id)).forEach(rec => {
        (rec.entries || []).forEach(ent => { if ((ent.date || "").startsWith(m)) count++; });
      });
      return count;
    }
    if (currentUser && currentUser.role === "inspector") {
      (appState.preventiveLogs || []).filter(x => isUserInvolvedInSession(x, currentUser.id)).forEach(rec => {
        (rec.entries || []).forEach(ent => { if ((ent.date || "").startsWith(m)) count++; });
      });
      return count;
    }
    const visibleMon = !isLeadershipRole()
      ? (appState.monitoring || []).filter(rec => isUserInvolvedInLog(rec, currentUser.id))
      : (dashFilters.tutor !== "all" ? (appState.monitoring || []).filter(rec => rec.tutorId === dashFilters.tutor) : (appState.monitoring || []));

    const visibleParents = !isLeadershipRole()
      ? (appState.parentMeetings || []).filter(pm => isUserInvolvedInLog(pm, currentUser.id))
      : (dashFilters.tutor !== "all" ? (appState.parentMeetings || []).filter(pm => pm.tutorId === dashFilters.tutor) : (appState.parentMeetings || []));

    visibleMon.forEach(rec => (rec.entries || []).forEach(ent => { if ((ent.date || "").startsWith(m)) count++; }));
    visibleParents.forEach(pm => {
      getParentMeetingEntries(pm).forEach(ent => { if ((ent.date || "").startsWith(m)) count++; });
    });
    return count;
  });

  if (activityChartInstance) activityChartInstance.destroy();
  activityChartInstance = new ApexCharts(document.querySelector("#activityChart"), {
    chart: { type: "bar", height: 270, toolbar: { show: false }, background: "transparent", fontFamily: "Onest, sans-serif" },
    series: [
      { name: t("Посты Telegram", "Telegram postlari"), data: postsPerMonth },
      { name: t("Встречи и беседы", "Uçraşuv va suhbatlar"), data: talksPerMonth }
    ],
    colors: ["#ff6b3d", isDark ? "#e5e7eb" : "#262932"],
    plotOptions: { bar: { borderRadius: 6, columnWidth: "44%" } },
    dataLabels: { enabled: false },
    xaxis: { categories: monthLabels, labels: { style: { colors: textColor } }, axisBorder: { show: false } },
    yaxis: { min: 0, tickAmount: 4, labels: { style: { colors: textColor }, formatter: val => Math.round(val) } },
    grid: { borderColor: isDark ? "#2a2f3d" : "#eef0f4", strokeDashArray: 4 },
    legend: { position: "top", horizontalAlign: "right", labels: { colors: textColor } }
  });
  activityChartInstance.render();

  // 2. Диаграмма распределения студентов
  let students = getVisibleStudents();

  let labels = [];
  let series = [];
  let colors = ["#2563eb", "#ff6b3d", "#7c3aed", "#10b981", "#f59e0b"];

  if (distChartMode === "housing") {
    labels = currentLang === "oz"
      ? ["Yotoqxona", "Ijara xonadon", "Qarindoşinikida", "Öz uyi"]
      : ["Общежитие", "Съемная кв.", "У родственников", "Свой дом"];
    series = [
      students.filter(s => s.housingType === "dorm").length,
      students.filter(s => s.housingType === "rent").length,
      students.filter(s => s.housingType === "relatives").length,
      students.filter(s => s.housingType === "own").length
    ];
  } else if (distChartMode === "social") {
    labels = SOCIAL_CATEGORIES.map(c => currentLang === "oz" ? c.oz : c.ru);
    series = SOCIAL_CATEGORIES.map(cat => students.filter(s => (s.social || []).includes(cat.value)).length);
  } else if (distChartMode === "employment") {
    labels = currentLang === "oz"
      ? ["Iş bilan band", "Işlamaydi"]
      : ["Трудоустроенные", "Не трудоустроенные"];
    series = [
      students.filter(s => s.employed === true).length,
      students.filter(s => !s.employed).length
    ];
    colors = ["#10b981", "#94a3b8"];
  } else if (distChartMode === "studyForm") {
    labels = STUDY_FORMS.map(f => currentLang === "oz" ? f.oz : f.ru);
    series = [
      students.filter(s => s.studyForm === "full_grant").length,
      students.filter(s => s.studyForm === "half_grant").length,
      students.filter(s => s.studyForm === "privileged_grant").length,
      students.filter(s => !s.studyForm || s.studyForm === "contract").length
    ];
    colors = ["#10b981", "#2563eb", "#7c3aed", "#ff6b3d"];
  } else if (distChartMode === "volunteers") {
    const allDirs = getAllVolunteerDirections();
    labels = allDirs.map(d => d.label);
    series = allDirs.map(d => {
      if (d.value === "Не состоит") {
        return students.filter(s => getStudentVolunteers(s).length === 0).length;
      }
      return students.filter(s => getStudentVolunteers(s).includes(d.value)).length;
    });
    colors = ["#94a3b8", "#10b981", "#2563eb", "#7c3aed", "#ff6b3d", "#f59e0b", "#ec4899", "#06b6d4"];
  } else if (distChartMode === "region") {
    const allRegions = [...new Set([...UZ_REGIONS, ...students.map(s => s.region).filter(Boolean)])];
    const activeRegions = allRegions.filter(r => students.some(s => s.region === r));
    const unspecifiedCount = students.filter(s => !s.region).length;
    labels = [...activeRegions];
    series = activeRegions.map(r => students.filter(s => s.region === r).length);
    if (unspecifiedCount > 0 || !labels.length) {
      labels.push(t("Не указан", "Kiritilmagan"));
      series.push(unspecifiedCount);
    }
    colors = [
      "#2563eb", "#10b981", "#ff6b3d", "#7c3aed", "#f59e0b",
      "#06b6d4", "#ec4899", "#84cc16", "#6366f1", "#14b8a6",
      "#f97316", "#a855f7", "#0ea5e9", "#eab308", "#ef4444", "#94a3b8"
    ];
  } else if (distChartMode === "marital") {
    const nonDivorced = students.filter(s => s.maritalStatus !== "divorced");
    const marriedCount = nonDivorced.filter(s => s.maritalStatus === "married").length;
    const singleCount = nonDivorced.filter(s => s.maritalStatus !== "married").length;

    if (dashFilters.gender === "М") {
      labels = currentLang === "oz"
        ? ["Uylanganlar", "Böydoqlar"]
        : ["Женаты", "Холосты"];
    } else if (dashFilters.gender === "Ж") {
      labels = currentLang === "oz"
        ? ["Turmuşga çiqqanlar", "Turmuşga çiqmaganlar"]
        : ["Замужем", "Не замужем"];
    } else {
      labels = currentLang === "oz"
        ? ["Oilalilar", "Turmuş qurmaganlar"]
        : ["Семейные", "Холостые"];
    }
    series = [marriedCount, singleCount];
    colors = ["#ff6b3d", "#2563eb"];
  }

  if (distChartInstance) distChartInstance.destroy();
  distChartInstance = new ApexCharts(document.querySelector("#distributionChart"), {
    chart: { type: "donut", height: 270, background: "transparent", fontFamily: "Onest, sans-serif" },
    series: series,
    labels: labels,
    colors: colors,
    stroke: { width: 2, colors: [isDark ? "#181b23" : "#ffffff"] },
    plotOptions: {
      pie: {
        donut: {
          size: "68%",
          labels: {
            show: true,
            total: {
              show: true,
              label: t("Всего", "Jami"),
              color: textColor,
              formatter: () => students.length
            }
          }
        }
      }
    },
    dataLabels: { enabled: false },
    legend: { position: "bottom", labels: { colors: textColor } }
  });
  distChartInstance.render();
}

async function exportChart(which, format) {
  const chart = which === "activity" ? activityChartInstance : distChartInstance;
  if (!chart) return;

  const containerId = which === "activity" ? "activityChart" : "distributionChart";
  const containerEl = document.getElementById(containerId);

  if (format === "svg") {
    const svgEl = containerEl ? containerEl.querySelector("svg") : null;
    if (!svgEl) return;
    const serializer = new XMLSerializer();
    const svgStr = serializer.serializeToString(svgEl);
    const blob = new Blob([svgStr], { type: "image/svg+xml;charset=utf-8" });
    triggerDownload(URL.createObjectURL(blob), `mytutors_${which}_chart.svg`);
    return;
  }

  const targetWidth = 2560;
  const currentWidth = (containerEl && containerEl.clientWidth) ? containerEl.clientWidth : 640;
  const renderScale = Math.max(3, Math.ceil(targetWidth / currentWidth));

  const dataURI = await chart.dataURI({ scale: renderScale });
  const img = new Image();
  img.onload = () => {
    const pad = 48;
    const scale = (targetWidth - pad * 2) / img.width;
    const drawW = Math.round(img.width * scale);
    const drawH = Math.round(img.height * scale);

    const canvas = document.createElement("canvas");
    canvas.width = drawW + pad * 2;
    canvas.height = drawH + pad * 2;

    const ctx = canvas.getContext("2d");
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    ctx.fillStyle = document.body.classList.contains("dark") ? "#181b23" : "#ffffff";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    ctx.drawImage(img, pad, pad, drawW, drawH);

    triggerDownload(canvas.toDataURL("image/png", 1.0), `mytutors_${which}_2K.png`);
  };
  img.src = dataURI.imgURI;
}

function triggerDownload(url, filename) {
  const a = document.createElement("a");
  a.href = url;
  a.download = filename;
  document.body.appendChild(a);
  a.click();
  a.remove();
}

// ==================== 2. СТУДЕНТЫ, ЖИЛЬЕ, СОЦРЕЕСТР, ВОЛОНТЕРЫ, ТРУДОУСТРОЙСТВО, РАСПИСАНИЕ ====================
function setStudentSubtab(sub) {
  activeStudentSubtab = sub;
  document.querySelectorAll("#studentSubtabs .subtab-btn").forEach(btn => {
    btn.classList.toggle("active", btn.dataset.sub === sub);
  });
  updateRoomSearchVisibility();
  renderStudentsSection();
}

function updateRoomSearchVisibility() {
  const box = document.getElementById("dormRoomSearchBox");
  const show = activeStudentSubtab === "housing" && activeHousingFilter === "dorm";
  box.classList.toggle("hidden", !show);
}

function formatGenderShort(g) {
  if (currentLang === "oz") {
    return g === "Ж" ? "A" : "E";
  }
  return g === "Ж" ? "Ж" : "М";
}

function formatSalaryUZS(val) {
  const num = Number(val);
  if (!num || isNaN(num)) return "—";
  return `${num.toLocaleString("ru-RU")} UZS`;
}

function formatPhoneTgLink(phone) {
  const raw = String(phone || "").trim();
  if (!raw) return "—";
  const digits = raw.replace(/\D/g, "");
  if (!digits) return raw;
  return `<a href="https://t.me/+${digits}" target="_blank" rel="noopener noreferrer" class="phone-tg-link" title="${t("Открыть в Telegram", "Telegram da oçiş")}">${raw}</a>`;
}



function renderStudentsSection() {
  const area = document.getElementById("studentsContentArea");
  const students = getRoleScopedStudents();
  const canAddSt = canEditStudent(null);
  const btnSync = document.getElementById("btnSyncHemisHeader");
  const btnAdd = document.getElementById("btnAddStudentHeader");
  if (btnSync) btnSync.classList.toggle("hidden", !canAddSt);
  if (btnAdd) btnAdd.classList.toggle("hidden", !canAddSt);

  const syncEl = document.getElementById("hemisSyncStatus");
  if (syncEl && !syncEl.dataset.customTime) {
    syncEl.textContent = t(
      "Синхронизация с tyutor.hemis.uz: готова к импорту",
      "tyutor.hemis.uz bilan sinxronlaş: importga tayyor"
    );
  }

  if (activeStudentSubtab === "all") {
    area.innerHTML = `
      <div class="st-all-toolbar" id="studentsAllToolbar">
        <div class="st-search-group">
          <div class="st-search-box">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
            <input type="text" id="stAllSearchInput" placeholder="${t("Поиск студента по Ф.И.О., группе, телефону...", "Talabani F.I.Ş., guruh, telefon böyiça qidiriş...")}" value="${studentListFilters.search.replace(/"/g, '&quot;')}" oninput="onStudentSearchInput(this.value)" />
          </div>
          <button type="button" id="stQuickRegisterBtn" class="btn-orange sm hidden" onclick="openStudentModal(null, studentListFilters.search.trim())">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
            <span>${t("Зарегистрировать студента", "Talabani röyxatdan ötkaziş")}</span>
          </button>
          <button type="button" id="stLeadersOnlyBtn" class="st-leaders-filter-btn ${studentListFilters.leadersOnly ? 'active' : ''}" onclick="toggleStudentLeadersFilter()">
            ${LEADER_BADGE_SVG}
            <span>${t("Только старосты", "Faqat sardorlar")}</span>
          </button>
          <button type="button" id="stQalqonOnlyBtn" class="st-qalqon-filter-btn ${studentListFilters.qalqonOnly ? 'active' : ''}" onclick="toggleStudentQalqonFilter()">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="#10b981" stroke="#10b981" stroke-width="1.5"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/></svg>
            <span>${t("Только Qalqon", "Faqat Qalqon")}</span>
          </button>
        </div>
        <div class="st-all-filters">
          <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="stFilterTutorWrap"></div>
          <div class="custom-select" id="stFilterCourseWrap"></div>
          <div class="custom-select" id="stFilterGroupWrap"></div>
          <div class="custom-select" id="stFilterGenderWrap"></div>
          <button type="button" id="stFilterResetBtn" class="btn-export sm hidden" onclick="resetStudentListFilters()">${t("Сбросить", "Tozalaş")}</button>
          <button type="button" id="stExportVcfBtn" class="btn-export" style="height:40px;" onclick="exportStudentsVcf(false)" title="${t("Скачать контакты списка для телефона (.vcf)", "Röyxat kontaktlarini telefon uçun yuklab oliş (.vcf)")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 6v12a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2z"/><path d="M10 16h6"/><path d="M13 11m-2 0a2 2 0 1 0 4 0a2 2 0 1 0 -4 0"/><path d="M4 8h3"/><path d="M4 12h3"/><path d="M4 16h3"/></svg>
            <span>${t("Контакты .vcf", "Kontaktlar .vcf")}</span>
          </button>
          <button type="button" id="stExportCsvBtn" class="btn-export" style="height:40px;" onclick="exportFilteredStudentsToCsv()" title="${t("Скачать текущий отфильтрованный список в CSV для Excel", "Filtrlangan röyxatni Excel uçun CSV formatida yuklab oliş")}">
            ${getBrandIconSvg("excel", 18, 18)}
            <span>${t("Excel / CSV", "Excel / CSV")}</span>
          </button>
        </div>
      </div>
      <div id="studentsAllTableContainer"></div>
    `;
    renderStudentListFilterControls();
    renderStudentsAllTable();
    return;
  }

  if (activeStudentSubtab === "housing") {
    const dorms = students.filter(s => s.housingType === "dorm");
    const rents = students.filter(s => s.housingType === "rent");
    const rels = students.filter(s => s.housingType === "relatives");
    const owns = students.filter(s => s.housingType === "own");

    let list = students;
    if (activeHousingFilter === "dorm") list = dorms;
    if (activeHousingFilter === "rent") list = rents;
    if (activeHousingFilter === "relatives") list = rels;
    if (activeHousingFilter === "own") list = owns;

    if (!isTutorOnly() && activeHousingTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeHousingTutorFilter);
    }

    const roomQuery = (document.getElementById("dormRoomSearchInput").value || "").trim();
    if (activeHousingFilter === "dorm" && roomQuery) {
      list = list.filter(s => String(s.room || "").toLowerCase().includes(roomQuery.toLowerCase()));
    }

    const filterButtons = `
      <div class="subtabs-pills mb-16">
        <button type="button" class="subtab-btn ${activeHousingFilter === 'all' ? 'active' : ''}" onclick="setHousingFilter('all')">${t("Все", "Barçasi")} (${students.length})</button>
        <button type="button" class="subtab-btn ${activeHousingFilter === 'dorm' ? 'active' : ''}" onclick="setHousingFilter('dorm')">${t("Общежитие", "Yotoqxona")} (${dorms.length})</button>
        <button type="button" class="subtab-btn ${activeHousingFilter === 'rent' ? 'active' : ''}" onclick="setHousingFilter('rent')">${t("Съемная квартира", "Ijara xonadon")} (${rents.length})</button>
        <button type="button" class="subtab-btn ${activeHousingFilter === 'relatives' ? 'active' : ''}" onclick="setHousingFilter('relatives')">${t("У родственников", "Qarindoşinikida")} (${rels.length})</button>
        <button type="button" class="subtab-btn ${activeHousingFilter === 'own' ? 'active' : ''}" onclick="setHousingFilter('own')">${t("Свой дом", "Öz uyi")} (${owns.length})</button>
        ${activeHousingFilter === 'dorm' ? `
          <div style="display:inline-flex; align-items:center; gap:4px; margin-left:6px; padding:3px; background:var(--surface-alt); border:1px solid var(--border); border-radius:999px;">
            <button type="button" class="pill-sm ${activeDormViewMode === 'cards' ? 'active' : ''}" onclick="setDormViewMode('cards')">${t("Карточки", "Kartalar")}</button>
            <button type="button" class="pill-sm ${activeDormViewMode === 'grid' ? 'active' : ''}" onclick="setDormViewMode('grid')">${t("Шахматка", "Şaxmatka")}</button>
          </div>
        ` : ""}
        ${activeHousingFilter === 'rent' ? `
          <div style="display:inline-flex; align-items:center; gap:4px; margin-left:6px; padding:3px; background:var(--surface-alt); border:1px solid var(--border); border-radius:999px;">
            <button type="button" class="pill-sm ${activeRentViewMode === 'cards' ? 'active' : ''}" onclick="activeRentViewMode='cards'; renderStudentsSection()">${t("Карточки", "Kartalar")}</button>
            <button type="button" class="pill-sm ${activeRentViewMode === 'map' ? 'active' : ''}" onclick="activeRentViewMode='map'; renderStudentsSection()">${t("Карта", "Xarita")}</button>
          </div>
        ` : ""}
        <button type="button" class="btn-export" style="height:38px; margin-left:auto;" onclick="exportSubtabStudentsToCsv('housing')" title="${t("Скачать текущий список в CSV для Excel", "Joriy röyxatni Excel uçun CSV formatida yuklab oliş")}">
          ${getBrandIconSvg("excel", 18, 18)}
          <span>${t("Excel / CSV", "Excel / CSV")}</span>
        </button>
      </div>
    `;

    if (!list.length) {
      const emptyMsg = (activeHousingFilter === "dorm" && roomQuery && isTutorOnly())
        ? t("Ваши студенты в данной комнате не проживают", "Sizning talabalaringiz uşbu xonada yaşamaydi")
        : t("По выбранному фильтру записей не найдено.", "Tanlangan filtr böyiça yozuvlar topilmadi.");
      area.innerHTML = `${filterButtons}<div class="empty-state">${emptyMsg}</div>`;
      return;
    }

    const activeHousingTutorObj = (!isTutorOnly() && activeHousingTutorFilter !== "all")
      ? appState.users.find(u => u.id === activeHousingTutorFilter)
      : null;
    const housingTutorBanner = activeHousingTutorObj ? `
      <div class="tg-author-filter-banner mb-12">
        <span>${t("Фильтр по тютору", "Tyutor böyiça filtr")}: <strong>${activeHousingTutorObj.name}</strong></span>
        <button type="button" class="btn-export sm" onclick="toggleHousingTutorFilter('all')">${t("Сбросить фильтр", "Filtrni tozalaş")}</button>
      </div>
    ` : "";

    if (activeHousingFilter === "dorm" && activeDormViewMode === "grid") {
      area.innerHTML = `
        ${filterButtons}
        ${housingTutorBanner}
        ${renderDormChessboardHtml(list)}
      `;
      return;
    }

    if (activeHousingFilter === "rent" && activeRentViewMode === "map") {
      area.innerHTML = `
        ${filterButtons}
        ${housingTutorBanner}
        ${renderRentMapSectionHtml(list)}
      `;
      setTimeout(() => initRentLeafletMap(list), 40);
      return;
    }

    area.innerHTML = `
      ${filterButtons}
      ${housingTutorBanner}
      <div class="cards-grid-3">
        ${list.map(s => {
          let roommatesHtml = "";
          if (s.housingType === "dorm" && s.room) {
            const mates = appState.students.filter(other => other.id !== s.id && other.housingType === "dorm" && String(other.room) === String(s.room));
            roommatesHtml = `
              <div class="roommates-panel">
                <div style="font-weight:700; margin-bottom:4px;">${t("Комната №", "Xona №")} ${s.room} • ${t("Соседи", "Xonadoşlar")} (${mates.length}):</div>
                ${mates.length
                  ? mates.map(m => {
                      const tr = (appState.users || []).find(u => u.id === m.tutorId);
                      const meta = tr ? `${m.group}, ${tr.name}` : m.group;
                      return `<div>• ${m.name} (${meta})</div>`;
                    }).join("")
                  : `<div style="color:var(--text-muted)">${t("Других студентов в этой комнате не найдено", "Bu xonada boşqa talabalar topilmadi")}</div>`}
              </div>
            `;
          } else if (s.housingType === "rent") {
            const safeMap = (s.mapLink && /^https?:\/\//i.test(s.mapLink.trim())) ? s.mapLink.trim() : "";
            roommatesHtml = `
              <div class="roommates-panel">
                <div><strong>${t("Адрес", "Manzil")}:</strong> ${s.address || t("Не указан", "Kiritilmagan")}</div>
                <div><strong>${t("Владелец", "Uy egasi")}:</strong> ${s.landlord || t("Не указан", "Kiritilmagan")}</div>
                ${safeMap ? `<a href="${safeMap.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer" class="btn-map-link">
                  <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>
                  <span>${t("Открыть на карте", "Xaritada oçiş")}</span>
                </a>` : ""}
              </div>
            `;
          } else if (s.housingType === "relatives") {
            roommatesHtml = `
              <div class="roommates-panel">
                <div><strong>${t("Адрес", "Manzil")}:</strong> ${s.address || t("Не указан", "Kiritilmagan")}</div>
                <div><strong>${t("Родственник", "Qarindoşi")}:</strong> ${s.relativeHost || t("Не указан", "Kiritilmagan")}</div>
              </div>
            `;
          } else {
            roommatesHtml = `
              <div class="roommates-panel">
                <div><strong>${t("Адрес", "Manzil")}:</strong> ${s.address || t("Постоянное место жительства", "Doimiy yaşaş joyi")}</div>
              </div>
            `;
          }

          const tutor = appState.users.find(u => u.id === s.tutorId);
          const isTutorActive = activeHousingTutorFilter === s.tutorId;
          const tutorPillHtml = tutor
            ? (isTutorOnly()
                ? renderUserBadgeHtml(tutor)
                : renderUserBadgeHtml(tutor, {
                    clickable: true,
                    active: isTutorActive,
                    onclick: `toggleHousingTutorFilter('${tutor.id}')`,
                    title: t("Фильтровать по этому тютору", "Uşbu tyutor böyiça filtrlaş")
                  }))
            : "";

          return `
            <div class="student-card">
              <div>
                <div class="st-card-top">
                  <div>
                    <div class="st-name">${s.name}</div>
                    <div class="st-meta">${s.group} • ${s.course} ${t("курс", "kurs")}</div>
                    ${tutorPillHtml ? `<div style="margin-top:6px;">${tutorPillHtml}</div>` : ""}
                  </div>
                  ${formatHousingBadge(s)}
                </div>
                ${roommatesHtml}
              </div>
              <div class="st-card-actions">
                <span class="st-meta">${s.phone || ""}</span>
                <div>
                  <button type="button" class="btn-link-orange" onclick="openStudentModal('${s.id}')">${t("Подробнее", "Batafsil")}</button>
                </div>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    return;
  }

  if (activeStudentSubtab === "social") {
    const socList = students.filter(s => Array.isArray(s.social) && s.social.length > 0);
    const allCats = getAllSocialCategories();
    const first5Cats = allCats.slice(0, 5);
    const extraCats = allCats.slice(5);

    const isExtraActive = activeSocialFilter !== "all" && !first5Cats.some(c => c.value === activeSocialFilter);
    const activeExtraObj = isExtraActive ? allCats.find(c => c.value === activeSocialFilter) : null;

    let list = socList;
    if (activeSocialFilter !== "all") {
      list = socList.filter(s => (s.social || []).includes(activeSocialFilter));
    }
    if (!isTutorOnly() && activeSocialTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeSocialTutorFilter);
    }

    const filterButtons = `
      <div class="subtabs-pills mb-16">
        <button type="button" class="subtab-btn ${activeSocialFilter === 'all' ? 'active' : ''}" onclick="setSocialFilter('all')">${t("Все", "Barçasi")} (${socList.length})</button>
        ${first5Cats.map(c => {
          const cnt = socList.filter(s => (s.social || []).includes(c.value)).length;
          return `<button type="button" class="subtab-btn ${activeSocialFilter === c.value ? 'active' : ''}" onclick="setSocialFilter('${c.value.replace(/'/g, "\'")}')">${c.label} (${cnt})</button>`;
        }).join("")}
        ${activeExtraObj ? `<button type="button" class="subtab-btn active" onclick="setSocialFilter('${activeExtraObj.value.replace(/'/g, "\'")}')">${activeExtraObj.label} (${socList.filter(s => (s.social || []).includes(activeExtraObj.value)).length})</button>` : ""}
        ${extraCats.length > 0 ? `
          <div class="tg-all-tags-dropdown" id="socialOtherCatsFilterDropdown">
            <button type="button" class="tg-all-tags-trigger" onclick="toggleSocialOtherCatsFilterDropdown(event)">
              <span>${t("Другие категории", "Boşqa toifalar")}</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
            </button>
            <div class="tg-all-tags-menu" onclick="event.stopPropagation()">
              <input type="text" id="socialFilterSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск категории...", "Toifa qidiriş...")}" oninput="renderSocialFilterSearchList()" />
              <div id="socialFilterSearchList" class="tg-tag-search-list"></div>
            </div>
          </div>
        ` : ""}
        <button type="button" class="btn-export" style="height:38px; margin-left:auto;" onclick="exportSubtabStudentsToCsv('social')" title="${t("Скачать текущий список в CSV для Excel", "Joriy röyxatni Excel uçun CSV formatida yuklab oliş")}">
          ${getBrandIconSvg("excel", 18, 18)}
          <span>${t("Excel / CSV", "Excel / CSV")}</span>
        </button>
      </div>
    `;

    if (!socList.length) {
      area.innerHTML = `${filterButtons}<div class="empty-state">${t(
        "Студенты социально уязвимых категорий пока не добавлены. Отметьте категории в карточке студента.",
        "Ijtimoiy himoyaga muhtoj toifadagi talabalar hali qöşilmagan. Talaba kartasida toifalarni belgilang."
      )}</div>`;
      return;
    }

    if (!list.length) {
      area.innerHTML = `${filterButtons}<div class="empty-state">${t(
        "По выбранной категории студентов пока нет.",
        "Tanlangan toifa böyiça talabalar hozirça yöq."
      )}</div>`;
      return;
    }

    const socialTutorBanner = renderSubtabTutorBanner("social", activeSocialTutorFilter);
    area.innerHTML = `
      ${filterButtons}
      ${socialTutorBanner}
      <div class="cards-grid-3">
        ${list.map(s => {
          const tutorPillHtml = renderCardTutorPill("social", s, activeSocialTutorFilter);
          return `
          <div class="student-card">
            <div>
              <div class="st-name">${s.name}</div>
              <div class="st-meta">${s.group} • ${s.course} ${t("курс", "kurs")}</div>
              ${tutorPillHtml ? `<div style="margin-top:6px; margin-bottom:10px;">${tutorPillHtml}</div>` : `<div class="mb-12"></div>`}
              <div class="checkbox-chips">
                ${s.social.map(c => `<span class="badge-pill rent">${getLabelFromDict(SOCIAL_CATEGORIES, c)}</span>`).join("")}
              </div>
            </div>
            <div class="st-card-actions">
              <span class="st-meta">${s.phone || ""}</span>
              <button type="button" class="btn-link-orange" onclick="openStudentModal('${s.id}')">${t("Открыть", "Oçiş")}</button>
            </div>
          </div>
        `;
        }).join("")}
      </div>
    `;
    return;
  }

  if (activeStudentSubtab === "volunteers") {
    const vols = students.filter(s => getStudentVolunteers(s).length > 0);
    const activeDirs = getAllVolunteerDirections()
      .filter(d => d.value !== "Не состоит")
      .map(d => ({ ...d, count: vols.filter(s => getStudentVolunteers(s).includes(d.value)).length }))
      .sort((a, b) => b.count - a.count);

    const top3Dirs = activeDirs.slice(0, 3);
    const extraDirs = activeDirs.slice(3);
    window._volExtraDirsCache = extraDirs;

    const isExtraActive = activeVolunteerFilter !== "all" && !top3Dirs.some(d => d.value === activeVolunteerFilter);
    const activeExtraObj = isExtraActive ? activeDirs.find(d => d.value === activeVolunteerFilter) : null;

    let list = vols;
    if (activeVolunteerFilter !== "all") {
      list = list.filter(s => getStudentVolunteers(s).includes(activeVolunteerFilter));
    }
    if (activeVolunteerLangFilter !== "all") {
      list = list.filter(s => getStudentLanguages(s).includes(activeVolunteerLangFilter));
    }
    if (!isTutorOnly() && activeVolunteerTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeVolunteerTutorFilter);
    }

    const activeLangLabel = activeVolunteerLangFilter === "all"
      ? t("Язык: Все", "Til: Barçasi")
      : `${t("Язык", "Til")}: ${getLabelFromDict(VOLUNTEER_LANGUAGES, activeVolunteerLangFilter)}`;

    const filterButtons = `
      <div class="subtabs-pills mb-16">
        <button type="button" class="subtab-btn ${activeVolunteerFilter === 'all' ? 'active' : ''}" onclick="setVolunteerFilter('all')">${t("Все", "Barçasi")} (${vols.length})</button>
        ${top3Dirs.map(d => `
          <button type="button" class="subtab-btn ${activeVolunteerFilter === d.value ? 'active' : ''}" onclick="setVolunteerFilter('${d.value.replace(/'/g, "\\'")}')">${d.label} (${d.count})</button>
        `).join("")}
        ${activeExtraObj ? `<button type="button" class="subtab-btn active" onclick="setVolunteerFilter('${activeExtraObj.value.replace(/'/g, "\\'")}')">${activeExtraObj.label} (${activeExtraObj.count})</button>` : ""}
        ${extraDirs.length > 0 ? `
          <div class="tg-all-tags-dropdown" id="volOtherDirsDropdown">
            <button type="button" class="tg-all-tags-trigger" onclick="toggleVolOtherDirsDropdown(event)">
              <span>${t("Другие направления", "Boşqa yönalişlar")} (${extraDirs.length})</span>
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
            </button>
            <div class="tg-all-tags-menu" onclick="event.stopPropagation()">
              <input type="text" id="volFilterSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск направления...", "Yönaliş qidiriş...")}" oninput="renderVolFilterSearchList()" />
              <div id="volFilterSearchList" class="tg-tag-search-list"></div>
            </div>
          </div>
        ` : ""}
        <div class="tg-all-tags-dropdown" id="volLangFilterDropdown">
          <button type="button" class="tg-all-tags-trigger ${activeVolunteerLangFilter !== 'all' ? 'active' : ''}" style="${activeVolunteerLangFilter !== 'all' ? 'border-color:var(--accent); color:var(--accent);' : ''}" onclick="toggleVolLangFilterDropdown(event)">
            <span>${activeLangLabel}</span>
            <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
          </button>
          <div class="tg-all-tags-menu" onclick="event.stopPropagation()">
            <input type="text" id="volLangFilterSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск языка...", "Til qidiriş...")}" oninput="renderVolLangFilterSearchList()" />
            <div id="volLangFilterSearchList" class="tg-tag-search-list"></div>
          </div>
        </div>
        <button type="button" class="btn-export" style="height:38px; margin-left:auto;" onclick="exportSubtabStudentsToCsv('volunteers')" title="${t("Скачать текущий список в CSV для Excel", "Joriy röyxatni Excel uçun CSV formatida yuklab oliş")}">
          ${getBrandIconSvg("excel", 18, 18)}
          <span>${t("Excel / CSV", "Excel / CSV")}</span>
        </button>
      </div>
    `;

    if (!vols.length) {
      area.innerHTML = `${filterButtons}<div class="empty-state">${t(
        "Группы волонтеров пока пусты. Назначьте направление в карточке студента.",
        "Volontyorlar guruhi hozirça böş. Talaba kartasida yönalişni belgilang."
      )}</div>`;
      return;
    }

    if (!list.length) {
      area.innerHTML = `${filterButtons}<div class="empty-state">${t(
        "По выбранным фильтрам волонтеров не найдено.",
        "Tanlangan filtrlar böyiça volontyorlar topilmadi."
      )}</div>`;
      return;
    }

    const volTutorBanner = renderSubtabTutorBanner("volunteers", activeVolunteerTutorFilter);
    area.innerHTML = `
      ${filterButtons}
      ${volTutorBanner}
      <div class="cards-grid-3">
        ${list.map(s => {
          const dirs = getStudentVolunteers(s);
          const langs = getStudentLanguages(s);
          const tutorPillHtml = renderCardTutorPill("volunteers", s, activeVolunteerTutorFilter);
          return `
            <div class="student-card">
              <div>
                <div class="st-name">${s.name}</div>
                <div class="st-meta">${s.group} • ${s.course} ${t("курс", "kurs")}</div>
                ${tutorPillHtml ? `<div style="margin-top:6px; margin-bottom:10px;">${tutorPillHtml}</div>` : `<div class="mb-12"></div>`}
                <div class="checkbox-chips">
                  ${dirs.map(v => `<span class="badge-pill rel">${getLabelFromDict(VOLUNTEER_DIRECTIONS, v)}</span>`).join("")}
                </div>
                ${langs.length ? `
                  <div class="checkbox-chips mt-6">
                    ${langs.map(l => `<span class="badge-pill lang-pill">${getLabelFromDict(VOLUNTEER_LANGUAGES, l)}</span>`).join("")}
                  </div>
                ` : ""}
              </div>
              <div class="st-card-actions">
                <span class="st-meta">${s.phone || ""}</span>
                <button type="button" class="btn-link-orange" onclick="openStudentModal('${s.id}')">${t("Изменить", "Tahrirlaş")}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    return;
  }

  if (activeStudentSubtab === "employment") {
    const employedList = students.filter(s => s.employed === true);
    const unemployedList = students.filter(s => !s.employed);

    let list = students;
    if (activeEmploymentFilter === "employed") list = employedList;
    if (activeEmploymentFilter === "unemployed") list = unemployedList;
    if (!isTutorOnly() && activeEmploymentTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeEmploymentTutorFilter);
    }

    const filterButtons = `
      <div class="subtabs-pills mb-16">
        <button type="button" class="subtab-btn ${activeEmploymentFilter === 'all' ? 'active' : ''}" onclick="activeEmploymentFilter='all'; renderStudentsSection()">${t("Все", "Barçasi")} (${students.length})</button>
        <button type="button" class="subtab-btn ${activeEmploymentFilter === 'employed' ? 'active' : ''}" onclick="activeEmploymentFilter='employed'; renderStudentsSection()">${t("Трудоустроенные", "Iş bilan bandlar")} (${employedList.length})</button>
        <button type="button" class="subtab-btn ${activeEmploymentFilter === 'unemployed' ? 'active' : ''}" onclick="activeEmploymentFilter='unemployed'; renderStudentsSection()">${t("Не трудоустроенные", "Işlamaydiganlar")} (${unemployedList.length})</button>
        <button type="button" class="btn-export" style="height:38px; margin-left:auto;" onclick="exportSubtabStudentsToCsv('employment')" title="${t("Скачать текущий список в CSV для Excel", "Joriy röyxatni Excel uçun CSV formatida yuklab oliş")}">
          ${getBrandIconSvg("excel", 18, 18)}
          <span>${t("Excel / CSV", "Excel / CSV")}</span>
        </button>
      </div>
    `;

    if (!list.length) {
      area.innerHTML = `${filterButtons}<div class="empty-state">${t(
        "По выбранному фильтру студентов не найдено.",
        "Tanlangan filtr böyiça talabalar topilmadi."
      )}</div>`;
      return;
    }

    const empTutorBanner = renderSubtabTutorBanner("employment", activeEmploymentTutorFilter);
    area.innerHTML = `
      ${filterButtons}
      ${empTutorBanner}
      <div class="cards-grid-3">
        ${list.map(s => {
          const workDetails = s.employed ? `
            <div class="roommates-panel">
              <div><strong>${t("Организация", "Taşkilot")}:</strong> ${s.empOrg || "—"}</div>
              <div><strong>${t("Должность", "Lavozim")}:</strong> ${s.empPosition || "—"}</div>
              <div><strong>${t("Адрес", "Manzil")}:</strong> ${s.empAddress || "—"}</div>
              <div><strong>${t("Руководитель", "Rahbar")}:</strong> ${s.empBossName || "—"} ${s.empBossPhone ? `(${s.empBossPhone})` : ""}</div>
              <div><strong>${t("График", "Iş vaqti")}:</strong> ${s.empTimeFrom || "—"} – ${s.empTimeTo || "—"}</div>
              <div><strong>${t("Зарплата", "Maoş")}:</strong> ${formatSalaryUZS(s.empSalary)}</div>
            </div>
          ` : `
            <div class="roommates-panel">
              <div style="color:var(--text-muted)">${t("Студент в настоящее время не трудоустроен", "Talaba hozirgi vaqtda iş bilan band emas")}</div>
            </div>
          `;

          const tutorPillHtml = renderCardTutorPill("employment", s, activeEmploymentTutorFilter);
          return `
            <div class="student-card">
              <div>
                <div class="st-card-top">
                  <div>
                    <div class="st-name">${s.name}</div>
                    <div class="st-meta">${s.group} • ${s.course} ${t("курс", "kurs")}</div>
                    ${tutorPillHtml ? `<div style="margin-top:6px;">${tutorPillHtml}</div>` : ""}
                  </div>
                  ${s.employed
                    ? `<span class="badge-pill work">${t("Трудоустроен", "Işlaydi")}</span>`
                    : `<span class="badge-pill unemployed">${t("Не трудоустроен", "Işlamaydi")}</span>`}
                </div>
                ${workDetails}
              </div>
              <div class="st-card-actions">
                <span class="st-meta">${s.phone || ""}</span>
                <button type="button" class="btn-link-orange" onclick="openStudentModal('${s.id}')">${t("Изменить", "Tahrirlaş")}</button>
              </div>
            </div>
          `;
        }).join("")}
      </div>
    `;
    return;
  }

  if (activeStudentSubtab === "schedule") {
    area.innerHTML = `
      <div class="bento-card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("Расписание занятий групп (парсинг tyutor.hemis.uz)", "Guruhlar dars jadvali (tyutor.hemis.uz)")}</h3>
            <p class="card-sub">${t("Актуальная сетка пар, аудиторий и преподавателей прикрепленных групп", "Biriktirilgan guruhlarning joriy dars jadvali, auditoriyalari va öqituvçilari")}</p>
          </div>
          <button type="button" class="btn-blue" onclick="openHemisImportModal()">${t("Обновить расписание", "Jadvalni yangilaş")}</button>
        </div>
        ${appState.schedule.length ? `
          <table class="data-table">
            <thead><tr><th>${t("Группа", "Guruh")}</th><th>${t("Пара / Время", "Juftlik / Vaqt")}</th><th>${t("Дисциплина", "Fan")}</th><th>${t("Аудитория", "Auditoriya")}</th><th>${t("Преподаватель", "Öqituvçi")}</th></tr></thead>
            <tbody>
              ${appState.schedule.map(row => `<tr><td><strong>${row.group}</strong></td><td>${row.time}</td><td>${row.subject}</td><td>${row.room}</td><td>${row.teacher}</td></tr>`).join("")}
            </tbody>
          </table>
        ` : `<div class="empty-state">${t("Расписание еще не загружено из HEMIS.", "Dars jadvali hali HEMIS dan yuklanmagan.")}</div>`}
      </div>
    `;
  }
}



// ==================== ПОИСК И ФИЛЬТРЫ ВО ВКЛАДКЕ «ВСЕ СТУДЕНТЫ» ====================
function onStudentSearchInput(val) {
  studentListFilters.search = val || "";
  renderStudentsAllTable();
}

function toggleStudentLeadersFilter() {
  studentListFilters.leadersOnly = !studentListFilters.leadersOnly;
  const btn = document.getElementById("stLeadersOnlyBtn");
  if (btn) btn.classList.toggle("active", studentListFilters.leadersOnly);
  paginationState.students = 1;
  renderStudentsAllTable();
}

function resetStudentListFilters() {
  studentListFilters = { search: "", leadersOnly: false, qalqonOnly: false, tutors: [], course: "all", group: "all", gender: "all", risk: "all" };
  const qBtn = document.getElementById("stQalqonOnlyBtn"); if (qBtn) qBtn.classList.remove("active");
  selectedStudentIds.clear();
  stFilterTutorSearch = "";
  const inp = document.getElementById("stAllSearchInput");
  if (inp) inp.value = "";
  const btn = document.getElementById("stLeadersOnlyBtn");
  if (btn) btn.classList.remove("active");
  renderStudentListFilterControls();
  renderStudentsAllTable();
}

function getStFilterUserGroups(u) {
  const invalid = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  if (!u || !u.groups) return [];
  return String(u.groups).split(",").map(g => g.trim()).filter(g => g && !invalid.has(g));
}

function getStFilterTutorCourse(u) {
  if (!u) return "";
  if (u.course) return String(u.course);
  const stCourses = [...new Set((appState.students || []).filter(s => s.tutorId === u.id && s.course).map(s => String(s.course)))];
  return stCourses.length === 1 ? stCourses[0] : "";
}

function filterStudentsByTutorClick(tutorId) {
  if (!tutorId || isTutorOnly()) return;
  if (studentListFilters.tutors.length === 1 && studentListFilters.tutors[0] === tutorId) {
    studentListFilters.tutors = [];
    studentListFilters.course = "all";
    studentListFilters.group = "all";
  } else {
    studentListFilters.tutors = [tutorId];
    const trObj = appState.users.find(u => u.id === tutorId);
    const tc = getStFilterTutorCourse(trObj);
    if (tc) studentListFilters.course = tc;
    const trGroups = getStFilterUserGroups(trObj);
    if (studentListFilters.group !== "all" && !trGroups.includes(studentListFilters.group)) {
      studentListFilters.group = "all";
    }
  }
  paginationState.students = 1;
  renderStudentListFilterControls();
  renderStudentsAllTable();
}

function toggleStFilterTutor(tutorId) {
  const arr = studentListFilters.tutors || [];
  if (arr.includes(tutorId)) {
    studentListFilters.tutors = arr.filter(id => id !== tutorId);
    if (studentListFilters.tutors.length === 0) {
      studentListFilters.course = "all";
      studentListFilters.group = "all";
    }
  } else {
    studentListFilters.tutors = [...arr, tutorId];
  }
  paginationState.students = 1;
  renderStudentListFilterControls(true);
  renderStudentsAllTable();
}

function formatStFilterTutorTrigger() {
  const selected = studentListFilters.tutors || [];
  if (!selected.length) return t("Все тюторы", "Barça tyutorlar");
  if (selected.length === 1) {
    const u = appState.users.find(x => x.id === selected[0]);
    return u ? u.name : t("1 тютор", "1 tyutor");
  }
  return `${t("Тюторы", "Tyutorlar")}: ${selected.length}`;
}

function getStFilterTutorsForCourse() {
  const allTutors = appState.users.filter(u => u.role === "tutor");
  if (studentListFilters.course === "all") return allTutors;
  return allTutors.filter(tr => {
    const tc = getStFilterTutorCourse(tr);
    if (tc) return tc === String(studentListFilters.course);
    return (appState.students || []).some(s => s.tutorId === tr.id && String(s.course) === String(studentListFilters.course));
  });
}

function renderStFilterTutorOptions() {
  const listEl = document.getElementById("stFilterTutorOptions");
  const inp = document.getElementById("stFilterTutorSearchInput");
  if (!listEl) return;

  stFilterTutorSearch = inp ? inp.value : "";
  const q = stFilterTutorSearch.trim().toLowerCase();
  const tutors = getStFilterTutorsForCourse();
  const matched = q
    ? tutors.filter(tr => (tr.name || "").toLowerCase().includes(q) || (tr.login || "").toLowerCase().includes(q))
    : tutors;

  if (!matched.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = matched.map(tr => {
    const checked = (studentListFilters.tutors || []).includes(tr.id);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleStFilterTutor('${tr.id}')" />
        <span>${tr.name}</span>
      </label>
    `;
  }).join("");
}

function renderStudentListFilterControls(keepTutorOpen = false) {
  const allTutors = appState.users.filter(u => u.role === "tutor");
  const allCoursesList = ["1", "2", "3", "4"];

  // Если выбрана конкретная группа — автоматически подтягиваем её тютора и курс
  if (studentListFilters.group !== "all") {
    const ownerTutor = allTutors.find(tr => getStFilterUserGroups(tr).includes(studentListFilters.group));
    if (ownerTutor) {
      if (!isTutorOnly()) studentListFilters.tutors = [ownerTutor.id];
      const tc = getStFilterTutorCourse(ownerTutor);
      if (tc) studentListFilters.course = tc;
    } else {
      const stMatch = (appState.students || []).find(s => s.group === studentListFilters.group);
      if (stMatch) {
        if (!isTutorOnly() && stMatch.tutorId) studentListFilters.tutors = [stMatch.tutorId];
        if (stMatch.course) studentListFilters.course = String(stMatch.course);
      }
    }
  }

  // Если выбран курс (и не выбраны конкретные тюторы другого курса), отфильтровываем список тюторов
  const tutorsForCourse = getStFilterTutorsForCourse();
  if (!isTutorOnly() && studentListFilters.tutors.length > 0 && studentListFilters.course !== "all") {
    const allowedIds = new Set(tutorsForCourse.map(tr => tr.id));
    studentListFilters.tutors = studentListFilters.tutors.filter(id => allowedIds.has(id));
  }

  // Определяем целевых тюторов для зависимых списков курсов и групп
  let targetTutors = [];
  if (isTutorOnly()) {
    targetTutors = [currentUser];
  } else if (studentListFilters.tutors.length > 0) {
    targetTutors = appState.users.filter(u => studentListFilters.tutors.includes(u.id));
  } else {
    targetTutors = tutorsForCourse;
  }

  // 2. Фильтр курсов: при выбранных тюторах неактуальные курсы помечаются неактивными
  let availableCourses = [];
  if (isTutorOnly() || studentListFilters.tutors.length > 0) {
    const cSet = new Set();
    targetTutors.forEach(tr => {
      const tc = getStFilterTutorCourse(tr);
      if (tc) {
        cSet.add(tc);
      } else {
        (appState.students || []).filter(s => s.tutorId === tr.id && s.course).forEach(s => cSet.add(String(s.course)));
      }
    });
    availableCourses = [...cSet].sort();
  }

  let courseOpts = [];
  if ((isTutorOnly() || studentListFilters.tutors.length > 0) && availableCourses.length === 1) {
    studentListFilters.course = availableCourses[0];
    courseOpts = allCoursesList.map(c => ({
      value: c,
      label: `${c} ${t("курс", "kurs")}`,
      disabled: c !== availableCourses[0]
    }));
  } else if ((isTutorOnly() || studentListFilters.tutors.length > 0) && availableCourses.length > 1) {
    if (studentListFilters.course !== "all" && !availableCourses.includes(String(studentListFilters.course))) {
      studentListFilters.course = "all";
    }
    courseOpts = [{ value: "all", label: t("Все курсы", "Barça kurslar") }]
      .concat(allCoursesList.map(c => ({
        value: c,
        label: `${c} ${t("курс", "kurs")}`,
        disabled: !availableCourses.includes(c)
      })));
  } else {
    courseOpts = [{ value: "all", label: t("Все курсы", "Barça kurslar") }]
      .concat(allCoursesList.map(c => ({ value: c, label: `${c} ${t("курс", "kurs")}` })));
  }

  // 1. Мультивыбор тюторов (рендерим после синхронизации курса, чтобы список тюторов сразу соответствовал курсу)
  const tutorWrap = document.getElementById("stFilterTutorWrap");
  if (tutorWrap && !isTutorOnly()) {
    const wasOpen = keepTutorOpen || tutorWrap.classList.contains("open");
    tutorWrap.innerHTML = `
      <div class="cs-trigger" onclick="toggleCustomSelect('stFilterTutorWrap'); setTimeout(() => { const i = document.getElementById('stFilterTutorSearchInput'); if(i) i.focus(); }, 30);">
        <span>${formatStFilterTutorTrigger()}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
      </div>
      <div class="cs-menu" onclick="event.stopPropagation()">
        <input type="text" id="stFilterTutorSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск тютора...", "Tyutor qidiriş...")}" value="${stFilterTutorSearch}" oninput="renderStFilterTutorOptions()" />
        <div id="stFilterTutorOptions" class="tg-tag-search-list"></div>
      </div>
    `;
    if (wasOpen) tutorWrap.classList.add("open");
    renderStFilterTutorOptions();
  }

  renderCustomSelect("stFilterCourseWrap", courseOpts, studentListFilters.course, (val) => {
    studentListFilters.course = val;
    if (!isTutorOnly() && val !== "all") {
      studentListFilters.tutors = (studentListFilters.tutors || []).filter(id => {
        const tr = appState.users.find(u => u.id === id);
        const tc = getStFilterTutorCourse(tr);
        return tc ? tc === String(val) : (appState.students || []).some(s => s.tutorId === id && String(s.course) === String(val));
      });
      if (studentListFilters.group !== "all") {
        const ownerTr = allTutors.find(tr => getStFilterUserGroups(tr).includes(studentListFilters.group));
        if (!ownerTr || getStFilterTutorCourse(ownerTr) !== String(val)) {
          studentListFilters.group = "all";
        }
      }
    } else if (val === "all") {
      studentListFilters.group = "all";
    }
    paginationState.students = 1;
    renderStudentListFilterControls();
    renderStudentsAllTable();
  });

  // 3. Фильтр групп (синхронизирован и с тюторами, и с курсом)
  const gSet = new Set();
  const groupSourceTutors = isTutorOnly()
    ? [currentUser]
    : (studentListFilters.tutors.length > 0 ? targetTutors : getStFilterTutorsForCourse());
  groupSourceTutors.forEach(tr => getStFilterUserGroups(tr).forEach(g => gSet.add(g)));
  const availableGroups = [...gSet].sort((a, b) => a.localeCompare(b));
  if (studentListFilters.group !== "all" && !availableGroups.includes(studentListFilters.group)) {
    studentListFilters.group = "all";
  }
  const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(availableGroups.map(g => ({ value: g, label: g })));
  renderCustomSelect("stFilterGroupWrap", groupOpts, studentListFilters.group, (val) => {
    studentListFilters.group = val;
    if (val !== "all") {
      const ownerTutor = allTutors.find(tr => getStFilterUserGroups(tr).includes(val));
      if (ownerTutor) {
        if (!isTutorOnly()) studentListFilters.tutors = [ownerTutor.id];
        const tc = getStFilterTutorCourse(ownerTutor);
        if (tc) studentListFilters.course = tc;
      }
    }
    paginationState.students = 1;
    renderStudentListFilterControls();
    renderStudentsAllTable();
  });

  // 4. Фильтр по полу
  const genderOpts = [
    { value: "all", label: t("Пол: Все", "Jinsi: Barça") },
    { value: "М", label: t("Мужской (М)", "Erkak (E)") },
    { value: "Ж", label: t("Женский (Ж)", "Ayol (A)") }
  ];
  renderCustomSelect("stFilterGenderWrap", genderOpts, studentListFilters.gender, (val) => {
    studentListFilters.gender = val;
    paginationState.students = 1;
    renderStudentListFilterControls();
    renderStudentsAllTable();
  });
}

function renderStudentMonitoringBadgesHtml(studentId) {
  const badges = [];
  const activeMon = (appState.monitoring || []).find(m => m.studentId === studentId && m.status === "active");
  if (activeMon) {
    badges.push(`<button type="button" class="user-role-pill role-tutor clickable" onclick="jumpToDiaryRecord('monitoring', '${activeMon.id}')" title="${t("Перейти к записи мониторинга", "Monitoring qaydigа ötiş")}">${t("Учет у тютора", "Tyutor nazoratida")}</button>`);
  }
  const activePsych = (appState.psychLogs || []).find(x => x.studentId === studentId && x.status !== "archived");
  if (activePsych) {
    badges.push(`<button type="button" class="user-role-pill role-psychologist clickable" onclick="jumpToDiaryRecord('psych', '${activePsych.id}')" title="${t("Перейти к психологическим беседам", "Psixologik suhbatlarga ötiş")}">${t("Учет у психолога", "Psixolog nazoratida")}</button>`);
  }
  const activePrev = (appState.preventiveLogs || []).find(x => x.studentId === studentId && x.status !== "archived");
  if (activePrev) {
    badges.push(`<button type="button" class="user-role-pill role-inspector clickable" onclick="jumpToDiaryRecord('preventive', '${activePrev.id}')" title="${t("Перейти к профилактическим беседам", "Profilaktik suhbatlarga ötiş")}">${t("Учет у инспектора", "Inspektor nazoratida")}</button>`);
  }
  const activeSport = (appState.sportLogs || []).find(x => (x.studentIds || []).includes(studentId) || x.studentId === studentId);
  if (activeSport) {
    badges.push(`<button type="button" class="user-role-pill role-tutor clickable" style="--rc:#0284c7; --rc-bg:rgba(2,132,199,0.1); --rc-bd:rgba(2,132,199,0.28);" onclick="jumpToDiaryRecord('sport', '${activeSport.id}')">${t("Спорт-клуб", "Sport klubi")}</button>`);
  }
  const activeDp = (appState.dormPedagogueLogs || []).find(x => (x.studentIds || []).includes(studentId) || x.studentId === studentId);
  if (activeDp) {
    badges.push(`<button type="button" class="user-role-pill role-management clickable" onclick="jumpToDiaryRecord('dorm_pedagogue', '${activeDp.id}')">${t("Педагог ТТЖ", "TTJ pedagogi")}</button>`);
  }
  const activeWc = (appState.womensCouncilLogs || []).find(x => (x.studentIds || []).includes(studentId) || x.studentId === studentId);
  if (activeWc) {
    badges.push(`<button type="button" class="user-role-pill role-womens_council clickable" onclick="jumpToDiaryRecord('womens_council', '${activeWc.id}')">${t("Женсовет", "Xotin-qizlar kengaşi")}</button>`);
  }
  if (!badges.length) return '<span class="st-meta">—</span>';
  return `<div class="st-mon-badges-stack">${badges.join("")}</div>`;
}

function jumpToDiaryRecord(tabKey, recId) {
  if (!recId) return;
  activeDiarySubtab = tabKey;

  if (tabKey === "monitoring") {
    activeMonitoringFilter = "active";
    monListFilters = { search: "", tutors: [], groups: [], categories: [], dateFrom: "", dateTo: "" };
    const fullList = (isTutorOnly()
      ? (appState.monitoring || []).filter(m => m.tutorId === currentUser.id)
      : (appState.monitoring || [])
    ).filter(m => m.status === "active");
    const idx = fullList.findIndex(m => m.id === recId);
    if (idx !== -1) {
      paginationState.monitoring = Math.floor(idx / (PAGE_LIMITS.monitoring || 10)) + 1;
    } else {
      paginationState.monitoring = 1;
    }
  } else if (tabKey === "psych") {
    activePsychStatusFilter = "active";
    psychListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };
  } else if (tabKey === "preventive") {
    activePreventiveStatusFilter = "active";
    preventiveListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };
  } else if (tabKey === "dorm") {
    dormListFilters = { search: "", tutors: [], rooms: [], categories: [], dateFrom: "", dateTo: "" };
  } else if (tabKey === "rent") {
    rentListFilters = { search: "", tutors: [], categories: [], dateFrom: "", dateTo: "" };
  } else if (["sport", "dorm_pedagogue", "womens_council"].includes(tabKey)) {
    specialDiaryFilters[tabKey] = { search: "", author: "all", category: "all", dateFrom: "", dateTo: "" };
  }

  switchTab("diaries");

  setTimeout(() => {
    const card = document.querySelector(`.diary-card[data-diary-rec-id="${recId}"]`);
    if (card) {
      card.scrollIntoView({ behavior: "smooth", block: "center" });
      card.classList.remove("diary-card-highlight");
      void card.offsetWidth;
      card.classList.add("diary-card-highlight");
      setTimeout(() => card.classList.remove("diary-card-highlight"), 1900);
    }
  }, 80);
}

function getFilteredStudentsForTable() {
  let list = getRoleScopedStudents();
  const q = (studentListFilters.search || "").trim().toLowerCase();

  if (!isTutorOnly() && studentListFilters.tutors.length > 0) {
    list = list.filter(s => studentListFilters.tutors.includes(s.tutorId));
  }
  if (studentListFilters.course !== "all") {
    list = list.filter(s => String(s.course) === String(studentListFilters.course));
  }
  if (studentListFilters.group !== "all") {
    list = list.filter(s => s.group === studentListFilters.group);
  }
  if (studentListFilters.leadersOnly) {
    list = list.filter(s => s.isLeader === true);
  }
  if (studentListFilters.qalqonOnly) {
    list = list.filter(s => s.isQalqon === true);
  }
  if (studentListFilters.gender !== "all") {
    list = list.filter(s => s.gender === studentListFilters.gender);
  }
  if (studentListFilters.risk && studentListFilters.risk !== "all") {
    list = list.filter(s => computeStudentRisk(s).level === studentListFilters.risk);
  }
  if (q) {
    list = list.filter(s =>
      (s.name || "").toLowerCase().includes(q) ||
      (s.group || "").toLowerCase().includes(q) ||
      (s.phone || "").toLowerCase().includes(q) ||
      (s.passport || "").toLowerCase().includes(q) ||
      (s.hemisId || "").toLowerCase().includes(q)
    );
  }
  return list;
}

function exportFilteredStudentsToCsv() {
  exportStudentsListToCsv(getFilteredStudentsForTable(), "students");
}

function exportSubtabStudentsToCsv(subtab) {
  const students = getRoleScopedStudents();
  let list = [];
  if (subtab === "housing") {
    list = students;
    if (activeHousingFilter !== "all") {
      list = students.filter(s => s.housingType === activeHousingFilter);
    }
    if (!isTutorOnly() && activeHousingTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeHousingTutorFilter);
    }
    const roomInput = document.getElementById("dormRoomSearchInput");
    const roomQuery = (roomInput ? roomInput.value : "").trim().toLowerCase();
    if (activeHousingFilter === "dorm" && roomQuery) {
      list = list.filter(s => String(s.room || "").toLowerCase().includes(roomQuery));
    }
  } else if (subtab === "social") {
    const socList = students.filter(s => Array.isArray(s.social) && s.social.length > 0);
    list = activeSocialFilter === "all"
      ? socList
      : socList.filter(s => (s.social || []).includes(activeSocialFilter));
    if (!isTutorOnly() && activeSocialTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeSocialTutorFilter);
    }
  } else if (subtab === "volunteers") {
    const vols = students.filter(s => getStudentVolunteers(s).length > 0);
    list = activeVolunteerFilter === "all"
      ? vols
      : vols.filter(s => getStudentVolunteers(s).includes(activeVolunteerFilter));
    if (activeVolunteerLangFilter !== "all") {
      list = list.filter(s => getStudentLanguages(s).includes(activeVolunteerLangFilter));
    }
    if (!isTutorOnly() && activeVolunteerTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeVolunteerTutorFilter);
    }
  } else if (subtab === "employment") {
    if (activeEmploymentFilter === "employed") {
      list = students.filter(s => s.employed === true);
    } else if (activeEmploymentFilter === "unemployed") {
      list = students.filter(s => !s.employed);
    } else {
      list = students;
    }
    if (!isTutorOnly() && activeEmploymentTutorFilter !== "all") {
      list = list.filter(s => s.tutorId === activeEmploymentTutorFilter);
    }
  }
  exportStudentsListToCsv(list, subtab);
}

function exportStudentsListToCsv(list, fileSuffix = "students") {
  if (!list.length) {
    showToast(t("Нет студентов для выгрузки", "Yuklab oliş uçun talabalar topilmadi"));
    return;
  }

  const esc = (v) => {
    const str = String(v === undefined || v === null ? "" : v).replace(/\r?\n/g, " ");
    return `"${str.replace(/"/g, '""')}"`;
  };

  const housingLabel = (type) => {
    if (type === "dorm") return t("Общежитие", "Yotoqxona");
    if (type === "rent") return t("Съемная квартира", "Ijara xonadon");
    if (type === "relatives") return t("У родственников", "Qarindoşinikida");
    return t("Свой дом", "Öz uyi");
  };

  const getMonStatusText = (studentId) => {
    const parts = [];
    if ((appState.monitoring || []).some(m => m.studentId === studentId && m.status === "active")) {
      parts.push(t("Учет у тютора", "Tyutor nazoratida"));
    }
    if ((appState.psychLogs || []).some(x => x.studentId === studentId && x.status !== "archived")) {
      parts.push(t("Учет у психолога", "Psixolog nazoratida"));
    }
    if ((appState.preventiveLogs || []).some(x => x.studentId === studentId && x.status !== "archived")) {
      parts.push(t("Учет у инспектора", "Inspektor nazoratida"));
    }
    return parts.join(", ");
  };

  const headers = [
    "№",
    t("Ф.И.О.", "F.I.Ş."),
    t("Староста", "Sardor"),
    t("Группа", "Guruh"),
    t("Курс", "Kurs"),
    t("Пол", "Jinsi"),
    t("Форма обучения", "Ta’lim şakli"),
    t("Телефон", "Telefon"),
    t("Паспорт", "Pasport"),
    t("ПИНФЛ", "JŞŞIR"),
    "HEMIS ID",
    t("Регион", "Hudud"),
    t("Тип жилья", "Turar joy turi"),
    t("Комната / Адрес", "Xona / Manzil"),
    t("Учет в мониторинге", "Monitoring hisobi"),
    t("Социальные категории", "Ijtimoiy toifalar"),
    t("Волонтерство", "Volontyorlik"),
    t("Трудоустройство", "Bandlik"),
    t("Тютор", "Tyutor")
  ];

  const rows = list.map((s, idx) => {
    const tutor = (appState.users || []).find(u => u.id === s.tutorId);
    const addr = s.housingType === "dorm"
      ? (s.room ? `${t("Комн.", "Xona")} ${s.room}` : "")
      : (s.address || "");
    const socStr = (s.social || []).map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ");
    const volStr = getStudentVolunteers(s).map(v => getLabelFromDict(VOLUNTEER_DIRECTIONS, v)).join(", ");
    const empStr = s.employed
      ? `${t("Трудоустроен", "Işlaydi")}${s.empOrg ? ` (${s.empOrg})` : ""}`
      : t("Не трудоустроен", "Işlamaydi");

    return [
      idx + 1,
      s.name || "",
      s.isLeader ? t("Да", "Ha") : "",
      s.group || "",
      s.course || "",
      formatGenderShort(s.gender),
      getLabelFromDict(STUDY_FORMS, s.studyForm || "contract"),
      s.phone || "",
      s.passport || "",
      s.pinfl || "",
      s.hemisId || "",
      s.region || "",
      housingLabel(s.housingType),
      addr,
      getMonStatusText(s.id),
      socStr,
      volStr,
      empStr,
      tutor ? tutor.name : ""
    ].map(esc).join(";");
  });

  const csvContent = "\uFEFF" + [headers.map(esc).join(";"), ...rows].join("\r\n");
  const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(URL.createObjectURL(blob), `mytutors_${fileSuffix}_${dateStr}.csv`);
  showToast(`${t("Выгружено студентов", "Yuklab olingan talabalar")}: ${list.length}`);
}

function renderStudentsAllTable() {
  const container = document.getElementById("studentsAllTableContainer");
  const quickRegBtn = document.getElementById("stQuickRegisterBtn");
  const resetBtn = document.getElementById("stFilterResetBtn");
  if (!container) return;

  const list = getFilteredStudentsForTable();
  const q = (studentListFilters.search || "").trim().toLowerCase();

  // Показываем кнопку «Зарегистрировать студента» рядом с поиском, если введено имя и совпадений нет
  if (quickRegBtn) {
    quickRegBtn.classList.toggle("hidden", !(q && list.length === 0));
  }

  // Показываем кнопку «Сбросить», если активен любой фильтр
  const hasActiveFilter = Boolean(
    q ||
    studentListFilters.leadersOnly ||
    studentListFilters.qalqonOnly ||
    studentListFilters.tutors.length > 0 ||
    (studentListFilters.course !== "all" && !(isTutorOnly() && currentUser && currentUser.course)) ||
    studentListFilters.group !== "all" ||
    studentListFilters.gender !== "all" ||
    (studentListFilters.risk && studentListFilters.risk !== "all")
  );
  if (resetBtn) {
    resetBtn.classList.toggle("hidden", !hasActiveFilter);
  }

  if (!list.length) {
    const emptyText = q
      ? t(`Студент «${studentListFilters.search.trim()}» не найден. Вы можете сразу зарегистрировать его.`, `«${studentListFilters.search.trim()}» topilmadi. Uni darhol röyxatdan ötkazişingiz mumkin.`)
      : t("Список студентов пуст или не соответствует выбранным фильтрам.", "Talabalar röyxati böş yoki tanlangan filtrlarga mos kelmadi.");
    container.innerHTML = `<div class="empty-state">${emptyText}</div>`;
    return;
  }

  const pg = paginateList(list, "students");
  window._lastStPg = pg;
  const pageIds = pg.items.map(s => s.id);
  const allPageSelected = pageIds.length > 0 && pageIds.every(id => selectedStudentIds.has(id));
  const canBulkEdit = canEditStudent(null);

  const riskBannerHtml = (studentListFilters.risk && studentListFilters.risk !== "all") ? `
    <div class="risk-filter-banner">
      <span>${t("Фильтр по уровню риска", "Xavf darajasi böyiça filtr")}: <strong>${studentListFilters.risk === "red" ? t("Высокий риск", "Yuqori xavf") : (studentListFilters.risk === "yellow" ? t("Средний риск", "Örta xavf") : t("Низкий риск", "Past xavf"))}</strong> (${list.length})</span>
      <button type="button" class="btn-export sm" onclick="studentListFilters.risk='all'; renderStudentsAllTable();">${t("Сбросить", "Tozalaş")}</button>
    </div>
  ` : "";

  const bulkBarHtml = (canBulkEdit && selectedStudentIds.size > 0) ? `
    <div class="st-bulk-bar">
      <div class="st-bulk-info">
        <span>${t("Выбрано студентов", "Tanlangan talabalar")}: <strong>${selectedStudentIds.size}</strong></span>
        <button type="button" class="btn-export sm" onclick="selectAllFilteredStudents()">${t("Выбрать все", "Barçasini tanlaş")} (${list.length})</button>
      </div>
      <div class="st-bulk-actions">
        <button type="button" class="btn-orange sm" onclick="bulkPromoteStudentsCourse()">+1 ${t("курс", "kurs")}</button>
        ${hasAdminPrivileges() ? `<button type="button" class="btn-blue sm" style="padding:7px 12px; font-size:12px; border-radius:10px;" onclick="openBulkTransferModal()">${t("Передать тютору", "Tyutorga ötkaziş")}</button>` : ""}
        <button type="button" class="btn-dark sm" style="padding:7px 12px; font-size:12px; border-radius:10px;" onclick="openBulkVolunteerModal()">${t("Волонтёрство", "Volontyorlik")}</button>
        <button type="button" class="btn-export sm" onclick="exportStudentsVcf(true)">${t("Контакты .vcf", "Kontaktlar .vcf")}</button>
        <button type="button" class="btn-export sm" onclick="selectedStudentIds.clear(); renderStudentsAllTable();">${t("Отмена", "Bekor qiliş")}</button>
      </div>
    </div>
  ` : "";

  container.innerHTML = `
    ${riskBannerHtml}
    ${bulkBarHtml}
    <div class="bento-card">
      <div class="table-responsive">
        <table class="data-table">
          <thead>
            <tr>
              ${canBulkEdit ? `<th style="width:34px; text-align:center;"><input type="checkbox" class="st-row-check" ${allPageSelected ? "checked" : ""} onchange="toggleSelectAllStudentsOnPage(this.checked)" title="${t("Выбрать всех на странице", "Sahifadagi barçasini tanlaş")}" /></th>` : ""}
              <th>${t("Ф.И.О.", "F.I.Ş.")}</th>
              <th>${t("Группа / Курс", "Guruh / Kurs")}</th>
              <th>${t("Пол", "Jinsi")}</th>
              <th>${t("Жилье", "Turar joy")}</th>
              <th>${t("Учет в мониторинге", "Monitoring hisobi")}</th>
              <th>${t("Тютор", "Tyutor")}</th>
              <th>${t("Телефон", "Telefon")}</th>
              <th></th>
            </tr>
          </thead>
          <tbody>
            ${pg.items.map(s => {
              const riskInfo = computeStudentRisk(s);
              const isChecked = selectedStudentIds.has(s.id);
              const tutor = appState.users.find(u => u.id === s.tutorId);
              const empBadge = s.employed
                ? `<span class="badge-pill work">${t("Трудоустроен", "Işlaydi")}${s.empOrg ? ` • ${s.empOrg}` : ""}</span>`
                : `<span class="badge-pill unemployed">${t("Не трудоустроен", "Işlamaydi")}</span>`;
              const isTutorActive = studentListFilters.tutors.includes(s.tutorId);
              const tutorCellHtml = tutor
                ? (isTutorOnly()
                    ? renderUserBadgeHtml(tutor)
                    : renderUserBadgeHtml(tutor, { clickable: true, active: isTutorActive, onclick: `filterStudentsByTutorClick('${tutor.id}')`, title: t("Фильтровать по этому тютору", "Uşbu tyutor böyiça filtrlaş") }))
                : "—";
              return `
                <tr>
                  ${canBulkEdit ? `<td style="text-align:center;"><input type="checkbox" class="st-row-check" ${isChecked ? "checked" : ""} onchange="toggleSelectStudentRow('${s.id}', this.checked)" /></td>` : ""}
                  <td>
                    <div class="st-name-with-thumb">
                      ${renderStudentThumbHtml(s)}
                      ${riskInfo.level !== "green" ? `<span class="risk-dot ${riskInfo.level}" title="${riskInfo.reasons.join(' • ').replace(/"/g, '&quot;')}"></span>` : ""}
                      ${renderStudentIncompleteDotHtml(s)}
                      <strong class="st-name-clickable" onclick="openStudentModal('${s.id}')">${s.name}</strong>
                      ${s.isLeader ? `<span class="st-leader-badge-icon" title="${t(`Староста группы ${s.group}`, `${s.group} guruhi sardori`)}">${LEADER_BADGE_SVG}</span>` : ""}
                      ${s.isQalqon ? `<span class="st-qalqon-badge-icon" title="Qalqon"><svg xmlns="http://www.w3.org/2000/svg" width="17" height="17" viewBox="0 0 24 24" fill="#10b981" stroke="#10b981" stroke-width="1.5"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/></svg></span>` : ""}
                    </div>
                  </td>
                  <td>${s.group} • ${s.course} ${t("курс", "kurs")}</td>
                  <td>${formatGenderShort(s.gender)}</td>
                  <td>${formatHousingBadge(s)}</td>
                  <td>${renderStudentMonitoringBadgesHtml(s.id)}</td>
                  <td>${tutorCellHtml}</td>
                  <td>${formatPhoneTgLink(s.phone)}</td>
                  <td style="text-align:right; white-space:nowrap;">
                    <div class="st-row-actions">
                      <button type="button" class="btn-doc-icon" onclick="exportStudentCardDocx('${s.id}')" title="${t("Скачать карточку студента (DOCX)", "Talaba kartoçkasini yuklab oliş (DOCX)")}">
                        ${getBrandIconSvg("word", 16, 16)}
                      </button>
                      <button type="button" class="btn-doc-icon" onclick="openTgQuickMsgModal('${s.id}')" title="${t("Шаблоны сообщений Telegram", "Telegram xabar şablonlari")}">
                        ${getBrandIconSvg("telegram", 15, 15)}
                      </button>
                      <button type="button" class="btn-doc-icon" onclick="openStudentDocTemplatesModal('${s.id}')" title="${t("Шаблоны документов (DOCX)", "Hujjat şablonlari (DOCX)")}">
                        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M14 3v4a1 1 0 0 0 1 1h4"/><path d="M17 21h-10a2 2 0 0 1 -2 -2v-14a2 2 0 0 1 2 -2h7l5 5v11a2 2 0 0 1 -2 2z"/><path d="M9 9l1 0"/><path d="M9 13l6 0"/><path d="M9 17l6 0"/></svg>
                      </button>
                    </div>
                  </td>
                </tr>
              `;
            }).join("")}
          </tbody>
        </table>
      </div>
    </div>
    ${renderPaginationBar("students", window._lastStPg, "goToStudentsPage")}
  `;
}


function normalizeSimilarityText(str) {
  return String(str || "")
    .toLowerCase()
    .replace(/['`‘’ʻʼ"«»\-_.,]/g, " ")
    .replace(/ö/g, "o")
    .replace(/ğ/g, "g")
    .replace(/ş/g, "sh")
    .replace(/ç/g, "ch")
    .replace(/\s+/g, " ")
    .trim();
}

function isSimilarCategoryMatch(query, candidate) {
  const q = normalizeSimilarityText(query);
  const c = normalizeSimilarityText(candidate);
  if (!q) return true;
  if (c.includes(q) || q.includes(c)) return true;
  const qWords = q.split(" ").filter(w => w.length >= 2);
  const cWords = c.split(" ").filter(w => w.length >= 2);
  return qWords.some(qw => cWords.some(cw => cw.startsWith(qw) || qw.startsWith(cw)));
}

function setSocialFilter(val) {
  activeSocialFilter = val;
  socialFilterSearchQuery = "";
  renderStudentsSection();
}

function toggleSocialOtherCatsFilterDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("socialOtherCatsFilterDropdown");
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  document.querySelectorAll(".tg-all-tags-dropdown.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) {
    dd.classList.add("open");
    const inp = document.getElementById("socialFilterSearchInput");
    if (inp) {
      inp.value = socialFilterSearchQuery;
      inp.focus();
      renderSocialFilterSearchList();
    }
  }
}

function renderSocialFilterSearchList() {
  const listEl = document.getElementById("socialFilterSearchList");
  const inp = document.getElementById("socialFilterSearchInput");
  if (!listEl) return;

  socialFilterSearchQuery = inp ? inp.value : "";
  const q = socialFilterSearchQuery.trim();
  const students = getRoleScopedStudents();
  const socList = students.filter(s => Array.isArray(s.social) && s.social.length > 0);
  const extraCats = getAllSocialCategories().slice(5);
  const filtered = q
    ? extraCats.filter(c => isSimilarCategoryMatch(q, c.label) || isSimilarCategoryMatch(q, c.value))
    : extraCats;

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Категории не найдены", "Toifalar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(c => {
    const cnt = socList.filter(s => (s.social || []).includes(c.value)).length;
    return `
      <div class="cs-option ${activeSocialFilter === c.value ? 'selected' : ''}" onclick="setSocialFilter('${c.value.replace(/'/g, "\'")}')">
        <span>${c.label} (${cnt})</span>
        ${activeSocialFilter === c.value ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
      </div>
    `;
  }).join("");
}

function setVolunteerFilter(val) {
  activeVolunteerFilter = val;
  volFilterSearchQuery = "";
  renderStudentsSection();
}

function toggleVolOtherDirsDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("volOtherDirsDropdown");
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  document.querySelectorAll(".tg-all-tags-dropdown.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) {
    dd.classList.add("open");
    const inp = document.getElementById("volFilterSearchInput");
    if (inp) {
      inp.value = volFilterSearchQuery;
      inp.focus();
      renderVolFilterSearchList();
    }
  }
}

function renderVolFilterSearchList() {
  const listEl = document.getElementById("volFilterSearchList");
  const inp = document.getElementById("volFilterSearchInput");
  if (!listEl) return;

  volFilterSearchQuery = inp ? inp.value : "";
  const q = volFilterSearchQuery.trim();
  const extraDirs = Array.isArray(window._volExtraDirsCache) ? window._volExtraDirsCache : [];
  const filtered = q
    ? extraDirs.filter(d => isSimilarCategoryMatch(q, d.label) || isSimilarCategoryMatch(q, d.value))
    : extraDirs;

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Направления не найдены", "Yönalişlar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(d => `
    <div class="cs-option ${activeVolunteerFilter === d.value ? 'selected' : ''}" onclick="setVolunteerFilter('${d.value.replace(/'/g, "\\'")}')">
      <span>${d.label} (${d.count})</span>
      ${activeVolunteerFilter === d.value ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
    </div>
  `).join("");
}

function setVolunteerLangFilter(val) {
  activeVolunteerLangFilter = val;
  volLangFilterSearchQuery = "";
  renderStudentsSection();
}

function toggleVolLangFilterDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("volLangFilterDropdown");
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  document.querySelectorAll(".tg-all-tags-dropdown.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) {
    dd.classList.add("open");
    const inp = document.getElementById("volLangFilterSearchInput");
    if (inp) {
      inp.value = volLangFilterSearchQuery;
      inp.focus();
      renderVolLangFilterSearchList();
    }
  }
}

function renderVolLangFilterSearchList() {
  const listEl = document.getElementById("volLangFilterSearchList");
  const inp = document.getElementById("volLangFilterSearchInput");
  if (!listEl) return;

  volLangFilterSearchQuery = inp ? inp.value : "";
  const q = volLangFilterSearchQuery.trim();
  const students = getRoleScopedStudents();
  const vols = students.filter(s => getStudentVolunteers(s).length > 0);
  const allLangs = getAllVolunteerLanguages();
  const filtered = q
    ? allLangs.filter(l => isSimilarCategoryMatch(q, l.label) || isSimilarCategoryMatch(q, l.value))
    : allLangs;

  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  let html = "";
  if (!q) {
    html += `
      <div class="cs-option ${activeVolunteerLangFilter === 'all' ? 'selected' : ''}" onclick="setVolunteerLangFilter('all')">
        <span>${t("Все языки", "Barça tillar")} (${vols.length})</span>
        ${activeVolunteerLangFilter === 'all' ? checkSvg : ''}
      </div>
    `;
  }

  html += filtered.map(l => {
    const cnt = vols.filter(s => getStudentLanguages(s).includes(l.value)).length;
    return `
      <div class="cs-option ${activeVolunteerLangFilter === l.value ? 'selected' : ''}" onclick="setVolunteerLangFilter('${l.value.replace(/'/g, "\\'")}')">
        <span>${l.label} (${cnt})</span>
        ${activeVolunteerLangFilter === l.value ? checkSvg : ''}
      </div>
    `;
  }).join("");

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Языки не найдены", "Tillar topilmadi")}</div>`;
}

function setHousingFilter(filter) {
  activeHousingFilter = filter;
  updateRoomSearchVisibility();
  renderStudentsSection();
}

function toggleHousingTutorFilter(tutorId) {
  if (tutorId === "all" || activeHousingTutorFilter === tutorId) {
    activeHousingTutorFilter = "all";
  } else {
    activeHousingTutorFilter = tutorId;
  }
  renderStudentsSection();
}

function toggleSubtabTutorFilter(subtab, tutorId) {
  if (subtab === "social") {
    activeSocialTutorFilter = (tutorId === "all" || activeSocialTutorFilter === tutorId) ? "all" : tutorId;
  } else if (subtab === "volunteers") {
    activeVolunteerTutorFilter = (tutorId === "all" || activeVolunteerTutorFilter === tutorId) ? "all" : tutorId;
  } else if (subtab === "employment") {
    activeEmploymentTutorFilter = (tutorId === "all" || activeEmploymentTutorFilter === tutorId) ? "all" : tutorId;
  }
  renderStudentsSection();
}

function renderCardTutorPill(subtab, s, activeTutorId) {
  const tutor = appState.users.find(u => u.id === s.tutorId);
  if (!tutor) return "";
  if (isTutorOnly()) return renderUserBadgeHtml(tutor);
  return renderUserBadgeHtml(tutor, {
    clickable: true,
    active: activeTutorId === s.tutorId,
    onclick: `toggleSubtabTutorFilter('${subtab}', '${tutor.id}')`,
    title: t("Фильтровать по этому тютору", "Uşbu tyutor böyiça filtrlaş")
  });
}

function renderSubtabTutorBanner(subtab, activeTutorId) {
  if (isTutorOnly() || activeTutorId === "all") return "";
  const tutorObj = appState.users.find(u => u.id === activeTutorId);
  if (!tutorObj) return "";
  return `
    <div class="tg-author-filter-banner mb-12">
      <span>${t("Фильтр по тютору", "Tyutor böyiça filtr")}: <strong>${tutorObj.name}</strong></span>
      <button type="button" class="btn-export sm" onclick="toggleSubtabTutorFilter('${subtab}', 'all')">${t("Сбросить фильтр", "Filtrni tozalaş")}</button>
    </div>
  `;
}

function formatHousingBadge(s) {
  if (s.housingType === "dorm") return `<span class="badge-pill">${t("Общежитие, комн.", "Yotoqxona, xona")} ${s.room || "—"}</span>`;
  if (s.housingType === "rent") return `<span class="badge-pill rent">${t("Съемная квартира", "Ijara xonadon")}</span>`;
  if (s.housingType === "relatives") return `<span class="badge-pill rel">${t("У родственников", "Qarindoşinikida")}</span>`;
  return `<span class="badge-pill house"><svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/></svg> ${t("Свой дом", "Öz uyi")}</span>`;
}

// ==================== МОДАЛКА КАРТОЧКИ СТУДЕНТА ====================
const LEADER_BADGE_SVG = `<svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" class="icon icon-tabler icons-tabler-filled icon-tabler-rosette-discount-check"><path stroke="none" d="M0 0h24v24H0z" fill="none"/><path d="M12.01 2.011a3.2 3.2 0 0 1 2.113 .797l.154 .145l.698 .698a1.2 1.2 0 0 0 .71 .341l.135 .008h1a3.2 3.2 0 0 1 3.195 3.018l.005 .182v1c0 .27 .092 .533 .258 .743l.09 .1l.697 .698a3.2 3.2 0 0 1 .147 4.382l-.145 .154l-.698 .698a1.2 1.2 0 0 0 -.341 .71l-.008 .135v1a3.2 3.2 0 0 1 -3.018 3.195l-.182 .005h-1a1.2 1.2 0 0 0 -.743 .258l-.1 .09l-.698 .697a3.2 3.2 0 0 1 -4.382 .147l-.154 -.145l-.698 -.698a1.2 1.2 0 0 0 -.71 -.341l-.135 -.008h-1a3.2 3.2 0 0 1 -3.195 -3.018l-.005 -.182v-1a1.2 1.2 0 0 0 -.258 -.743l-.09 -.1l-.697 -.698a3.2 3.2 0 0 1 -.147 -4.382l.145 -.154l.698 -.698a1.2 1.2 0 0 0 .341 -.71l.008 -.135v-1l.005 -.182a3.2 3.2 0 0 1 3.013 -3.013l.182 -.005h1a1.2 1.2 0 0 0 .743 -.258l.1 -.09l.698 -.697a3.2 3.2 0 0 1 2.269 -.944zm3.697 7.282a1 1 0 0 0 -1.414 0l-3.293 3.292l-1.293 -1.292l-.094 -.083a1 1 0 0 0 -1.32 1.497l2 2l.094 .083a1 1 0 0 0 1.32 -.083l4 -4l.083 -.094a1 1 0 0 0 -.083 -1.32z"/></svg>`;

let modalStudentState = {
  group: "",
  isLeader: false,
  isQalqon: false,
  course: "1",
  gender: "М",
  tutorId: "",
  studyForm: "contract",
  region: "",
  housingType: "dorm",
  volunteers: [],
  languages: [],
  selectedSocial: [],
  employed: "no",
  maritalStatus: "single",
  photo: ""
};

function updateStudentQalqonBtnUI() {
  const btn = document.getElementById("stQalqonToggleBtn");
  if (!btn) return;
  const isDorm = modalStudentState.housingType === "dorm";
  btn.classList.toggle("hidden", !isDorm);
  if (!isDorm) {
    modalStudentState.isQalqon = false;
  }
  const isQ = Boolean(modalStudentState.isQalqon);
  btn.classList.toggle("active", isQ);
  const tip = isQ
    ? t("Участник группы Qalqon (нажмите, чтобы снять)", "Qalqon guruhi a’zosi (bekor qiliş uçun bosing)")
    : t("Отметить как участника группы Qalqon", "Qalqon guruhi a’zosi sifatida belgilaş");
  if (btn.hasAttribute("data-smart-title")) {
    btn.setAttribute("data-smart-title", tip);
  } else {
    btn.setAttribute("title", tip);
  }
}

function toggleStudentQalqonBtn() {
  if (modalStudentState.housingType !== "dorm") return;
  modalStudentState.isQalqon = !modalStudentState.isQalqon;
  updateStudentQalqonBtnUI();
}

function updateStudentLeaderBtnUI() {
  const btn = document.getElementById("stLeaderToggleBtn");
  if (!btn) return;
  const isL = Boolean(modalStudentState.isLeader);
  btn.classList.toggle("active", isL);
  const tip = isL
    ? t("Староста выбранной группы (нажмите, чтобы снять)", "Tanlangan guruh sardori (bekor qiliş uçun bosing)")
    : t("Отметить как старосту группы", "Guruh sardori sifatida belgilash");
  if (btn.hasAttribute("data-smart-title")) {
    btn.setAttribute("data-smart-title", tip);
  } else {
    btn.setAttribute("title", tip);
  }
}

function dismissLeaderConflict() {
  const box = document.getElementById("stLeaderConflictBox");
  if (box) {
    box.innerHTML = "";
    box.classList.add("hidden");
  }
}

function toggleStudentLeaderBtn() {
  if (modalStudentState.isLeader) {
    modalStudentState.isLeader = false;
    dismissLeaderConflict();
    updateStudentLeaderBtnUI();
    return;
  }

  const group = (modalStudentState.group || "").trim();
  if (!group) {
    showToast(t("Сначала выберите группу", "Avval guruhni tanlang"));
    return;
  }

  const editId = document.getElementById("editStudentId") ? document.getElementById("editStudentId").value : "";
  const existingLeader = (appState.students || []).find(s =>
    s.isLeader === true &&
    String(s.group || "").trim() === group &&
    s.id !== editId
  );

  if (existingLeader) {
    const box = document.getElementById("stLeaderConflictBox");
    if (box) {
      box.innerHTML = `
        <div class="st-leader-conflict-text">
          ${t(`В группе ${group} уже есть староста: ${existingLeader.name}`, `${group} guruhida sardor allaqaçon bor: ${existingLeader.name}`)}
        </div>
        <div class="st-leader-conflict-actions">
          <button type="button" class="btn-orange sm" onclick="revokeExistingGroupLeader('${existingLeader.id}')">${t("Отозвать эту роль", "Bu rolni bekor qiliş")}</button>
          <button type="button" class="btn-export sm" onclick="dismissLeaderConflict()">${t("Ок", "Ok")}</button>
        </div>
      `;
      box.classList.remove("hidden");
    }
    return;
  }

  modalStudentState.isLeader = true;
  dismissLeaderConflict();
  updateStudentLeaderBtnUI();
}

function revokeExistingGroupLeader(existingStudentId) {
  const existing = (appState.students || []).find(s => s.id === existingStudentId);
  if (existing) {
    existing.isLeader = false;
    saveState();
    syncSpecificTutorFolder(existing.tutorId);
  }
  modalStudentState.isLeader = true;
  dismissLeaderConflict();
  updateStudentLeaderBtnUI();
  renderAllViews();
  showToast(t("Роль старосты передана текущему студенту", "Guruh sardori roli joriy talabaga ötkazildi"));
}

function getGroupsForTutor(tutorId) {
  const tutor = appState.users.find(u => u.id === tutorId);
  if (!tutor || !tutor.groups) return [];
  const raw = String(tutor.groups).trim();
  if (!raw || raw === "Все группы" || raw === "Не назначены" || raw === "Biriktirilmagan") {
    // Если у профиля указано «Все группы», собираем все группы всех тюторов
    const all = [];
    appState.users.filter(u => u.role === "tutor").forEach(u => {
      String(u.groups || "").split(",").map(g => g.trim()).filter(Boolean).forEach(g => {
        if (g !== "Все группы" && g !== "Не назначены" && g !== "Biriktirilmagan" && !all.includes(g)) {
          all.push(g);
        }
      });
    });
    return all;
  }
  return raw.split(",").map(g => g.trim()).filter(Boolean);
}

function renderStudentGroupSelect(tutorId, preferredGroup = "") {
  const groups = getGroupsForTutor(tutorId);
  if (preferredGroup && !groups.includes(preferredGroup)) {
    groups.unshift(preferredGroup);
  }
  const groupOpts = groups.length
    ? groups.map(g => ({ value: g, label: g }))
    : [{ value: "", label: t("Группы не назначены", "Guruhlar biriktirilmagan") }];

  modalStudentState.group = (preferredGroup && groups.includes(preferredGroup))
    ? preferredGroup
    : (groups[0] || "");

  const onGroupChange = (v) => {
    modalStudentState.group = v;
    dismissLeaderConflict();
    if (modalStudentState.isLeader) {
      const editId = document.getElementById("editStudentId") ? document.getElementById("editStudentId").value : "";
      const conflict = (appState.students || []).find(s => s.isLeader === true && String(s.group || "").trim() === String(v || "").trim() && s.id !== editId);
      if (conflict) {
        modalStudentState.isLeader = false;
        updateStudentLeaderBtnUI();
      }
    }
    renderCustomSelect("stGroupSelectWrap", groupOpts, v, onGroupChange);
  };
  renderCustomSelect("stGroupSelectWrap", groupOpts, modalStudentState.group, onGroupChange);
}

function openStudentModal(studentId = null, prefillName = "") {
  const st = studentId ? appState.students.find(s => s.id === studentId) : null;
  document.getElementById("editStudentId").value = st ? st.id : "";
  document.getElementById("studentModalTitle").textContent = st
    ? t("Редактирование карточки студента", "Talaba kartasini tahrirlaş")
    : t("Новый студент", "Yangi talaba");
  document.getElementById("stFullName").value = st ? st.name : (prefillName || "");
  document.getElementById("stPhone").value = st ? st.phone : "";
  ensureStudentBirthDateField();
  const bdEl = document.getElementById("stBirthDate");
  if (bdEl) bdEl.value = st && st.birthDate ? st.birthDate : "";
  ensureStudentModalTemplatesBtn(st ? st.id : "");
  const passEl = document.getElementById("stPassport");
  if (passEl) passEl.value = st && st.passport ? st.passport : "";
  const pinflEl = document.getElementById("stPinfl");
  if (pinflEl) pinflEl.value = st && st.pinfl ? st.pinfl : "";
  const hemisEl = document.getElementById("stHemisId");
  if (hemisEl) hemisEl.value = st && st.hemisId ? st.hemisId : "";


  const defaultTutorId = st ? st.tutorId : (isTutorOnly() ? currentUser.id : "tutor1");
  const defaultTutorObj = appState.users.find(u => u.id === defaultTutorId);
  const initialCourse = st
    ? String(st.course)
    : (defaultTutorObj && defaultTutorObj.course ? String(defaultTutorObj.course) : "1");

  modalStudentState = {
    group: st ? (st.group || "") : "",
    isLeader: Boolean(st && st.isLeader),
    isQalqon: Boolean(st && st.isQalqon && st.housingType === "dorm"),
    course: initialCourse,
    gender: st ? st.gender : "М",
    tutorId: defaultTutorId,
    studyForm: st && st.studyForm ? st.studyForm : "contract",
    region: st && st.region ? st.region : "",
    housingType: st ? st.housingType : "dorm",
    volunteers: st ? getStudentVolunteers(st) : [],
    languages: st ? getStudentLanguages(st) : [],
    employed: st && st.employed ? "yes" : "no",
    maritalStatus: st && st.maritalStatus ? st.maritalStatus : "single",
    photo: st && st.photo ? st.photo : ""
  };
  renderStudentPhotoPreview();
  dismissLeaderConflict();
  updateStudentLeaderBtnUI();

  renderStudentGroupSelect(modalStudentState.tutorId, modalStudentState.group);

  const courseOptions = [
    { value: "1", label: `1 ${t("курс", "kurs")}` },
    { value: "2", label: `2 ${t("курс", "kurs")}` },
    { value: "3", label: `3 ${t("курс", "kurs")}` },
    { value: "4", label: `4 ${t("курс", "kurs")}` }
  ];
  const onCourseChange = (v) => {
    modalStudentState.course = v;
    renderCustomSelect("stCourseSelectWrap", courseOptions, v, onCourseChange);
  };
  renderCustomSelect("stCourseSelectWrap", courseOptions, modalStudentState.course, onCourseChange);

  const genderOptions = [
    { value: "М", label: t("Мужской (М)", "Erkak (E)") },
    { value: "Ж", label: t("Женский (Ж)", "Ayol (A)") }
  ];
  const onGenderChange = (v) => {
    modalStudentState.gender = v;
    renderCustomSelect("stGenderSelectWrap", genderOptions, v, onGenderChange);
    renderMaritalStatusSelector();
  };
  renderCustomSelect("stGenderSelectWrap", genderOptions, modalStudentState.gender, onGenderChange);

  const tutorWrap = document.getElementById("stTutorSelectWrap");
  const canSelectTutor = hasAdminPrivileges();

  if (isTutorOnly()) {
    modalStudentState.tutorId = currentUser.id;
  }

  if (canSelectTutor) {
    if (tutorWrap) tutorWrap.classList.remove("disabled");
    const tutors = appState.users.filter(u => u.role === "tutor");
    const tutorOpts = tutors.map(tr => ({ value: tr.id, label: tr.name }));
    const onTutorChange = (v) => {
      modalStudentState.tutorId = v;
      renderCustomSelect("stTutorSelectWrap", tutorOpts, v, onTutorChange);
      renderStudentGroupSelect(v, "");
      const pickedTutor = appState.users.find(u => u.id === v);
      if (pickedTutor && pickedTutor.course) {
        modalStudentState.course = String(pickedTutor.course);
        renderCustomSelect("stCourseSelectWrap", courseOptions, modalStudentState.course, onCourseChange);
      }
    };
    renderCustomSelect("stTutorSelectWrap", tutorOpts, modalStudentState.tutorId, onTutorChange);
  } else {
    const lockedUser = appState.users.find(u => u.id === modalStudentState.tutorId) || currentUser;
    const lockedName = lockedUser ? lockedUser.name : "—";
    if (tutorWrap) {
      tutorWrap.classList.add("disabled");
      tutorWrap.innerHTML = `
        <div class="cs-trigger">
          <span>${lockedName}</span>
        </div>
      `;
    }
  }

  const studyFormOpts = STUDY_FORMS.map(f => ({ value: f.value, label: currentLang === "oz" ? f.oz : f.ru }));
  const onStudyFormChange = (v) => {
    modalStudentState.studyForm = v;
    renderCustomSelect("stStudyFormWrap", studyFormOpts, v, onStudyFormChange);
  };
  renderCustomSelect("stStudyFormWrap", studyFormOpts, modalStudentState.studyForm, onStudyFormChange);

  renderHousingTypeSelector(st);

  regionSearchQuery = "";
  renderStudentRegionSelect();

  renderEmploymentSelector(st);
  renderMaritalStatusSelector(st);

  // Родители и родственники
  tempFamilyMembers = st && Array.isArray(st.family) && st.family.length
    ? JSON.parse(JSON.stringify(st.family))
    : [
        { relation: "Мать", customRelation: "", name: "", phone: "", work: "" },
        { relation: "Отец", customRelation: "", name: "", phone: "", work: "" }
      ];
  renderFamilyMembersRows();

  // Достижения, сертификаты и стипендии
  tempStudentAchievements = st && Array.isArray(st.achievements)
    ? JSON.parse(JSON.stringify(st.achievements))
    : [];
  renderStudentAchievementsRows();

  // Социальные категории (мультивыбор + кастомные + «Другие категории» если > 5)
  modalStudentState.selectedSocial = st && Array.isArray(st.social) ? [...st.social] : [];
  isCustomSocialInputOpen = false;
  renderStudentSocialArea();

  // Волонтерское направление (drop-up + автопоиск + добавление своего направления)
  volSearchQuery = "";
  stLangSearchQuery = "";
  renderStudentVolunteerSelect();
  renderStudentLanguagesArea();

  const canEditThisSt = canEditStudent(st);
  const stModalEl = document.getElementById("studentModal");
  if (stModalEl) stModalEl.classList.toggle("readonly-mode", !canEditThisSt);
  const stSaveBtn = document.getElementById("stModalSaveBtn");
  if (stSaveBtn) stSaveBtn.classList.toggle("hidden", !canEditThisSt);
  const stDelBtn = document.getElementById("stModalDeleteBtn");
  if (stDelBtn) {
    stDelBtn.classList.toggle("hidden", !(st && canEditThisSt && canDeleteData(st.tutorId)));
  }
  if (!canEditThisSt && st) {
    document.getElementById("studentModalTitle").textContent = t("Карточка студента (только просмотр)", "Talaba kartasi (faqat köriş)");
  }

  const tabsBar = document.getElementById("stModalTabsBar");
  if (tabsBar) {
    if (st) {
      tabsBar.classList.remove("hidden");
      const evs = collectStudentTimelineEvents(st.id);
      const cntEl = document.getElementById("stTimelineCountBadge");
      if (cntEl) cntEl.textContent = evs.length;
    } else {
      tabsBar.classList.add("hidden");
    }
  }
  switchStudentModalTab("form");
  document.getElementById("studentModal").classList.remove("hidden");
}

function renderEmploymentSelector(st = null) {
  const empOpts = [
    { value: "no", label: t("Не трудоустроен", "Işlamaydi") },
    { value: "yes", label: t("Трудоустроен", "Işlaydi") }
  ];
  renderCustomSelect("stEmploymentStatusWrap", empOpts, modalStudentState.employed, (val) => {
    modalStudentState.employed = val;
    renderEmploymentSelector(st);
  });

  const orgBox = document.getElementById("employmentOrgField");
  const extraBox = document.getElementById("employmentExtraFields");

  if (modalStudentState.employed === "yes") {
    orgBox.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Наименование организации", "Taşkilot nomi")}</label>
        <input type="text" id="stEmpOrg" class="form-input" value="${st && st.empOrg ? st.empOrg : ""}" placeholder="${t("ООО / Гостиница / Организация...", "MÇJ / Mehmonxona / Taşkilot...")}" />
      </div>
    `;
    extraBox.classList.remove("hidden");
    document.getElementById("stEmpPosition").value = st && st.empPosition ? st.empPosition : "";
    document.getElementById("stEmpAddress").value = st && st.empAddress ? st.empAddress : "";
    document.getElementById("stEmpBossName").value = st && st.empBossName ? st.empBossName : "";
    document.getElementById("stEmpBossPhone").value = st && st.empBossPhone ? st.empBossPhone : "";
    document.getElementById("stEmpTimeFrom").value = st && st.empTimeFrom ? st.empTimeFrom : "14:00";
    document.getElementById("stEmpTimeTo").value = st && st.empTimeTo ? st.empTimeTo : "18:00";
    document.getElementById("stEmpSalary").value = st && st.empSalary ? st.empSalary : "";
  } else {
    orgBox.innerHTML = "";
    extraBox.classList.add("hidden");
  }
}


function renderStudentPhotoPreview() {
  const prev = document.getElementById("stPhotoPreview");
  const removeBtn = document.getElementById("stPhotoRemoveBtn");
  if (!prev) return;
  const nameVal = (document.getElementById("stFullName") ? document.getElementById("stFullName").value.trim() : "") || "ST";
  const initials = nameVal.split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase() || "ST";
  if (modalStudentState.photo) {
    prev.innerHTML = `<img src="${modalStudentState.photo}" alt="Student" style="cursor:zoom-in;" onclick="openLightbox('${modalStudentState.photo}')" />`;
    if (removeBtn) removeBtn.classList.remove("hidden");
  } else {
    prev.innerHTML = initials;
    if (removeBtn) removeBtn.classList.add("hidden");
  }
}

function detectPortraitCenterFallback(img) {
  try {
    const sampleW = 96;
    const sampleH = Math.max(1, Math.round((img.height / img.width) * sampleW));
    const c = document.createElement("canvas");
    c.width = sampleW;
    c.height = sampleH;
    const ctx = c.getContext("2d", { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, sampleW, sampleH);
    const data = ctx.getImageData(0, 0, sampleW, sampleH).data;

    let sumX = 0, sumY = 0, sumW = 0, skinPixels = 0;
    const totalPixels = sampleW * sampleH;

    for (let y = 0; y < sampleH; y++) {
      // Приоритет верхней части кадра, где обычно находится лицо
      const verticalBias = y < sampleH * 0.72 ? 1.35 : 0.45;
      for (let x = 0; x < sampleW; x++) {
        const i = (y * sampleW + x) * 4;
        const r = data[i], g = data[i + 1], b = data[i + 2];
        const yVal = 0.299 * r + 0.587 * g + 0.114 * b;
        const cb = 128 - 0.168736 * r - 0.331264 * g + 0.5 * b;
        const cr = 128 + 0.5 * r - 0.418688 * g - 0.081312 * b;
        if (yVal > 55 && cb >= 77 && cb <= 127 && cr >= 133 && cr <= 173) {
          skinPixels++;
          sumX += x * verticalBias;
          sumY += y * verticalBias;
          sumW += verticalBias;
        }
      }
    }

    const ratio = skinPixels / totalPixels;
    if (sumW > 0 && ratio >= 0.015 && ratio <= 0.55) {
      return {
        cx: (sumX / sumW) * (img.width / sampleW),
        cy: (sumY / sumW) * (img.height / sampleH)
      };
    }
  } catch (_) {}
  return null;
}

async function processStudentPhoto3x4(dataUrl, targetW = 360, targetH = 480) {
  return new Promise((resolve) => {
    const img = new Image();
    img.onload = async () => {
      try {
        const imgW = img.naturalWidth || img.width;
        const imgH = img.naturalHeight || img.height;
        const targetRatio = targetW / targetH; // 0.75 (3:4)

        let faceBox = null;
        if (typeof window !== "undefined" && "FaceDetector" in window) {
          try {
            const detector = new window.FaceDetector({ fastMode: true, maxDetectedFaces: 3 });
            const faces = await detector.detect(img);
            if (faces && faces.length) {
              faces.sort((a, b) => (b.boundingBox.width * b.boundingBox.height) - (a.boundingBox.width * a.boundingBox.height));
              faceBox = faces[0].boundingBox;
            }
          } catch (_) {}
        }

        const maxCropW = Math.min(imgW, imgH * targetRatio);
        const maxCropH = maxCropW / targetRatio;

        let cropW = maxCropW;
        let cropH = maxCropH;
        let sx = (imgW - cropW) / 2;
        let sy = (imgH - cropH) * 0.25;

        if (faceBox && faceBox.width > 0 && faceBox.height > 0) {
          // Умное кадрирование 3:4 вокруг обнаруженного лица (лицо в верхней трети, без растягивания)
          cropH = Math.min(maxCropH, Math.max(faceBox.height * 2.5, maxCropH * 0.55));
          cropW = cropH * targetRatio;
          if (cropW > maxCropW) {
            cropW = maxCropW;
            cropH = cropW / targetRatio;
          }
          const faceCx = faceBox.x + faceBox.width / 2;
          const faceCy = faceBox.y + faceBox.height / 2;
          sx = faceCx - cropW / 2;
          sy = faceCy - cropH * 0.39;
        } else {
          // Фолбэк: поиск портретного центра (лицо/кожа) или аккуратный кроп с приоритетом верхней части
          const fallbackCenter = detectPortraitCenterFallback(img);
          if (fallbackCenter) {
            sx = fallbackCenter.cx - cropW / 2;
            sy = fallbackCenter.cy - cropH * 0.40;
          }
        }

        // Жестко удерживаем рамку кропа в пределах исходного фото (никаких искажений и пустых полей)
        sx = Math.max(0, Math.min(imgW - cropW, sx));
        sy = Math.max(0, Math.min(imgH - cropH, sy));

        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetW, targetH);
        ctx.drawImage(img, sx, sy, cropW, cropH, 0, 0, targetW, targetH);

        resolve(canvas.toDataURL("image/jpeg", 0.92));
      } catch (_) {
        resolve(dataUrl);
      }
    };
    img.onerror = () => resolve(dataUrl);
    img.src = dataUrl;
  });
}

function handleStudentPhotoUpload(e) {
  const file = e.target.files && e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = async () => {
    const processed = await processStudentPhoto3x4(reader.result, 360, 480);
    modalStudentState.photo = processed;
    renderStudentPhotoPreview();
    showToast(t("Фото студента загружено (формат 3:4, 360×480)", "Talaba rasmi yuklandi (3:4 format, 360×480)"));
  };
  reader.readAsDataURL(file);
  e.target.value = "";
}

function removeStudentPhoto() {
  modalStudentState.photo = "";
  renderStudentPhotoPreview();
}

function getMaritalStatusOptions(gender) {
  if (gender === "Ж") {
    return [
      { value: "single", label: t("Не замужем", "Turmuşga çiqmagan") },
      { value: "married", label: t("Замужем", "Turmuşga çiqqan") },
      { value: "divorced", label: t("Разведена", "Ajraşgan") }
    ];
  }
  return [
    { value: "single", label: t("Холост", "Böydoq") },
    { value: "married", label: t("Женат", "Uylangan") },
    { value: "divorced", label: t("Разведен", "Ajraşgan") }
  ];
}

function renderMaritalStatusSelector(st = null) {
  const opts = getMaritalStatusOptions(modalStudentState.gender);
  renderCustomSelect("stMaritalStatusWrap", opts, modalStudentState.maritalStatus || "single", (val) => {
    modalStudentState.maritalStatus = val;
    renderMaritalStatusSelector(st);
  });

  const extraBox = document.getElementById("maritalExtraFields");
  if (!extraBox) return;
  const isMarried = modalStudentState.maritalStatus === "married";
  extraBox.classList.toggle("hidden", !isMarried);

  if (st) {
    const spName = document.getElementById("stSpouseName");
    const spBirth = document.getElementById("stSpouseBirth");
    const chCount = document.getElementById("stChildrenCount");
    if (spName) spName.value = st.spouseName || "";
    if (spBirth) spBirth.value = st.spouseBirth || "";
    if (chCount) chCount.value = st.childrenCount !== undefined && st.childrenCount !== "" ? st.childrenCount : "";
  } else if (!isMarried) {
    const spName = document.getElementById("stSpouseName");
    const spBirth = document.getElementById("stSpouseBirth");
    const chCount = document.getElementById("stChildrenCount");
    if (spName && !spName.value) spName.value = "";
    if (spBirth && !spBirth.value) spBirth.value = "";
    if (chCount && !chCount.value) chCount.value = "";
  }
}

function renderHousingTypeSelector(st = null) {
  const opts = [
    { value: "dorm", label: t("Общежитие", "Yotoqxona") },
    { value: "rent", label: t("Съемная квартира", "Ijara xonadon") },
    { value: "relatives", label: t("У родственников", "Qarindoşinikida") },
    { value: "own", label: t("Свой дом", "Öz uyidan qatnaydi") }
  ];
  renderCustomSelect("stHousingTypeWrap", opts, modalStudentState.housingType, (val) => {
    modalStudentState.housingType = val;
    renderHousingTypeSelector(st);
  });
  updateStudentQalqonBtnUI();
  renderDynamicHousingInputs(st);
}

function renderDynamicHousingInputs(st = null) {
  const dyn = document.getElementById("housingDynamicFields");
  const extra = document.getElementById("housingExtraFullRow");
  const preview = document.getElementById("modalRoommatesPreview");
  const type = modalStudentState.housingType;

  preview.classList.add("hidden");

  if (type === "dorm") {
    dyn.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Номер комнаты в общежитии", "Yotoqxonadagi xona raqami")}</label>
        <input type="text" id="stRoomInput" class="form-input" value="${st && st.room ? st.room : ''}" placeholder="${t("Например: 401", "Masalan: 401")}" oninput="updateModalRoommatesPreview()" />
      </div>
    `;
    extra.innerHTML = "";
    updateModalRoommatesPreview();
  } else if (type === "rent") {
    dyn.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Адрес съемной квартиры", "Ijara xonadon manzili")}</label>
        <input type="text" id="stAddressInput" class="form-input" value="${st && st.address ? st.address : ''}" placeholder="${t("г. Самарканд, ул. ...", "Samarqand ş., ... köçasi")}" />
      </div>
    `;
    extra.innerHTML = `
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">${t("Данные о владельце квартиры (Ф.И.О., телефон, паспорт)", "Uy egasi haqida ma’lumot (F.I.Ş., telefon, pasport)")}</label>
          <input type="text" id="stLandlordInput" class="form-input" value="${st && st.landlord ? st.landlord : ''}" placeholder="${t("Ф.И.О. арендодателя и номер телефона", "Uy egasining F.I.Ş. va telefon raqami")}" />
        </div>
        <div class="form-group">
          <label class="form-label">${t("Точка на карте (Google / Яндекс.Карты)", "Xaritadagi manzil (Google / Yandex Maps)")}</label>
          <input type="url" id="stMapLinkInput" class="form-input" value="${st && st.mapLink ? st.mapLink : ''}" placeholder="https://maps.google.com/..." />
        </div>
      </div>
    `;
  } else if (type === "relatives") {
    dyn.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Адрес проживания у родственников", "Qarindoşinikida yaşaş manzili")}</label>
        <input type="text" id="stAddressInput" class="form-input" value="${st && st.address ? st.address : ''}" placeholder="${t("Адрес родственников...", "Qarindoşining manzili...")}" />
      </div>
    `;
    extra.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Данные о родственниках (степень родства, Ф.И.О., телефон)", "Qarindoşi haqida ma’lumot (qarindoşlik darajasi, F.I.Ş., telefon)")}</label>
        <input type="text" id="stRelativeHostInput" class="form-input" value="${st && st.relativeHost ? st.relativeHost : ''}" placeholder="${t("Например: Дядя — Каримов Б., +998 90 ...", "Masalan: Toğasi — Karimov B., +998 90 ...")}" />
      </div>
    `;
  } else {
    dyn.innerHTML = `
      <div class="form-group">
        <label class="form-label">${t("Адрес собственного дома", "Öz uyining manzili")}</label>
        <input type="text" id="stAddressInput" class="form-input" value="${st && st.address ? st.address : ''}" placeholder="${t("г. Самарканд, ...", "Samarqand ş., ...")}" />
      </div>
    `;
    extra.innerHTML = "";
  }
}

function updateModalRoommatesPreview() {
  const roomInput = document.getElementById("stRoomInput");
  const preview = document.getElementById("modalRoommatesPreview");
  if (!roomInput || !preview) return;
  const roomVal = roomInput.value.trim();
  const editId = document.getElementById("editStudentId").value;

  if (!roomVal) {
    preview.classList.add("hidden");
    return;
  }
  const mates = appState.students.filter(s => s.id !== editId && s.housingType === "dorm" && String(s.room) === roomVal);
  preview.classList.remove("hidden");
  const formatMateLabel = (m) => {
    const tr = (appState.users || []).find(u => u.id === m.tutorId);
    const meta = tr ? `${m.group}, ${tr.name}` : m.group;
    return `${m.name} (${meta})`;
  };
  preview.innerHTML = mates.length
    ? `${t("Автосвязка по комнате №", "Xona № böyiça avtomatik boğlaniş")} ${roomVal}: ${t("найдено соседей", "xonadoşlar topildi")} — ${mates.map(formatMateLabel).join(", ")}`
    : `${t("Комната №", "Xona №")} ${roomVal}: ${t("других студентов в базе пока не зарегистрировано.", "bazada boşqa talabalar hali röyxatga olinmagan.")}`;
}

function renderFamilyMembersRows() {
  const container = document.getElementById("familyMembersContainer");
  container.innerHTML = tempFamilyMembers.map((mem, idx) => `
    <div class="family-row">
      <div>
        <div class="custom-select" id="famRelSelect_${idx}"></div>
        ${mem.relation === "Другое..." ? `<input type="text" class="form-input mt-6" placeholder="${t("Кто именно...", "Kim ekanligi...")}" value="${mem.customRelation || ''}" onchange="tempFamilyMembers[${idx}].customRelation = this.value" />` : ""}
      </div>
      <input type="text" class="form-input" placeholder="${t("Ф.И.О.", "F.I.Ş.")}" value="${mem.name || ''}" onchange="tempFamilyMembers[${idx}].name = this.value" />
      <input type="text" class="form-input" placeholder="${t("Телефон", "Telefon")}" value="${mem.phone || ''}" onchange="tempFamilyMembers[${idx}].phone = this.value" />
      <input type="text" class="form-input" placeholder="${t("Место работы", "Iş joyi")}" value="${mem.work || ''}" onchange="tempFamilyMembers[${idx}].work = this.value" />
      ${canDeleteData(modalStudentState.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="removeFamilyMemberRow(${idx}, this)" title="${t("Удалить", "Öçiriş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
      </button>` : "<div></div>"}
    </div>
  `).join("");

  tempFamilyMembers.forEach((mem, idx) => {
    const opts = RELATIVE_TYPES.map(r => ({ value: r.value, label: currentLang === "oz" ? r.oz : r.ru }));
    renderCustomSelect(`famRelSelect_${idx}`, opts, mem.relation, (val) => {
      tempFamilyMembers[idx].relation = val;
      renderFamilyMembersRows();
    });
  });
}

function addFamilyMemberRow() {
  tempFamilyMembers.push({ relation: "Бабушка", customRelation: "", name: "", phone: "", work: "" });
  renderFamilyMembersRows();
}

function removeFamilyMemberRow(idx, btnEl) {
  if (!canDeleteData(modalStudentState.tutorId)) return;
  askConfirmDelete(btnEl, () => {
    tempFamilyMembers.splice(idx, 1);
    renderFamilyMembersRows();
  });
}

function saveStudent() {
  const _checkEditId = document.getElementById("editStudentId").value;
  const _checkOldSt = _checkEditId ? appState.students.find(s => s.id === _checkEditId) : null;
  if (!canEditStudent(_checkOldSt)) {
    showToast(t("У вас нет прав на редактирование карточки студента", "Sizda talaba kartasini tahrirlaş huquqi yöq"));
    return;
  }
  const name = document.getElementById("stFullName").value.trim();
  const group = (modalStudentState.group || "").trim();
  if (!name || !group) {
    showToast(t("Укажите Ф.И.О. и группу студента", "Talabaning F.I.Ş. va guruhini kiriting"));
    return;
  }

  const editId = document.getElementById("editStudentId").value;
  const oldStudent = editId ? appState.students.find(s => s.id === editId) : null;
  const social = [...new Set(modalStudentState.selectedSocial || [])];
  const isEmployed = modalStudentState.employed === "yes";

  const record = {
    id: editId || `st_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    name,
    group,
    isLeader: Boolean(modalStudentState.isLeader),
    isQalqon: modalStudentState.housingType === "dorm" && Boolean(modalStudentState.isQalqon),
    course: modalStudentState.course,
    gender: modalStudentState.gender,
    studyForm: modalStudentState.studyForm || "contract",
    passport: document.getElementById("stPassport") ? document.getElementById("stPassport").value.trim() : "",
    pinfl: document.getElementById("stPinfl") ? document.getElementById("stPinfl").value.trim() : "",
    hemisId: document.getElementById("stHemisId") ? document.getElementById("stHemisId").value.trim() : "",
    region: modalStudentState.region || "",
    phone: document.getElementById("stPhone").value.trim(),
    birthDate: document.getElementById("stBirthDate") ? document.getElementById("stBirthDate").value : "",
    tutorId: modalStudentState.tutorId,
    housingType: modalStudentState.housingType,
    room: document.getElementById("stRoomInput") ? document.getElementById("stRoomInput").value.trim() : "",
    address: document.getElementById("stAddressInput") ? document.getElementById("stAddressInput").value.trim() : "",
    landlord: document.getElementById("stLandlordInput") ? document.getElementById("stLandlordInput").value.trim() : "",
    mapLink: document.getElementById("stMapLinkInput") ? document.getElementById("stMapLinkInput").value.trim() : (oldStudent && modalStudentState.housingType === "rent" ? (oldStudent.mapLink || "") : ""),
    relativeHost: document.getElementById("stRelativeHostInput") ? document.getElementById("stRelativeHostInput").value.trim() : "",
    employed: isEmployed,
    empOrg: isEmployed && document.getElementById("stEmpOrg") ? document.getElementById("stEmpOrg").value.trim() : "",
    empPosition: isEmployed ? document.getElementById("stEmpPosition").value.trim() : "",
    empAddress: isEmployed ? document.getElementById("stEmpAddress").value.trim() : "",
    empBossName: isEmployed ? document.getElementById("stEmpBossName").value.trim() : "",
    empBossPhone: isEmployed ? document.getElementById("stEmpBossPhone").value.trim() : "",
    empTimeFrom: isEmployed ? document.getElementById("stEmpTimeFrom").value : "",
    empTimeTo: isEmployed ? document.getElementById("stEmpTimeTo").value : "",
    empSalary: isEmployed ? document.getElementById("stEmpSalary").value.trim() : "",
    photo: modalStudentState.photo || "",
    maritalStatus: modalStudentState.maritalStatus || "single",
    spouseName: modalStudentState.maritalStatus === "married" && document.getElementById("stSpouseName") ? document.getElementById("stSpouseName").value.trim() : "",
    spouseBirth: modalStudentState.maritalStatus === "married" && document.getElementById("stSpouseBirth") ? document.getElementById("stSpouseBirth").value : "",
    childrenCount: modalStudentState.maritalStatus === "married" && document.getElementById("stChildrenCount") ? document.getElementById("stChildrenCount").value : "",
    family: tempFamilyMembers,
    achievements: (tempStudentAchievements || []).filter(a => a && ((a.title || "").trim() || (a.note || "").trim())),
    social,
    volunteer: [...new Set(modalStudentState.volunteers || [])],
    languages: (modalStudentState.volunteers || []).length > 0 ? [...new Set(modalStudentState.languages || [])] : []
  };

  if (editId) {
    const idx = appState.students.findIndex(s => s.id === editId);
    if (idx !== -1) appState.students[idx] = record;
  } else {
    appState.students.unshift(record);
  }

  saveState();
  syncSpecificTutorFolder(record.tutorId);
  if (oldStudent && oldStudent.tutorId !== record.tutorId) {
    syncSpecificTutorFolder(oldStudent.tutorId);
  }

  if (editId) {
    const tutorChanged = oldStudent && oldStudent.tutorId !== record.tutorId;
    logAuditAction(
      tutorChanged ? "tutor_change" : "student_edit",
      `${record.name} (${record.group})`,
      tutorChanged ? `${t("Смена тютора", "Tyutor almashtirildi")}` : t("Редактирование карточки студента", "Talaba kartasi tahrirlandi")
    );
  } else {
    logAuditAction("student_create", `${record.name} (${record.group})`, t("Добавлен новый студент", "Yangi talaba qöşildi"));
  }
  closeModal("studentModal");
  renderAllViews();
  showToast(t("Карточка студента сохранена", "Talaba kartasi saqlandi"));
}

function deleteStudent(id, btnEl, onDeleted = null) {
  const checkTarget = appState.students.find(s => s.id === id);
  if (!checkTarget || !canDeleteData(checkTarget.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const target = appState.students.find(s => s.id === id);
    const ownerTutorId = target ? target.tutorId : null;
    if (target) {
      moveToTrash("student", "students", target, target.name, `${target.group || ""} • ${target.course || ""} ${t("курс", "kurs")}`, ownerTutorId);
      logAuditAction("delete", `${target.name} (${target.group || ""})`, t("Удалена карточка студента", "Talaba kartasi öçirildi"));
    }
    appState.students = appState.students.filter(s => s.id !== id);
    saveState();
    if (ownerTutorId) syncSpecificTutorFolder(ownerTutorId);
    if (typeof onDeleted === "function") onDeleted();
    renderAllViews();
    showToast(t("Студент удален из базы", "Talaba bazadan öçirildi"));
  });
}

function deleteStudentFromModal(btnEl) {
  const id = document.getElementById("editStudentId") ? document.getElementById("editStudentId").value : "";
  if (!id) return;
  deleteStudent(id, btnEl, () => closeModal("studentModal"));
}

// Импорт HEMIS
function openHemisImportModal() {
  document.getElementById("hemisModal").classList.remove("hidden");
}

function runHemisImport() {
  const bulk = document.getElementById("hemisBulkText").value.trim();
  if (!bulk) {
    showToast(t("Вставьте данные студентов из HEMIS", "HEMIS dan talabalar ma’lumotlarini kiriting"));
    return;
  }
  const lines = bulk.split("\n").filter(Boolean);
  let added = 0;
  const targetTutorId = isTutorOnly() ? currentUser.id : "tutor1";

  lines.forEach((line, i) => {
    const parts = line.split("|").map(p => p.trim());
    if (parts[0]) {
      const gRaw = (parts[3] || "М").toUpperCase();
      const isFemale = gRaw.startsWith("Ж") || gRaw.startsWith("A");
      appState.students.unshift({
        id: `hemis_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
        name: parts[0],
        group: parts[1] || "TR-101",
        course: parts[2] || "1",
        gender: isFemale ? "Ж" : "М",
        phone: parts[4] || "",
        tutorId: targetTutorId,
        studyForm: "contract",
        housingType: "own",
        room: "", address: "", landlord: "", relativeHost: "",
        employed: false, empOrg: "", empPosition: "", empAddress: "",
        empBossName: "", empBossPhone: "", empTimeFrom: "", empTimeTo: "", empSalary: "",
        family: [], social: [], volunteer: []
      });
      added++;
    }
  });
  saveState();
  syncSpecificTutorFolder(targetTutorId);
  closeModal("hemisModal");
  const syncEl = document.getElementById("hemisSyncStatus");
  syncEl.dataset.customTime = "1";
  syncEl.textContent = `${t("Последняя синхронизация с tyutor.hemis.uz", "tyutor.hemis.uz bilan oxirgi sinxronlaş")}: ${new Date().toLocaleString()}`;
  renderAllViews();
  showToast(`${t("Импортировано студентов", "Import qilingan talabalar")}: ${added}`);
}

// ==================== 3. TELEGRAM И ОТЧЕТЫ GOOGLE DOCS ====================
const TELEGRAM_WORKER_URL = "https://mytutors-parser.lanigirodesigner.workers.dev";
let reportSelectedTag = "all";
let reportSelectedTutors = [];
let reportTutorSearchQuery = "";
let isCustomTagInputOpen = false;
let tgAllTagsSearchQuery = "";
let reportTagSearchQuery = "";

let selectedPostAuthorId = "";
let tgAuthorSearchQuery = "";
let selectedPostGroups = [];
let tgGroupsSearchQuery = "";
let selectedPostCollabs = []; // [{ type: "user", id, name } | { type: "custom", name }]
let tgCollabSearchQuery = "";
let activeTgAuthorFilter = "all";
let tgSearchQuery = "";
let tgFilterAuthors = [];
let tgFilterAuthorSearch = "";

let editTgState = {
  id: "",
  authorId: "",
  authorSearch: "",
  groups: [],
  groupsSearch: "",
  collaborators: [],
  collabSearch: "",
  tags: []
};

function getAvailableGroupsForPost(authorId, collaborators) {
  const invalid = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  const groupSet = new Set();
  const addUserGroups = (uid) => {
    const u = (appState.users || []).find(x => x.id === uid);
    if (!u || u.role !== "tutor" || !u.groups) return;
    String(u.groups)
      .split(",")
      .map(g => g.trim())
      .filter(g => g && !invalid.has(g))
      .forEach(g => groupSet.add(g));
  };

  if (authorId) addUserGroups(authorId);
  (collaborators || []).forEach(c => {
    if (c && c.type === "user" && c.id) addUserGroups(c.id);
  });
  return [...groupSet];
}

function formatTgGroupsTrigger(selectedArr) {
  if (!selectedArr || !selectedArr.length) {
    return t("Выберите группы...", "Guruhlarni tanlang...");
  }
  if (selectedArr.length <= 2) return selectedArr.join(", ");
  return `${selectedArr[0]}, ${selectedArr[1]} (+${selectedArr.length - 2})`;
}

function renderTgGroupsSelect(keepOpen = false) {
  const fieldWrap = document.getElementById("tgGroupsFieldWrap");
  const grid = document.getElementById("tgMetaGrid");
  const wrap = document.getElementById("tgGroupsSelectWrap");
  if (!fieldWrap || !grid || !wrap) return;

  const available = getAvailableGroupsForPost(getEffectiveNewPostAuthorId(), selectedPostCollabs);
  selectedPostGroups = selectedPostGroups.filter(g => available.includes(g));

  if (!available.length) {
    fieldWrap.classList.add("hidden");
    grid.classList.remove("has-groups");
    return;
  }

  fieldWrap.classList.remove("hidden");
  grid.classList.add("has-groups");
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('tgGroupsSelectWrap'); setTimeout(() => { const i = document.getElementById('tgGroupsSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatTgGroupsTrigger(selectedPostGroups)}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="tgGroupsSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск группы...", "Guruh qidiriş...")}" value="${tgGroupsSearchQuery}" oninput="renderTgGroupsOptionsList()" />
      <div id="tgGroupsOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderTgGroupsOptionsList();
}

function renderTgGroupsOptionsList() {
  const listEl = document.getElementById("tgGroupsOptionsList");
  const inp = document.getElementById("tgGroupsSearchInput");
  if (!listEl) return;

  tgGroupsSearchQuery = inp ? inp.value : "";
  const q = tgGroupsSearchQuery.trim().toLowerCase();
  const available = getAvailableGroupsForPost(getEffectiveNewPostAuthorId(), selectedPostCollabs);
  const matched = q ? available.filter(g => g.toLowerCase().includes(q)) : available;

  listEl.innerHTML = matched.length
    ? matched.map(g => {
        const checked = selectedPostGroups.includes(g);
        return `
          <label class="social-check-option">
            <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleNewPostGroup('${g.replace(/'/g, "\'")}')" />
            <span>#${g}</span>
          </label>
        `;
      }).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Группы не найдены", "Guruhlar topilmadi")}</div>`;
}

function toggleNewPostGroup(groupName) {
  if (selectedPostGroups.includes(groupName)) {
    selectedPostGroups = selectedPostGroups.filter(g => g !== groupName);
  } else {
    selectedPostGroups = [...selectedPostGroups, groupName];
  }
  renderTgGroupsSelect(true);
}

function getEffectiveNewPostAuthorId() {
  if (hasAdminPrivileges() && selectedPostAuthorId && appState.users.some(u => u.id === selectedPostAuthorId)) {
    return selectedPostAuthorId;
  }
  return currentUser ? currentUser.id : "";
}

function renderTgAuthorSelect() {
  const fieldWrap = document.getElementById("tgAuthorFieldWrap");
  const grid = document.getElementById("tgMetaGrid");
  const wrap = document.getElementById("tgAuthorSelectWrap");
  if (!fieldWrap || !grid || !wrap) return;

  if (!hasAdminPrivileges()) {
    fieldWrap.classList.add("hidden");
    grid.classList.remove("has-author");
    return;
  }

  fieldWrap.classList.remove("hidden");
  grid.classList.add("has-author");

  const authorId = getEffectiveNewPostAuthorId();
  selectedPostAuthorId = authorId;
  const authorObj = appState.users.find(u => u.id === authorId);
  const label = authorObj
    ? `${authorObj.name} (${localizeRoleTitle(authorObj.role, authorObj.roleTitle)})`
    : t("Выберите автора...", "Muallifni tanlang...");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('tgAuthorSelectWrap'); setTimeout(() => { const i = document.getElementById('tgAuthorSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="tgAuthorSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск автора...", "Muallif qidiriş...")}" value="${tgAuthorSearchQuery}" oninput="renderTgAuthorOptionsList()" />
      <div id="tgAuthorOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  renderTgAuthorOptionsList();
}

function renderTgAuthorOptionsList() {
  const listEl = document.getElementById("tgAuthorOptionsList");
  const inp = document.getElementById("tgAuthorSearchInput");
  if (!listEl) return;

  tgAuthorSearchQuery = inp ? inp.value : "";
  const q = tgAuthorSearchQuery.trim().toLowerCase();
  const users = appState.users || [];
  const matched = q
    ? users.filter(u => (u.name || "").toLowerCase().includes(q) || (u.login || "").toLowerCase().includes(q))
    : users;

  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';
  listEl.innerHTML = matched.length
    ? matched.map(u => `
        <div class="cs-option ${selectedPostAuthorId === u.id ? 'selected' : ''}" onclick="selectNewPostAuthor('${u.id}')">
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
          ${selectedPostAuthorId === u.id ? checkSvg : ''}
        </div>
      `).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function selectNewPostAuthor(userId) {
  selectedPostAuthorId = userId;
  tgAuthorSearchQuery = "";
  selectedPostCollabs = selectedPostCollabs.filter(c => !(c.type === "user" && c.id === userId));
  const wrap = document.getElementById("tgAuthorSelectWrap");
  if (wrap) wrap.classList.remove("open");
  renderTgAuthorSelect();
  renderTgGroupsSelect();
  renderTgCollabSelect();
}

function formatTgCollabTrigger() {
  if (!selectedPostCollabs.length) {
    return t("Без соавторов (выберите из списка или введите)", "Hamkorlarsiz (röyxatdan tanlang yoki kiriting)");
  }
  const names = selectedPostCollabs.map(c => c.name);
  if (names.length <= 2) return names.join(", ");
  return `${names[0]}, ${names[1]} (+${names.length - 2})`;
}

function renderTgCollabSelect(keepOpen = false) {
  const wrap = document.getElementById("tgCollabSelectWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('tgCollabSelectWrap'); setTimeout(() => { const i = document.getElementById('tgCollabSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatTgCollabTrigger()}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="tgCollabSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или введите нового партнёра...", "Xodimni qidiriş yoki yangi hamkor kiritiş...")}" value="${tgCollabSearchQuery}" oninput="renderTgCollabOptionsList()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addCustomTgCollab(this.value);}" />
      <div id="tgCollabOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderTgCollabOptionsList();
}

function renderTgCollabOptionsList() {
  const listEl = document.getElementById("tgCollabOptionsList");
  const inp = document.getElementById("tgCollabSearchInput");
  if (!listEl) return;

  tgCollabSearchQuery = inp ? inp.value : "";
  const q = tgCollabSearchQuery.trim().toLowerCase();

  // Все зарегистрированные пользователи (кроме выбранного автора поста)
  const effectiveAuthorId = getEffectiveNewPostAuthorId();
  const users = (appState.users || []).filter(u => u.id !== effectiveAuthorId);
  const matchedUsers = q
    ? users.filter(u => (u.name || "").toLowerCase().includes(q) || (u.login || "").toLowerCase().includes(q))
    : users;

  const exactUserMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = selectedPostCollabs.filter(c => c.type === "custom");

  let html = "";

  if (customSelected.length && !q) {
    html += `<div class="cs-divider-label">${t("Внешние партнёры (для этого поста)", "Taşqi hamkorlar (uşbu post uçun)")}</div>`;
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeCustomTgCollab('${c.name.replace(/'/g, "\\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }

  if (matchedUsers.length) {
    html += `<div class="cs-divider-label">${t("Пользователи системы", "Tizim foydalanuvçilari")}</div>`;
    html += matchedUsers.map(u => {
      const checked = selectedPostCollabs.some(c => c.type === "user" && c.id === u.id);
      return `
        <label class="social-check-option">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleTgCollabUser('${u.id}')" />
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
        </label>
      `;
    }).join("");
  }

  // Одноразовый ввод внешнего партнёра без сохранения в БД
  const cleanQuery = tgCollabSearchQuery.trim();
  if (cleanQuery && !exactUserMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addCustomTgCollab('${cleanQuery.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить партнёра", "Yangi hamkor qöşiş")}: <strong>${cleanQuery}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleTgCollabUser(userId) {
  const user = appState.users.find(u => u.id === userId);
  if (!user) return;
  const exists = selectedPostCollabs.some(c => c.type === "user" && c.id === userId);
  if (exists) {
    selectedPostCollabs = selectedPostCollabs.filter(c => !(c.type === "user" && c.id === userId));
  } else {
    selectedPostCollabs.push({ type: "user", id: user.id, name: user.name });
  }
  renderTgGroupsSelect();
  renderTgCollabSelect(true);
}

function addCustomTgCollab(rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  const already = selectedPostCollabs.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase());
  if (!already) {
    selectedPostCollabs.push({ type: "custom", name: clean });
  }
  tgCollabSearchQuery = "";
  renderTgCollabSelect(true);
}

function removeCustomTgCollab(name) {
  selectedPostCollabs = selectedPostCollabs.filter(c => !(c.type === "custom" && c.name === name));
  renderTgCollabSelect(true);
}

function setTgAuthorFilter(userId) {
  activeTgAuthorFilter = userId || "all";
  renderTelegramSection();
}

function resetTgAuthorFilter() {
  activeTgAuthorFilter = "all";
  renderTelegramSection();
}


function normalizeTagInput(raw) {
  let cleaned = String(raw || "").trim().replace(/\s+/g, "");
  if (!cleaned) return "";
  if (!cleaned.startsWith("#")) cleaned = "#" + cleaned;
  return cleaned;
}

function getAllKnownTags() {
  const set = new Set(TG_TAGS);
  (appState.customTags || []).forEach(tg => { if (tg) set.add(tg); });
  (appState.tgPosts || []).forEach(p => {
    (p.tags || []).forEach(tg => { if (tg) set.add(tg); });
  });
  return [...set];
}

function getTop5RecentTags() {
  const ordered = [];
  const addUnique = (tg) => {
    if (tg && !ordered.includes(tg)) ordered.push(tg);
  };
  (appState.recentTags || []).forEach(addUnique);
  const sortedPosts = [...(appState.tgPosts || [])].sort((a, b) => (b.date || "").localeCompare(a.date || ""));
  sortedPosts.forEach(p => (p.tags || []).forEach(addUnique));
  TG_TAGS.forEach(addUnique);
  return ordered.slice(0, 5);
}

function recordRecentTags(tagsArr) {
  if (!Array.isArray(tagsArr) || !tagsArr.length) return;
  const current = appState.recentTags || [];
  const merged = [...tagsArr.filter(Boolean), ...current.filter(tg => !tagsArr.includes(tg))];
  appState.recentTags = merged.slice(0, 30);
}

function openCustomTagInput() {
  isCustomTagInputOpen = true;
  renderNewPostTagsArea();
  const inp = document.getElementById("customTagInput");
  if (inp) {
    inp.focus();
    updateCustomTagAutocomplete();
  }
}

function closeCustomTagInput() {
  isCustomTagInputOpen = false;
  renderNewPostTagsArea();
}

function addOrSelectCustomTag(rawVal) {
  const tag = normalizeTagInput(rawVal);
  if (!tag || tag === "#") return;

  if (!TG_TAGS.includes(tag) && !(appState.customTags || []).includes(tag)) {
    appState.customTags = [tag, ...(appState.customTags || [])];
  }
  if (!selectedNewPostTags.includes(tag)) {
    selectedNewPostTags.push(tag);
  }
  recordRecentTags([tag]);
  saveState();
  isCustomTagInputOpen = false;
  renderTelegramSection();
}

function updateCustomTagAutocomplete() {
  const inp = document.getElementById("customTagInput");
  const menu = document.getElementById("customTagAutocomplete");
  if (!inp || !menu) return;

  const q = inp.value.trim().toLowerCase().replace(/^#/, "");
  const allTags = getAllKnownTags();
  const matches = q
    ? allTags.filter(tg => tg.toLowerCase().replace(/^#/, "").includes(q))
    : allTags.slice(0, 8);

  const normalizedInput = normalizeTagInput(inp.value);
  const exactExists = allTags.some(tg => tg.toLowerCase() === normalizedInput.toLowerCase());

  let html = matches.slice(0, 8).map(tg => `
    <div class="tag-ac-item" onmousedown="event.preventDefault(); addOrSelectCustomTag('${tg.replace(/'/g, "\'")}')">
      <span>${tg}</span>
      ${selectedNewPostTags.includes(tg) ? '<span style="color:var(--accent)">✓</span>' : ''}
    </div>
  `).join("");

  if (normalizedInput && normalizedInput !== "#" && !exactExists) {
    html += `
      <div class="tag-ac-item create-new" onmousedown="event.preventDefault(); addOrSelectCustomTag('${normalizedInput.replace(/'/g, "\'")}')">
        <span>+ ${t("Добавить тег", "Yangi teg qöşiş")}: <strong>${normalizedInput}</strong></span>
      </div>
    `;
  }

  if (!html) {
    menu.classList.add("hidden");
  } else {
    menu.innerHTML = html;
    menu.classList.remove("hidden");
  }
}

function renderNewPostTagsArea() {
  const wrap = document.getElementById("tgNewPostTags");
  if (!wrap) return;

  // Базовые теги + выбранные пользователем кастомные теги (чтобы не перегружать форму)
  const extraSelected = selectedNewPostTags.filter(tg => !TG_TAGS.includes(tg));
  const chipsToShow = [...TG_TAGS, ...extraSelected];

  const chipsHtml = chipsToShow.map(tag => `
    <div class="tag-chip ${selectedNewPostTags.includes(tag) ? 'active' : ''}" onclick="toggleNewPostTag('${tag.replace(/'/g, "\'")}')">${tag}</div>
  `).join("");

  const customControlHtml = isCustomTagInputOpen
    ? `
      <div class="custom-tag-inline-wrap">
        <input type="text" id="customTagInput" class="custom-tag-input" placeholder="${t("Введите #тег...", "#teg kiriting...")}" oninput="updateCustomTagAutocomplete()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addOrSelectCustomTag(this.value);} else if(event.key==='Escape'){closeCustomTagInput();}" />
        <button type="button" class="tag-chip custom-tag-btn" onclick="addOrSelectCustomTag(document.getElementById('customTagInput').value)">+</button>
        <div id="customTagAutocomplete" class="tag-autocomplete-menu hidden"></div>
      </div>
    `
    : `
      <button type="button" class="tag-chip custom-tag-btn" onclick="openCustomTagInput()">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
        <span>${t("Свой тег", "Öz tegim")}</span>
      </button>
    `;

  wrap.innerHTML = chipsHtml + customControlHtml;
}

function toggleAllTagsDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("tgAllTagsDropdown");
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  document.querySelectorAll(".tg-all-tags-dropdown.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) {
    dd.classList.add("open");
    const inp = document.getElementById("tgFilterTagSearch");
    if (inp) {
      inp.value = tgAllTagsSearchQuery;
      inp.focus();
      renderFilterTagSearchList();
    }
  }
}

function renderFilterTagSearchList() {
  const listEl = document.getElementById("tgFilterTagList");
  const inp = document.getElementById("tgFilterTagSearch");
  if (!listEl) return;
  tgAllTagsSearchQuery = inp ? inp.value : "";
  const q = tgAllTagsSearchQuery.trim().toLowerCase().replace(/^#/, "");
  const allTags = getAllKnownTags();
  const filtered = q
    ? allTags.filter(tg => tg.toLowerCase().replace(/^#/, "").includes(q))
    : allTags;

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Теги не найдены", "Teglar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(tg => `
    <div class="cs-option ${activeTgTagFilter === tg ? 'selected' : ''}" onclick="setTgTagFilter('${tg.replace(/'/g, "\'")}')">
      <span>${tg}</span>
      ${activeTgTagFilter === tg ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
    </div>
  `).join("");
}

function renderReportTagSelect() {
  const wrap = document.getElementById("reportTagSelectWrap");
  if (!wrap) return;

  const currentLabel = reportSelectedTag === "all"
    ? t("Все категории тегов", "Barça teg toifalari")
    : reportSelectedTag;

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('reportTagSelectWrap')">
      <span>${currentLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="min-width: 100%; padding: 8px;" onclick="event.stopPropagation()">
      <input type="text" id="reportTagSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск тега...", "Teg qidiriş...")}" value="${reportTagSearchQuery}" oninput="renderReportTagOptionsList()" />
      <div id="reportTagOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  renderReportTagOptionsList();
}

function renderReportTagOptionsList() {
  const listEl = document.getElementById("reportTagOptionsList");
  const inp = document.getElementById("reportTagSearchInput");
  if (!listEl) return;

  reportTagSearchQuery = inp ? inp.value : "";
  const q = reportTagSearchQuery.trim().toLowerCase().replace(/^#/, "");
  const top5 = getTop5RecentTags();
  const allTags = getAllKnownTags();
  const restTags = allTags.filter(tg => !top5.includes(tg));

  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  let html = "";
  if (!q) {
    html += `
      <div class="cs-option ${reportSelectedTag === 'all' ? 'selected' : ''}" onclick="selectReportTag('all')">
        <span>${t("Все категории тегов", "Barça teg toifalari")}</span>
        ${reportSelectedTag === 'all' ? checkSvg : ''}
      </div>
      <div class="cs-divider-label">${t("Последние 5 тегов", "Oxirgi 5 ta teg")}</div>
      ${top5.map(tg => `
        <div class="cs-option ${reportSelectedTag === tg ? 'selected' : ''}" onclick="selectReportTag('${tg.replace(/'/g, "\'")}')">
          <span>${tg}</span>
          ${reportSelectedTag === tg ? checkSvg : ''}
        </div>
      `).join("")}
    `;
    if (restTags.length) {
      html += `
        <div class="cs-divider-label">${t("Все остальные теги", "Boşqa barça teglar")}</div>
        ${restTags.map(tg => `
          <div class="cs-option ${reportSelectedTag === tg ? 'selected' : ''}" onclick="selectReportTag('${tg.replace(/'/g, "\'")}')">
            <span>${tg}</span>
            ${reportSelectedTag === tg ? checkSvg : ''}
          </div>
        `).join("")}
      `;
    }
  } else {
    const matched = allTags.filter(tg => tg.toLowerCase().replace(/^#/, "").includes(q));
    html = matched.length
      ? matched.map(tg => `
          <div class="cs-option ${reportSelectedTag === tg ? 'selected' : ''}" onclick="selectReportTag('${tg.replace(/'/g, "\'")}')">
            <span>${tg}</span>
            ${reportSelectedTag === tg ? checkSvg : ''}
          </div>
        `).join("")
      : `<div class="st-meta" style="padding:8px 10px;">${t("Теги не найдены", "Teglar topilmadi")}</div>`;
  }

  listEl.innerHTML = html;
}

function selectReportTag(val) {
  reportSelectedTag = val;
  reportTagSearchQuery = "";
  const wrap = document.getElementById("reportTagSelectWrap");
  if (wrap) wrap.classList.remove("open");
  renderReportTutorSelect();
  renderReportTagSelect();
  updateReportPreview();
}

function renderReportTutorSelect(keepOpen = false) {
  let groupEl = document.getElementById("reportTutorFilterGroup");
  if (!groupEl) {
    const tagWrap = document.getElementById("reportTagSelectWrap");
    const tagGroup = tagWrap ? tagWrap.closest(".form-group") : null;
    if (tagGroup && tagGroup.parentNode) {
      groupEl = document.createElement("div");
      groupEl.className = "form-group hidden";
      groupEl.id = "reportTutorFilterGroup";
      groupEl.innerHTML = `<label class="form-label" id="reportTutorFilterLabel">ТЮТОРЫ</label><div class="custom-select" id="reportTutorSelectWrap"></div>`;
      tagGroup.parentNode.insertBefore(groupEl, tagGroup);
    }
  }
  const labelEl = document.getElementById("reportTutorFilterLabel");
  const wrap = document.getElementById("reportTutorSelectWrap");
  if (!groupEl || !wrap) return;

  if (!isLeadershipRole()) {
    groupEl.classList.add("hidden");
    return;
  }
  groupEl.classList.remove("hidden");
  if (labelEl) labelEl.textContent = t("ТЮТОРЫ", "TYUTORLAR");

  const wasOpen = keepOpen || wrap.classList.contains("open");
  let triggerText = t("Все тюторы", "Barça tyutorlar");
  if (reportSelectedTutors.length === 1) {
    const u = (appState.users || []).find(x => x.id === reportSelectedTutors[0]);
    triggerText = u ? u.name : triggerText;
  } else if (reportSelectedTutors.length > 1) {
    triggerText = `${t("Выбрано тюторов", "Tanlangan tyutorlar")}: ${reportSelectedTutors.length}`;
  }

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('reportTutorSelectWrap'); setTimeout(() => { const i = document.getElementById('reportTutorSearchInput'); if(i) i.focus(); }, 30);">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="reportTutorSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск тютора...", "Tyutor qidiriş...")}" value="${reportTutorSearchQuery.replace(/"/g, '&quot;')}" oninput="renderReportTutorOptionsList()" />
      <div id="reportTutorOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderReportTutorOptionsList();
}

function renderReportTutorOptionsList() {
  const listEl = document.getElementById("reportTutorOptionsList");
  const inp = document.getElementById("reportTutorSearchInput");
  if (!listEl) return;

  reportTutorSearchQuery = inp ? inp.value : "";
  const q = reportTutorSearchQuery.trim().toLowerCase();
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const matched = q ? tutors.filter(u => (u.name || "").toLowerCase().includes(q)) : tutors;

  let html = "";
  if (reportSelectedTutors.length > 0 && !q) {
    html += `<div class="cs-option" style="color:var(--accent); font-weight:700;" onclick="reportSelectedTutors=[]; renderReportTutorSelect(true); updateReportPreview();"><span>${t("Сбросить выбор (Все)", "Tanlovni tozalaş (Barçasi)")}</span></div>`;
  }
  html += matched.map(u => {
    const checked = reportSelectedTutors.includes(u.id);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleReportTutor('${u.id}')" />
        <span>${u.name}</span>
      </label>
    `;
  }).join("");

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Тюторы не найдены", "Tyutorlar topilmadi")}</div>`;
}

function toggleReportTutor(uid) {
  if (reportSelectedTutors.includes(uid)) {
    reportSelectedTutors = reportSelectedTutors.filter(x => x !== uid);
  } else {
    reportSelectedTutors = [...reportSelectedTutors, uid];
  }
  renderReportTutorSelect(true);
  updateReportPreview();
}

function renderTelegramSection() {
  document.getElementById("tgDateInput").value = new Date().toISOString().slice(0, 10);

  renderNewPostTagsArea();
  renderTgAuthorSelect();
  renderTgGroupsSelect();
  renderTgCollabSelect();

  // Фильтр постов: умный поиск + мультивыбор авторов + 3 последних тега + «Все теги» + кнопка сброса
  const top3 = getTop5RecentTags().slice(0, 3);
  const isCustomActiveOutsideTop3 = activeTgTagFilter !== "all" && !top3.includes(activeTgTagFilter);
  const filterRowEl = document.getElementById("tgFilterTagsRow");
  const hasAnyTgFilter = Boolean(
    activeTgTagFilter !== "all" ||
    activeTgAuthorFilter !== "all" ||
    (tgFilterAuthors && tgFilterAuthors.length > 0) ||
    (tgSearchQuery && tgSearchQuery.trim() !== "")
  );

  filterRowEl.innerHTML = `
    <div class="tg-filter-toolbar w-full">
      <div class="st-search-box tg-filter-search-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="tgSmartSearchInput" placeholder="${t("Умный поиск по постам, тегам, авторам...", "Postlar, teglar, mualliflar böyiça aqlli qidiriş...")}" value="${tgSearchQuery.replace(/"/g, '&quot;')}" oninput="onTgSmartSearchInput(this.value)" />
      </div>
      <div class="custom-select tg-author-multi-dd" id="tgFilterAuthorsWrap"></div>
      ${hasAnyTgFilter ? `<button type="button" class="btn-export sm" style="height:38px;" onclick="resetAllTgFilters()">${t("Очистить фильтры", "Filtrlarni tozalaş")}</button>` : ""}
    </div>
    <div class="tag-chip ${activeTgTagFilter === 'all' ? 'active' : ''}" onclick="setTgTagFilter('all')">${t('Все посты', 'Barça postlar')}</div>
    ${top3.map(tg => `
      <div class="tag-chip ${activeTgTagFilter === tg ? 'active' : ''}" onclick="setTgTagFilter('${tg.replace(/'/g, "\'")}')">${tg}</div>
    `).join("")}
    ${isCustomActiveOutsideTop3 ? `<div class="tag-chip active" onclick="setTgTagFilter('${activeTgTagFilter.replace(/'/g, "\'")}')">${activeTgTagFilter}</div>` : ""}
    <div class="tg-all-tags-dropdown" id="tgAllTagsDropdown">
      <button type="button" class="tg-all-tags-trigger" onclick="toggleAllTagsDropdown(event)">
        <span>${t("Все теги", "Barça teglar")}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
      </button>
      <div class="tg-all-tags-menu" onclick="event.stopPropagation()">
        <input type="text" id="tgFilterTagSearch" class="tg-tag-search-input" placeholder="${t("Поиск тега...", "Teg qidiriş...")}" oninput="renderFilterTagSearchList()" />
        <div id="tgFilterTagList" class="tg-tag-search-list"></div>
      </div>
    </div>
  `;
  renderTgFilterAuthorsSelect();

  renderReportTutorSelect();
  renderReportTagSelect();

  let posts = isLeadershipRole()
    ? appState.tgPosts
    : appState.tgPosts.filter(p =>
        p.authorId === currentUser.id ||
        (p.collaborators || []).some(c => c.type === "user" && c.id === currentUser.id)
      );

  if (activeTgTagFilter !== "all") {
    posts = posts.filter(p => (p.tags || []).includes(activeTgTagFilter));
  }

  if (activeTgAuthorFilter !== "all") {
    posts = posts.filter(p =>
      p.authorId === activeTgAuthorFilter ||
      (p.collaborators || []).some(c => c.type === "user" && c.id === activeTgAuthorFilter)
    );
  }
  if (Array.isArray(tgFilterAuthors) && tgFilterAuthors.length > 0) {
    posts = posts.filter(p =>
      tgFilterAuthors.includes(p.authorId) ||
      (p.collaborators || []).some(c => c && c.type === "user" && tgFilterAuthors.includes(c.id))
    );
  }
  const tgQ = (tgSearchQuery || "").trim().toLowerCase();
  if (tgQ) {
    const words = tgQ.split(/\s+/).filter(Boolean);
    posts = posts.filter(p => {
      const aObj = (appState.users || []).find(u => u.id === p.authorId);
      const hay = [
        p.text || "",
        p.url || "",
        p.date || "",
        (p.tags || []).join(" "),
        aObj ? aObj.name : "",
        (p.collaborators || []).map(c => c.name || "").join(" ")
      ].join(" ").toLowerCase();
      return words.every(w => hay.includes(w));
    });
  }

  posts = [...posts].sort((a, b) => (b.date || "").localeCompare(a.date || ""));

  const activeAuthorObj = activeTgAuthorFilter !== "all"
    ? appState.users.find(u => u.id === activeTgAuthorFilter)
    : null;

  const authorFilterBannerHtml = activeAuthorObj ? `
    <div class="tg-author-filter-banner">
      <span>${t("Фильтр по автору / партнёру", "Muallif / hamkor böyiça filtr")}: <strong>${activeAuthorObj.name}</strong></span>
      <button type="button" class="btn-export sm" onclick="resetTgAuthorFilter()">${t("Сбросить фильтр", "Filtrni tozalaş")}</button>
    </div>
  ` : "";

  const listEl = document.getElementById("tgPostsList");
  if (!posts.length) {
    listEl.innerHTML = authorFilterBannerHtml + `<div class="empty-state">${t(
      "Загруженных постов из Telegram пока нет. Вставьте ссылку формата https://t.me/studlifeuniv/12028 выше.",
      "Telegram dan yuklangan postlar hozirça yöq. Yuqorida https://t.me/studlifeuniv/12028 şaklidagi havolani kiriting."
    )}</div>`;
  } else {
    const tgPg = paginateList(posts, "telegram");
    listEl.innerHTML = authorFilterBannerHtml + tgPg.items.map(p => {
      const cleanImages = (p.images || []).filter(isRealPostPhoto);
      const authorUser = appState.users.find(u => u.id === p.authorId);
      const authorName = authorUser ? authorUser.name : t("Неизвестный автор", "Noma’lum muallif");
      const collabs = Array.isArray(p.collaborators) ? p.collaborators : [];
      const collabsHtml = collabs.length ? `
        <span style="margin-left:4px;">${t("совместно с:", "hamkorlikda:")}</span>
        ${collabs.map(c => {
          if (c.type === "user") {
            const uObj = appState.users.find(u => u.id === c.id);
            const displayName = uObj ? uObj.name : c.name;
            return uObj
              ? renderUserBadgeHtml(uObj, { clickable: true, active: activeTgAuthorFilter === c.id, onclick: `setTgAuthorFilter('${c.id}')` })
              : `<button type="button" class="collab-pill clickable ${activeTgAuthorFilter === c.id ? 'active' : ''}" onclick="setTgAuthorFilter('${c.id}')">${displayName}</button>`;
          }
          return `<span class="collab-pill custom-static">${c.name}</span>`;
        }).join("")}
      ` : "";

      return `
        <div class="post-card">
          <div class="post-head">
            <div style="display:inline-flex; align-items:center; gap:7px; flex-wrap:wrap;">
              ${getBrandIconSvg("telegram", 17, 17)}
              <a href="${p.url}" target="_blank" style="color:var(--blue); font-weight:700; text-decoration:none;">${p.url}</a>
              <span class="st-meta"> • ${p.date}</span>
            </div>
            <div class="post-head-actions">
              ${canEditTgPost(p) ? `<button type="button" class="btn-link-orange" onclick="openEditTgPostModal('${p.id}')">${t("Изменить", "Tahrirlaş")}</button>` : ""}
              ${canDeleteData(p.authorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteTgPost('${p.id}', this)" title="${t("Удалить пост", "Postni öçiriş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
              </button>` : ""}
            </div>
          </div>
          <p style="font-size:14px; white-space:pre-line;">${p.text}</p>
          <div class="checkbox-chips mt-10">
            ${(p.tags || []).map(tg => `<button type="button" class="badge-pill clickable-tag ${activeTgTagFilter === tg ? 'active' : ''}" onclick="setTgTagFilter('${tg.replace(/'/g, "\'")}')">${tg}</button>`).join("")}
          </div>
          ${cleanImages.length ? `
            <div class="post-images" data-post-id="${p.id}">
              ${cleanImages.map(img => `<img src="${img}" alt="TG" loading="lazy" onclick="openLightbox('${img}')" onerror="refreshExpiredTgPostImages('${p.id}', this)" />`).join("")}
            </div>
          ` : ""}
          <div class="post-collab-bar">
            <span>${t("Автор:", "Muallif:")}</span>
            ${authorUser
              ? renderUserBadgeHtml(authorUser, { clickable: true, active: activeTgAuthorFilter === authorUser.id, onclick: `setTgAuthorFilter('${authorUser.id}')` })
              : `<span class="collab-pill custom-static">${authorName}</span>`}
            ${collabsHtml}
          </div>
        </div>
      `;
    }).join("") + renderPaginationBar("telegram", tgPg, "goToTelegramPage");
  }

  updateReportPreview();
}

function toggleNewPostTag(tag) {
  if (selectedNewPostTags.includes(tag)) {
    selectedNewPostTags = selectedNewPostTags.filter(tg => tg !== tag);
  } else {
    selectedNewPostTags.push(tag);
  }
  renderNewPostTagsArea();
}

function setTgTagFilter(tag) {
  activeTgTagFilter = tag;
  tgAllTagsSearchQuery = "";
  renderTelegramSection();
}


const tgRefreshingPosts = new Set();
const tgRefreshedPosts = new Set();

async function refreshExpiredTgPostImages(postId, imgEl) {
  if (imgEl) imgEl.onerror = null;
  if (!postId || tgRefreshingPosts.has(postId) || tgRefreshedPosts.has(postId)) return;

  const post = (appState.tgPosts || []).find(p => p.id === postId);
  if (!post || !post.url) return;

  tgRefreshingPosts.add(postId);
  try {
    const endpoint = `${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/tg?url=${encodeURIComponent(post.url)}`;
    const res = await fetch(endpoint, { method: "GET", redirect: "follow" });
    const data = await res.json();

    if (data && data.ok && Array.isArray(data.images)) {
      const freshImages = data.images.filter(isRealPostPhoto);
      if (freshImages.length) {
        post.images = freshImages;
        saveState();
        if (post.authorId) syncSpecificTutorFolder(post.authorId);

        const wrap = document.querySelector(`.post-images[data-post-id="${postId}"]`);
        if (wrap) {
          wrap.innerHTML = freshImages
            .map(img => `<img src="${img}" alt="TG" loading="lazy" onclick="openLightbox('${img}')" />`)
            .join("");
        }
      }
    }
  } catch (err) {
    console.warn("Не удалось обновить изображения Telegram-поста:", err);
  } finally {
    tgRefreshingPosts.delete(postId);
    tgRefreshedPosts.add(postId);
  }
}

function isRealPostPhoto(url) {
  if (typeof url !== "string" || !url.startsWith("http")) return false;
  const lower = url.toLowerCase();
  if (lower.includes("/emoji/") || lower.includes("telegram.org/img/emoji") || lower.includes("t.me/i/")) {
    return false;
  }
  return true;
}

async function parseTelegramPost() {
  const url = document.getElementById("tgUrlInput").value.trim();
  const dateInput = document.getElementById("tgDateInput");
  const textInput = document.getElementById("tgTextInput");
  let postDate = dateInput.value || new Date().toISOString().slice(0, 10);
  let text = textInput.value.trim();
  let images = [];

  if (!url) {
    showToast(t("Введите ссылку на публикацию в Telegram", "Telegram post havolasini kiriting"));
    return;
  }

  showToast(t("Загрузка поста из Telegram...", "Telegram post yuklanmoqda..."));

  try {
    const endpoint = `${TELEGRAM_WORKER_URL.replace(/\/+$/, "")}/tg?url=${encodeURIComponent(url)}`;
    const res = await fetch(endpoint, { method: "GET", redirect: "follow" });
    const data = await res.json();

    if (data && data.ok) {
      if (!text && data.text) text = data.text;
      if (data.date) postDate = data.date;
      if (Array.isArray(data.images)) {
        images = data.images.filter(isRealPostPhoto);
      }
    }
  } catch (err) {
    console.warn("Ошибка парсинга через Cloudflare Worker:", err);
  }

  if (!text) {
    text = t(
      `Публикация из канала @studlifeuniv (${url}). Проведено воспитательно-просветительское мероприятие со студентами университета.`,
      `@studlifeuniv kanalidagi naşr (${url}). Universitet talabalari bilan ma’naviy-ma’rifiy tadbir ötkazildi.`
    );
  }

  const chosenAuthorId = getEffectiveNewPostAuthorId();
  const groupTags = selectedPostGroups.map(g => normalizeTagInput(g)).filter(Boolean);
  const mergedTags = [...new Set([...selectedNewPostTags, ...groupTags])];

  appState.tgPosts.unshift({
    id: `post_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    authorId: chosenAuthorId,
    groups: [...selectedPostGroups],
    collaborators: [...selectedPostCollabs],
    url,
    date: postDate,
    text,
    tags: mergedTags,
    images
  });

  selectedPostAuthorId = currentUser.id;
  tgAuthorSearchQuery = "";
  selectedPostGroups = [];
  tgGroupsSearchQuery = "";
  selectedPostCollabs = [];
  tgCollabSearchQuery = "";
  recordRecentTags(mergedTags);
  saveState();
  syncSpecificTutorFolder(chosenAuthorId);
  document.getElementById("tgUrlInput").value = "";
  textInput.value = "";
  renderTelegramSection();
  showToast(t("Пост добавлен и отсортирован по дате", "Post qöşildi va sana böyiça saralandi"));
}


// ==================== РЕДАКТИРОВАНИЕ ПОСТА TELEGRAM (ТОЛЬКО АДМИН / ЧАСТ. АДМИН) ====================
function openEditTgPostModal(postId) {
  const post = appState.tgPosts.find(p => p.id === postId);
  if (!post) return;
  if (!canEditTgPost(post)) {
    showToast(t("Недостаточно прав для редактирования", "Tahrirlaş uçun ruxsat yetarli emas"));
    return;
  }

  const postGroups = Array.isArray(post.groups) ? [...post.groups] : [];
  editTgState = {
    id: post.id,
    authorId: post.authorId || currentUser.id,
    authorSearch: "",
    groups: postGroups,
    groupsSearch: "",
    collaborators: Array.isArray(post.collaborators) ? JSON.parse(JSON.stringify(post.collaborators)) : [],
    collabSearch: "",
    tags: Array.isArray(post.tags) ? [...post.tags] : []
  };

  document.getElementById("editTgPostId").value = post.id;
  document.getElementById("editTgUrl").value = post.url || "";
  document.getElementById("editTgDate").value = post.date || new Date().toISOString().slice(0, 10);
  document.getElementById("editTgText").value = post.text || "";

  isEditCustomTagInputOpen = false;
  renderEditTgAuthorSelect();
  renderEditTgGroupsSelect();
  renderEditTgCollabSelect();
  renderEditTgTagsArea();

  document.getElementById("editTgPostModal").classList.remove("hidden");
}

function renderEditTgAuthorSelect() {
  const wrap = document.getElementById("editTgAuthorWrap");
  if (!wrap) return;
  const authorObj = appState.users.find(u => u.id === editTgState.authorId);
  const label = authorObj
    ? `${authorObj.name} (${localizeRoleTitle(authorObj.role, authorObj.roleTitle)})`
    : t("Выберите автора...", "Muallifni tanlang...");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('editTgAuthorWrap'); setTimeout(() => { const i = document.getElementById('editTgAuthorSearch'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="editTgAuthorSearch" class="tg-tag-search-input" placeholder="${t("Поиск автора...", "Muallif qidiriş...")}" value="${editTgState.authorSearch}" oninput="renderEditTgAuthorOptions()" />
      <div id="editTgAuthorOptions" class="tg-tag-search-list"></div>
    </div>
  `;
  renderEditTgAuthorOptions();
}

function renderEditTgAuthorOptions() {
  const listEl = document.getElementById("editTgAuthorOptions");
  const inp = document.getElementById("editTgAuthorSearch");
  if (!listEl) return;

  editTgState.authorSearch = inp ? inp.value : "";
  const q = editTgState.authorSearch.trim().toLowerCase();
  const users = appState.users || [];
  const matched = q
    ? users.filter(u => (u.name || "").toLowerCase().includes(q) || (u.login || "").toLowerCase().includes(q))
    : users;

  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';
  listEl.innerHTML = matched.length
    ? matched.map(u => `
        <div class="cs-option ${editTgState.authorId === u.id ? 'selected' : ''}" onclick="selectEditTgAuthor('${u.id}')">
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
          ${editTgState.authorId === u.id ? checkSvg : ''}
        </div>
      `).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function selectEditTgAuthor(userId) {
  editTgState.authorId = userId;
  editTgState.authorSearch = "";
  editTgState.collaborators = editTgState.collaborators.filter(c => !(c.type === "user" && c.id === userId));
  const wrap = document.getElementById("editTgAuthorWrap");
  if (wrap) wrap.classList.remove("open");
  renderEditTgAuthorSelect();
  renderEditTgGroupsSelect();
  renderEditTgCollabSelect();
}

function formatEditTgCollabTrigger() {
  if (!editTgState.collaborators.length) {
    return t("Без соавторов", "Hamkorlarsiz");
  }
  const names = editTgState.collaborators.map(c => c.name);
  if (names.length <= 2) return names.join(", ");
  return `${names[0]}, ${names[1]} (+${names.length - 2})`;
}

function renderEditTgCollabSelect(keepOpen = false) {
  const wrap = document.getElementById("editTgCollabWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('editTgCollabWrap'); setTimeout(() => { const i = document.getElementById('editTgCollabSearch'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatEditTgCollabTrigger()}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="editTgCollabSearch" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или новый партнёр...", "Xodimni qidiriş yoki yangi hamkor...")}" value="${editTgState.collabSearch}" oninput="renderEditTgCollabOptions()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addEditTgCustomCollab(this.value);}" />
      <div id="editTgCollabOptions" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderEditTgCollabOptions();
}

function renderEditTgCollabOptions() {
  const listEl = document.getElementById("editTgCollabOptions");
  const inp = document.getElementById("editTgCollabSearch");
  if (!listEl) return;

  editTgState.collabSearch = inp ? inp.value : "";
  const q = editTgState.collabSearch.trim().toLowerCase();
  const users = (appState.users || []).filter(u => u.id !== editTgState.authorId);
  const matchedUsers = q
    ? users.filter(u => (u.name || "").toLowerCase().includes(q) || (u.login || "").toLowerCase().includes(q))
    : users;

  const exactUserMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = editTgState.collaborators.filter(c => c.type === "custom");

  let html = "";
  if (customSelected.length && !q) {
    html += `<div class="cs-divider-label">${t("Внешние партнёры", "Taşqi hamkorlar")}</div>`;
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeEditTgCustomCollab('${c.name.replace(/'/g, "\\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }

  if (matchedUsers.length) {
    html += `<div class="cs-divider-label">${t("Пользователи системы", "Tizim foydalanuvçilari")}</div>`;
    html += matchedUsers.map(u => {
      const checked = editTgState.collaborators.some(c => c.type === "user" && c.id === u.id);
      return `
        <label class="social-check-option">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleEditTgCollabUser('${u.id}')" />
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
        </label>
      `;
    }).join("");
  }

  const cleanQuery = editTgState.collabSearch.trim();
  if (cleanQuery && !exactUserMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addEditTgCustomCollab('${cleanQuery.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить партнёра", "Yangi hamkor qöşiş")}: <strong>${cleanQuery}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleEditTgCollabUser(userId) {
  const user = appState.users.find(u => u.id === userId);
  if (!user) return;
  const exists = editTgState.collaborators.some(c => c.type === "user" && c.id === userId);
  if (exists) {
    editTgState.collaborators = editTgState.collaborators.filter(c => !(c.type === "user" && c.id === userId));
  } else {
    editTgState.collaborators.push({ type: "user", id: user.id, name: user.name });
  }
  renderEditTgGroupsSelect();
  renderEditTgCollabSelect(true);
}

function addEditTgCustomCollab(rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  const already = editTgState.collaborators.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase());
  if (!already) {
    editTgState.collaborators.push({ type: "custom", name: clean });
  }
  editTgState.collabSearch = "";
  renderEditTgCollabSelect(true);
}

function removeEditTgCustomCollab(name) {
  editTgState.collaborators = editTgState.collaborators.filter(c => !(c.type === "custom" && c.name === name));
  renderEditTgCollabSelect(true);
}


function renderEditTgGroupsSelect(keepOpen = false) {
  const fieldWrap = document.getElementById("editTgGroupsFieldWrap");
  const grid = document.getElementById("editTgMetaGrid");
  const wrap = document.getElementById("editTgGroupsWrap");
  if (!fieldWrap || !grid || !wrap) return;

  const available = getAvailableGroupsForPost(editTgState.authorId, editTgState.collaborators);
  editTgState.groups = (editTgState.groups || []).filter(g => available.includes(g));

  if (!available.length) {
    fieldWrap.classList.add("hidden");
    grid.classList.remove("has-groups");
    return;
  }

  fieldWrap.classList.remove("hidden");
  grid.classList.add("has-groups");
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('editTgGroupsWrap'); setTimeout(() => { const i = document.getElementById('editTgGroupsSearch'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatTgGroupsTrigger(editTgState.groups)}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="editTgGroupsSearch" class="tg-tag-search-input" placeholder="${t("Поиск группы...", "Guruh qidiriş...")}" value="${editTgState.groupsSearch}" oninput="renderEditTgGroupsOptions()" />
      <div id="editTgGroupsOptions" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderEditTgGroupsOptions();
}

function renderEditTgGroupsOptions() {
  const listEl = document.getElementById("editTgGroupsOptions");
  const inp = document.getElementById("editTgGroupsSearch");
  if (!listEl) return;

  editTgState.groupsSearch = inp ? inp.value : "";
  const q = editTgState.groupsSearch.trim().toLowerCase();
  const available = getAvailableGroupsForPost(editTgState.authorId, editTgState.collaborators);
  const matched = q ? available.filter(g => g.toLowerCase().includes(q)) : available;

  listEl.innerHTML = matched.length
    ? matched.map(g => {
        const checked = (editTgState.groups || []).includes(g);
        return `
          <label class="social-check-option">
            <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleEditTgGroup('${g.replace(/'/g, "\'")}')" />
            <span>#${g}</span>
          </label>
        `;
      }).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Группы не найдены", "Guruhlar topilmadi")}</div>`;
}

function toggleEditTgGroup(groupName) {
  if ((editTgState.groups || []).includes(groupName)) {
    editTgState.groups = editTgState.groups.filter(g => g !== groupName);
  } else {
    editTgState.groups = [...(editTgState.groups || []), groupName];
  }
  renderEditTgGroupsSelect(true);
}

let isEditCustomTagInputOpen = false;

function openEditCustomTagInput() {
  isEditCustomTagInputOpen = true;
  renderEditTgTagsArea();
  const inp = document.getElementById("editTgCustomTagInput");
  if (inp) {
    inp.focus();
    updateEditCustomTagAutocomplete();
  }
}

function closeEditCustomTagInput() {
  isEditCustomTagInputOpen = false;
  renderEditTgTagsArea();
}

function addOrSelectEditCustomTag(rawVal) {
  const tag = normalizeTagInput(rawVal);
  if (!tag || tag === "#") return;

  if (!TG_TAGS.includes(tag) && !(appState.customTags || []).includes(tag)) {
    appState.customTags = [tag, ...(appState.customTags || [])];
  }
  if (!editTgState.tags.includes(tag)) {
    editTgState.tags.push(tag);
  }
  recordRecentTags([tag]);
  saveState();
  isEditCustomTagInputOpen = false;
  renderEditTgTagsArea();
}

function updateEditCustomTagAutocomplete() {
  const inp = document.getElementById("editTgCustomTagInput");
  const menu = document.getElementById("editTgCustomTagAutocomplete");
  if (!inp || !menu) return;

  const q = inp.value.trim().toLowerCase().replace(/^#/, "");
  const allTags = getAllKnownTags();
  const matches = q
    ? allTags.filter(tg => tg.toLowerCase().replace(/^#/, "").includes(q))
    : allTags.slice(0, 8);

  const normalizedInput = normalizeTagInput(inp.value);
  const exactExists = allTags.some(tg => tg.toLowerCase() === normalizedInput.toLowerCase());

  let html = matches.slice(0, 8).map(tg => `
    <div class="tag-ac-item" onmousedown="event.preventDefault(); addOrSelectEditCustomTag('${tg.replace(/'/g, "\\'")}')">
      <span>${tg}</span>
      ${editTgState.tags.includes(tg) ? '<span style="color:var(--accent)">✓</span>' : ''}
    </div>
  `).join("");

  if (normalizedInput && normalizedInput !== "#" && !exactExists) {
    html += `
      <div class="tag-ac-item create-new" onmousedown="event.preventDefault(); addOrSelectEditCustomTag('${normalizedInput.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить тег", "Yangi teg qöşiş")}: <strong>${normalizedInput}</strong></span>
      </div>
    `;
  }

  if (!html) {
    menu.classList.add("hidden");
  } else {
    menu.innerHTML = html;
    menu.classList.remove("hidden");
  }
}

function renderEditTgTagsArea() {
  const wrap = document.getElementById("editTgTagsWrap");
  if (!wrap) return;
  const allTags = getAllKnownTags();
  const chipsHtml = allTags.map(tag => `
    <div class="tag-chip ${editTgState.tags.includes(tag) ? 'active' : ''}" onclick="toggleEditTgTag('${tag.replace(/'/g, "\\'")}')">${tag}</div>
  `).join("");

  const customControlHtml = isEditCustomTagInputOpen
    ? `
      <div class="custom-tag-inline-wrap">
        <input type="text" id="editTgCustomTagInput" class="custom-tag-input" placeholder="${t("Введите #тег...", "#teg kiriting...")}" oninput="updateEditCustomTagAutocomplete()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addOrSelectEditCustomTag(this.value);} else if(event.key==='Escape'){closeEditCustomTagInput();}" />
        <button type="button" class="tag-chip custom-tag-btn" onclick="addOrSelectEditCustomTag(document.getElementById('editTgCustomTagInput').value)">+</button>
        <div id="editTgCustomTagAutocomplete" class="tag-autocomplete-menu hidden" style="top:auto; bottom:calc(100% + 6px);"></div>
      </div>
    `
    : `
      <button type="button" class="tag-chip custom-tag-btn" onclick="openEditCustomTagInput()">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
        <span>${t("Свой тег", "Öz tegim")}</span>
      </button>
    `;

  wrap.innerHTML = chipsHtml + customControlHtml;
}

function toggleEditTgTag(tag) {
  if (editTgState.tags.includes(tag)) {
    editTgState.tags = editTgState.tags.filter(x => x !== tag);
  } else {
    editTgState.tags.push(tag);
  }
  renderEditTgTagsArea();
}

function saveEditedTgPost() {
  const postId = document.getElementById("editTgPostId").value;
  const post = appState.tgPosts.find(p => p.id === postId);
  if (!post || !canEditTgPost(post)) return;

  const url = document.getElementById("editTgUrl").value.trim();
  const date = document.getElementById("editTgDate").value || post.date;
  const text = document.getElementById("editTgText").value.trim();

  if (!url) {
    showToast(t("Укажите ссылку на пост", "Post havolasini kiriting"));
    return;
  }

  const oldAuthorId = post.authorId;
  post.url = url;
  post.date = date;
  post.text = text;
  const prevGroupTags = new Set((post.groups || []).map(g => normalizeTagInput(g)));
  const cleanBaseTags = (editTgState.tags || []).filter(tg => !prevGroupTags.has(tg));
  const nextGroupTags = (editTgState.groups || []).map(g => normalizeTagInput(g)).filter(Boolean);

  post.authorId = editTgState.authorId || post.authorId;
  post.groups = [...(editTgState.groups || [])];
  post.collaborators = [...editTgState.collaborators];
  post.tags = [...new Set([...cleanBaseTags, ...nextGroupTags])];

  recordRecentTags(post.tags);
  saveState();
  syncSpecificTutorFolder(post.authorId);
  if (oldAuthorId && oldAuthorId !== post.authorId) {
    syncSpecificTutorFolder(oldAuthorId);
  }

  closeModal("editTgPostModal");
  renderTelegramSection();
  showToast(t("Пост обновлён", "Post yangilandi"));
}

function deleteTgPost(id, btnEl) {
  const checkTarget = appState.tgPosts.find(p => p.id === id);
  if (!checkTarget || !canDeleteData(checkTarget.authorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const target = appState.tgPosts.find(p => p.id === id);
    const ownerAuthorId = target ? target.authorId : null;
    if (target) {
      moveToTrash("telegram", "tgPosts", target, target.url || t("Пост Telegram", "Telegram posti"), `${target.date || ""} • ${String(target.text || "").slice(0, 60)}`, ownerAuthorId);
      logAuditAction("delete", target.url || target.id, t("Удалён пост Telegram", "Telegram posti öçirildi"));
    }
    appState.tgPosts = appState.tgPosts.filter(p => p.id !== id);
    saveState();
    if (ownerAuthorId) syncSpecificTutorFolder(ownerAuthorId);
    renderTelegramSection();
    showToast(t("Публикация удалена", "Post öçirildi"));
  });
}

function getFilteredReportPosts() {
  const from = document.getElementById("reportDateFrom").value;
  const to = document.getElementById("reportDateTo").value;
  let posts = isLeadershipRole()
    ? appState.tgPosts
    : appState.tgPosts.filter(p =>
        p.authorId === currentUser.id ||
        (p.collaborators || []).some(c => c.type === "user" && c.id === currentUser.id)
      );

  return posts.filter(p => {
    if (from && p.date < from) return false;
    if (to && p.date > to) return false;
    if (reportSelectedTag !== "all" && !(p.tags || []).includes(reportSelectedTag)) return false;
    if (isLeadershipRole() && reportSelectedTutors.length > 0) {
      const matchAuthor = reportSelectedTutors.includes(p.authorId);
      const matchCollab = Array.isArray(p.collaborators) && p.collaborators.some(c => c && c.type === "user" && reportSelectedTutors.includes(c.id));
      if (!matchAuthor && !matchCollab) return false;
    }
    return true;
  }).sort((a, b) => a.date.localeCompare(b.date));
}

function updateReportPreview() {
  const matched = getFilteredReportPosts();
  document.getElementById("reportSummaryBox").innerHTML = `
    ${t("Найдено публикаций за период", "Tanlangan davrda topilgan postlar")}: <strong>${matched.length}</strong><br/>
    <span class="st-meta">${t("Документ назначения", "Belgilangan hujjat")}: Google Doc (${currentUser.driveFolder})</span>
  `;
}

async function exportToGoogleDoc() {
  const matched = getFilteredReportPosts();
  if (!matched.length) {
    showToast(t("За выбранный период нет публикаций для отчета", "Tanlangan davrda hisobot uçun postlar yöq"));
    return;
  }

  const from = document.getElementById("reportDateFrom").value || "—";
  const to = document.getElementById("reportDateTo").value || "—";
  const periodStr = `${from} — ${to}`;

  const reportText = matched.map((p, idx) => {
    const tagsStr = Array.isArray(p.tags) && p.tags.length ? ` [${p.tags.join(", ")}]` : "";
    return `${idx + 1}. (${p.date})${tagsStr}\n${p.text}\n${t("Ссылка", "Havola")}: ${p.url}`;
  }).join("\n\n");

  if (typeof APPS_SCRIPT_URL === "undefined" || !APPS_SCRIPT_URL.includes("/exec")) {
    showToast(t("Не задан APPS_SCRIPT_URL в js/app.js", "js/app.js faylida APPS_SCRIPT_URL kiritilmagan"));
    return;
  }

  showToast(t("Отправка отчета в Google Doc...", "Google Doc ga yuborilmoqda..."));

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "appendReportToDoc",
        token: sessionToken,
        userId: currentUser.id,
        tutorName: currentUser.name,
        period: periodStr,
        reportText
      })
    });
    const text = await res.text();
    const json = JSON.parse(text);

    if (json.status === "ok") {
      if (json.docUrl && currentUser) {
        currentUser.reportDocUrl = json.docUrl;
        saveState(true);
      }
      showToast(t("Отчет добавлен в Google Doc тютора", "Hisobot Google Doc ga qöşildi"));
    } else {
      showToast(`${t("Ошибка Google Doc", "Google Doc xatosi")}: ` + (json.message || t("неизвестная ошибка", "noma’lum xato")));
    }
  } catch (err) {
    console.error("Ошибка экспорта в Google Doc:", err);
    showToast(t("Не удалось отправить отчет в Google Doc", "Hisobotni Google Doc ga yuborib bölmadi"));
  }
}


async function openMyGoogleDocReport() {
  if (!currentUser) return;
  if (currentUser.reportDocUrl) {
    window.open(currentUser.reportDocUrl, "_blank", "noopener,noreferrer");
    return;
  }

  if (typeof APPS_SCRIPT_URL === "undefined" || !APPS_SCRIPT_URL.includes("/exec")) {
    showToast(t("Не задан APPS_SCRIPT_URL в js/app.js", "js/app.js faylida APPS_SCRIPT_URL kiritilmagan"));
    return;
  }

  const popup = window.open("", "_blank");
  showToast(t("Открытие вашего Google Doc...", "Google Doc hisobotingiz oçilmoqda..."));

  try {
    const res = await fetch(APPS_SCRIPT_URL, {
      method: "POST",
      headers: { "Content-Type": "text/plain;charset=utf-8" },
      body: JSON.stringify({
        action: "getOrCreateReportDoc",
        token: sessionToken,
        userId: currentUser.id,
        tutorName: currentUser.name
      })
    });
    const text = await res.text();
    const json = JSON.parse(text);

    if (json.status === "ok" && json.docUrl) {
      currentUser.reportDocUrl = json.docUrl;
      saveState(true);
      if (popup) {
        popup.location.href = json.docUrl;
      } else {
        window.open(json.docUrl, "_blank", "noopener,noreferrer");
      }
    } else {
      if (popup) popup.close();
      showToast(`${t("Ошибка Google Doc", "Google Doc xatosi")}: ` + (json.message || t("не удалось получить ссылку", "havolani olib bölmadi")));
    }
  } catch (err) {
    if (popup) popup.close();
    console.error("Ошибка получения ссылки на Google Doc:", err);
    showToast(t("Не удалось открыть Google Doc", "Google Doc ni oçib bölmadi"));
  }
}

function openLightbox(src, captionHtml = "") {
  document.getElementById("lightboxImg").src = src;
  const capEl = document.getElementById("lightboxCaption");
  if (capEl) {
    if (captionHtml) {
      capEl.innerHTML = captionHtml;
      capEl.classList.remove("hidden");
    } else {
      capEl.innerHTML = "";
      capEl.classList.add("hidden");
    }
  }
  document.getElementById("lightboxModal").classList.remove("hidden");
}

function openStudentPhotoLightbox(studentId) {
  const s = (appState.students || []).find(x => x.id === studentId);
  if (!s || !s.photo) return;
  const tutor = appState.users.find(u => u.id === s.tutorId);
  const caption = `
    <div class="lb-cap-name">${s.name}</div>
    <div class="lb-cap-meta">${s.course} ${t("курс", "kurs")} • ${s.group} • ${t("Тютор", "Tyutor")}: ${tutor ? tutor.name : "—"}</div>
  `;
  openLightbox(s.photo, caption);
}

function renderStudentThumbHtml(s) {
  if (s && s.photo) {
    return `
      <button type="button" class="st-thumb-box has-photo" onclick="openStudentPhotoLightbox('${s.id}')" title="${t("Открыть фото", "Rasmni oçiş")}">
        <img src="${s.photo}" alt="${(s.name || "").replace(/"/g, '&quot;')}" />
      </button>
    `;
  }
  return `
    <span class="st-thumb-box no-photo" title="${t("Фото не загружено", "Rasm yuklanmagan")}">
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/><path d="M14 14l1 -1c.928 -.893 2.072 -.893 3 0l3 3"/></svg>
    </span>
  `;
}

// ==================== 4. ДНЕВНИКИ (МОНИТОРИНГ + РОДИТЕЛИ) ====================
let monListFilters = { search: "", tutors: [], groups: [], categories: [], dateFrom: "", dateTo: "" };
let pmListFilters = { search: "", tutors: [], groups: [], dateFrom: "", dateTo: "" };
let diaryMultiSearchMap = {};

function renderDiarySectionSelect() {
  const opts = [
    { value: "monitoring", label: t("Мониторинг студентов", "Talabalar monitoringi") },
    { value: "parents", label: t("Работа с родителями", "Ota-onalar bilan işlaş") },
    { value: "dorm", label: t("Записи по общежитию", "Yotoqxona qaydlari") },
    { value: "rent", label: t("Заметки по съемным квартирам", "Ijara xonadon qaydlari") },
    { value: "psych", label: t("Психологические беседы", "Psixologik suhbatlar") },
    { value: "preventive", label: t("Профилактические беседы", "Profilaktik suhbatlar") },
    { value: "sport", label: t("Записи спорт-клуба", "Sport klubi qaydlari") },
    { value: "dorm_pedagogue", label: t("Записи педагога-воспитателя общежития", "TTJ tarbiyaçi-pedagogning qaydlari") },
    { value: "womens_council", label: t("Записи женсовета", "Xotin-qizlar kengaşi qaydlari") }
  ];
  renderCustomSelect("diarySectionSelectWrap", opts, activeDiarySubtab, (val) => {
    setDiarySubtab(val);
  });
}

function setDiarySubtab(sub) {
  activeDiarySubtab = sub;
  renderDiarySectionSelect();
  renderDiariesSection();
}

function renderClickableDiaryTutorPill(tabKey, tutorId) {
  const tutor = appState.users.find(u => u.id === tutorId);
  if (!tutor) return '<span class="st-meta">—</span>';
  if (isTutorOnly()) return renderUserBadgeHtml(tutor);
  const filterMap = {
    monitoring: monListFilters,
    parents: pmListFilters,
    dorm: dormListFilters,
    rent: rentListFilters,
    psych: psychListFilters,
    preventive: preventiveListFilters
  };
  const fObj = filterMap[tabKey];
  const isActive = fObj && Array.isArray(fObj.tutors) && fObj.tutors.includes(tutor.id);
  return renderUserBadgeHtml(tutor, {
    clickable: true,
    active: isActive,
    onclick: `filterDiaryByTutorClick('${tabKey}', '${tutor.id}')`,
    title: t("Фильтровать по этому тютору", "Uşbu tyutor böyiça filtrlaş")
  });
}

function filterDiaryByTutorClick(tabKey, tutorId) {
  if (!tutorId || isTutorOnly()) return;
  const map = {
    monitoring: { f: monListFilters, ctrl: renderMonListFilterControls, list: renderMonitoringCardsList },
    parents: { f: pmListFilters, ctrl: renderPmListFilterControls, list: renderParentMeetingsCardsList },
    dorm: { f: dormListFilters, ctrl: renderDormListFilterControls, list: renderDormLogsList },
    rent: { f: rentListFilters, ctrl: renderRentListFilterControls, list: renderRentLogsList },
    psych: { f: psychListFilters, ctrl: () => renderSessionListFilterControls('psych'), list: () => renderSessionLogsList('psych') },
    preventive: { f: preventiveListFilters, ctrl: () => renderSessionListFilterControls('preventive'), list: () => renderSessionLogsList('preventive') }
  };
  const item = map[tabKey];
  if (!item) return;
  if (item.f.tutors.length === 1 && item.f.tutors[0] === tutorId) {
    item.f.tutors = [];
  } else {
    item.f.tutors = [tutorId];
  }
  item.ctrl();
  item.list();
}

function getDiaryMultiGroups(selectedTutorIds) {
  const invalid = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  const parseG = (u) => {
    if (!u || !u.groups) return [];
    return String(u.groups).split(",").map(g => g.trim()).filter(g => g && !invalid.has(g));
  };
  if (isTutorOnly()) {
    return [...new Set(parseG(currentUser))];
  }
  let targetTutors = [];
  if (Array.isArray(selectedTutorIds) && selectedTutorIds.length > 0) {
    targetTutors = appState.users.filter(u => selectedTutorIds.includes(u.id));
  } else {
    targetTutors = appState.users.filter(u => u.role === "tutor");
  }
  const set = new Set();
  targetTutors.forEach(tr => parseG(tr).forEach(g => set.add(g)));
  return [...set].sort((a, b) => a.localeCompare(b));
}

function getAllMonitoringCategoriesForFilter() {
  const base = MONITORING_CATEGORIES.filter(c => c.value !== "Другое...");
  const baseVals = new Set(base.map(c => c.value));
  const opts = base.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  (appState.monitoring || []).forEach(m => {
    if (m.category && !baseVals.has(m.category)) {
      baseVals.add(m.category);
      opts.push({ value: m.category, label: m.category });
    }
  });
  return opts;
}

function renderDiaryMultiSelect(containerId, placeholder, options, selectedArr, onToggle, keepOpen = false) {
  const wrap = document.getElementById(containerId);
  if (!wrap) return;
  wrap.classList.add("diary-multi-menu");
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const searchKey = containerId;
  const searchVal = diaryMultiSearchMap[searchKey] || "";

  let triggerLabel = placeholder;
  if (selectedArr.length === 1) {
    const found = options.find(o => o.value === selectedArr[0]);
    triggerLabel = found ? found.label : selectedArr[0];
  } else if (selectedArr.length > 1) {
    triggerLabel = `${placeholder}: ${selectedArr.length}`;
  }

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('${containerId}'); setTimeout(() => { const i = document.getElementById('${containerId}_search'); if(i) i.focus(); }, 30);">
      <span>${triggerLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="${containerId}_search" class="tg-tag-search-input" placeholder="${t("Поиск...", "Qidiriş...")}" value="${searchVal.replace(/"/g, '&quot;')}" />
      <div id="${containerId}_list" class="tg-tag-search-list"></div>
    </div>
  `;

  const renderOpts = () => {
    const q = (diaryMultiSearchMap[searchKey] || "").trim().toLowerCase();
    const listEl = document.getElementById(`${containerId}_list`);
    if (!listEl) return;
    const matched = q ? options.filter(o => o.label.toLowerCase().includes(q)) : options;
    if (!matched.length) {
      listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
      return;
    }
    listEl.innerHTML = matched.map(o => {
      const checked = selectedArr.includes(o.value);
      return `
        <label class="social-check-option">
          <input type="checkbox" ${checked ? "checked" : ""} data-val="${o.value.replace(/"/g, '&quot;')}" />
          <span>${o.label}</span>
        </label>
      `;
    }).join("");
    listEl.querySelectorAll("input[type='checkbox']").forEach(cb => {
      cb.addEventListener("change", () => onToggle(cb.dataset.val));
    });
  };

  const inp = document.getElementById(`${containerId}_search`);
  if (inp) {
    inp.addEventListener("input", () => {
      diaryMultiSearchMap[searchKey] = inp.value;
      renderOpts();
    });
  }

  if (wasOpen) wrap.classList.add("open");
  renderOpts();
}

function renderDiariesSection() {
  renderDiarySectionSelect();
  const area = document.getElementById("diariesContentArea");
  if (activeDiarySubtab === "psych" || activeDiarySubtab === "preventive") {
    renderSessionDiaryTab(activeDiarySubtab);
    return;
  }
  if (["sport", "dorm_pedagogue", "womens_council"].includes(activeDiarySubtab)) {
    renderSpecialDiaryTab(activeDiarySubtab);
    return;
  }
  if (activeDiarySubtab === "monitoring") {
    let list = isLeadershipRole()
      ? appState.monitoring
      : appState.monitoring.filter(m => isUserInvolvedInLog(m, currentUser.id));

    area.innerHTML = `
      <div class="subtabs-row">
        <div class="subtabs-pills">
          <button type="button" class="subtab-btn ${activeMonitoringFilter === 'active' ? 'active' : ''}" onclick="activeMonitoringFilter='active'; renderDiariesSection()">${t("Активные на учете", "Hisobda turganlar")} (${list.filter(m => m.status === 'active').length})</button>
          <button type="button" class="subtab-btn ${activeMonitoringFilter === 'archived' ? 'active' : ''}" onclick="activeMonitoringFilter='archived'; renderDiariesSection()">${t("Снятые с учета / Архив", "Hisobdan çiqarilgan / Arxiv")} (${list.filter(m => m.status === 'archived').length})</button>
        </div>
        <button type="button" class="btn-orange" onclick="openMonitoringModal()">+ ${t("Поставить на мониторинг", "Monitoringga qöyiş")}</button>
      </div>

      <div class="diary-list-toolbar">
        <div class="st-search-box diary-list-search">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
          <input type="text" id="monListSearchInput" placeholder="${t("Поиск по студенту, группе, тексту...", "Talaba, guruh, matn böyiça qidiriş...")}" value="${monListFilters.search.replace(/"/g, '&quot;')}" oninput="monListFilters.search=this.value; renderMonitoringCardsList()" />
        </div>
        <div class="diary-list-filters">
          <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="monListTutorFilterWrap"></div>
          <div class="custom-select" id="monListGroupFilterWrap"></div>
          <div class="custom-select" id="monListCatFilterWrap"></div>
          <input type="date" id="monListDateFrom" class="form-input diary-date-input" value="${monListFilters.dateFrom}" title="${t("Дата с", "Sana (dan)")}" onchange="monListFilters.dateFrom=this.value; renderMonitoringCardsList()" />
          <input type="date" id="monListDateTo" class="form-input diary-date-input" value="${monListFilters.dateTo}" title="${t("Дата по", "Sana (gaça)")}" onchange="monListFilters.dateTo=this.value; renderMonitoringCardsList()" />
          <button type="button" id="monListResetBtn" class="btn-export sm hidden" onclick="resetMonListFilters()">${t("Сбросить", "Tozalaş")}</button>
        </div>
      </div>

      <div id="monitoringCardsContainer"></div>
    `;

    renderMonListFilterControls();
    renderMonitoringCardsList();
    return;
  }

  if (activeDiarySubtab === "dorm") {
    area.innerHTML = `
      <div class="subtabs-row">
        <div>
          <h3 class="card-title">${t("Дневник проверок общежития", "Yotoqxona tekşiruvlari kundaligi")}</h3>
          <p class="card-sub">${t("Учет состояния комнат, жильцов, коммунальных и воспитательных вопросов", "Xonalar holati, yotoqxona aholisi, kommunal va tarbiyaviy masalalar hisobi")}</p>
        </div>
        <button type="button" class="btn-orange" onclick="openDormLogModal()">+ ${t("Зафиксировать изучение", "Örganişni qayd etiş")}</button>
      </div>

      <div class="diary-list-toolbar">
        <div class="st-search-box diary-list-search">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
          <input type="text" id="dormListSearchInput" placeholder="${t("Поиск по комнате, студенту, тексту...", "Xona, talaba, matn böyiça qidiriş...")}" value="${dormListFilters.search.replace(/"/g, '&quot;')}" oninput="dormListFilters.search=this.value; renderDormLogsList()" />
        </div>
        <div class="diary-list-filters">
          <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="dormListTutorFilterWrap"></div>
          <div class="custom-select" id="dormListRoomFilterWrap"></div>
          <div class="custom-select" id="dormListCatFilterWrap"></div>
          <input type="date" id="dormListDateFrom" class="form-input diary-date-input" value="${dormListFilters.dateFrom}" title="${t("Дата с", "Sana (dan)")}" onchange="dormListFilters.dateFrom=this.value; renderDormLogsList()" />
          <input type="date" id="dormListDateTo" class="form-input diary-date-input" value="${dormListFilters.dateTo}" title="${t("Дата по", "Sana (gaça)")}" onchange="dormListFilters.dateTo=this.value; renderDormLogsList()" />
          <button type="button" id="dormListResetBtn" class="btn-export sm hidden" onclick="resetDormListFilters()">${t("Сбросить", "Tozalaş")}</button>
        </div>
      </div>

      <div id="dormLogsCardsContainer"></div>
    `;

    renderDormListFilterControls();
    renderDormLogsList();
    return;
  }

  if (activeDiarySubtab === "rent") {
    area.innerHTML = `
      <div class="subtabs-row">
        <div>
          <h3 class="card-title">${t("Дневник проверок съемных квартир", "Ijara xonadonlarni tekşiriş kundaligi")}</h3>
          <p class="card-sub">${t("Учет условий проживания, владельцев, коммунальных и воспитательных вопросов", "Yaşaş şaroitlari, uy egalari, kommunal va tarbiyaviy masalalar hisobi")}</p>
        </div>
        <button type="button" class="btn-orange" onclick="openRentLogModal()">+ ${t("Зафиксировать изучение", "Örganişni qayd etiş")}</button>
      </div>

      <div class="diary-list-toolbar">
        <div class="st-search-box diary-list-search">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
          <input type="text" id="rentListSearchInput" placeholder="${t("Поиск по студенту, адресу, владельцу, тексту...", "Talaba, manzil, uy egasi, matn böyiça qidiriş...")}" value="${rentListFilters.search.replace(/"/g, '&quot;')}" oninput="rentListFilters.search=this.value; renderRentLogsList()" />
        </div>
        <div class="diary-list-filters">
          <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="rentListTutorFilterWrap"></div>
          <div class="custom-select" id="rentListCatFilterWrap"></div>
          <input type="date" id="rentListDateFrom" class="form-input diary-date-input" value="${rentListFilters.dateFrom}" title="${t("Дата с", "Sana (dan)")}" onchange="rentListFilters.dateFrom=this.value; renderRentLogsList()" />
          <input type="date" id="rentListDateTo" class="form-input diary-date-input" value="${rentListFilters.dateTo}" title="${t("Дата по", "Sana (gaça)")}" onchange="rentListFilters.dateTo=this.value; renderRentLogsList()" />
          <button type="button" id="rentListResetBtn" class="btn-export sm hidden" onclick="resetRentListFilters()">${t("Сбросить", "Tozalaş")}</button>
        </div>
      </div>

      <div id="rentLogsCardsContainer"></div>
    `;

    renderRentListFilterControls();
    renderRentLogsList();
    return;
  }

  // Вкладка: Работа с родителями
  area.innerHTML = `
    <div class="bento-card mb-16">
      <h3 class="card-title mb-12">${t("Зафиксировать встречу / беседу с родителями", "Ota-onalar bilan uçraşuv / suhbatni qayd etiş")}</h3>
      <div class="diary-st-filters ${isTutorOnly() ? 'tutor-only' : ''} mb-12">
        <div class="form-group" style="margin-bottom:0;">
          <input type="text" id="pmStudentSearchInput" class="form-input" placeholder="${t("Поиск студента...", "Talabani qidiriş...")}" value="${pmFilterState.search.replace(/"/g, '&quot;')}" oninput="onPmStudentFilterChange()" />
        </div>
        <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="pmFilterTutorWrap"></div>
        <div class="custom-select" id="pmFilterGroupWrap"></div>
      </div>
      <div class="pm-entry-grid-4">
        <div class="custom-select" id="pmStudentSelectWrap"></div>
        <input type="date" id="pmDateInput" class="form-input" value="${new Date().toISOString().slice(0, 10)}" />
        <div class="custom-select" id="pmParentWhoWrap"></div>
        <div class="custom-select" id="pmCommModeWrap"></div>
      </div>
      <div class="form-group hidden mt-10" id="pmParentCustomWrap" style="margin-bottom:0;">
        <input type="text" id="pmParentCustomInput" class="form-input" placeholder="${t("Укажите вручную (например: Дядя — Каримов Б.)", "Qölda kiriting (masalan: Toğasi — Karimov B.)")}" />
      </div>
      <textarea id="pmNotesInput" class="form-textarea mt-10" rows="2" placeholder="${t("Какие вопросы обсуждались и какое принято решение...", "Qanday masalalar muhokama qilindi va qanday qaror qabul qilindi...")}"></textarea>
      <button type="button" class="btn-orange mt-10" onclick="addParentMeeting()">${t("Сохранить запись встречи", "Uçraşuv qaydini saqlaş")}</button>
    </div>

    <div class="diary-list-toolbar">
      <div class="st-search-box diary-list-search">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="pmListSearchInput" placeholder="${t("Поиск по студенту, родителю, тексту...", "Talaba, ota-ona, matn böyiça qidiriş...")}" value="${pmListFilters.search.replace(/"/g, '&quot;')}" oninput="pmListFilters.search=this.value; renderParentMeetingsCardsList()" />
      </div>
      <div class="diary-list-filters">
        <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="pmListTutorFilterWrap"></div>
        <div class="custom-select" id="pmListGroupFilterWrap"></div>
        <input type="date" id="pmListDateFrom" class="form-input diary-date-input" value="${pmListFilters.dateFrom}" title="${t("Дата с", "Sana (dan)")}" onchange="pmListFilters.dateFrom=this.value; renderParentMeetingsCardsList()" />
        <input type="date" id="pmListDateTo" class="form-input diary-date-input" value="${pmListFilters.dateTo}" title="${t("Дата по", "Sana (gaça)")}" onchange="pmListFilters.dateTo=this.value; renderParentMeetingsCardsList()" />
        <button type="button" id="pmListResetBtn" class="btn-export sm hidden" onclick="resetPmListFilters()">${t("Сбросить", "Tozalaş")}</button>
      </div>
    </div>

    <div id="parentMeetingsCardsContainer"></div>
  `;

  renderPmStudentFiltersAndList();
  renderPmListFilterControls();
  renderParentMeetingsCardsList();
}

function renderMonListFilterControls(keepOpenId = null) {
  if (!isTutorOnly()) {
    const tutorOpts = appState.users.filter(u => u.role === "tutor").map(tr => ({ value: tr.id, label: tr.name }));
    renderDiaryMultiSelect("monListTutorFilterWrap", t("Тюторы", "Tyutorlar"), tutorOpts, monListFilters.tutors, (val) => {
      monListFilters.tutors = monListFilters.tutors.includes(val)
        ? monListFilters.tutors.filter(x => x !== val)
        : [...monListFilters.tutors, val];
      renderMonListFilterControls("monListTutorFilterWrap");
      renderMonitoringCardsList();
    }, keepOpenId === "monListTutorFilterWrap");
  }

  const availGroups = getDiaryMultiGroups(monListFilters.tutors);
  monListFilters.groups = monListFilters.groups.filter(g => availGroups.includes(g));
  const groupOpts = availGroups.map(g => ({ value: g, label: g }));
  renderDiaryMultiSelect("monListGroupFilterWrap", t("Группы", "Guruhlar"), groupOpts, monListFilters.groups, (val) => {
    monListFilters.groups = monListFilters.groups.includes(val)
      ? monListFilters.groups.filter(x => x !== val)
      : [...monListFilters.groups, val];
    renderMonListFilterControls("monListGroupFilterWrap");
    renderMonitoringCardsList();
  }, keepOpenId === "monListGroupFilterWrap");

  const catOpts = getAllMonitoringCategoriesForFilter();
  renderDiaryMultiSelect("monListCatFilterWrap", t("Категории", "Toifalar"), catOpts, monListFilters.categories, (val) => {
    monListFilters.categories = monListFilters.categories.includes(val)
      ? monListFilters.categories.filter(x => x !== val)
      : [...monListFilters.categories, val];
    renderMonListFilterControls("monListCatFilterWrap");
    renderMonitoringCardsList();
  }, keepOpenId === "monListCatFilterWrap");
}

function resetMonListFilters() {
  monListFilters = { search: "", tutors: [], groups: [], categories: [], dateFrom: "", dateTo: "" };
  const s = document.getElementById("monListSearchInput"); if (s) s.value = "";
  const df = document.getElementById("monListDateFrom"); if (df) df.value = "";
  const dt = document.getElementById("monListDateTo"); if (dt) dt.value = "";
  renderMonListFilterControls();
  renderMonitoringCardsList();
}

function renderMonitoringCardsList() {
  const container = document.getElementById("monitoringCardsContainer");
  const resetBtn = document.getElementById("monListResetBtn");
  if (!container) return;

  let list = isLeadershipRole()
    ? appState.monitoring
    : appState.monitoring.filter(m => isUserInvolvedInLog(m, currentUser.id));

  list = list.filter(m => m.status === activeMonitoringFilter);

  if (!isTutorOnly() && monListFilters.tutors.length > 0) {
    list = list.filter(m => monListFilters.tutors.includes(m.tutorId));
  }
  if (monListFilters.groups.length > 0) {
    list = list.filter(m => {
      const st = appState.students.find(s => s.id === m.studentId);
      return st && monListFilters.groups.includes(st.group);
    });
  }
  if (monListFilters.categories.length > 0) {
    list = list.filter(m => monListFilters.categories.includes(m.category));
  }
  if (monListFilters.dateFrom || monListFilters.dateTo) {
    list = list.filter(m => (m.entries || []).some(ent => {
      const d = ent.date || "";
      if (monListFilters.dateFrom && d < monListFilters.dateFrom) return false;
      if (monListFilters.dateTo && d > monListFilters.dateTo) return false;
      return true;
    }));
  }
  const q = (monListFilters.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(m => {
      const st = appState.students.find(s => s.id === m.studentId);
      const stName = (st ? st.name : m.studentName || "").toLowerCase();
      const stGroup = (st ? st.group : "").toLowerCase();
      const cat = (m.category || "").toLowerCase();
      const notesMatch = (m.entries || []).some(ent => (ent.text || "").toLowerCase().includes(q));
      return stName.includes(q) || stGroup.includes(q) || cat.includes(q) || notesMatch;
    });
  }

  const hasFilter = Boolean(q || monListFilters.tutors.length || monListFilters.groups.length || monListFilters.categories.length || monListFilters.dateFrom || monListFilters.dateTo);
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">${t("В данной вкладке записей мониторинга не найдено.", "Uşbu bölimda monitoring yozuvlari topilmadi.")}</div>`;
    return;
  }

  const monPg = paginateList(list, "monitoring");
  container.innerHTML = `
    <div class="diary-grid">
      ${monPg.items.map(rec => {
        const st = appState.students.find(s => s.id === rec.studentId);
        const tutor = appState.users.find(u => u.id === rec.tutorId);
        return `
          <div class="diary-card" data-diary-rec-id="${rec.id}">
            <div class="st-card-top">
              <div>
                <div class="st-name">${st ? st.name : rec.studentName}</div>
                <div class="st-meta">${st ? st.group : ""} • ${t("Тютор", "Tyutor")}: ${renderClickableDiaryTutorPill("monitoring", rec.tutorId)}</div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="badge-pill rent">${getLabelFromDict(MONITORING_CATEGORIES, rec.category)}</span>
                ${canDeleteData(rec.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteMonitoringRecord('${rec.id}', this)" title="${t("Удалить карточку", "Kartani öçiriş")}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                </button>` : ""}
              </div>
            </div>

            ${rec.partnerName ? `
              <div class="mon-partner-card mt-10">
                <div class="mon-partner-card-title">${t("Вторая половинка", "Ikkinçi yarmi")}: ${rec.partnerName}</div>
                <div class="st-meta">${t("Курс", "Kurs")}: <strong>${rec.partnerCourse || "—"}</strong> • ${t("Группа", "Guruh")}: <strong>${rec.partnerGroup || "—"}</strong> • ${t("Тютор", "Tyutor")}: <strong>${rec.partnerTutorName || "—"}</strong></div>
              </div>
            ` : ""}
            ${rec.debtAmount ? `
              <div class="mon-debt-badge mt-10">
                <span>${t("Сумма долга по контракту", "Kontrakt qarzi")}:</span>
                <strong>${formatSalaryUZS(rec.debtAmount)}</strong>
              </div>
            ` : ""}

            <div class="diary-entries">
              ${(rec.entries || []).map(ent => `
                <div class="diary-entry-item ${ent.type || ''}">
                  <div class="diary-entry-date">${ent.date} ${ent.type === 'positive' ? `• ${t("Положительный результат (снят с учета)", "Ijobiy natija (hisobdan çiqarildi)")}` : ''} ${ent.type === 'reopened' ? `• ${t("Повторная постановка на учет", "Qayta hisobga olindi")}` : ''}</div>
                  <div>${ent.text}</div>
                  ${renderDiaryEntryMediaHtml(ent)}
                </div>
              `).join("")}
            </div>

            ${rec.status === "active" ? `
              <textarea id="noteInput_${rec.id}" class="form-textarea mt-10" rows="2" placeholder="${t("Запись о проведенной беседе...", "Ötkazilgan suhbat haqida qayd...")}"></textarea>
              ${renderQuickMediaBarHtml("mon_q_" + rec.id)}
              <div class="st-card-actions">
                <label style="display:flex; align-items:center; gap:6px; font-size:12px; color:var(--emerald); font-weight:600; cursor:pointer;">
                  <input type="checkbox" id="posCheck_${rec.id}" /> ${t("Положительный результат (снять с учета)", "Ijobiy natija (hisobdan çiqariş)")}
                </label>
                <button type="button" class="btn-dark" onclick="addMonitoringEntry('${rec.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
              </div>
            ` : `
              <div class="st-card-actions">
                <span class="st-meta">${t("Все записи сохранены в БД", "Barça qaydlar bazada saqlangan")}</span>
                <button type="button" class="btn-orange sm" onclick="reopenMonitoringRecord('${rec.id}')">${t("Вернуть на учет повторно", "Qayta hisobga qaytariş")}</button>
              </div>
            `}
          </div>
        `;
      }).join("")}
    </div>
    ${renderPaginationBar("monitoring", monPg, "goToMonitoringPage")}
  `;
}

function renderPmListFilterControls(keepOpenId = null) {
  if (!isTutorOnly()) {
    const tutorOpts = appState.users.filter(u => u.role === "tutor").map(tr => ({ value: tr.id, label: tr.name }));
    renderDiaryMultiSelect("pmListTutorFilterWrap", t("Тюторы", "Tyutorlar"), tutorOpts, pmListFilters.tutors, (val) => {
      pmListFilters.tutors = pmListFilters.tutors.includes(val)
        ? pmListFilters.tutors.filter(x => x !== val)
        : [...pmListFilters.tutors, val];
      renderPmListFilterControls("pmListTutorFilterWrap");
      renderParentMeetingsCardsList();
    }, keepOpenId === "pmListTutorFilterWrap");
  }

  const availGroups = getDiaryMultiGroups(pmListFilters.tutors);
  pmListFilters.groups = pmListFilters.groups.filter(g => availGroups.includes(g));
  const groupOpts = availGroups.map(g => ({ value: g, label: g }));
  renderDiaryMultiSelect("pmListGroupFilterWrap", t("Группы", "Guruhlar"), groupOpts, pmListFilters.groups, (val) => {
    pmListFilters.groups = pmListFilters.groups.includes(val)
      ? pmListFilters.groups.filter(x => x !== val)
      : [...pmListFilters.groups, val];
    renderPmListFilterControls("pmListGroupFilterWrap");
    renderParentMeetingsCardsList();
  }, keepOpenId === "pmListGroupFilterWrap");
}

function resetPmListFilters() {
  pmListFilters = { search: "", tutors: [], groups: [], dateFrom: "", dateTo: "" };
  const s = document.getElementById("pmListSearchInput"); if (s) s.value = "";
  const df = document.getElementById("pmListDateFrom"); if (df) df.value = "";
  const dt = document.getElementById("pmListDateTo"); if (dt) dt.value = "";
  renderPmListFilterControls();
  renderParentMeetingsCardsList();
}

let pmSelectedParents = [];
let pmCommMode = "in_person";
let pmQuickParentsDraft = {};
let pmQuickModeDraft = {};

function getParentMeetingEntries(m) {
  if (Array.isArray(m.entries) && m.entries.length) return m.entries;
  return [{
    date: m.date || "",
    who: m.who || t("Родители", "Ota-onasi"),
    mode: m.mode || "in_person",
    notes: m.notes || "",
    authorId: m.tutorId || ""
  }];
}

function getStudentParentOptionsList(studentId) {
  const st = appState.students.find(s => s.id === studentId);
  const family = (st && Array.isArray(st.family)) ? st.family : [];
  const opts = [];
  family.forEach(mem => {
    const relLabel = mem.relation === "Другое..."
      ? (mem.customRelation || t("Родственник", "Qarindoşi"))
      : getLabelFromDict(RELATIVE_TYPES, mem.relation);
    const namePart = (mem.name || "").trim();
    const phonePart = (mem.phone || "").trim();
    if (namePart || phonePart || mem.relation) {
      const fullLabel = namePart
        ? `${relLabel} — ${namePart}${phonePart ? ` (${phonePart})` : ""}`
        : `${relLabel}${phonePart ? ` (${phonePart})` : ""}`;
      if (!opts.some(o => o.value === fullLabel)) {
        opts.push({ value: fullLabel, label: fullLabel });
      }
    }
  });
  opts.push({ value: "__custom__", label: t("Другой (ввести вручную)...", "Boşqa (qölda kiritiş)...") });
  return opts;
}

function formatPmModeBadge(mode) {
  if (mode === "phone") {
    return `<span class="pm-mode-badge phone">${t("По телефону", "Telefon orqali")}</span>`;
  }
  return `<span class="pm-mode-badge in_person">${t("Очно", "Yuzma-yuz")}</span>`;
}

function renderPmCommModeSelect() {
  const opts = [
    { value: "in_person", label: t("Очно", "Yuzma-yuz") },
    { value: "phone", label: t("По телефону", "Telefon orqali") }
  ];
  renderCustomSelect("pmCommModeWrap", opts, pmCommMode, (val) => {
    pmCommMode = val;
    renderPmCommModeSelect();
  });
}

function renderPmQuickControls(m) {
  const opts = getStudentParentOptionsList(m.studentId);
  if (!Array.isArray(pmQuickParentsDraft[m.id])) {
    pmQuickParentsDraft[m.id] = opts.length > 1 ? [opts[0].value] : [];
  }
  if (!pmQuickModeDraft[m.id]) pmQuickModeDraft[m.id] = "in_person";

  const selected = pmQuickParentsDraft[m.id];
  const wrap = document.getElementById(`pmQuickWhoWrap_${m.id}`);
  if (wrap) {
    const label = !selected.length
      ? t("Выберите родителя(ей)...", "Ota-onani tanlang...")
      : (selected.length === 1
          ? (selected[0] === "__custom__" ? t("Другой (вручную)", "Boşqa (qölda)") : selected[0])
          : `${t("Выбрано", "Tanlangan")}: ${selected.length}`);
    const wasOpen = wrap.classList.contains("open");
    wrap.innerHTML = `
      <div class="cs-trigger" onclick="toggleCustomSelect('pmQuickWhoWrap_${m.id}')">
        <span>${label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
      </div>
      <div class="cs-menu" onclick="event.stopPropagation()">
        ${opts.map(o => `
          <label class="social-check-option">
            <input type="checkbox" ${selected.includes(o.value) ? "checked" : ""} onchange="togglePmQuickParent('${m.id}', '${o.value.replace(/'/g, "\'")}')" />
            <span>${o.label}</span>
          </label>
        `).join("")}
      </div>
    `;
    if (wasOpen) wrap.classList.add("open");
  }

  const customInp = document.getElementById(`pmQuickCustom_${m.id}`);
  if (customInp) customInp.classList.toggle("hidden", !selected.includes("__custom__"));

  const modeOpts = [
    { value: "in_person", label: t("Очно", "Yuzma-yuz") },
    { value: "phone", label: t("По телефону", "Telefon orqali") }
  ];
  renderCustomSelect(`pmQuickModeWrap_${m.id}`, modeOpts, pmQuickModeDraft[m.id], (val) => {
    pmQuickModeDraft[m.id] = val;
    renderPmQuickControls(m);
  });
}

function togglePmQuickParent(meetingId, val) {
  const arr = Array.isArray(pmQuickParentsDraft[meetingId]) ? pmQuickParentsDraft[meetingId] : [];
  if (arr.includes(val)) {
    pmQuickParentsDraft[meetingId] = arr.filter(x => x !== val);
  } else {
    pmQuickParentsDraft[meetingId] = [...arr, val];
  }
  const m = (appState.parentMeetings || []).find(x => x.id === meetingId);
  if (m) renderPmQuickControls(m);
}

function addParentMeetingQuickEntry(meetingId) {
  const m = (appState.parentMeetings || []).find(x => x.id === meetingId);
  if (!m) return;
  const noteEl = document.getElementById(`pmQuickNote_${meetingId}`);
  const text = noteEl ? noteEl.value.trim() : "";
  if (!text) {
    showToast(t("Введите текст новой записи", "Yangi qayd matnini kiriting"));
    return;
  }
  const sel = Array.isArray(pmQuickParentsDraft[meetingId]) ? pmQuickParentsDraft[meetingId] : [];
  const customVal = document.getElementById(`pmQuickCustom_${meetingId}`)?.value.trim() || "";
  const whoList = sel.map(v => v === "__custom__" ? customVal : v).filter(Boolean);
  const whoStr = whoList.join(", ") || t("Родители", "Ota-onasi");
  const mode = pmQuickModeDraft[meetingId] || "in_person";
  const today = new Date().toISOString().slice(0, 10);

  if (!Array.isArray(m.entries)) m.entries = getParentMeetingEntries(m);
  const qMedia = consumeDiaryMediaDraft(`pm_q_${meetingId}`);
  m.entries.push({
    date: today,
    who: whoStr,
    mode,
    notes: text,
    authorId: currentUser.id,
    photos: qMedia.photos,
    files: qMedia.files
  });
  m.date = today;
  m.who = whoStr;
  m.mode = mode;

  saveState();
  syncSpecificTutorFolder(m.tutorId);
  renderParentMeetingsCardsList();
  showToast(t("Запись добавлена в карточку общения с родителями", "Qayd ota-onalar bilan suhbat kartasiga qöşildi"));
}

function renderParentMeetingsCardsList() {
  const container = document.getElementById("parentMeetingsCardsContainer");
  const resetBtn = document.getElementById("pmListResetBtn");
  if (!container) return;

  let meetings = isLeadershipRole()
    ? appState.parentMeetings
    : appState.parentMeetings.filter(m => isUserInvolvedInLog(m, currentUser.id));

  if (!isTutorOnly() && pmListFilters.tutors.length > 0) {
    meetings = meetings.filter(m => pmListFilters.tutors.includes(m.tutorId));
  }
  if (pmListFilters.groups.length > 0) {
    meetings = meetings.filter(m => {
      const st = appState.students.find(s => s.id === m.studentId);
      if (st && pmListFilters.groups.includes(st.group)) return true;
      return pmListFilters.groups.some(g => (m.studentName || "").includes(`(${g})`));
    });
  }
  if (pmListFilters.dateFrom || pmListFilters.dateTo) {
    meetings = meetings.filter(m => getParentMeetingEntries(m).some(e => {
      const d = e.date || "";
      if (pmListFilters.dateFrom && d < pmListFilters.dateFrom) return false;
      if (pmListFilters.dateTo && d > pmListFilters.dateTo) return false;
      return true;
    }));
  }
  const q = (pmListFilters.search || "").trim().toLowerCase();
  if (q) {
    meetings = meetings.filter(m =>
      (m.studentName || "").toLowerCase().includes(q) ||
      getParentMeetingEntries(m).some(e =>
        (e.who || "").toLowerCase().includes(q) ||
        (e.notes || "").toLowerCase().includes(q)
      )
    );
  }

  const hasFilter = Boolean(q || pmListFilters.tutors.length || pmListFilters.groups.length || pmListFilters.dateFrom || pmListFilters.dateTo);
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  if (!meetings.length) {
    container.innerHTML = `<div class="empty-state">${t("Записей о встречах с родителями не найдено.", "Ota-onalar bilan uçraşuv qaydlari topilmadi.")}</div>`;
    return;
  }

  container.innerHTML = `
    <div class="diary-grid">
      ${meetings.map(m => {
        const entries = getParentMeetingEntries(m);
        return `
          <div class="diary-card">
            <div class="st-card-top">
              <div>
                <div class="st-name">${m.studentName}</div>
                <div class="st-meta">${t("Тютор", "Tyutor")}: ${renderClickableDiaryTutorPill("parents", m.tutorId)} • ${t("Записей", "Qaydlar")}: ${entries.length}</div>
              </div>
              ${canDeleteData(m.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteParentMeeting('${m.id}', this)" title="${t("Удалить", "Öçiriş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
              </button>` : ""}
            </div>

            <div class="diary-entries">
              ${entries.map(ent => `
                <div class="diary-entry-item">
                  <div class="diary-entry-date" style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
                    <span>${ent.date}</span>
                    ${formatPmModeBadge(ent.mode)}
                    <span class="st-meta" style="font-weight:600;">${ent.who}</span>
                  </div>
                  <div style="white-space:pre-line;">${ent.notes}</div>
                  ${renderDiaryEntryMediaHtml(ent)}
                </div>
              `).join("")}
            </div>

            <div class="mt-10" style="padding-top:10px; border-top:1px solid var(--border);">
              <div class="pm-inline-controls">
                <div class="custom-select" id="pmQuickWhoWrap_${m.id}"></div>
                <div class="custom-select" id="pmQuickModeWrap_${m.id}"></div>
              </div>
              <input type="text" id="pmQuickCustom_${m.id}" class="form-input mb-8 hidden" style="padding:7px 10px; font-size:12px;" placeholder="${t("Укажите родственника вручную...", "Qarindoşini qölda kiriting...")}" />
              <textarea id="pmQuickNote_${m.id}" class="form-textarea" rows="2" style="min-height:66px;" placeholder="${t("Продолжить дневник общения с родителями...", "Ota-onalar bilan suhbat kundaligini davom ettiriş...")}"></textarea>
              ${renderQuickMediaBarHtml("pm_q_" + m.id)}
              <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                <button type="button" class="btn-dark" onclick="addParentMeetingQuickEntry('${m.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  meetings.forEach(m => renderPmQuickControls(m));
}

let monModalStudentId = "";
let monModalCategory = "Курение";
let monSelectedPartnerId = "";
let monFilterState = { search: "", tutor: "all", group: "all" };
let pmFilterState = { search: "", tutor: "all", group: "all" };
let pmSelectedParentWho = "";

function getGroupsForDiaryFilter(tutorVal) {
  const invalid = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  const parseG = (u) => {
    if (!u || !u.groups) return [];
    return String(u.groups).split(",").map(g => g.trim()).filter(g => g && !invalid.has(g));
  };
  if (isTutorOnly()) {
    return [...new Set(parseG(currentUser))];
  }
  if (tutorVal && tutorVal !== "all") {
    const tr = appState.users.find(u => u.id === tutorVal);
    return [...new Set(parseG(tr))];
  }
  const allSet = new Set();
  appState.users.filter(u => u.role === "tutor").forEach(tr => parseG(tr).forEach(g => allSet.add(g)));
  return [...allSet].sort((a, b) => a.localeCompare(b));
}

function getFilteredStudentsForDiary(stateObj) {
  let list = getRoleScopedStudents();
  if (!isTutorOnly() && stateObj.tutor !== "all") {
    list = list.filter(s => s.tutorId === stateObj.tutor);
  }
  if (stateObj.group !== "all") {
    list = list.filter(s => s.group === stateObj.group);
  }
  const q = (stateObj.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(s =>
      (s.name || "").toLowerCase().includes(q) ||
      (s.group || "").toLowerCase().includes(q) ||
      (s.phone || "").toLowerCase().includes(q)
    );
  }
  return list;
}

// --- Фильтры и выбор студента для «Работа с родителями» ---
function onPmStudentFilterChange() {
  const inp = document.getElementById("pmStudentSearchInput");
  pmFilterState.search = inp ? inp.value : "";
  renderPmStudentOptions();
}

function renderPmStudentFiltersAndList() {
  const tutors = appState.users.filter(u => u.role === "tutor");
  if (!isTutorOnly()) {
    const tutorOpts = [{ value: "all", label: t("Все тюторы", "Barça tyutorlar") }]
      .concat(tutors.map(tr => ({ value: tr.id, label: tr.name })));
    renderCustomSelect("pmFilterTutorWrap", tutorOpts, pmFilterState.tutor, (val) => {
      pmFilterState.tutor = val;
      pmFilterState.group = "all";
      renderPmStudentFiltersAndList();
    });
  }

  const groups = getGroupsForDiaryFilter(pmFilterState.tutor);
  if (pmFilterState.group !== "all" && !groups.includes(pmFilterState.group)) {
    pmFilterState.group = "all";
  }
  const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(groups.map(g => ({ value: g, label: g })));
  renderCustomSelect("pmFilterGroupWrap", groupOpts, pmFilterState.group, (val) => {
    pmFilterState.group = val;
    renderPmStudentFiltersAndList();
  });

  renderPmStudentOptions();
}

function renderPmStudentOptions() {
  const filtered = getFilteredStudentsForDiary(pmFilterState);
  if (!filtered.some(s => s.id === window._selectedPmStudentId)) {
    window._selectedPmStudentId = filtered[0] ? filtered[0].id : "";
  }
  const stOpts = filtered.length
    ? filtered.map(s => ({ value: s.id, label: `${s.name} (${s.group})` }))
    : [{ value: "", label: t("Студенты не найдены", "Talabalar topilmadi") }];

  const onPmStudentChange = (val) => {
    window._selectedPmStudentId = val;
    renderCustomSelect("pmStudentSelectWrap", stOpts, val, onPmStudentChange);
    renderPmParentWhoSelect();
  };
  renderCustomSelect("pmStudentSelectWrap", stOpts, window._selectedPmStudentId, onPmStudentChange);
  renderPmParentWhoSelect();
}

function togglePmSelectedParent(val) {
  if (pmSelectedParents.includes(val)) {
    pmSelectedParents = pmSelectedParents.filter(x => x !== val);
  } else {
    pmSelectedParents = [...pmSelectedParents, val];
  }
  renderPmParentWhoSelect(true);
}

function renderPmParentWhoSelect(keepOpen = false) {
  const opts = getStudentParentOptionsList(window._selectedPmStudentId);
  const validVals = new Set(opts.map(o => o.value));
  pmSelectedParents = (pmSelectedParents || []).filter(v => validVals.has(v));
  if (!pmSelectedParents.length && opts.length > 1) {
    pmSelectedParents = [opts[0].value];
  }

  const wrap = document.getElementById("pmParentWhoWrap");
  if (wrap) {
    const wasOpen = keepOpen || wrap.classList.contains("open");
    const label = !pmSelectedParents.length
      ? t("Выберите родителя(ей)...", "Ota-onani tanlang...")
      : (pmSelectedParents.length === 1
          ? (pmSelectedParents[0] === "__custom__" ? t("Другой (вручную)", "Boşqa (qölda)") : pmSelectedParents[0])
          : `${t("Выбрано", "Tanlangan")}: ${pmSelectedParents.length}`);
    wrap.innerHTML = `
      <div class="cs-trigger" onclick="toggleCustomSelect('pmParentWhoWrap')">
        <span>${label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
      </div>
      <div class="cs-menu" onclick="event.stopPropagation()">
        ${opts.map(o => `
          <label class="social-check-option">
            <input type="checkbox" ${pmSelectedParents.includes(o.value) ? "checked" : ""} onchange="togglePmSelectedParent('${o.value.replace(/'/g, "\'")}')" />
            <span>${o.label}</span>
          </label>
        `).join("")}
      </div>
    `;
    if (wasOpen) wrap.classList.add("open");
  }

  const customWrap = document.getElementById("pmParentCustomWrap");
  if (customWrap) {
    customWrap.classList.toggle("hidden", !pmSelectedParents.includes("__custom__"));
  }
  renderPmCommModeSelect();
}

// --- Фильтры и выбор студента для модалки «Поставить на мониторинг» ---
function onMonStudentFilterChange() {
  const inp = document.getElementById("monStudentSearchInput");
  monFilterState.search = inp ? inp.value : "";
  renderMonStudentOptions();
}

function renderMonStudentFiltersAndList() {
  const wrap = document.getElementById("monStudentFiltersWrap");
  const tutorWrap = document.getElementById("monFilterTutorWrap");
  if (wrap) wrap.classList.toggle("tutor-only", isTutorOnly());
  if (tutorWrap) tutorWrap.classList.toggle("hidden", isTutorOnly());

  if (!isTutorOnly()) {
    const tutors = appState.users.filter(u => u.role === "tutor");
    const tutorOpts = [{ value: "all", label: t("Все тюторы", "Barça tyutorlar") }]
      .concat(tutors.map(tr => ({ value: tr.id, label: tr.name })));
    renderCustomSelect("monFilterTutorWrap", tutorOpts, monFilterState.tutor, (val) => {
      monFilterState.tutor = val;
      monFilterState.group = "all";
      renderMonStudentFiltersAndList();
    });
  }

  const groups = getGroupsForDiaryFilter(monFilterState.tutor);
  if (monFilterState.group !== "all" && !groups.includes(monFilterState.group)) {
    monFilterState.group = "all";
  }
  const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(groups.map(g => ({ value: g, label: g })));
  renderCustomSelect("monFilterGroupWrap", groupOpts, monFilterState.group, (val) => {
    monFilterState.group = val;
    renderMonStudentFiltersAndList();
  });

  renderMonStudentOptions();
}

function renderMonStudentOptions() {
  const filtered = getFilteredStudentsForDiary(monFilterState);
  if (!filtered.some(s => s.id === monModalStudentId)) {
    monModalStudentId = filtered[0] ? filtered[0].id : "";
  }
  const stOpts = filtered.length
    ? filtered.map(s => ({ value: s.id, label: `${s.name} (${s.group})` }))
    : [{ value: "", label: t("Студенты не найдены", "Talabalar topilmadi") }];

  const onMonStChange = (v) => {
    monModalStudentId = v;
    renderCustomSelect("monStudentSelectWrap", stOpts, v, onMonStChange);
  };
  renderCustomSelect("monStudentSelectWrap", stOpts, monModalStudentId, onMonStChange);
}

function openMonitoringModal() {
  const students = getRoleScopedStudents();
  if (!students.length) {
    showToast(t("Сначала добавьте студентов в базу", "Avval bazaga talabalarni qöşing"));
    return;
  }
  monFilterState = { search: "", tutor: "all", group: "all" };
  monModalStudentId = students[0].id;
  monModalCategory = "Курение";

  const searchInp = document.getElementById("monStudentSearchInput");
  if (searchInp) searchInp.value = "";
  renderMonStudentFiltersAndList();

  monSelectedPartnerId = "";
  const availableMonCats = MONITORING_CATEGORIES.filter(c => !c.adminOnly || hasAdminPrivileges());
  const catOpts = availableMonCats.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  const onMonCatChange = (v) => {
    monModalCategory = v;
    document.getElementById("monCustomCatWrap").classList.toggle("hidden", v !== "Другое...");
    const partnerWrap = document.getElementById("monPartnerWrap");
    if (partnerWrap) {
      partnerWrap.classList.toggle("hidden", v !== "В отношениях с...");
      if (v === "В отношениях с...") {
        renderMonPartnerSearchResults();
      }
    }
    const debtWrap = document.getElementById("monDebtWrap");
    if (debtWrap) {
      debtWrap.classList.toggle("hidden", v !== "Долг по контракту");
    }
    renderCustomSelect("monCategorySelectWrap", catOpts, v, onMonCatChange);
  };
  renderCustomSelect("monCategorySelectWrap", catOpts, monModalCategory, onMonCatChange);

  document.getElementById("monCustomCatWrap").classList.add("hidden");
  const partnerWrap = document.getElementById("monPartnerWrap");
  if (partnerWrap) partnerWrap.classList.add("hidden");
  const debtWrap = document.getElementById("monDebtWrap");
  if (debtWrap) debtWrap.classList.add("hidden");
  const debtInp = document.getElementById("monDebtAmountInput");
  if (debtInp) debtInp.value = "";
  const pSearch = document.getElementById("monPartnerSearchInput");
  if (pSearch) pSearch.value = "";
  const pRes = document.getElementById("monPartnerResultsList");
  if (pRes) { pRes.innerHTML = ""; pRes.classList.add("hidden"); }
  const pCard = document.getElementById("monPartnerInfoCard");
  if (pCard) { pCard.innerHTML = ""; pCard.classList.add("hidden"); }

  document.getElementById("monInitialNote").value = "";
  clearDiaryMediaDraft("mon");
  document.getElementById("monitoringModal").classList.remove("hidden");
}

function renderMonPartnerSearchResults() {
  const inp = document.getElementById("monPartnerSearchInput");
  const listEl = document.getElementById("monPartnerResultsList");
  if (!inp || !listEl) return;

  const q = inp.value.trim().toLowerCase();
  if (!q) {
    listEl.innerHTML = "";
    listEl.classList.add("hidden");
    return;
  }

  const matches = (appState.students || [])
    .filter(s => s.id !== monModalStudentId && (
      (s.name || "").toLowerCase().includes(q) ||
      (s.group || "").toLowerCase().includes(q)
    ))
    .slice(0, 8);

  listEl.classList.remove("hidden");
  if (!matches.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Студент не найден", "Talaba topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = matches.map(s => {
    const tr = appState.users.find(u => u.id === s.tutorId);
    return `
      <div class="mon-partner-opt" onclick="selectMonPartner('${s.id}')">
        <div style="font-weight:700; font-size:13px;">${s.name}</div>
        <div class="st-meta">${s.course} ${t("курс", "kurs")} • ${s.group} • ${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}</div>
      </div>
    `;
  }).join("");
}

function selectMonPartner(partnerId) {
  const partner = (appState.students || []).find(s => s.id === partnerId);
  if (!partner) return;
  monSelectedPartnerId = partner.id;
  const tr = appState.users.find(u => u.id === partner.tutorId);

  const inp = document.getElementById("monPartnerSearchInput");
  if (inp) inp.value = partner.name;
  const listEl = document.getElementById("monPartnerResultsList");
  if (listEl) listEl.classList.add("hidden");

  const card = document.getElementById("monPartnerInfoCard");
  if (card) {
    card.classList.remove("hidden");
    card.innerHTML = `
      <div class="mon-partner-card-title">${partner.name}</div>
      <div class="st-meta">${t("Курс", "Kurs")}: <strong>${partner.course}</strong> • ${t("Группа", "Guruh")}: <strong>${partner.group}</strong></div>
      <div class="st-meta">${t("Прикрепленный тютор", "Biriktirilgan tyutor")}: <strong>${tr ? tr.name : "—"}</strong></div>
    `;
  }
}

function saveMonitoringRecord() {
  const st = appState.students.find(s => s.id === monModalStudentId);
  if (!st) return;

  const finalCat = monModalCategory === "Другое..."
    ? (document.getElementById("monCustomCategoryInput").value.trim() || t("Другое", "Boşqa"))
    : monModalCategory;
  const note = document.getElementById("monInitialNote").value.trim() || t("Поставлен(а) на индивидуальный мониторинг.", "Individual monitoringga qöyildi.");

  const debtAmountVal = finalCat === "Долг по контракту" && document.getElementById("monDebtAmountInput")
    ? document.getElementById("monDebtAmountInput").value.trim()
    : "";

  let partnerPayload = {};
  if (debtAmountVal) partnerPayload.debtAmount = debtAmountVal;
  if (finalCat === "В отношениях с..." && monSelectedPartnerId) {
    const partner = (appState.students || []).find(s => s.id === monSelectedPartnerId);
    if (partner) {
      const pTutor = appState.users.find(u => u.id === partner.tutorId);
      partnerPayload = {
        partnerId: partner.id,
        partnerName: partner.name,
        partnerCourse: partner.course,
        partnerGroup: partner.group,
        partnerTutorName: pTutor ? pTutor.name : "—"
      };
    }
  }

  const existing = appState.monitoring.find(m => m.studentId === st.id && m.category === finalCat);
  if (existing) {
    existing.status = "active";
    if (partnerPayload.partnerId || partnerPayload.debtAmount) Object.assign(existing, partnerPayload);
    existing.entries.push({
      date: new Date().toISOString().slice(0, 10),
      type: "reopened",
      text: `${t("Повторно возвращен(а) на учет", "Qayta hisobga olindi")}: ${note}`
    });
  } else {
    appState.monitoring.unshift({
      id: `mon_${Date.now()}`,
      studentId: st.id,
      studentName: st.name,
      tutorId: st.tutorId,
      category: finalCat,
      ...partnerPayload,
      status: "active",
      entries: [{ date: new Date().toISOString().slice(0, 10), type: "normal", text: note, photos: [...(_diaryMediaDraft.mon.photos || [])], files: [...(_diaryMediaDraft.mon.files || [])] }]
    });
  }

  const savedRec = appState.monitoring.find(m => m.studentId === st.id && m.category === finalCat);
  saveState();
  syncSpecificTutorFolder(st.tutorId);
  if (savedRec) {
    const notifyIds = (appState.users || [])
      .filter(u => u.id !== currentUser.id && ["inspector", "psychologist", "management", "admin"].includes(u.role))
      .map(u => u.id);
    notifyUsersViaBell(
      notifyIds,
      `${currentUser.name} ${t("поставил(а) на мониторинг", "monitoringga qöydi")}: ${st.name} (${st.group}) — ${getLabelFromDict(MONITORING_CATEGORIES, finalCat)}`,
      "monitoring",
      savedRec.id
    );
  }
  closeModal("monitoringModal");
  renderDiariesSection();
  showToast(t("Запись мониторинга сохранена", "Monitoring qaydi saqlandi"));
}

function addMonitoringEntry(recId) {
  const rec = appState.monitoring.find(m => m.id === recId);
  if (!rec) return;
  const input = document.getElementById(`noteInput_${recId}`);
  const check = document.getElementById(`posCheck_${recId}`);
  const text = input.value.trim();
  if (!text) {
    showToast(t("Введите текст заметки", "Qayd matnini kiriting"));
    return;
  }

  const autoPositive = /сбрил|сняла|бросил|устранен|oldirdi|yeçdi|taşladi/i.test(text);
  const isPositive = check.checked || autoPositive;

  const qMedia = consumeDiaryMediaDraft(`mon_q_${recId}`);
  rec.entries.push({
    date: new Date().toISOString().slice(0, 10),
    type: isPositive ? "positive" : "normal",
    text,
    photos: qMedia.photos,
    files: qMedia.files
  });

  if (isPositive) {
    rec.status = "archived";
    logAuditAction("monitoring_archive", `${rec.studentName || ""}`, `${t("Снят с учёта мониторинга", "Monitoring hisobidan çiqarildi")} (${rec.category || ""})`);
    showToast(t("Положительный результат зафиксирован. Студент перенесен в архив.", "Ijobiy natija qayd etildi. Talaba arxivga ötkazildi."));
  } else {
    showToast(t("Запись добавлена в дневник", "Qayd kundalikka qöşildi"));
  }

  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  renderDiariesSection();
}

function reopenMonitoringRecord(recId) {
  const rec = appState.monitoring.find(m => m.id === recId);
  if (!rec) return;
  rec.status = "active";
  rec.entries.push({
    date: new Date().toISOString().slice(0, 10),
    type: "reopened",
    text: t(
      "Студент(ка) повторно возвращен(а) на учет для продолжения индивидуального контроля.",
      "Individual nazoratni davom ettiriş maqsadida talaba qayta hisobga olindi."
    )
  });
  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  activeMonitoringFilter = "active";
  renderDiariesSection();
  showToast(t("Студент возвращен на учет с сохранением истории", "Talaba tarixi saqlangan holda hisobga qaytarildi"));
}

function deleteMonitoringRecord(id, btnEl) {
  const checkTarget = appState.monitoring.find(m => m.id === id);
  if (!checkTarget || !canDeleteData(checkTarget.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const target = appState.monitoring.find(m => m.id === id);
    const ownerTutorId = target ? target.tutorId : null;
    if (target) {
      moveToTrash("monitoring", "monitoring", target, target.studentName || t("Мониторинг", "Monitoring"), getLabelFromDict(MONITORING_CATEGORIES, target.category), ownerTutorId);
      logAuditAction("delete", `${target.studentName || ""}`, `${t("Удалена карточка мониторинга", "Monitoring kartasi öçirildi")} (${target.category || ""})`);
    }
    appState.monitoring = appState.monitoring.filter(m => m.id !== id);
    saveState();
    if (ownerTutorId) syncSpecificTutorFolder(ownerTutorId);
    renderDiariesSection();
    showToast(t("Карточка мониторинга удалена", "Monitoring kartasi öçirildi"));
  });
}

function addParentMeeting() {
  const st = appState.students.find(s => s.id === window._selectedPmStudentId);
  const notes = document.getElementById("pmNotesInput").value.trim();
  if (!st || !notes) {
    showToast(t("Выберите студента и опишите итоги встречи", "Talabani tanlang va uçraşuv natijasini yozing"));
    return;
  }
  const ownerId = st.tutorId || currentUser.id;
  const entryDate = document.getElementById("pmDateInput").value || new Date().toISOString().slice(0, 10);
  const customVal = document.getElementById("pmParentCustomInput") ? document.getElementById("pmParentCustomInput").value.trim() : "";
  const whoList = (pmSelectedParents || []).map(v => v === "__custom__" ? customVal : v).filter(Boolean);
  const whoStr = whoList.join(", ") || t("Родители", "Ota-onasi");
  const mode = pmCommMode || "in_person";

  const newEntry = {
    date: entryDate,
    who: whoStr,
    mode,
    notes,
    authorId: currentUser.id
  };

  const existing = (appState.parentMeetings || []).find(m => m.studentId === st.id);
  if (existing) {
    if (!Array.isArray(existing.entries)) existing.entries = getParentMeetingEntries(existing);
    existing.entries.push(newEntry);
    existing.date = entryDate;
    existing.who = whoStr;
    existing.mode = mode;
    saveState();
    syncSpecificTutorFolder(existing.tutorId);
  } else {
    appState.parentMeetings.unshift({
      id: `pm_${Date.now()}`,
      tutorId: ownerId,
      studentId: st.id,
      studentName: `${st.name} (${st.group})`,
      date: entryDate,
      who: whoStr,
      mode,
      notes,
      entries: [newEntry]
    });
    saveState();
    syncSpecificTutorFolder(ownerId);
  }
  renderDiariesSection();
  showToast(t("Встреча с родителями зафиксирована", "Ota-onalar bilan uçraşuv qayd etildi"));
}

function deleteParentMeeting(id, btnEl) {
  const checkTarget = appState.parentMeetings.find(m => m.id === id);
  if (!checkTarget || !canDeleteData(checkTarget.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const target = appState.parentMeetings.find(m => m.id === id);
    const ownerTutorId = target ? target.tutorId : null;
    if (target) moveToTrash("parents", "parentMeetings", target, target.studentName || t("Родители", "Ota-onalar"), target.date || "", ownerTutorId);
    appState.parentMeetings = appState.parentMeetings.filter(m => m.id !== id);
    saveState();
    if (ownerTutorId) syncSpecificTutorFolder(ownerTutorId);
    renderDiariesSection();
    showToast(t("Запись удалена", "Qayd öçirildi"));
  });
}


// ==================== ЗАПИСИ ПО ОБЩЕЖИТИЮ (ДНЕВНИК КОМНАТ) ====================
let dormListFilters = { search: "", tutors: [], rooms: [], categories: [], dateFrom: "", dateTo: "" };
let dormModalState = {
  room: "",
  roomSearch: "",
  roomTutorFilter: "all",
  category: "Санитарно-гигиеническая ситуация",
  problemResidents: [],
  collaborators: [],
  collabSearch: "",
  conflictStudentId: ""
};

function getAvailableDormRoomsForCurrentUser(tutorFilterId = "all") {
  let scoped = getRoleScopedStudents();
  if (!isTutorOnly() && tutorFilterId && tutorFilterId !== "all") {
    scoped = scoped.filter(s => s.tutorId === tutorFilterId);
  }
  const roomSet = new Set();
  scoped.forEach(s => {
    if (s.housingType === "dorm" && s.room && String(s.room).trim()) {
      roomSet.add(String(s.room).trim());
    }
  });
  return [...roomSet].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
}

function renderDormRoomSelect(keepOpen = false) {
  const wrap = document.getElementById("dormRoomSelectWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const currentLabel = dormModalState.room
    ? `${t("Комната №", "Xona №")} ${dormModalState.room}`
    : t("Выберите комнату...", "Xonani tanlang...");

  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const activeDormTutorObj = tutors.find(tr => tr.id === dormModalState.roomTutorFilter);
  const dormTutorLabel = activeDormTutorObj ? activeDormTutorObj.name : t("Все тюторы", "Barça tyutorlar");
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';
  const tutorSelectHtml = hasAdminPrivileges() ? `
    <div class="custom-select nested-cs mb-8" id="dormRoomTutorFilterWrap" onclick="event.stopPropagation()">
      <div class="cs-trigger" style="height:34px; padding:0 10px; font-size:12px;" onclick="event.stopPropagation(); this.parentElement.classList.toggle('open');">
        <span>${dormTutorLabel}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
      </div>
      <div class="cs-menu" style="z-index:450; width:100%;">
        <div class="cs-option ${dormModalState.roomTutorFilter === 'all' ? 'selected' : ''}" onclick="event.stopPropagation(); onDormRoomTutorFilterChange('all'); renderDormRoomSelect(true);">
          <span>${t("Все тюторы", "Barça tyutorlar")}</span>
          ${dormModalState.roomTutorFilter === 'all' ? checkSvg : ''}
        </div>
        ${tutors.map(tr => `
          <div class="cs-option ${dormModalState.roomTutorFilter === tr.id ? 'selected' : ''}" onclick="event.stopPropagation(); onDormRoomTutorFilterChange('${tr.id}'); renderDormRoomSelect(true);">
            <span>${tr.name}</span>
            ${dormModalState.roomTutorFilter === tr.id ? checkSvg : ''}
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('dormRoomSelectWrap'); setTimeout(() => { const i = document.getElementById('dormRoomSearchInputDropdown'); if(i) i.focus(); }, 30);">
      <span>${currentLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="max-height:none; overflow:visible; min-width:100%; width:max-content; max-width:340px; padding:8px;" onclick="event.stopPropagation()">
      <input type="text" id="dormRoomSearchInputDropdown" class="tg-tag-search-input" placeholder="${t("Номер комнаты или Ф.И.О. студента...", "Xona raqami yoki talaba F.I.Ş....")}" value="${(dormModalState.roomSearch || "").replace(/"/g, '&quot;')}" oninput="onDormRoomDropdownSearch(this.value)" />
      ${tutorSelectHtml}
      <div id="dormRoomOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderDormRoomOptionsList();
}

function onDormRoomDropdownSearch(val) {
  dormModalState.roomSearch = val || "";
  renderDormRoomOptionsList();
}

function onDormRoomTutorFilterChange(tutorId) {
  dormModalState.roomTutorFilter = tutorId || "all";
  renderDormRoomOptionsList();
}

function renderDormRoomOptionsList() {
  const listEl = document.getElementById("dormRoomOptionsList");
  if (!listEl) return;

  const rooms = getAvailableDormRoomsForCurrentUser(dormModalState.roomTutorFilter);
  const q = (dormModalState.roomSearch || "").trim().toLowerCase();
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M5 12l5 5l10 -10"/></svg>';

  const filtered = rooms.filter(r => {
    if (!q) return true;
    if (String(r).toLowerCase().includes(q)) return true;
    const split = getDormRoomResidentsSplit(r);
    const studentsToSearch = isTutorOnly() ? split.mine : split.all;
    return studentsToSearch.some(s => (s.name || "").toLowerCase().includes(q));
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Комнаты не найдены", "Xonalar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(r => {
    const split = getDormRoomResidentsSplit(r);
    const previewStudents = isTutorOnly() ? split.mine : split.all;
    const namesShort = previewStudents.map(s => s.name).slice(0, 2).join(", ") + (previewStudents.length > 2 ? ` (+${previewStudents.length - 2})` : "");
    return `
      <div class="cs-option ${String(dormModalState.room) === String(r) ? 'selected' : ''}" style="align-items:flex-start;" onclick="selectDormModalRoom('${String(r).replace(/'/g, "\'")}')">
        <div style="min-width:0; flex:1;">
          <div style="font-weight:700;">${t("Комната №", "Xona №")} ${r}</div>
          ${namesShort ? `<div class="st-meta" style="white-space:normal; font-size:11px; line-height:1.25;">${namesShort}</div>` : ""}
        </div>
        ${String(dormModalState.room) === String(r) ? checkSvg : ''}
      </div>
    `;
  }).join("");
}

function selectDormModalRoom(roomNum) {
  dormModalState.room = roomNum;
  dormModalState.roomSearch = "";
  dormModalState.problemResidents = [];
  const wrap = document.getElementById("dormRoomSelectWrap");
  if (wrap) wrap.classList.remove("open");
  renderDormRoomSelect(false);
  renderDormModalResidentsPreview();
  renderDormProblemResidentsCheckboxes();
}

function getDormRoomResidentsSplit(roomNum) {
  const rStr = String(roomNum || "").trim();
  if (!rStr) return { mine: [], others: [], all: [] };
  const all = (appState.students || []).filter(s => s.housingType === "dorm" && String(s.room || "").trim() === rStr);
  if (isTutorOnly()) {
    return {
      mine: all.filter(s => s.tutorId === currentUser.id),
      others: all.filter(s => s.tutorId !== currentUser.id),
      all
    };
  }
  return { mine: all, others: [], all };
}

function openDormLogModal(preselectRoom = "") {
  const rooms = getAvailableDormRoomsForCurrentUser();
  if (!rooms.length) {
    showToast(t("Нет студентов, проживающих в общежитии с указанным номером комнаты", "Yotoqxona xonasi kiritilgan talabalar topilmadi"));
    return;
  }

  dormModalState = {
    room: preselectRoom ? String(preselectRoom).trim() : "",
    roomSearch: "",
    roomTutorFilter: "all",
    category: DORM_CHECK_CATEGORIES[0].value,
    problemResidents: [],
    collaborators: getAutoPartnersForDiaryKind(kind),
    collabSearch: "",
    conflictStudentId: ""
  };

  document.getElementById("dormDateInput").value = new Date().toISOString().slice(0, 10);
  document.getElementById("dormRelocationInput").value = "";
  document.getElementById("dormNotesInput").value = "";
  document.getElementById("dormConflictSearchInput").value = "";
  const cRes = document.getElementById("dormConflictResultsList");
  if (cRes) { cRes.innerHTML = ""; cRes.classList.add("hidden"); }
  const cCard = document.getElementById("dormConflictInfoCard");
  if (cCard) { cCard.innerHTML = ""; cCard.classList.add("hidden"); }

  renderDormRoomSelect(false);

  const availCats = DORM_CHECK_CATEGORIES.filter(c => !c.adminOnly || hasAdminPrivileges());
  const catOpts = availCats.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  const onCatChange = (v) => {
    dormModalState.category = v;
    renderCustomSelect("dormCategorySelectWrap", catOpts, v, onCatChange);
    updateDormCategoryFieldsVisibility();
  };
  renderCustomSelect("dormCategorySelectWrap", catOpts, dormModalState.category, onCatChange);

  renderDormModalResidentsPreview();
  renderDormProblemResidentsCheckboxes();
  renderDormCollabSelect();
  updateDormCategoryFieldsVisibility();

  document.getElementById("dormDiaryModal").classList.remove("hidden");
}

function renderDormModalResidentsPreview() {
  const box = document.getElementById("dormResidentsPreview");
  if (!box) return;
  const split = getDormRoomResidentsSplit(dormModalState.room);
  if (!split.all.length) {
    box.classList.add("hidden");
    return;
  }
  box.classList.remove("hidden");

  const renderRow = (s, showTutor) => {
    const tr = appState.users.find(u => u.id === s.tutorId);
    return `<div class="dorm-res-line">• <strong>${s.name}</strong> (${s.group}, ${s.course} ${t("курс", "kurs")})${showTutor ? ` — <span class="st-meta">${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}</span>` : ""}</div>`;
  };

  let html = `<div class="sub-panel-title">${t("ЖИЛЬЦЫ КОМНАТЫ №", "XONA AHOLISI №")} ${dormModalState.room}</div>`;
  if (isTutorOnly()) {
    html += `<div class="dorm-res-group-label">${t("Ваши студенты", "Sizning talabalaringiz")}:</div>`;
    html += split.mine.length
      ? split.mine.map(s => renderRow(s, false)).join("")
      : `<div class="st-meta">—</div>`;
    if (split.others.length) {
      html += `<div class="dorm-res-group-label mt-10">${t("Соседи (закреплены за другими тюторами)", "Xonadoşlar (boşqa tyutorlarga biriktirilgan)")}:</div>`;
      html += split.others.map(s => renderRow(s, true)).join("");
    }
  } else {
    html += split.all.map(s => renderRow(s, true)).join("");
  }
  box.innerHTML = html;
}

function renderDormProblemResidentsCheckboxes() {
  const wrap = document.getElementById("dormProblemResidentsList");
  if (!wrap) return;
  const split = getDormRoomResidentsSplit(dormModalState.room);
  if (!split.all.length) {
    wrap.innerHTML = `<div class="st-meta">${t("В комнате нет жильцов", "Xonada talabalar yöq")}</div>`;
    return;
  }
  wrap.innerHTML = split.all.map(s => {
    const checked = dormModalState.problemResidents.includes(s.id);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleDormProblemResident('${s.id}')" />
        <span>${s.name} <span class="st-meta">(${s.group})</span></span>
      </label>
    `;
  }).join("");
}

function toggleDormProblemResident(stId) {
  if (dormModalState.problemResidents.includes(stId)) {
    dormModalState.problemResidents = dormModalState.problemResidents.filter(x => x !== stId);
  } else {
    dormModalState.problemResidents.push(stId);
  }
}

function updateDormCategoryFieldsVisibility() {
  const cat = dormModalState.category;
  const pWrap = document.getElementById("dormProblemResidentsWrap");
  const rWrap = document.getElementById("dormRelocationWrap");
  const cWrap = document.getElementById("dormCollabWrap");
  const cfWrap = document.getElementById("dormConflictWrap");

  if (pWrap) pWrap.classList.toggle("hidden", cat !== "Проблема с конкретными жильцами");
  if (rWrap) rWrap.classList.toggle("hidden", cat !== "Запрос о переселении");
  if (cWrap) cWrap.classList.toggle("hidden", cat !== "Профилактическая беседа");
  if (cfWrap) cfWrap.classList.toggle("hidden", cat !== "Конфликт с...");
}

function formatDormCollabTrigger() {
  if (!dormModalState.collaborators.length) {
    return t("Выберите сотрудников или введите вручную...", "Xodimlarni tanlang yoki qölda kiriting...");
  }
  const names = dormModalState.collaborators.map(c => c.name);
  if (names.length <= 2) return names.join(", ");
  return `${names[0]}, ${names[1]} (+${names.length - 2})`;
}

function renderDormCollabSelect(keepOpen = false) {
  const wrap = document.getElementById("dormCollabSelectWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('dormCollabSelectWrap'); setTimeout(() => { const i = document.getElementById('dormCollabSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatDormCollabTrigger()}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()" style="max-height:none; overflow:visible; width:100%; max-width:none; padding:8px;">
      <input type="text" id="dormCollabSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или введите участника...", "Xodimni qidiriş yoki qölda kiritiş...")}" value="${dormModalState.collabSearch}" oninput="renderDormCollabOptions()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addDormCustomCollab(this.value);}" />
      <div id="dormCollabOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderDormCollabOptions();
}

function renderDormCollabOptions() {
  const listEl = document.getElementById("dormCollabOptionsList");
  const inp = document.getElementById("dormCollabSearchInput");
  if (!listEl) return;

  dormModalState.collabSearch = inp ? inp.value : "";
  const q = dormModalState.collabSearch.trim().toLowerCase();
  const users = (appState.users || []).filter(u => u.id !== currentUser.id);
  const matchedUsers = q ? users.filter(u => (u.name || "").toLowerCase().includes(q)) : users;
  const exactUserMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = dormModalState.collaborators.filter(c => c.type === "custom");

  let html = "";
  if (customSelected.length && !q) {
    html += `<div class="cs-divider-label">${t("Введенные вручную", "Qölda kiritilganlar")}</div>`;
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeDormCustomCollab('${c.name.replace(/'/g, "\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }

  if (matchedUsers.length) {
    html += `<div class="cs-divider-label">${t("Пользователи системы", "Tizim foydalanuvçilari")}</div>`;
    html += matchedUsers.map(u => {
      const checked = dormModalState.collaborators.some(c => c.type === "user" && c.id === u.id);
      return `
        <label class="social-check-option">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleDormCollabUser('${u.id}')" />
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
        </label>
      `;
    }).join("");
  }

  const cleanQ = dormModalState.collabSearch.trim();
  if (cleanQ && !exactUserMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addDormCustomCollab('${cleanQ.replace(/'/g, "\'")}')">
        <span>+ ${t("Добавить участника", "Iştirokçi qöşiş")}: <strong>${cleanQ}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleDormCollabUser(uid) {
  const user = appState.users.find(u => u.id === uid);
  if (!user) return;
  const exists = dormModalState.collaborators.some(c => c.type === "user" && c.id === uid);
  if (exists) {
    dormModalState.collaborators = dormModalState.collaborators.filter(c => !(c.type === "user" && c.id === uid));
  } else {
    dormModalState.collaborators.push({ type: "user", id: user.id, name: user.name });
  }
  renderDormCollabSelect(true);
}

function addDormCustomCollab(rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  if (!dormModalState.collaborators.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase())) {
    dormModalState.collaborators.push({ type: "custom", name: clean });
  }
  dormModalState.collabSearch = "";
  renderDormCollabSelect(true);
}

function removeDormCustomCollab(name) {
  dormModalState.collaborators = dormModalState.collaborators.filter(c => !(c.type === "custom" && c.name === name));
  renderDormCollabSelect(true);
}

function renderDormConflictSearchResults() {
  const inp = document.getElementById("dormConflictSearchInput");
  const listEl = document.getElementById("dormConflictResultsList");
  if (!inp || !listEl) return;

  const q = inp.value.trim().toLowerCase();
  if (!q) {
    listEl.innerHTML = "";
    listEl.classList.add("hidden");
    return;
  }

  const matches = (appState.students || [])
    .filter(s => (s.name || "").toLowerCase().includes(q) || (s.group || "").toLowerCase().includes(q))
    .slice(0, 8);

  listEl.classList.remove("hidden");
  if (!matches.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Студент не найден", "Talaba topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = matches.map(s => {
    const tr = appState.users.find(u => u.id === s.tutorId);
    return `
      <div class="mon-partner-opt" onclick="selectDormConflictStudent('${s.id}')">
        <div style="font-weight:700; font-size:13px;">${s.name}</div>
        <div class="st-meta">${s.course} ${t("курс", "kurs")} • ${s.group} • ${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}</div>
      </div>
    `;
  }).join("");
}

function selectDormConflictStudent(stId) {
  const st = (appState.students || []).find(s => s.id === stId);
  if (!st) return;
  dormModalState.conflictStudentId = st.id;
  const tr = appState.users.find(u => u.id === st.tutorId);

  const inp = document.getElementById("dormConflictSearchInput");
  if (inp) inp.value = st.name;
  const listEl = document.getElementById("dormConflictResultsList");
  if (listEl) listEl.classList.add("hidden");

  const card = document.getElementById("dormConflictInfoCard");
  if (card) {
    card.classList.remove("hidden");
    card.innerHTML = `
      <div class="mon-partner-card-title">${st.name}</div>
      <div class="st-meta">${t("Курс", "Kurs")}: <strong>${st.course}</strong> • ${t("Группа", "Guruh")}: <strong>${st.group}</strong></div>
      <div class="st-meta">${t("Прикрепленный тютор", "Biriktirilgan tyutor")}: <strong>${tr ? tr.name : "—"}</strong></div>
    `;
  }
}

function getDormLogEntries(d) {
  if (Array.isArray(d.entries) && d.entries.length) return d.entries;
  return [{
    date: d.date || "",
    time: d.time || "",
    authorId: d.tutorId,
    category: d.category || "",
    problemResidents: d.problemResidents || [],
    relocationNote: d.relocationNote || "",
    collaborators: d.collaborators || [],
    conflictStudent: d.conflictStudent || null,
    notes: d.notes || ""
  }];
}

function saveDormLog() {
  const room = String(dormModalState.room || "").trim();
  const notes = document.getElementById("dormNotesInput").value.trim();
  if (!room || !notes) {
    showToast(t("Выберите комнату и введите текст дневника", "Xonani tanlang va kundalik matnini kiriting"));
    return;
  }

  const split = getDormRoomResidentsSplit(room);
  const problemNames = dormModalState.category === "Проблема с конкретными жильцами"
    ? dormModalState.problemResidents.map(id => {
        const s = appState.students.find(x => x.id === id);
        return s ? `${s.name} (${s.group})` : id;
      })
    : [];

  let conflictObj = null;
  if (dormModalState.category === "Конфликт с..." && dormModalState.conflictStudentId) {
    const cs = appState.students.find(s => s.id === dormModalState.conflictStudentId);
    if (cs) {
      const ctr = appState.users.find(u => u.id === cs.tutorId);
      conflictObj = {
        id: cs.id,
        name: cs.name,
        course: cs.course,
        group: cs.group,
        tutorName: ctr ? ctr.name : "—"
      };
    }
  }

  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const entryDate = document.getElementById("dormDateInput").value || new Date().toISOString().slice(0, 10);
  const newEntry = {
    date: entryDate,
    time: nowTime,
    authorId: currentUser.id,
    category: dormModalState.category,
    problemResidents: problemNames,
    relocationNote: dormModalState.category === "Запрос о переселении" ? document.getElementById("dormRelocationInput").value.trim() : "",
    collaborators: dormModalState.category === "Профилактическая беседа" ? [...dormModalState.collaborators] : [],
    conflictStudent: conflictObj,
    notes,
    photo: _pendingDormVisitPhoto || ""
  };
  _pendingDormVisitPhoto = "";
  const dps = document.getElementById("dormVisitPhotoStatus"); if (dps) dps.textContent = "";

  // Если карточка по этой комнате уже существует — продолжаем дневник в ней
  const existing = (appState.dormLogs || []).find(d => String(d.room || "").trim() === room);
  if (existing) {
    if (!Array.isArray(existing.entries)) existing.entries = getDormLogEntries(existing);
    existing.entries.push(newEntry);
    existing.date = entryDate;
    existing.category = dormModalState.category;
    existing.residents = split.all.map(s => ({ id: s.id, name: s.name, group: s.group, tutorId: s.tutorId }));
    saveState();
    syncSpecificTutorFolder(existing.tutorId);
  } else {
    const rec = {
      id: `dorm_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      tutorId: currentUser.id,
      room,
      date: entryDate,
      category: dormModalState.category,
      residents: split.all.map(s => ({ id: s.id, name: s.name, group: s.group, tutorId: s.tutorId })),
      entries: [newEntry]
    };
    appState.dormLogs.unshift(rec);
    saveState();
    syncSpecificTutorFolder(rec.tutorId);
  }

  logAuditAction("student_edit", `${t("Комната №", "Xona №")} ${room}`, `${t("Запись в дневнике общежития", "Yotoqxona kundaligi")}: ${getLabelFromDict(DORM_CHECK_CATEGORIES, dormModalState.category)}`);
  closeModal("dormDiaryModal");
  renderDiariesSection();
  showToast(t("Запись добавлена в дневник комнаты", "Qayd xona kundaligiga qöşildi"));
}

function addDormQuickEntry(logId) {
  const rec = (appState.dormLogs || []).find(d => d.id === logId);
  if (!rec) return;
  const catSel = document.getElementById(`dormQuickCat_${logId}`);
  const inp = document.getElementById(`dormQuickNote_${logId}`);
  const text = inp ? inp.value.trim() : "";
  if (!text) {
    showToast(t("Введите текст новой записи", "Yangi qayd matnini kiriting"));
    return;
  }
  const cat = catSel ? catSel.value : DORM_CHECK_CATEGORIES[0].value;
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (!Array.isArray(rec.entries)) rec.entries = getDormLogEntries(rec);
  const qMedia = consumeDiaryMediaDraft(`dorm_q_${logId}`);
  rec.entries.push({
    date: nowDate,
    time: nowTime,
    authorId: currentUser.id,
    category: cat,
    notes: text,
    photo: qMedia.photos[0] || "",
    photos: qMedia.photos,
    files: qMedia.files
  });
  rec.date = nowDate;
  rec.category = cat;

  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  renderDormLogsList();
  showToast(t("Запись добавлена в дневник комнаты", "Qayd xona kundaligiga qöşildi"));
}

function deleteDormLog(id, btnEl) {
  const target = (appState.dormLogs || []).find(d => d.id === id);
  if (!target || !canDeleteData(target.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const ownerId = target.tutorId;
    if (target) {
      logAuditAction("delete", `${t("Комната №", "Xona №")} ${target.room || ""}`, t("Удалена запись по общежитию", "Yotoqxona qaydi öçirildi"));
    }
    if (target) moveToTrash("dorm", "dormLogs", target, `${t("Комната №", "Xona №")} ${target.room || ""}`, target.date || "", ownerId);
    appState.dormLogs = (appState.dormLogs || []).filter(d => d.id !== id);
    saveState();
    if (ownerId) syncSpecificTutorFolder(ownerId);
    renderDormLogsList();
    showToast(t("Запись удалена", "Qayd öçirildi"));
  });
}

function renderDormListFilterControls(keepOpenId = null) {
  if (!isTutorOnly()) {
    const tutorOpts = appState.users.filter(u => u.role === "tutor" || hasAdminPrivileges(u)).map(tr => ({ value: tr.id, label: tr.name }));
    renderDiaryMultiSelect("dormListTutorFilterWrap", t("Тюторы", "Tyutorlar"), tutorOpts, dormListFilters.tutors, (val) => {
      dormListFilters.tutors = dormListFilters.tutors.includes(val)
        ? dormListFilters.tutors.filter(x => x !== val)
        : [...dormListFilters.tutors, val];
      renderDormListFilterControls("dormListTutorFilterWrap");
      renderDormLogsList();
    }, keepOpenId === "dormListTutorFilterWrap");
  }

  const allRooms = [...new Set([
    ...getAvailableDormRoomsForCurrentUser(),
    ...(appState.dormLogs || []).map(d => String(d.room || "").trim()).filter(Boolean)
  ])].sort((a, b) => a.localeCompare(b, undefined, { numeric: true }));
  const roomOpts = allRooms.map(r => ({ value: r, label: `${t("Комн.", "Xona")} ${r}` }));
  renderDiaryMultiSelect("dormListRoomFilterWrap", t("Комнаты", "Xonalar"), roomOpts, dormListFilters.rooms, (val) => {
    dormListFilters.rooms = dormListFilters.rooms.includes(val)
      ? dormListFilters.rooms.filter(x => x !== val)
      : [...dormListFilters.rooms, val];
    renderDormListFilterControls("dormListRoomFilterWrap");
    renderDormLogsList();
  }, keepOpenId === "dormListRoomFilterWrap");

  const availCats = DORM_CHECK_CATEGORIES.filter(c => !c.adminOnly || hasAdminPrivileges());
  const catOpts = availCats.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  renderDiaryMultiSelect("dormListCatFilterWrap", t("Категории", "Toifalar"), catOpts, dormListFilters.categories, (val) => {
    dormListFilters.categories = dormListFilters.categories.includes(val)
      ? dormListFilters.categories.filter(x => x !== val)
      : [...dormListFilters.categories, val];
    renderDormListFilterControls("dormListCatFilterWrap");
    renderDormLogsList();
  }, keepOpenId === "dormListCatFilterWrap");
}

function resetDormListFilters() {
  dormListFilters = { search: "", tutors: [], rooms: [], categories: [], dateFrom: "", dateTo: "" };
  const s = document.getElementById("dormListSearchInput"); if (s) s.value = "";
  const df = document.getElementById("dormListDateFrom"); if (df) df.value = "";
  const dt = document.getElementById("dormListDateTo"); if (dt) dt.value = "";
  renderDormListFilterControls();
  renderDormLogsList();
}

function renderDormLogsList() {
  const container = document.getElementById("dormLogsCardsContainer");
  const resetBtn = document.getElementById("dormListResetBtn");
  if (!container) return;

  let list = isLeadershipRole()
    ? (appState.dormLogs || [])
    : (appState.dormLogs || []).filter(d => isUserInvolvedInLog(d, currentUser.id));

  if (!isTutorOnly() && dormListFilters.tutors.length > 0) {
    list = list.filter(d => dormListFilters.tutors.includes(d.tutorId));
  }
  if (dormListFilters.rooms.length > 0) {
    list = list.filter(d => dormListFilters.rooms.includes(String(d.room || "").trim()));
  }
  if (dormListFilters.categories.length > 0) {
    list = list.filter(d => getDormLogEntries(d).some(e => dormListFilters.categories.includes(e.category)));
  }
  if (dormListFilters.dateFrom || dormListFilters.dateTo) {
    list = list.filter(d => getDormLogEntries(d).some(e => {
      const dt = e.date || "";
      if (dormListFilters.dateFrom && dt < dormListFilters.dateFrom) return false;
      if (dormListFilters.dateTo && dt > dormListFilters.dateTo) return false;
      return true;
    }));
  }
  const q = (dormListFilters.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(d => {
      const roomMatch = String(d.room || "").toLowerCase().includes(q);
      const resMatch = (d.residents || []).some(r => (r.name || "").toLowerCase().includes(q));
      const entriesMatch = getDormLogEntries(d).some(e =>
        (e.notes || "").toLowerCase().includes(q) ||
        (e.category || "").toLowerCase().includes(q) ||
        (e.conflictStudent && (e.conflictStudent.name || "").toLowerCase().includes(q))
      );
      return roomMatch || resMatch || entriesMatch;
    });
  }

  const hasFilter = Boolean(q || dormListFilters.tutors.length || dormListFilters.rooms.length || dormListFilters.categories.length || dormListFilters.dateFrom || dormListFilters.dateTo);
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">${t("Записей по общежитию пока нет.", "Yotoqxona böyiça qaydlar hozirça yöq.")}</div>`;
    return;
  }

  const availCats = DORM_CHECK_CATEGORIES.filter(c => !c.adminOnly || hasAdminPrivileges());

  container.innerHTML = `
    <div class="diary-grid">
      ${list.map(d => {
        const entries = getDormLogEntries(d);
        const resNames = (d.residents || []).map(r => `${r.name} (${r.group})`).join(", ");
        return `
          <div class="diary-card" data-diary-rec-id="${d.id}">
            <div class="st-card-top">
              <div>
                <div class="st-name">${t("Комната №", "Xona №")} ${d.room}</div>
                <div class="st-meta">${t("Тютор", "Tyutor")}: ${renderClickableDiaryTutorPill("dorm", d.tutorId)} • ${t("Записей в дневнике", "Kundalik qaydlari")}: ${entries.length}</div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                ${canDeleteData(d.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteDormLog('${d.id}', this)" title="${t("Удалить дневник комнаты", "Xona kundaligini öçiriş")}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                </button>` : ""}
              </div>
            </div>

            ${resNames ? `<div class="st-meta mb-8"><strong>${t("Жильцы", "Xonadoşlar")}:</strong> ${resNames}</div>` : ""}

            <div class="diary-entries">
              ${entries.map((ent, entIdx) => {
                const entAuthor = appState.users.find(u => u.id === ent.authorId);
                return `
                  <div class="diary-entry-item">
                    <div class="diary-entry-date" style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
                      <span>${ent.date}${ent.time ? ` ${ent.time}` : ""}</span>
                      <span class="badge-pill" style="font-size:10px; padding:2px 8px;">${getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category)}</span>
                      ${entAuthor ? renderUserBadgeHtml(entAuthor) : ""}
                    </div>
                    ${(ent.problemResidents || []).length ? `<div class="mon-debt-badge mb-8"><span>${t("Жильцы по вопросу", "Muammoli xonadoşlar")}:</span> <strong>${ent.problemResidents.join(", ")}</strong></div>` : ""}
                    ${ent.relocationNote ? `<div class="mon-debt-badge mb-8"><span>${t("Переселение", "Köçiriş")}:</span> <strong>${ent.relocationNote}</strong></div>` : ""}
                    ${(ent.collaborators || []).length ? `<div class="st-meta mb-8"><strong>${t("Совместно с", "Hamkorlikda")}:</strong> ${ent.collaborators.map(c => c.name).join(", ")}</div>` : ""}
                    ${ent.conflictStudent ? `
                      <div class="mon-partner-card mb-8">
                        <div class="mon-partner-card-title">${t("Конфликт со студентом", "Nizo iştirokçisi")}: ${ent.conflictStudent.name}</div>
                        <div class="st-meta">${t("Курс", "Kurs")}: <strong>${ent.conflictStudent.course}</strong> • ${t("Группа", "Guruh")}: <strong>${ent.conflictStudent.group}</strong> • ${t("Тютор", "Tyutor")}: <strong>${ent.conflictStudent.tutorName}</strong></div>
                      </div>
                    ` : ""}
                    <div style="white-space:pre-line;">${ent.notes}</div>
                    ${ent.photo ? `<img src="${ent.photo}" alt="Visit" class="visit-photo-thumb" loading="lazy" onclick="openVisitPhotoLightbox('dorm', '${d.id}', ${entIdx})" title="${t("Открыть фото обхода", "Tekşiruv rasmini oçiş")}" />` : ""}
                    ${renderDiaryEntryMediaHtml(ent, ent.photo || "")}
                  </div>
                `;
              }).join("")}
            </div>

            <div class="mt-10" style="padding-top:10px; border-top:1px solid var(--border);">
              <input type="hidden" id="dormQuickCat_${d.id}" value="${availCats[0] ? availCats[0].value.replace(/"/g, '&quot;') : ''}" />
              <div class="custom-select mb-8" id="dormQuickCatWrap_${d.id}"></div>
              <textarea id="dormQuickNote_${d.id}" class="form-textarea" rows="2" style="min-height:66px;" placeholder="${t("Продолжить дневник проверки комнаты...", "Xona tekşiruvi kundaligini davom ettiriş...")}"></textarea>
              ${renderQuickMediaBarHtml("dorm_q_" + d.id)}
              <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                <button type="button" class="btn-dark" onclick="addDormQuickEntry('${d.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  const dormCatOpts = availCats.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  list.forEach(d => {
    const inpEl = document.getElementById(`dormQuickCat_${d.id}`);
    const initVal = inpEl ? inpEl.value : (dormCatOpts[0] ? dormCatOpts[0].value : "");
    const onCatChg = (val) => {
      if (inpEl) inpEl.value = val;
      renderCustomSelect(`dormQuickCatWrap_${d.id}`, dormCatOpts, val, onCatChg);
    };
    renderCustomSelect(`dormQuickCatWrap_${d.id}`, dormCatOpts, initVal, onCatChg);
  });
}

// ==================== ЗАМЕТКИ ПО СЪЕМНЫМ КВАРТИРАМ ====================
let rentListFilters = { search: "", tutors: [], categories: [], dateFrom: "", dateTo: "" };
let rentModalState = {
  studentId: "",
  studentSearch: "",
  studentTutorFilter: "all",
  category: "Санитарно-гигиеническая ситуация",
  collaborators: [],
  collabSearch: ""
};

function getRentCheckCategories() {
  return DORM_CHECK_CATEGORIES
    .filter(c => c.value !== "Проблема с конкретными жильцами")
    .map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
}

function getAvailableRentStudents(tutorFilterId = "all") {
  let scoped = getRoleScopedStudents().filter(s => s.housingType === "rent");
  if (!isTutorOnly() && tutorFilterId && tutorFilterId !== "all") {
    scoped = scoped.filter(s => s.tutorId === tutorFilterId);
  }
  return scoped;
}

function openRentLogModal() {
  const rentStudents = getAvailableRentStudents();
  if (!rentStudents.length) {
    showToast(t("Нет студентов, проживающих на съемной квартире", "Ijara xonadonda yaşovçi talabalar topilmadi"));
    return;
  }

  rentModalState = {
    studentId: "",
    studentSearch: "",
    studentTutorFilter: "all",
    category: DORM_CHECK_CATEGORIES[0].value,
    collaborators: [],
    collabSearch: ""
  };

  document.getElementById("rentDateInput").value = new Date().toISOString().slice(0, 10);
  document.getElementById("rentAddressInput").value = "";
  document.getElementById("rentLandlordInput").value = "";
  document.getElementById("rentRelocationInput").value = "";
  document.getElementById("rentConflictTextInput").value = "";
  document.getElementById("rentNotesInput").value = "";

  renderRentStudentSelect(false);

  const catOpts = getRentCheckCategories();
  const onCatChange = (v) => {
    rentModalState.category = v;
    renderCustomSelect("rentCategorySelectWrap", catOpts, v, onCatChange);
    updateRentCategoryFieldsVisibility();
  };
  renderCustomSelect("rentCategorySelectWrap", catOpts, rentModalState.category, onCatChange);

  renderRentCollabSelect(false);
  updateRentCategoryFieldsVisibility();
  document.getElementById("rentDiaryModal").classList.remove("hidden");
}

function renderRentStudentSelect(keepOpen = false) {
  const wrap = document.getElementById("rentStudentSelectWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const picked = (appState.students || []).find(s => s.id === rentModalState.studentId);
  const currentLabel = picked
    ? `${picked.name} (${picked.group})`
    : t("Выберите студента...", "Talabani tanlang...");

  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const activeRentTutorObj = tutors.find(tr => tr.id === rentModalState.studentTutorFilter);
  const rentTutorLabel = activeRentTutorObj ? activeRentTutorObj.name : t("Все тюторы", "Barça tyutorlar");
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';
  const tutorSelectHtml = hasAdminPrivileges() ? `
    <div class="custom-select nested-cs mb-8" id="rentStudentTutorFilterWrap" onclick="event.stopPropagation()">
      <div class="cs-trigger" style="height:34px; padding:0 10px; font-size:12px;" onclick="event.stopPropagation(); this.parentElement.classList.toggle('open');">
        <span>${rentTutorLabel}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
      </div>
      <div class="cs-menu" style="z-index:450; width:100%;">
        <div class="cs-option ${rentModalState.studentTutorFilter === 'all' ? 'selected' : ''}" onclick="event.stopPropagation(); onRentStudentTutorFilterChange('all'); renderRentStudentSelect(true);">
          <span>${t("Все тюторы", "Barça tyutorlar")}</span>
          ${rentModalState.studentTutorFilter === 'all' ? checkSvg : ''}
        </div>
        ${tutors.map(tr => `
          <div class="cs-option ${rentModalState.studentTutorFilter === tr.id ? 'selected' : ''}" onclick="event.stopPropagation(); onRentStudentTutorFilterChange('${tr.id}'); renderRentStudentSelect(true);">
            <span>${tr.name}</span>
            ${rentModalState.studentTutorFilter === tr.id ? checkSvg : ''}
          </div>
        `).join("")}
      </div>
    </div>
  ` : "";

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('rentStudentSelectWrap'); setTimeout(() => { const i = document.getElementById('rentStudentSearchDropdown'); if(i) i.focus(); }, 30);">
      <span>${currentLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="max-height:none; overflow:visible; min-width:100%; width:max-content; max-width:340px; padding:8px;" onclick="event.stopPropagation()">
      <input type="text" id="rentStudentSearchDropdown" class="tg-tag-search-input" placeholder="${t("Поиск по Ф.И.О., группе или адресу...", "F.I.Ş., guruh yoki manzil böyiça qidiriş...")}" value="${(rentModalState.studentSearch || "").replace(/"/g, '&quot;')}" oninput="onRentStudentDropdownSearch(this.value)" />
      ${tutorSelectHtml}
      <div id="rentStudentOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderRentStudentOptionsList();
}

function onRentStudentDropdownSearch(val) {
  rentModalState.studentSearch = val || "";
  renderRentStudentOptionsList();
}

function onRentStudentTutorFilterChange(tutorId) {
  rentModalState.studentTutorFilter = tutorId || "all";
  renderRentStudentOptionsList();
}

function renderRentStudentOptionsList() {
  const listEl = document.getElementById("rentStudentOptionsList");
  if (!listEl) return;

  const list = getAvailableRentStudents(rentModalState.studentTutorFilter);
  const q = (rentModalState.studentSearch || "").trim().toLowerCase();
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M5 12l5 5l10 -10"/></svg>';

  const filtered = list.filter(s => {
    if (!q) return true;
    return (
      (s.name || "").toLowerCase().includes(q) ||
      (s.group || "").toLowerCase().includes(q) ||
      (s.address || "").toLowerCase().includes(q)
    );
  });

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Студенты не найдены", "Talabalar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(s => `
    <div class="cs-option ${rentModalState.studentId === s.id ? 'selected' : ''}" style="align-items:flex-start;" onclick="selectRentModalStudent('${s.id}')">
      <div style="min-width:0; flex:1;">
        <div style="font-weight:700;">${s.name}</div>
        <div class="st-meta" style="white-space:normal; font-size:11px; line-height:1.25;">${s.group} • ${s.address || t("Адрес не указан", "Manzil kiritilmagan")}</div>
      </div>
      ${rentModalState.studentId === s.id ? checkSvg : ''}
    </div>
  `).join("");
}

function selectRentModalStudent(stId) {
  const st = (appState.students || []).find(s => s.id === stId);
  if (!st) return;
  rentModalState.studentId = st.id;
  rentModalState.studentSearch = "";
  const wrap = document.getElementById("rentStudentSelectWrap");
  if (wrap) wrap.classList.remove("open");

  // Автоматический парсинг адреса и владельца из карточки выбранного студента
  document.getElementById("rentAddressInput").value = st.address || "";
  document.getElementById("rentLandlordInput").value = st.landlord || "";
  renderRentStudentSelect(false);
}

function updateRentCategoryFieldsVisibility() {
  const cat = rentModalState.category;
  const rWrap = document.getElementById("rentRelocationWrap");
  const cWrap = document.getElementById("rentCollabWrap");
  const cfWrap = document.getElementById("rentConflictWrap");

  if (rWrap) rWrap.classList.toggle("hidden", cat !== "Запрос о переселении");
  if (cWrap) cWrap.classList.toggle("hidden", cat !== "Профилактическая беседа");
  if (cfWrap) cfWrap.classList.toggle("hidden", cat !== "Конфликт с...");
}

function formatRentCollabTrigger() {
  if (!rentModalState.collaborators.length) {
    return t("Выберите сотрудников или введите вручную...", "Xodimlarni tanlang yoki qölda kiriting...");
  }
  const names = rentModalState.collaborators.map(c => c.name);
  if (names.length <= 2) return names.join(", ");
  return `${names[0]}, ${names[1]} (+${names.length - 2})`;
}

function renderRentCollabSelect(keepOpen = false) {
  const wrap = document.getElementById("rentCollabSelectWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('rentCollabSelectWrap'); setTimeout(() => { const i = document.getElementById('rentCollabSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${formatRentCollabTrigger()}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()" style="max-height:none; overflow:visible; width:100%; max-width:none; padding:8px;">
      <input type="text" id="rentCollabSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или введите участника...", "Xodimni qidiriş yoki qölda kiritiş...")}" value="${rentModalState.collabSearch}" oninput="renderRentCollabOptions()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addRentCustomCollab(this.value);}" />
      <div id="rentCollabOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderRentCollabOptions();
}

function renderRentCollabOptions() {
  const listEl = document.getElementById("rentCollabOptionsList");
  const inp = document.getElementById("rentCollabSearchInput");
  if (!listEl) return;

  rentModalState.collabSearch = inp ? inp.value : "";
  const q = rentModalState.collabSearch.trim().toLowerCase();
  const users = (appState.users || []).filter(u => u.id !== currentUser.id);
  const matchedUsers = q ? users.filter(u => (u.name || "").toLowerCase().includes(q)) : users;
  const exactUserMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = rentModalState.collaborators.filter(c => c.type === "custom");

  let html = "";
  if (customSelected.length && !q) {
    html += `<div class="cs-divider-label">${t("Введенные вручную", "Qölda kiritilganlar")}</div>`;
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeRentCustomCollab('${c.name.replace(/'/g, "\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }

  if (matchedUsers.length) {
    html += `<div class="cs-divider-label">${t("Пользователи системы", "Tizim foydalanuvçilari")}</div>`;
    html += matchedUsers.map(u => {
      const checked = rentModalState.collaborators.some(c => c.type === "user" && c.id === u.id);
      return `
        <label class="social-check-option">
          <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleRentCollabUser('${u.id}')" />
          <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
        </label>
      `;
    }).join("");
  }

  const cleanQ = rentModalState.collabSearch.trim();
  if (cleanQ && !exactUserMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addRentCustomCollab('${cleanQ.replace(/'/g, "\'")}')">
        <span>+ ${t("Добавить участника", "Iştirokçi qöşiş")}: <strong>${cleanQ}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleRentCollabUser(uid) {
  const user = appState.users.find(u => u.id === uid);
  if (!user) return;
  const exists = rentModalState.collaborators.some(c => c.type === "user" && c.id === uid);
  if (exists) {
    rentModalState.collaborators = rentModalState.collaborators.filter(c => !(c.type === "user" && c.id === uid));
  } else {
    rentModalState.collaborators.push({ type: "user", id: user.id, name: user.name });
  }
  renderRentCollabSelect(true);
}

function addRentCustomCollab(rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  if (!rentModalState.collaborators.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase())) {
    rentModalState.collaborators.push({ type: "custom", name: clean });
  }
  rentModalState.collabSearch = "";
  renderRentCollabSelect(true);
}

function removeRentCustomCollab(name) {
  rentModalState.collaborators = rentModalState.collaborators.filter(c => !(c.type === "custom" && c.name === name));
  renderRentCollabSelect(true);
}

function getRentLogEntries(r) {
  if (Array.isArray(r.entries) && r.entries.length) return r.entries;
  return [{
    date: r.date || "",
    time: r.time || "",
    authorId: r.tutorId,
    category: r.category || "",
    relocationNote: r.relocationNote || "",
    collaborators: r.collaborators || [],
    conflictText: r.conflictText || "",
    notes: r.notes || ""
  }];
}

function saveRentLog() {
  const st = (appState.students || []).find(s => s.id === rentModalState.studentId);
  const notes = document.getElementById("rentNotesInput").value.trim();
  if (!st || !notes) {
    showToast(t("Выберите студента и введите текст дневника", "Talabani tanlang va kundalik matnini kiriting"));
    return;
  }

  const address = document.getElementById("rentAddressInput").value.trim() || st.address || "";
  const landlord = document.getElementById("rentLandlordInput").value.trim() || st.landlord || "";
  const entryDate = document.getElementById("rentDateInput").value || new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  const newEntry = {
    date: entryDate,
    time: nowTime,
    authorId: currentUser.id,
    category: rentModalState.category,
    relocationNote: rentModalState.category === "Запрос о переселении" ? document.getElementById("rentRelocationInput").value.trim() : "",
    collaborators: rentModalState.category === "Профилактическая беседа" ? [...rentModalState.collaborators] : [],
    conflictText: rentModalState.category === "Конфликт с..." ? document.getElementById("rentConflictTextInput").value.trim() : "",
    notes,
    photo: _pendingRentVisitPhoto || ""
  };
  _pendingRentVisitPhoto = "";
  const rps = document.getElementById("rentVisitPhotoStatus"); if (rps) rps.textContent = "";

  // Если карточка по этой квартире/студенту уже существует — продолжаем дневник в ней
  const existing = (appState.rentLogs || []).find(r => r.studentId === st.id);
  if (existing) {
    if (!Array.isArray(existing.entries)) existing.entries = getRentLogEntries(existing);
    existing.entries.push(newEntry);
    existing.date = entryDate;
    existing.category = rentModalState.category;
    if (address) existing.address = address;
    if (landlord) existing.landlord = landlord;
    saveState();
    syncSpecificTutorFolder(existing.tutorId);
  } else {
    const rec = {
      id: `rent_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      tutorId: st.tutorId || currentUser.id,
      studentId: st.id,
      studentName: st.name,
      studentGroup: st.group,
      address,
      landlord,
      date: entryDate,
      category: rentModalState.category,
      entries: [newEntry]
    };
    appState.rentLogs.unshift(rec);
    saveState();
    syncSpecificTutorFolder(rec.tutorId);
  }

  closeModal("rentDiaryModal");
  renderDiariesSection();
  showToast(t("Запись добавлена в дневник съемной квартиры", "Qayd ijara xonadon kundaligiga qöşildi"));
}

function addRentQuickEntry(logId) {
  const rec = (appState.rentLogs || []).find(r => r.id === logId);
  if (!rec) return;
  const catSel = document.getElementById(`rentQuickCat_${logId}`);
  const inp = document.getElementById(`rentQuickNote_${logId}`);
  const text = inp ? inp.value.trim() : "";
  if (!text) {
    showToast(t("Введите текст новой записи", "Yangi qayd matnini kiriting"));
    return;
  }
  const cat = catSel ? catSel.value : DORM_CHECK_CATEGORIES[0].value;
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (!Array.isArray(rec.entries)) rec.entries = getRentLogEntries(rec);
  const qMedia = consumeDiaryMediaDraft(`rent_q_${logId}`);
  rec.entries.push({
    date: nowDate,
    time: nowTime,
    authorId: currentUser.id,
    category: cat,
    notes: text,
    photo: qMedia.photos[0] || "",
    photos: qMedia.photos,
    files: qMedia.files
  });
  rec.date = nowDate;
  rec.category = cat;

  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  renderRentLogsList();
  showToast(t("Запись добавлена в дневник съемной квартиры", "Qayd ijara xonadon kundaligiga qöşildi"));
}

function deleteRentLog(id, btnEl) {
  const target = (appState.rentLogs || []).find(r => r.id === id);
  if (!target || !canDeleteData(target.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const ownerId = target.tutorId;
    if (target) moveToTrash("rent", "rentLogs", target, target.studentName || t("Съемная квартира", "Ijara xonadon"), target.address || target.date || "", ownerId);
    appState.rentLogs = (appState.rentLogs || []).filter(r => r.id !== id);
    saveState();
    if (ownerId) syncSpecificTutorFolder(ownerId);
    renderRentLogsList();
    showToast(t("Запись удалена", "Qayd öçirildi"));
  });
}

function renderRentListFilterControls(keepOpenId = null) {
  if (!isTutorOnly()) {
    const tutorOpts = appState.users.filter(u => u.role === "tutor" || hasAdminPrivileges(u)).map(tr => ({ value: tr.id, label: tr.name }));
    renderDiaryMultiSelect("rentListTutorFilterWrap", t("Тюторы", "Tyutorlar"), tutorOpts, rentListFilters.tutors, (val) => {
      rentListFilters.tutors = rentListFilters.tutors.includes(val)
        ? rentListFilters.tutors.filter(x => x !== val)
        : [...rentListFilters.tutors, val];
      renderRentListFilterControls("rentListTutorFilterWrap");
      renderRentLogsList();
    }, keepOpenId === "rentListTutorFilterWrap");
  }

  const catOpts = getRentCheckCategories();
  renderDiaryMultiSelect("rentListCatFilterWrap", t("Категории", "Toifalar"), catOpts, rentListFilters.categories, (val) => {
    rentListFilters.categories = rentListFilters.categories.includes(val)
      ? rentListFilters.categories.filter(x => x !== val)
      : [...rentListFilters.categories, val];
    renderRentListFilterControls("rentListCatFilterWrap");
    renderRentLogsList();
  }, keepOpenId === "rentListCatFilterWrap");
}

function resetRentListFilters() {
  rentListFilters = { search: "", tutors: [], categories: [], dateFrom: "", dateTo: "" };
  const s = document.getElementById("rentListSearchInput"); if (s) s.value = "";
  const df = document.getElementById("rentListDateFrom"); if (df) df.value = "";
  const dt = document.getElementById("rentListDateTo"); if (dt) dt.value = "";
  renderRentListFilterControls();
  renderRentLogsList();
}

function renderRentLogsList() {
  const container = document.getElementById("rentLogsCardsContainer");
  const resetBtn = document.getElementById("rentListResetBtn");
  if (!container) return;

  let list = isLeadershipRole()
    ? (appState.rentLogs || [])
    : (appState.rentLogs || []).filter(r => isUserInvolvedInLog(r, currentUser.id));

  if (!isTutorOnly() && rentListFilters.tutors.length > 0) {
    list = list.filter(r => rentListFilters.tutors.includes(r.tutorId));
  }
  if (rentListFilters.categories.length > 0) {
    list = list.filter(r => getRentLogEntries(r).some(e => rentListFilters.categories.includes(e.category)));
  }
  if (rentListFilters.dateFrom || rentListFilters.dateTo) {
    list = list.filter(r => getRentLogEntries(r).some(e => {
      const dt = e.date || "";
      if (rentListFilters.dateFrom && dt < rentListFilters.dateFrom) return false;
      if (rentListFilters.dateTo && dt > rentListFilters.dateTo) return false;
      return true;
    }));
  }
  const q = (rentListFilters.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(r => {
      const baseMatch =
        (r.studentName || "").toLowerCase().includes(q) ||
        (r.studentGroup || "").toLowerCase().includes(q) ||
        (r.address || "").toLowerCase().includes(q) ||
        (r.landlord || "").toLowerCase().includes(q);
      const entriesMatch = getRentLogEntries(r).some(e =>
        (e.notes || "").toLowerCase().includes(q) ||
        (e.category || "").toLowerCase().includes(q) ||
        (e.conflictText || "").toLowerCase().includes(q)
      );
      return baseMatch || entriesMatch;
    });
  }

  const hasFilter = Boolean(q || rentListFilters.tutors.length || rentListFilters.categories.length || rentListFilters.dateFrom || rentListFilters.dateTo);
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">${t("Заметок по съемным квартирам пока нет.", "Ijara xonadonlar böyiça qaydlar hozirça yöq.")}</div>`;
    return;
  }

  const catOpts = getRentCheckCategories();

  container.innerHTML = `
    <div class="diary-grid">
      ${list.map(r => {
        const entries = getRentLogEntries(r);
        const tutor = appState.users.find(u => u.id === r.tutorId);
        return `
          <div class="diary-card" data-diary-rec-id="${r.id}">
            <div class="st-card-top">
              <div>
                <div class="st-name">${r.studentName} <span class="st-meta" style="font-weight:500;">(${r.studentGroup || ""})</span></div>
                <div class="st-meta">${t("Тютор", "Tyutor")}: ${renderClickableDiaryTutorPill("rent", r.tutorId)} • ${t("Записей", "Qaydlar")}: ${entries.length}</div>
                ${(() => {
                  const stRef = (appState.students || []).find(x => x.id === r.studentId);
                  const ml = stRef && stRef.mapLink && /^https?:\/\//i.test(stRef.mapLink.trim()) ? stRef.mapLink.trim() : "";
                  return ml ? `<a href="${ml.replace(/"/g, '&quot;')}" target="_blank" rel="noopener noreferrer" class="btn-map-link">
                    <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M9 11a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/><path d="M17.657 16.657l-4.243 4.243a2 2 0 0 1 -2.827 0l-4.244 -4.243a8 8 0 1 1 11.314 0z"/></svg>
                    <span>${t("Открыть на карте", "Xaritada oçiş")}</span>
                  </a>` : "";
                })()}
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                ${canDeleteData(r.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteRentLog('${r.id}', this)" title="${t("Удалить дневник", "Kundalikni öçiriş")}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                </button>` : ""}
              </div>
            </div>

            <div class="roommates-panel mb-10">
              <div><strong>${t("Адрес", "Manzil")}:</strong> ${r.address || t("Не указан", "Kiritilmagan")}</div>
              <div><strong>${t("Владелец", "Uy egasi")}:</strong> ${r.landlord || t("Не указан", "Kiritilmagan")}</div>
            </div>

            <div class="diary-entries">
              ${entries.map((ent, entIdx) => {
                const entAuthor = appState.users.find(u => u.id === ent.authorId);
                return `
                  <div class="diary-entry-item">
                    <div class="diary-entry-date" style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
                      <span>${ent.date}${ent.time ? ` ${ent.time}` : ""}</span>
                      <span class="badge-pill rent" style="font-size:10px; padding:2px 8px;">${getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category)}</span>
                      ${entAuthor ? renderUserBadgeHtml(entAuthor) : ""}
                    </div>
                    ${ent.relocationNote ? `<div class="mon-debt-badge mb-8"><span>${t("Переселение", "Köçiriş")}:</span> <strong>${ent.relocationNote}</strong></div>` : ""}
                    ${(ent.collaborators || []).length ? `<div class="st-meta mb-8"><strong>${t("Совместно с", "Hamkorlikda")}:</strong> ${ent.collaborators.map(c => c.name).join(", ")}</div>` : ""}
                    ${ent.conflictText ? `<div class="mon-debt-badge mb-8"><span>${t("Конфликт с", "Nizo")}:</span> <strong>${ent.conflictText}</strong></div>` : ""}
                    <div style="white-space:pre-line;">${ent.notes}</div>
                    ${ent.photo ? `<img src="${ent.photo}" alt="Visit" class="visit-photo-thumb" loading="lazy" onclick="openVisitPhotoLightbox('rent', '${r.id}', ${entIdx})" title="${t("Открыть фото обхода", "Tekşiruv rasmini oçiş")}" />` : ""}
                    ${renderDiaryEntryMediaHtml(ent, ent.photo || "")}
                  </div>
                `;
              }).join("")}
            </div>

            <div class="mt-10" style="padding-top:10px; border-top:1px solid var(--border);">
              <input type="hidden" id="rentQuickCat_${r.id}" value="${catOpts[0] ? catOpts[0].value.replace(/"/g, '&quot;') : ''}" />
              <div class="custom-select mb-8" id="rentQuickCatWrap_${r.id}"></div>
              <textarea id="rentQuickNote_${r.id}" class="form-textarea" rows="2" style="min-height:66px;" placeholder="${t("Продолжить дневник проверки квартиры...", "Xonadon tekşiruvi kundaligini davom ettiriş...")}"></textarea>
              ${renderQuickMediaBarHtml("rent_q_" + r.id)}
              <div style="display:flex; justify-content:flex-end; margin-top:8px;">
                <button type="button" class="btn-dark" onclick="addRentQuickEntry('${r.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;

  list.forEach(r => {
    const inpEl = document.getElementById(`rentQuickCat_${r.id}`);
    const initVal = inpEl ? inpEl.value : (catOpts[0] ? catOpts[0].value : "");
    const onCatChg = (val) => {
      if (inpEl) inpEl.value = val;
      renderCustomSelect(`rentQuickCatWrap_${r.id}`, catOpts, val, onCatChg);
    };
    renderCustomSelect(`rentQuickCatWrap_${r.id}`, catOpts, initVal, onCatChg);
  });
}


// ==================== ПСИХОЛОГИЧЕСКИЕ И ПРОФИЛАКТИЧЕСКИЕ БЕСЕДЫ ====================
let activePsychStatusFilter = "active";
let activePreventiveStatusFilter = "active";
let psychListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };
let preventiveListFilters = { search: "", tutors: [], groups: [], types: [], dateFrom: "", dateTo: "" };

let sessionModalState = {
  kind: "psych", // "psych" | "preventive"
  search: "",
  tutor: "all",
  course: "all",
  group: "all",
  studentId: "",
  type: "",
  collaborators: [],
  collabSearch: ""
};

let sessionInlineCollabDraft = {}; // { [logId]: [{ type, id?, name }] }
let sessionInlineCollabSearch = {}; // { [logId]: "" }

function getSessionConfig(kind) {
  const isPsych = kind === "psych";
  return {
    kind,
    stateKey: isPsych ? "psychLogs" : "preventiveLogs",
    dict: isPsych ? PSYCH_SESSION_TYPES : PREVENTIVE_SESSION_TYPES,
    filters: isPsych ? psychListFilters : preventiveListFilters,
    statusFilter: isPsych ? activePsychStatusFilter : activePreventiveStatusFilter,
    setStatusFilter: (val) => {
      if (isPsych) activePsychStatusFilter = val;
      else activePreventiveStatusFilter = val;
    },
    title: isPsych ? t("Психологические беседы", "Psixologik suhbatlar") : t("Профилактические беседы", "Profilaktik suhbatlar"),
    addBtn: isPsych ? t("Добавить запись", "Qayd qöşiş") : t("Добавить запись", "Qayd qöşiş"),
    modalTitle: isPsych ? t("Новая психологическая беседа", "Yangi psixologik suhbat") : t("Новая профилактическая беседа", "Yangi profilaktik suhbat"),
    typeLabel: isPsych ? t("Тип психологического исследования *", "Psixologik tadqiqot turi *") : t("Тип профилактической беседы *", "Profilaktik suhbat turi *"),
    emptyText: isPsych ? t("Записей психологических бесед пока нет.", "Psixologik suhbat qaydlari hozirça yöq.") : t("Записей профилактических бесед пока нет.", "Profilaktik suhbat qaydlari hozirça yöq.")
  };
}

function getStudentActiveMonitoringRecords(studentId) {
  if (!studentId) return [];
  return (appState.monitoring || []).filter(m => m.studentId === studentId && m.status === "active");
}

function renderStudentActiveMonitoringAlertHtml(studentId) {
  const activeRecs = getStudentActiveMonitoringRecords(studentId);
  if (!activeRecs.length) return "";
  return `
    <div class="session-active-mon-title">
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>
      <span>${t("Студент состоит на активном мониторинге", "Talaba faol monitoring hisobida turibdi")} (${activeRecs.length}):</span>
    </div>
    <div class="checkbox-chips">
      ${activeRecs.map(r => `<span class="badge-pill rent">${getLabelFromDict(MONITORING_CATEGORIES, r.category)}</span>`).join("")}
    </div>
  `;
}

function renderSessionDiaryTab(kind) {
  const cfg = getSessionConfig(kind);
  const area = document.getElementById("diariesContentArea");
  const rawList = appState[cfg.stateKey] || [];
  const scoped = isLeadershipRole()
    ? rawList
    : rawList.filter(x => isUserInvolvedInSession(x, currentUser.id));

  area.innerHTML = `
    <div class="subtabs-row">
      <div class="subtabs-pills">
        <button type="button" class="subtab-btn ${cfg.statusFilter === 'active' ? 'active' : ''}" onclick="setSessionStatusFilter('${kind}', 'active')">${t("Активные наблюдения", "Faol kuzatuvlar")} (${scoped.filter(x => x.status !== 'archived').length})</button>
        <button type="button" class="subtab-btn ${cfg.statusFilter === 'archived' ? 'active' : ''}" onclick="setSessionStatusFilter('${kind}', 'archived')">${t("Архив (положительный исход)", "Arxiv (ijobiy natija)")} (${scoped.filter(x => x.status === 'archived').length})</button>
      </div>
      <button type="button" class="btn-orange" onclick="openSessionDiaryModal('${kind}')">+ ${cfg.addBtn}</button>
    </div>

    <div class="diary-list-toolbar">
      <div class="st-search-box diary-list-search">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="sessionListSearchInput_${kind}" placeholder="${t("Поиск по студенту, группе, тексту...", "Talaba, guruh, matn böyiça qidiriş...")}" value="${(cfg.filters.search || "").replace(/"/g, '&quot;')}" oninput="onSessionListSearch('${kind}', this.value)" />
      </div>
      <div class="diary-list-filters">
        <div class="custom-select ${isTutorOnly() ? 'hidden' : ''}" id="sessionListTutorFilterWrap_${kind}"></div>
        <div class="custom-select" id="sessionListGroupFilterWrap_${kind}"></div>
        <div class="custom-select" id="sessionListTypeFilterWrap_${kind}"></div>
        <input type="date" id="sessionListDateFrom_${kind}" class="form-input diary-date-input" value="${cfg.filters.dateFrom || ''}" title="${t("Дата с", "Sana (dan)")}" onchange="onSessionListDateChange('${kind}', 'from', this.value)" />
        <input type="date" id="sessionListDateTo_${kind}" class="form-input diary-date-input" value="${cfg.filters.dateTo || ''}" title="${t("Дата по", "Sana (gaça)")}" onchange="onSessionListDateChange('${kind}', 'to', this.value)" />
        <button type="button" id="sessionListResetBtn_${kind}" class="btn-export sm hidden" onclick="resetSessionListFilters('${kind}')">${t("Сбросить", "Tozalaş")}</button>
      </div>
    </div>

    <div id="sessionLogsCardsContainer_${kind}"></div>
  `;

  renderSessionListFilterControls(kind);
  renderSessionLogsList(kind);
}

function setSessionStatusFilter(kind, status) {
  const cfg = getSessionConfig(kind);
  cfg.setStatusFilter(status);
  renderSessionDiaryTab(kind);
}

function onSessionListSearch(kind, val) {
  const cfg = getSessionConfig(kind);
  cfg.filters.search = val || "";
  renderSessionLogsList(kind);
}

function onSessionListDateChange(kind, which, val) {
  const cfg = getSessionConfig(kind);
  if (which === "from") cfg.filters.dateFrom = val || "";
  else cfg.filters.dateTo = val || "";
  renderSessionLogsList(kind);
}

function resetSessionListFilters(kind) {
  const cfg = getSessionConfig(kind);
  cfg.filters.search = "";
  cfg.filters.tutors = [];
  cfg.filters.groups = [];
  cfg.filters.types = [];
  cfg.filters.dateFrom = "";
  cfg.filters.dateTo = "";
  const s = document.getElementById(`sessionListSearchInput_${kind}`); if (s) s.value = "";
  const df = document.getElementById(`sessionListDateFrom_${kind}`); if (df) df.value = "";
  const dt = document.getElementById(`sessionListDateTo_${kind}`); if (dt) dt.value = "";
  renderSessionListFilterControls(kind);
  renderSessionLogsList(kind);
}

function renderSessionListFilterControls(kind, keepOpenId = null) {
  const cfg = getSessionConfig(kind);
  if (!isTutorOnly()) {
    const tutorOpts = appState.users.filter(u => u.role === "tutor").map(tr => ({ value: tr.id, label: tr.name }));
    const id = `sessionListTutorFilterWrap_${kind}`;
    renderDiaryMultiSelect(id, t("Тюторы", "Tyutorlar"), tutorOpts, cfg.filters.tutors, (val) => {
      cfg.filters.tutors = cfg.filters.tutors.includes(val)
        ? cfg.filters.tutors.filter(x => x !== val)
        : [...cfg.filters.tutors, val];
      renderSessionListFilterControls(kind, id);
      renderSessionLogsList(kind);
    }, keepOpenId === id);
  }

  const availGroups = getDiaryMultiGroups(cfg.filters.tutors);
  cfg.filters.groups = cfg.filters.groups.filter(g => availGroups.includes(g));
  const gId = `sessionListGroupFilterWrap_${kind}`;
  renderDiaryMultiSelect(gId, t("Группы", "Guruhlar"), availGroups.map(g => ({ value: g, label: g })), cfg.filters.groups, (val) => {
    cfg.filters.groups = cfg.filters.groups.includes(val)
      ? cfg.filters.groups.filter(x => x !== val)
      : [...cfg.filters.groups, val];
    renderSessionListFilterControls(kind, gId);
    renderSessionLogsList(kind);
  }, keepOpenId === gId);

  const tId = `sessionListTypeFilterWrap_${kind}`;
  const typeOpts = cfg.dict.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  renderDiaryMultiSelect(tId, t("Типы", "Turlar"), typeOpts, cfg.filters.types, (val) => {
    cfg.filters.types = cfg.filters.types.includes(val)
      ? cfg.filters.types.filter(x => x !== val)
      : [...cfg.filters.types, val];
    renderSessionListFilterControls(kind, tId);
    renderSessionLogsList(kind);
  }, keepOpenId === tId);
}

function renderSessionEntryParticipantsHtml(ent) {
  let html = "";
  if (ent.authorId) {
    html += renderUserBadgeHtml(ent.authorId);
  }
  const collabs = Array.isArray(ent.collaborators) ? ent.collaborators : [];
  collabs.forEach(c => {
    if (!c) return;
    if (c.type === "user" && c.id) {
      if (c.id !== ent.authorId) {
        html += renderUserBadgeHtml(c.id);
      }
    } else if (c.name) {
      html += `<span class="collab-pill custom-static">${c.name}</span>`;
    }
  });
  return html;
}

function renderSessionLogsList(kind) {
  const cfg = getSessionConfig(kind);
  const container = document.getElementById(`sessionLogsCardsContainer_${kind}`);
  const resetBtn = document.getElementById(`sessionListResetBtn_${kind}`);
  if (!container) return;

  let list = appState[cfg.stateKey] || [];
  if (!isLeadershipRole()) {
    list = list.filter(x => isUserInvolvedInSession(x, currentUser.id));
  }
  list = list.filter(x => (cfg.statusFilter === "archived" ? x.status === "archived" : x.status !== "archived"));

  if (!isTutorOnly() && cfg.filters.tutors.length > 0) {
    list = list.filter(x => cfg.filters.tutors.includes(x.tutorId));
  }
  if (cfg.filters.groups.length > 0) {
    list = list.filter(x => {
      const st = appState.students.find(s => s.id === x.studentId);
      const grp = st ? st.group : x.studentGroup;
      return grp && cfg.filters.groups.includes(grp);
    });
  }
  if (cfg.filters.types.length > 0) {
    list = list.filter(x => (x.entries || []).some(ent => cfg.filters.types.includes(ent.type)));
  }
  if (cfg.filters.dateFrom || cfg.filters.dateTo) {
    list = list.filter(x => (x.entries || []).some(ent => {
      const d = ent.date || "";
      if (cfg.filters.dateFrom && d < cfg.filters.dateFrom) return false;
      if (cfg.filters.dateTo && d > cfg.filters.dateTo) return false;
      return true;
    }));
  }
  const q = (cfg.filters.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(x => {
      const st = appState.students.find(s => s.id === x.studentId);
      const stName = (st ? st.name : x.studentName || "").toLowerCase();
      const stGroup = (st ? st.group : x.studentGroup || "").toLowerCase();
      const entMatch = (x.entries || []).some(ent =>
        (ent.text || "").toLowerCase().includes(q) ||
        (ent.type || "").toLowerCase().includes(q)
      );
      return stName.includes(q) || stGroup.includes(q) || entMatch;
    });
  }

  const hasFilter = Boolean(q || cfg.filters.tutors.length || cfg.filters.groups.length || cfg.filters.types.length || cfg.filters.dateFrom || cfg.filters.dateTo);
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">${cfg.emptyText}</div>`;
    return;
  }

  container.innerHTML = `
    <div class="diary-grid">
      ${list.map(rec => {
        const st = appState.students.find(s => s.id === rec.studentId);
        const stName = st ? st.name : rec.studentName;
        const stGroup = st ? st.group : (rec.studentGroup || "");
        const tutorId = st ? st.tutorId : rec.tutorId;
        const activeMonHtml = renderStudentActiveMonitoringAlertHtml(rec.studentId);
        const entries = Array.isArray(rec.entries) ? rec.entries : [];
        const latestType = entries.length ? entries[entries.length - 1].type : cfg.dict[0].value;

        return `
          <div class="diary-card" data-diary-rec-id="${rec.id}">
            <div class="st-card-top">
              <div>
                <div class="st-name">${stName}</div>
                <div class="st-meta">${stGroup} • ${t("Тютор", "Tyutor")}: ${renderClickableDiaryTutorPill(kind, tutorId)}</div>
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="badge-pill ${kind === 'psych' ? 'rel' : 'rent'}">${getLabelFromDict(cfg.dict, latestType)}</span>
                ${canDeleteData(rec.authorId || rec.tutorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteSessionDiaryRecord('${kind}', '${rec.id}', this)" title="${t("Удалить карточку", "Kartani öçiriş")}">
                  <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                </button>` : ""}
              </div>
            </div>

            ${activeMonHtml ? `<div class="session-active-mon-alert mt-10">${activeMonHtml}</div>` : ""}

            <div class="diary-entries">
              ${entries.map(ent => `
                <div class="diary-entry-item ${ent.outcome || ''}">
                  <div class="diary-entry-date" style="display:flex; align-items:center; flex-wrap:wrap; gap:6px; margin-bottom:4px;">
                    <span>${ent.date}${ent.time ? ` ${ent.time}` : ""}</span>
                    ${ent.type ? `<span class="badge-pill" style="font-size:10px; padding:2px 8px;">${getLabelFromDict(cfg.dict, ent.type)}</span>` : ""}
                    ${renderSessionEntryParticipantsHtml(ent)}
                    ${ent.outcome === 'positive' ? `<span style="color:var(--emerald);">• ${t("Положительный исход (архив)", "Ijobiy natija (arxiv)")}</span>` : ""}
                    ${ent.outcome === 'reopened' ? `<span style="color:var(--accent);">• ${t("Возвращено в активные", "Faol kuzatuvga qaytarildi")}</span>` : ""}
                  </div>
                  <div style="white-space:pre-line;">${ent.text}</div>
                  ${renderDiaryEntryMediaHtml(ent)}
                </div>
              `).join("")}
            </div>

            ${rec.status !== "archived" ? `
              <div class="mt-10" style="padding-top:10px; border-top:1px solid var(--border);">
                <div class="session-inline-controls">
                  <input type="hidden" id="sessionInlineType_${rec.id}" value="${String(latestType || '').replace(/"/g, '&quot;')}" />
                  <div class="custom-select" id="sessionInlineTypeWrap_${rec.id}"></div>
                  <div class="custom-select" id="sessionInlineCollabWrap_${rec.id}"></div>
                </div>
                <textarea id="sessionInlineNote_${rec.id}" class="form-textarea" rows="2" style="min-height:72px;" placeholder="${t("Продолжить запись беседы...", "Suhbat qaydini davom ettiriş...")}"></textarea>
                ${renderQuickMediaBarHtml("sess_q_" + rec.id)}
                <div class="st-card-actions">
                  <label style="display:flex; align-items:center; gap:6px; font-size:12px; color:var(--emerald); font-weight:600; cursor:pointer;">
                    <input type="checkbox" id="sessionInlinePos_${rec.id}" /> ${t("Положительный исход (в архив)", "Ijobiy natija (arxivga)")}
                  </label>
                  <button type="button" class="btn-dark" onclick="addSessionInlineEntry('${kind}', '${rec.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
                </div>
              </div>
            ` : `
              <div class="st-card-actions">
                <span class="st-meta">${t("Завершено с положительным исходом", "Ijobiy natija bilan yakunlangan")}</span>
                <button type="button" class="btn-orange sm" onclick="reopenSessionDiaryRecord('${kind}', '${rec.id}')">${t("Вернуть в активные", "Faol kuzatuvga qaytariş")}</button>
              </div>
            `}
          </div>
        `;
      }).join("")}
    </div>
  `;

  list.filter(r => r.status !== "archived").forEach(rec => {
    renderSessionInlineCollabSelect(rec.id, false);
    const sTypeOpts = cfg.dict.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
    const sTypeInp = document.getElementById(`sessionInlineType_${rec.id}`);
    const sTypeInit = sTypeInp ? sTypeInp.value : (sTypeOpts[0] ? sTypeOpts[0].value : "");
    const onSTypeChg = (val) => {
      if (sTypeInp) sTypeInp.value = val;
      renderCustomSelect(`sessionInlineTypeWrap_${rec.id}`, sTypeOpts, val, onSTypeChg);
    };
    renderCustomSelect(`sessionInlineTypeWrap_${rec.id}`, sTypeOpts, sTypeInit, onSTypeChg);
  });
}

function renderSessionInlineCollabSelect(recId, keepOpen = false) {
  const wrap = document.getElementById(`sessionInlineCollabWrap_${recId}`);
  if (!wrap) return;
  const arr = sessionInlineCollabDraft[recId] || [];
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const label = !arr.length
    ? t("Совместно с (партнеры)...", "Hamkorlar...")
    : (arr.length <= 2 ? arr.map(c => c.name).join(", ") : `${arr[0].name} (+${arr.length - 1})`);

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('sessionInlineCollabWrap_${recId}'); setTimeout(() => { const i = document.getElementById('sessionInlineCollabSearch_${recId}'); if(i) i.focus(); }, 30);">
      <span>${label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="sessionInlineCollabSearch_${recId}" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или введите...", "Xodimni qidiriş yoki kiritiş...")}" value="${(sessionInlineCollabSearch[recId] || "").replace(/"/g, '&quot;')}" oninput="onSessionInlineCollabSearch('${recId}', this.value)" onkeydown="if(event.key==='Enter'){event.preventDefault(); addSessionInlineCustomCollab('${recId}', this.value);}" />
      <div id="sessionInlineCollabList_${recId}" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderSessionInlineCollabOptions(recId);
}

function onSessionInlineCollabSearch(recId, val) {
  sessionInlineCollabSearch[recId] = val || "";
  renderSessionInlineCollabOptions(recId);
}

function renderSessionInlineCollabOptions(recId) {
  const listEl = document.getElementById(`sessionInlineCollabList_${recId}`);
  if (!listEl) return;
  const arr = sessionInlineCollabDraft[recId] || [];
  const q = (sessionInlineCollabSearch[recId] || "").trim().toLowerCase();
  const users = (appState.users || []).filter(u => u.id !== currentUser.id);
  const matched = q ? users.filter(u => (u.name || "").toLowerCase().includes(q)) : users;
  const exactMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = arr.filter(c => c.type === "custom");

  let html = "";
  if (customSelected.length && !q) {
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeSessionInlineCustomCollab('${recId}', '${c.name.replace(/'/g, "\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }
  html += matched.map(u => {
    const checked = arr.some(c => c.type === "user" && c.id === u.id);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleSessionInlineCollabUser('${recId}', '${u.id}')" />
        <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
      </label>
    `;
  }).join("");

  const cleanQ = (sessionInlineCollabSearch[recId] || "").trim();
  if (cleanQ && !exactMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addSessionInlineCustomCollab('${recId}', '${cleanQ.replace(/'/g, "\'")}')">
        <span>+ ${t("Добавить", "Qöşiş")}: <strong>${cleanQ}</strong></span>
      </div>
    `;
  }
  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleSessionInlineCollabUser(recId, uid) {
  const user = appState.users.find(u => u.id === uid);
  if (!user) return;
  const arr = sessionInlineCollabDraft[recId] || [];
  if (arr.some(c => c.type === "user" && c.id === uid)) {
    sessionInlineCollabDraft[recId] = arr.filter(c => !(c.type === "user" && c.id === uid));
  } else {
    sessionInlineCollabDraft[recId] = [...arr, { type: "user", id: user.id, name: user.name }];
  }
  renderSessionInlineCollabSelect(recId, true);
}

function addSessionInlineCustomCollab(recId, rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  const arr = sessionInlineCollabDraft[recId] || [];
  if (!arr.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase())) {
    sessionInlineCollabDraft[recId] = [...arr, { type: "custom", name: clean }];
  }
  sessionInlineCollabSearch[recId] = "";
  renderSessionInlineCollabSelect(recId, true);
}

function removeSessionInlineCustomCollab(recId, name) {
  sessionInlineCollabDraft[recId] = (sessionInlineCollabDraft[recId] || []).filter(c => !(c.type === "custom" && c.name === name));
  renderSessionInlineCollabSelect(recId, true);
}

// --- Модальное окно создания психологической / профилактической беседы ---
function openSessionDiaryModal(kind) {
  const students = getRoleScopedStudents();
  if (!students.length) {
    showToast(t("Сначала добавьте студентов в базу", "Avval bazaga talabalarni qöşing"));
    return;
  }
  const cfg = getSessionConfig(kind);
  sessionModalState = {
    kind,
    search: "",
    tutor: "all",
    course: "all",
    group: "all",
    studentId: students[0].id,
    type: cfg.dict[0].value,
    collaborators: [],
    collabSearch: ""
  };

  document.getElementById("sessionModalTitle").textContent = cfg.modalTitle;
  document.getElementById("sessionTypeLabel").textContent = cfg.typeLabel;
  document.getElementById("sessionDateLabel").textContent = t("Дата беседы", "Suhbat sanasi");
  document.getElementById("sessionCollabLabel").textContent = t("Совместно с (партнеры)", "Hamkorlikda (iştirokçilar)");
  document.getElementById("sessionNotesLabel").textContent = t("Запись беседы *", "Suhbat qaydi *");
  document.getElementById("sessionDateInput").value = new Date().toISOString().slice(0, 10);
  const snEl = document.getElementById("sessionNotesInput");
  if (snEl) {
    snEl.value = "";
    snEl.placeholder = t("Опишите содержание беседы, наблюдения и рекомендации...", "Suhbat mazmuni, kuzatuvlar va tavsiyalarni yozing...");
  }
  const sInp = document.getElementById("sessionStudentSearchInput");
  if (sInp) sInp.value = "";

  renderSessionStudentFiltersAndList();

  const typeOpts = cfg.dict.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  const onTypeChange = (v) => {
    sessionModalState.type = v;
    renderCustomSelect("sessionTypeSelectWrap", typeOpts, v, onTypeChange);
  };
  renderCustomSelect("sessionTypeSelectWrap", typeOpts, sessionModalState.type, onTypeChange);

  renderSessionModalCollabSelect(false);
  document.getElementById("sessionDiaryModal").classList.remove("hidden");
}

function onSessionStudentFilterChange() {
  const inp = document.getElementById("sessionStudentSearchInput");
  sessionModalState.search = inp ? inp.value : "";
  renderSessionStudentOptions();
}

function renderSessionStudentFiltersAndList() {
  const wrap = document.getElementById("sessionStudentFiltersWrap");
  const tutorWrap = document.getElementById("sessionFilterTutorWrap");
  if (wrap) wrap.classList.toggle("tutor-only", isTutorOnly());
  if (tutorWrap) tutorWrap.classList.toggle("hidden", isTutorOnly());

  if (!isTutorOnly()) {
    const tutors = appState.users.filter(u => u.role === "tutor");
    const tutorOpts = [{ value: "all", label: t("Все тюторы", "Barça tyutorlar") }]
      .concat(tutors.map(tr => ({ value: tr.id, label: tr.name })));
    renderCustomSelect("sessionFilterTutorWrap", tutorOpts, sessionModalState.tutor, (val) => {
      sessionModalState.tutor = val;
      sessionModalState.group = "all";
      renderSessionStudentFiltersAndList();
    });
  }

  const courseOpts = [
    { value: "all", label: t("Все курсы", "Barça kurslar") },
    { value: "1", label: `1 ${t("курс", "kurs")}` },
    { value: "2", label: `2 ${t("курс", "kurs")}` },
    { value: "3", label: `3 ${t("курс", "kurs")}` },
    { value: "4", label: `4 ${t("курс", "kurs")}` }
  ];
  renderCustomSelect("sessionFilterCourseWrap", courseOpts, sessionModalState.course, (val) => {
    sessionModalState.course = val;
    renderSessionStudentOptions();
  });

  const groups = getGroupsForDiaryFilter(sessionModalState.tutor);
  if (sessionModalState.group !== "all" && !groups.includes(sessionModalState.group)) {
    sessionModalState.group = "all";
  }
  const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(groups.map(g => ({ value: g, label: g })));
  renderCustomSelect("sessionFilterGroupWrap", groupOpts, sessionModalState.group, (val) => {
    sessionModalState.group = val;
    renderSessionStudentOptions();
  });

  renderSessionStudentOptions();
}

function renderSessionStudentOptions() {
  let list = getFilteredStudentsForDiary(sessionModalState);
  if (sessionModalState.course !== "all") {
    list = list.filter(s => String(s.course) === String(sessionModalState.course));
  }
  if (!list.some(s => s.id === sessionModalState.studentId)) {
    sessionModalState.studentId = list[0] ? list[0].id : "";
  }
  const stOpts = list.length
    ? list.map(s => ({ value: s.id, label: `${s.name} (${s.group})` }))
    : [{ value: "", label: t("Студенты не найдены", "Talabalar topilmadi") }];

  const onStChange = (v) => {
    sessionModalState.studentId = v;
    renderCustomSelect("sessionStudentSelectWrap", stOpts, v, onStChange);
    updateSessionActiveMonBox();
  };
  renderCustomSelect("sessionStudentSelectWrap", stOpts, sessionModalState.studentId, onStChange);
  updateSessionActiveMonBox();
}

function updateSessionActiveMonBox() {
  const box = document.getElementById("sessionActiveMonBox");
  if (!box) return;
  const html = renderStudentActiveMonitoringAlertHtml(sessionModalState.studentId);
  if (!html) {
    box.innerHTML = "";
    box.classList.add("hidden");
  } else {
    box.innerHTML = html;
    box.classList.remove("hidden");
  }
}

function renderSessionModalCollabSelect(keepOpen = false) {
  const wrap = document.getElementById("sessionCollabSelectWrap");
  if (!wrap) return;
  const arr = sessionModalState.collaborators || [];
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const label = !arr.length
    ? t("Выберите партнеров или введите...", "Hamkorlarni tanlang yoki kiriting...")
    : (arr.length <= 2 ? arr.map(c => c.name).join(", ") : `${arr[0].name}, ${arr[1].name} (+${arr.length - 2})`);

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('sessionCollabSelectWrap'); setTimeout(() => { const i = document.getElementById('sessionModalCollabSearch'); if(i) i.focus(); }, 30);">
      <span>${label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="max-height:none; overflow:visible; width:100%; max-width:none; padding:8px;" onclick="event.stopPropagation()">
      <input type="text" id="sessionModalCollabSearch" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника или введите...", "Xodimni qidiriş yoki kiritiş...")}" value="${(sessionModalState.collabSearch || "").replace(/"/g, '&quot;')}" oninput="renderSessionModalCollabOptions()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addSessionModalCustomCollab(this.value);}" />
      <div id="sessionModalCollabList" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderSessionModalCollabOptions();
}

function renderSessionModalCollabOptions() {
  const listEl = document.getElementById("sessionModalCollabList");
  const inp = document.getElementById("sessionModalCollabSearch");
  if (!listEl) return;
  sessionModalState.collabSearch = inp ? inp.value : "";
  const q = sessionModalState.collabSearch.trim().toLowerCase();
  const users = (appState.users || []).filter(u => u.id !== currentUser.id);
  const matched = q ? users.filter(u => (u.name || "").toLowerCase().includes(q)) : users;
  const exactMatch = users.some(u => (u.name || "").toLowerCase() === q);
  const customSelected = (sessionModalState.collaborators || []).filter(c => c.type === "custom");

  let html = "";
  if (customSelected.length && !q) {
    html += customSelected.map(c => `
      <label class="social-check-option">
        <input type="checkbox" checked onchange="removeSessionModalCustomCollab('${c.name.replace(/'/g, "\'")}')" />
        <span>${c.name}</span>
      </label>
    `).join("");
  }
  html += matched.map(u => {
    const checked = sessionModalState.collaborators.some(c => c.type === "user" && c.id === u.id);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleSessionModalCollabUser('${u.id}')" />
        <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
      </label>
    `;
  }).join("");

  const cleanQ = sessionModalState.collabSearch.trim();
  if (cleanQ && !exactMatch) {
    html += `
      <div class="tag-ac-item create-new" onclick="addSessionModalCustomCollab('${cleanQ.replace(/'/g, "\'")}')">
        <span>+ ${t("Добавить участника", "Iştirokçi qöşiş")}: <strong>${cleanQ}</strong></span>
      </div>
    `;
  }
  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleSessionModalCollabUser(uid) {
  const user = appState.users.find(u => u.id === uid);
  if (!user) return;
  if (sessionModalState.collaborators.some(c => c.type === "user" && c.id === uid)) {
    sessionModalState.collaborators = sessionModalState.collaborators.filter(c => !(c.type === "user" && c.id === uid));
  } else {
    sessionModalState.collaborators.push({ type: "user", id: user.id, name: user.name });
  }
  renderSessionModalCollabSelect(true);
}

function addSessionModalCustomCollab(rawName) {
  const clean = convertUzbekLatinText(String(rawName || "").trim());
  if (!clean) return;
  if (!sessionModalState.collaborators.some(c => c.type === "custom" && c.name.toLowerCase() === clean.toLowerCase())) {
    sessionModalState.collaborators.push({ type: "custom", name: clean });
  }
  sessionModalState.collabSearch = "";
  renderSessionModalCollabSelect(true);
}

function removeSessionModalCustomCollab(name) {
  sessionModalState.collaborators = sessionModalState.collaborators.filter(c => !(c.type === "custom" && c.name === name));
  renderSessionModalCollabSelect(true);
}

function saveSessionDiaryRecord() {
  const cfg = getSessionConfig(sessionModalState.kind);
  const st = appState.students.find(s => s.id === sessionModalState.studentId);
  const text = document.getElementById("sessionNotesInput").value.trim();
  if (!st || !text) {
    showToast(t("Выберите студента и введите текст беседы", "Talabani tanlang va suhbat matnini kiriting"));
    return;
  }

  const entryDate = document.getElementById("sessionDateInput").value || new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  const mMedia = consumeDiaryMediaDraft("session");
  const newEntry = {
    date: entryDate,
    time: nowTime,
    authorId: currentUser.id,
    type: sessionModalState.type || cfg.dict[0].value,
    collaborators: [...(sessionModalState.collaborators || [])],
    outcome: "normal",
    text,
    photos: mMedia.photos,
    files: mMedia.files
  };

  const list = appState[cfg.stateKey];
  const existing = list.find(x => x.studentId === st.id);
  if (existing) {
    existing.status = "active";
    if (!Array.isArray(existing.entries)) existing.entries = [];
    existing.entries.push(newEntry);
    saveState();
    syncSpecificTutorFolder(existing.tutorId);
  } else {
    const rec = {
      id: `${cfg.kind}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
      studentId: st.id,
      studentName: st.name,
      studentGroup: st.group,
      tutorId: st.tutorId || currentUser.id,
      authorId: currentUser.id,
      status: "active",
      entries: [newEntry]
    };
    list.unshift(rec);
    saveState();
    syncSpecificTutorFolder(rec.tutorId);
  }

  const savedSess = list.find(x => x.studentId === st.id);
  if (savedSess && st.tutorId && st.tutorId !== currentUser.id) {
    const kindLabel = cfg.kind === "psych"
      ? t("психологическую беседу", "psixologik suhbatni")
      : t("профилактическую беседу", "profilaktik suhbatni");
    notifyUsersViaBell(
      [st.tutorId],
      `${currentUser.name} ${t("добавил(а)", "qöşdi")} ${kindLabel}: ${st.name} (${st.group})`,
      cfg.kind,
      savedSess.id
    );
  }
  closeModal("sessionDiaryModal");
  cfg.setStatusFilter("active");
  renderSessionDiaryTab(cfg.kind);
  showToast(t("Запись беседы сохранена", "Suhbat qaydi saqlandi"));
}

function addSessionInlineEntry(kind, recId) {
  const cfg = getSessionConfig(kind);
  const rec = (appState[cfg.stateKey] || []).find(x => x.id === recId);
  if (!rec) return;
  const noteEl = document.getElementById(`sessionInlineNote_${recId}`);
  const typeEl = document.getElementById(`sessionInlineType_${recId}`);
  const posEl = document.getElementById(`sessionInlinePos_${recId}`);
  const text = noteEl ? noteEl.value.trim() : "";
  if (!text) {
    showToast(t("Введите текст записи", "Qayd matnini kiriting"));
    return;
  }

  const isPositive = Boolean(posEl && posEl.checked);
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });

  if (!Array.isArray(rec.entries)) rec.entries = [];
  const qMedia = consumeDiaryMediaDraft(`sess_q_${recId}`);
  rec.entries.push({
    date: nowDate,
    time: nowTime,
    authorId: currentUser.id,
    type: typeEl ? typeEl.value : cfg.dict[0].value,
    collaborators: [...(sessionInlineCollabDraft[recId] || [])],
    outcome: isPositive ? "positive" : "normal",
    text,
    photos: qMedia.photos,
    files: qMedia.files
  });

  sessionInlineCollabDraft[recId] = [];
  sessionInlineCollabSearch[recId] = "";

  if (isPositive) {
    rec.status = "archived";
    showToast(t("Положительный исход зафиксирован. Карточка перенесена в архив.", "Ijobiy natija qayd etildi. Karta arxivga ötkazildi."));
  } else {
    showToast(t("Запись добавлена", "Qayd qöşildi"));
  }

  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  renderSessionDiaryTab(kind);
}

function reopenSessionDiaryRecord(kind, recId) {
  const cfg = getSessionConfig(kind);
  const rec = (appState[cfg.stateKey] || []).find(x => x.id === recId);
  if (!rec) return;
  rec.status = "active";
  const nowDate = new Date().toISOString().slice(0, 10);
  const nowTime = new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
  rec.entries.push({
    date: nowDate,
    time: nowTime,
    authorId: currentUser.id,
    type: rec.entries.length ? rec.entries[rec.entries.length - 1].type : cfg.dict[0].value,
    collaborators: [],
    outcome: "reopened",
    text: t("Наблюдение возобновлено и возвращено из архива.", "Kuzatuv arxivdan qaytarildi va davom ettirildi.")
  });
  saveState();
  syncSpecificTutorFolder(rec.tutorId);
  cfg.setStatusFilter("active");
  renderSessionDiaryTab(kind);
  showToast(t("Карточка возвращена в активные наблюдения", "Karta faol kuzatuvlarga qaytarildi"));
}

function deleteSessionDiaryRecord(kind, recId, btnEl) {
  const cfg = getSessionConfig(kind);
  const target = (appState[cfg.stateKey] || []).find(x => x.id === recId);
  if (!target || !canDeleteData(target.authorId || target.tutorId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    const ownerTutorId = target.tutorId;
    if (target) moveToTrash(kind, cfg.stateKey, target, target.studentName || cfg.title, target.studentGroup || "", ownerTutorId);
    appState[cfg.stateKey] = (appState[cfg.stateKey] || []).filter(x => x.id !== recId);
    saveState();
    if (ownerTutorId) syncSpecificTutorFolder(ownerTutorId);
    renderSessionDiaryTab(kind);
    showToast(t("Карточка удалена", "Karta öçirildi"));
  });
}


// ==================== 5. ПРОФИЛЬ И АВТО-CV (ВКЛЮЧАЯ АВАТАР В ВЕРХНЕМ МЕНЮ) ====================
function loadProfileForm() {
  if (!currentUser) return;
  document.getElementById("profFullName").value = currentUser.name || "";
  document.getElementById("profPosition").value = currentUser.roleTitle || "";
  document.getElementById("profDepartment").value = currentUser.dept || "";
  document.getElementById("profPhone").value = currentUser.phone || "";
  document.getElementById("profEmail").value = currentUser.email || "";
  document.getElementById("profEducation").value = currentUser.edu || "";
  const pbd = document.getElementById("profBirthDate"); if (pbd) pbd.value = currentUser.birthDate || "";
  document.getElementById("profBio").value = currentUser.bio || "";
  syncProfileCV(true);
}

function compressAvatarDataUrl(dataUrl, callback) {
  const img = new Image();
  img.onload = () => {
    const maxSide = 256;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.round(img.width * scale);
    canvas.height = Math.round(img.height * scale);
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    callback(canvas.toDataURL("image/jpeg", 0.85));
  };
  img.onerror = () => callback(dataUrl);
  img.src = dataUrl;
}

function handleProfilePhotoUpload(e) {
  const file = e.target.files[0];
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    compressAvatarDataUrl(reader.result, (compressed) => {
      currentUser.photo = compressed;
      const idx = appState.users.findIndex(u => u.id === currentUser.id);
      if (idx !== -1) appState.users[idx].photo = compressed;

      saveState();
      syncUsersToGoogleDrive();
      updateHeaderAndGreeting();
      syncProfileCV(true);
      showToast(t("Фото обновлено в профиле, CV и верхнем меню", "Rasm profil, CV va yuqori menyuda yangilandi"));
    });
  };
  reader.readAsDataURL(file);
}

function syncProfileCV(skipSave = false) {
  if (!currentUser) return;
  currentUser.name = document.getElementById("profFullName").value;
  currentUser.roleTitle = document.getElementById("profPosition").value;
  currentUser.dept = document.getElementById("profDepartment").value;
  currentUser.phone = document.getElementById("profPhone").value;
  currentUser.email = document.getElementById("profEmail").value;
  currentUser.edu = document.getElementById("profEducation").value;
  const pbdEl = document.getElementById("profBirthDate"); if (pbdEl) currentUser.birthDate = pbdEl.value || "";
  currentUser.bio = document.getElementById("profBio").value;

  const idx = appState.users.findIndex(u => u.id === currentUser.id);
  if (idx !== -1) {
    appState.users[idx] = { ...appState.users[idx], ...currentUser };
  }

  updateHeaderAndGreeting();

  if (!skipSave) {
    saveState();
    clearTimeout(window._userProfileSyncTimer);
    window._userProfileSyncTimer = setTimeout(() => {
      syncUsersToGoogleDrive();
    }, 900);
  }

  const initials = (currentUser.name || "UT").split(" ").map(p => p[0]).join("").slice(0, 2).toUpperCase();
  const prev = document.getElementById("profilePhotoPreview");
  prev.innerHTML = currentUser.photo ? `<img src="${currentUser.photo}" alt="Avatar" />` : initials;

  const myStudents = getRoleScopedStudents();
  document.getElementById("cvPreviewSheet").innerHTML = `
    <div style="display:flex; align-items:center; gap:16px; padding-bottom:16px; border-bottom:1px solid var(--border); margin-bottom:16px;">
      <div class="profile-photo-preview">${currentUser.photo ? `<img src="${currentUser.photo}" alt="CV" />` : initials}</div>
      <div>
        <div style="font-size:20px; font-weight:800;">${currentUser.name}</div>
        <div style="color:var(--accent); font-weight:600; font-size:13px;">${currentUser.roleTitle} • ${currentUser.dept}</div>
        <div class="st-meta mt-6">${currentUser.phone} • ${currentUser.email}</div>
      </div>
    </div>
    <div class="mb-12"><strong>${t("Образование", "Ma’lumoti")}:</strong> ${currentUser.edu || "—"}</div>
    <div class="mb-12"><strong>${t("Закрепленные группы", "Biriktirilgan guruhlar")}:</strong> ${currentUser.groups} (${myStudents.length} ${t("студ.", "talaba")})</div>
    <div><strong>${t("Профессиональный профиль", "Kasbiy profil")}:</strong><p class="mt-6" style="font-size:13px; color:var(--text-muted);">${currentUser.bio || "—"}</p></div>
  `;
}

// ==================== 6. КАЛЕНДАРЬ, ЛИЧНЫЙ БЛОГ И TO-DO С ЧЕКБОКСАМИ ====================
let selectedEventColor = "#ff6b3d";

function setBlogMode(mode) {
  blogActiveMode = mode;
  const noteBtn = document.getElementById("blogModeNoteBtn");
  const todoBtn = document.getElementById("blogModeTodoBtn");
  const noteWrap = document.getElementById("blogNoteFormWrap");
  const todoWrap = document.getElementById("blogTodoFormWrap");

  if (noteBtn) noteBtn.classList.toggle("active", mode === "note");
  if (todoBtn) todoBtn.classList.toggle("active", mode === "todo");
  if (noteWrap) noteWrap.classList.toggle("hidden", mode !== "note");
  if (todoWrap) todoWrap.classList.toggle("hidden", mode !== "todo");

  renderTodoList();
}

function renderTodoList() {
  const listEl = document.getElementById("todoItemsList");
  if (!listEl || !currentUser) return;

  const myTodos = appState.todos.filter(td => td.userId === currentUser.id);
  if (!myTodos.length) {
    listEl.innerHTML = `<div class="st-meta">${t("Список задач пока пуст.", "Vazifalar röyxati hozirça böş.")}</div>`;
    return;
  }

  listEl.innerHTML = myTodos.map(td => `
    <div class="todo-item-row ${td.done ? "done" : ""}">
      <label class="todo-check-label">
        <input type="checkbox" ${td.done ? "checked" : ""} onchange="toggleTodoItem('${td.id}')" />
        <span class="todo-text">${td.text}</span>
      </label>
      ${canDeleteData(td.userId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteTodoItem('${td.id}', this)" title="${t("Удалить задачу", "Vazifani öçiriş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
      </button>` : ""}
    </div>
  `).join("");
}

function addTodoItem() {
  const input = document.getElementById("todoTaskInput");
  if (!input) return;
  const text = input.value.trim();
  if (!text) return;

  appState.todos.unshift({
    id: `todo_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    userId: currentUser.id,
    text,
    done: false,
    date: new Date().toLocaleDateString()
  });

  saveState();
  input.value = "";
  renderTodoList();
  showToast(t("Задача добавлена в список", "Vazifa röyxatga qöşildi"));
}

function toggleTodoItem(todoId) {
  const item = appState.todos.find(td => td.id === todoId);
  if (!item) return;
  item.done = !item.done;
  saveState();
  renderTodoList();
}

function deleteTodoItem(todoId, btnEl) {
  const checkItem = appState.todos.find(td => td.id === todoId);
  if (!checkItem || !canDeleteData(checkItem.userId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    appState.todos = appState.todos.filter(td => td.id !== todoId);
    saveState();
    renderTodoList();
    showToast(t("Задача удалена", "Vazifa öçirildi"));
  });
}

function getCalendarSyncedTasks() {
  if (!currentUser) return [];
  return (appState.tasks || [])
    .filter(tk =>
      tk &&
      tk.deadline &&
      (
        (Array.isArray(tk.assignees) && tk.assignees.includes(currentUser.id)) ||
        tk.authorId === currentUser.id
      )
    )
    .map(tk => {
      const parts = String(tk.deadline).split("T");
      const dateStr = parts[0] || "";
      const timeStr = (parts[1] || "").slice(0, 5);
      const isDone = tk.status === "completed";
      return {
        id: `caltask_${tk.id}`,
        taskId: tk.id,
        isTask: true,
        status: tk.status || "active",
        date: dateStr,
        time: timeStr,
        color: isDone ? "#10b981" : (tk.color || "#ff6b3d"),
        title: tk.title || "",
        authorId: tk.authorId,
        assignees: tk.assignees || []
      };
    })
    .filter(item => item.date);
}

function openTaskFromCalendar(taskId) {
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task) {
    showToast(t("Задание не найдено или было удалено", "Vazifa topilmadi yoki öçirilgan"));
    return;
  }
  activeChatTabId = "tasks";
  activeTasksSubtab = task.status === "completed" ? "completed" : "active";
  activeTaskDiscussionId = task.id;
  toggleChatDrawer(true);
}

function renderCalendarAndBlog() {
  const monthNames = currentLang === "oz"
    ? ["Yanvar", "Fevral", "Mart", "Aprel", "May", "Iyun", "Iyul", "Avgust", "Sentabr", "Oktabr", "Noyabr", "Dekabr"]
    : ["Январь", "Февраль", "Март", "Апрель", "Май", "Июнь", "Июль", "Август", "Сентябрь", "Октябрь", "Ноябрь", "Декабрь"];

  document.getElementById("calMonthTitle").textContent = `${monthNames[calMonth]} ${calYear}`;

  const weekdays = currentLang === "oz" ? ["DU", "SE", "ÇO", "PA", "JU", "ŞA", "YA"] : ["ПН", "ВТ", "СР", "ЧТ", "ПТ", "СБ", "ВС"];
  document.getElementById("calWeekdays").innerHTML = weekdays.map(d => `<div>${d}</div>`).join("");

  const firstDay = new Date(calYear, calMonth, 1).getDay();
  const offset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(calYear, calMonth + 1, 0).getDate();

  const myEvents = appState.calendarEvents.filter(ev => ev.userId === currentUser.id);
  const myTaskEvents = getCalendarSyncedTasks();
  const myBirthdays = getCalendarBirthdays(calYear, calMonth);
  const allCalendarItems = [...myEvents, ...myTaskEvents, ...myBirthdays];

  let cells = "";
  for (let i = 0; i < offset; i++) cells += `<div></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `${calYear}-${String(calMonth + 1).padStart(2, "0")}-${String(d).padStart(2, "0")}`;
    const dayEvs = allCalendarItems.filter(ev => ev.date === dateStr);
    const isSelected = dateStr === selectedCalDate;

    cells += `
      <div class="cal-day-cell ${isSelected ? 'selected' : ''}" onclick="selectCalDate('${dateStr}')">
        <div class="cal-day-num">${d}</div>
        <div class="cal-dots">
          ${dayEvs.map(ev => `<span class="cal-dot ${ev.isTask && ev.status === 'completed' ? 'done-task' : ''}" style="background:${ev.color}"></span>`).join("")}
        </div>
      </div>
    `;
  }
  document.getElementById("calDaysGrid").innerHTML = cells;

  // Список событий и заданий выбранного дня
  const selectedEvents = allCalendarItems
    .filter(ev => ev.date === selectedCalDate)
    .sort((a, b) => String(a.time || "").localeCompare(String(b.time || "")));
  document.getElementById("selectedDayLabel").textContent = `${selectedCalDate} • ${t("ЗАПЛАНИРОВАННЫЕ СОБЫТИЯ", "REJALAŞTIRILGAN TADBIRLAR")} (${selectedEvents.length})`;

  const listEl = document.getElementById("selectedDayEventsList");
  if (listEl) {
    listEl.style.display = "flex";
    listEl.style.flexDirection = "column";
    listEl.style.gap = "10px";
  }
  listEl.innerHTML = selectedEvents.length
    ? selectedEvents.map(ev => {
        if (ev.isBirthday) {
          return `
            <div class="cal-ev-item" style="border-left-color:${ev.color}; cursor:pointer;" onclick="openStudentModal('${ev.studentId}')">
              <div>
                <div style="font-weight:700; font-size:13px; display:flex; align-items:center; gap:6px;">
                  <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="${ev.color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 20h18v-8a3 3 0 0 0 -3 -3h-12a3 3 0 0 0 -3 3v8z"/><path d="M3 14.803c.312 .135 .654 .204 1 .197a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1a2.4 2.4 0 0 0 2 -1a2.4 2.4 0 0 1 2 -1a2.4 2.4 0 0 1 2 1a2.4 2.4 0 0 0 2 1c.35 .007 .692 -.062 1 -.197"/><path d="M12 4l1.465 1.638a2 2 0 1 1 -3.015 .099l1.55 -1.737z"/></svg>
                  <span>${ev.title}</span>
                </div>
                <div class="st-meta">${ev.desc}</div>
              </div>
              <span class="badge-pill" style="background:rgba(236,72,153,0.12); color:#ec4899;">${t("День рождения", "Tuğilgan kun")}</span>
            </div>
          `;
        }
        if (ev.isTask) {
          const isDone = ev.status === "completed";
          const author = appState.users.find(u => u.id === ev.authorId);
          const assigneeNames = (ev.assignees || []).map(id => {
            const u = appState.users.find(x => x.id === id);
            return u ? u.name : id;
          }).join(", ");
          const statusIcon = isDone
            ? `<span class="cal-task-done-icon" title="${t("Выполнено", "Bajarildi")}"><svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 12l2 2l4 -4"/></svg></span>`
            : `<span style="color:${ev.color}; font-size:14px; line-height:1;">●</span>`;
          return `
            <div class="day-event-row cal-task-row ${isDone ? 'completed' : ''}" style="border-left: 3.5px solid ${ev.color};">
              <div style="min-width:0; flex:1;">
                <div class="cal-task-head-line">
                  ${statusIcon}
                  <button type="button" class="cal-task-title-btn ${isDone ? 'done' : ''}" onclick="openTaskFromCalendar('${ev.taskId}')">
                    ${ev.time ? `${ev.time} — ` : ""}${ev.title}
                  </button>
                  ${isDone ? `<span class="cal-task-status-badge">${t("Выполнено", "Bajarildi")}</span>` : ""}
                </div>
                <div class="st-meta">${t("Задание от", "Vazifa muallifi")}: ${author ? author.name : "—"}${assigneeNames ? ` • ${t("Исполнители", "Ijroçilar")}: ${assigneeNames}` : ""}</div>
              </div>
              <button type="button" class="cal-task-open-btn ${isDone ? 'completed' : ''}" onclick="openTaskFromCalendar('${ev.taskId}')" title="${t("Открыть чат задачи", "Vazifa çatini oçiş")}">
                <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 14l-3 -3h-7a1 1 0 0 1 -1 -1v-6a1 1 0 0 1 1 -1h9a1 1 0 0 1 1 1v10"/><path d="M14 15v2a1 1 0 0 1 -1 1h-7l-3 3v-10a1 1 0 0 1 1 -1h2"/></svg>
                <span>${t("Чат задачи", "Vazifa çati")}</span>
              </button>
            </div>
          `;
        }
        const attCount = Array.isArray(ev.attendees) ? ev.attendees.length : 0;
        return `
          <div class="day-event-row">
            <div>
              <div style="font-weight:700; font-size:13px;"><span style="color:${ev.color}">●</span> ${ev.time} — ${ev.title}</div>
              <div class="st-meta">${ev.desc || ""}${attCount ? ` • ${t("Участников", "Iştirokçilar")}: <strong>${attCount}</strong>` : ""}</div>
            </div>
            <div style="display:inline-flex; align-items:center; gap:6px; flex-shrink:0;">
              <button type="button" class="btn-export sm" onclick="openEventAttendanceModal('${ev.id}')" title="${t("Отметить посещаемость студентов", "Talabalar davomatini belgilaş")}">
                ${t("Посещаемость", "Davomat")}${attCount ? ` (${attCount})` : ""}
              </button>
            ${canDeleteData(ev.userId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteCalendarEvent('${ev.id}', this)" title="${t("Удалить событие", "Tadbirni öçiriş")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
            </button>` : ""}
            </div>
          </div>
        `;
      }).join("")
    : `<div class="st-meta">${t("На выбранную дату событий пока не запланировано.", "Tanlangan sanaga tadbirlar hozirça rejalaştirilmagan.")}</div>`;

  renderTodoList();

  // Личный блог
  const myBlogs = appState.blogPosts.filter(b => b.userId === currentUser.id);
  document.getElementById("blogPostsList").innerHTML = myBlogs.length
    ? myBlogs.map(b => `
        <div class="day-event-row" style="align-items:flex-start;">
          <div>
            <div style="font-weight:700; font-size:14px;">${b.title}</div>
            <div class="st-meta mb-8">${b.date}</div>
            <div style="font-size:13px;">${b.body}</div>
          </div>
          ${canDeleteData(b.userId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteBlogPost('${b.id}', this)" title="${t("Удалить запись", "Qaydni öçiriş")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
          </button>` : ""}
        </div>
      `).join("")
    : `<div class="st-meta">${t("Личный дневник пока пуст.", "Şaxsiy kundalik hozirça böş.")}</div>`;
}

function goToCalToday() {
  const now = new Date();
  calYear = now.getFullYear();
  calMonth = now.getMonth();
  selectedCalDate = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}-${String(now.getDate()).padStart(2, "0")}`;
  renderCalendarAndBlog();
}

function changeCalMonth(delta) {
  calMonth += delta;
  if (calMonth > 11) { calMonth = 0; calYear++; }
  if (calMonth < 0) { calMonth = 11; calYear--; }
  renderCalendarAndBlog();
}

function selectCalDate(dateStr) {
  selectedCalDate = dateStr;
  renderCalendarAndBlog();
}

function openEventModal() {
  const colorOpts = [
    { value: "#ff6b3d", label: t("Оранжевый (Важно)", "Zarğaldoq (Muhim)") },
    { value: "#2563eb", label: t("Синий (Учебный процесс)", "Kök (Öquv jarayoni)") },
    { value: "#10b981", label: t("Зеленый (Мероприятие)", "Yaşil (Tadbir)") },
    { value: "#7c3aed", label: t("Фиолетовый (Личное)", "Binafşa (Şaxsiy)") }
  ];
  const onColorChange = (val) => {
    selectedEventColor = val;
    renderCustomSelect("evColorSelectWrap", colorOpts, val, onColorChange);
  };
  renderCustomSelect("evColorSelectWrap", colorOpts, selectedEventColor, onColorChange);
  document.getElementById("evTitle").value = "";
  document.getElementById("evDesc").value = "";
  document.getElementById("eventModal").classList.remove("hidden");
}

function saveCalendarEvent() {
  const title = document.getElementById("evTitle").value.trim();
  if (!title) {
    showToast(t("Введите название события", "Tadbir nomini kiriting"));
    return;
  }
  appState.calendarEvents.push({
    id: `ev_${Date.now()}`,
    userId: currentUser.id,
    date: selectedCalDate,
    time: document.getElementById("evTime").value || "12:00",
    color: selectedEventColor,
    title,
    desc: document.getElementById("evDesc").value.trim()
  });
  saveState();
  closeModal("eventModal");
  renderCalendarAndBlog();
  showToast(t("Событие добавлено в календарь", "Tadbir taqvimga qöşildi"));
}

function deleteCalendarEvent(id, btnEl) {
  const checkEv = appState.calendarEvents.find(ev => ev.id === id);
  if (!checkEv || !canDeleteData(checkEv.userId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    appState.calendarEvents = appState.calendarEvents.filter(ev => ev.id !== id);
    saveState();
    renderCalendarAndBlog();
    showToast(t("Событие удалено", "Tadbir öçirildi"));
  });
}

function addBlogPost() {
  const title = document.getElementById("blogPostTitle").value.trim();
  const body = document.getElementById("blogPostBody").value.trim();
  if (!title && !body) return;
  appState.blogPosts.unshift({
    id: `blog_${Date.now()}`,
    userId: currentUser.id,
    title: title || t("Заметка", "Qayd"),
    body,
    date: new Date().toLocaleDateString()
  });
  saveState();
  document.getElementById("blogPostTitle").value = "";
  document.getElementById("blogPostBody").value = "";
  renderCalendarAndBlog();
  showToast(t("Запись сохранена", "Qayd saqlandi"));
}

function deleteBlogPost(id, btnEl) {
  const checkPost = appState.blogPosts.find(b => b.id === id);
  if (!checkPost || !canDeleteData(checkPost.userId)) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    appState.blogPosts = appState.blogPosts.filter(b => b.id !== id);
    saveState();
    renderCalendarAndBlog();
    showToast(t("Запись удалена", "Qayd öçirildi"));
  });
}

// ==================== 7. АДМИНИСТРИРОВАНИЕ ПРОФИЛЕЙ И ПАРОЛЕЙ ====================
let newUserRole = "tutor";
let newUserCourse = "1";
let newUserGroupsList = [];
let editingUserId = null;
let editingUserRole = "tutor";
let editingUserCourse = "1";
let editingUserGroupsList = [];

function parseTutorGroupsArray(rawStr) {
  const invalid = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
  return [...new Set(
    String(rawStr || "")
      .split(",")
      .map(g => g.trim())
      .filter(g => g && !invalid.has(g))
  )];
}

function renderTutorGroupsTableCell(u) {
  if (u.role !== "tutor") return '<span class="st-meta">—</span>';
  const courseBadge = u.course ? `<span class="badge-pill">${u.course} ${t("курс", "kurs")}</span>` : "";
  const groups = parseTutorGroupsArray(u.groups);
  if (!groups.length) {
    return `<div class="tutor-groups-cell">${courseBadge}<span class="st-meta">${t("Не назначены", "Biriktirilmagan")}</span></div>`;
  }
  const ddId = `tblTutorGroupsDd_${u.id}`;
  return `
    <div class="tutor-groups-cell">
      ${courseBadge}
      <div class="custom-select tutor-groups-dd" id="${ddId}">
        <div class="cs-trigger" onclick="toggleCustomSelect('${ddId}')">
          <span>${t("Группы", "Guruhlar")} (${groups.length})</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>
        </div>
        <div class="cs-menu" onclick="event.stopPropagation()">
          ${groups.map(g => `<div class="tutor-groups-dd-item"><span>${g}</span></div>`).join("")}
        </div>
      </div>
    </div>
  `;
}

let editingGroupInline = { mode: null, index: -1 };

function renderUserGroupsEditor(mode, keepOpen = false) {
  const isNew = mode === "new";
  const wrapId = isNew ? "nuGroupsControlWrap" : "euGroupsControlWrap";
  const ddId = isNew ? "nuGroupsDdWrap" : "euGroupsDdWrap";
  const inpId = isNew ? "nuGroupsInlineInput" : "euGroupsInlineInput";
  const list = isNew ? newUserGroupsList : editingUserGroupsList;
  const wrap = document.getElementById(wrapId);
  if (!wrap) return;

  // Если групп пока нет — обычное текстовое поле; при добавлении первой сразу превращается в выпадающий список
  if (!list.length) {
    editingGroupInline = { mode: null, index: -1 };
    wrap.innerHTML = `
      <div class="user-groups-empty-row">
        <input type="text" id="${inpId}" class="form-input" data-no-uz-convert="1" placeholder="TR-401, TR-402" onkeydown="if(event.key==='Enter'){event.preventDefault(); addGroupToUserEditor('${mode}');}" />
        <button type="button" class="user-groups-add-btn" onclick="addGroupToUserEditor('${mode}')" title="${t("Добавить группу", "Guruh qöşiş")}">+</button>
      </div>
    `;
    return;
  }

  const label = list.length <= 2
    ? list.join(", ")
    : `${list[0]}, ${list[1]} (+${list.length - 2})`;

  const existingDd = document.getElementById(ddId);
  const wasOpen = keepOpen || (existingDd && existingDd.classList.contains("open"));

  const editIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"/><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"/><path d="M16 5l3 3"/></svg>';
  const checkIconSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>';

  wrap.innerHTML = `
    <div class="custom-select drop-up user-groups-editor-dd ${wasOpen ? 'open' : ''}" id="${ddId}">
      <div class="cs-trigger" onclick="toggleCustomSelect('${ddId}'); setTimeout(() => { const i = document.getElementById('${inpId}'); if(i) i.focus(); }, 30);">
        <span>${label}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 15l6 -6l6 6"/></svg>
      </div>
      <div class="cs-menu" onclick="event.stopPropagation()">
        <div class="user-groups-inline-add">
          <input type="text" id="${inpId}" class="tg-tag-search-input" data-no-uz-convert="1" placeholder="${t("Новая группа (напр. TH-125)...", "Yangi guruh (masalan: TH-125)...")}" onkeydown="if(event.key==='Enter'){event.preventDefault(); addGroupToUserEditor('${mode}');}" />
          <button type="button" class="user-groups-add-btn" onclick="addGroupToUserEditor('${mode}')" title="${t("Добавить группу", "Guruh qöşiş")}">+</button>
        </div>
        <div class="tg-tag-search-list">
          ${list.map((g, idx) => {
            const isEditing = editingGroupInline.mode === mode && editingGroupInline.index === idx;
            if (isEditing) {
              const editInpId = `editGroupInp_${mode}_${idx}`;
              return `
                <div class="tutor-groups-dd-item editing">
                  <input type="text" id="${editInpId}" class="user-group-inline-edit-input" data-no-uz-convert="1" value="${g.replace(/"/g, '&quot;')}" onkeydown="if(event.key==='Enter'){event.preventDefault(); saveEditedGroupInEditor('${mode}', ${idx});} else if(event.key==='Escape'){cancelEditGroupInEditor('${mode}');}" />
                  <div class="user-group-item-actions">
                    <button type="button" class="user-group-save-btn" onclick="saveEditedGroupInEditor('${mode}', ${idx})" title="${t("Сохранить", "Saqlaş")}">${checkIconSvg}</button>
                    <button type="button" class="user-group-del-btn" onclick="cancelEditGroupInEditor('${mode}')" title="${t("Отмена", "Bekor qiliş")}">×</button>
                  </div>
                </div>
              `;
            }
            return `
              <div class="tutor-groups-dd-item">
                <span>${g}</span>
                <div class="user-group-item-actions">
                  <button type="button" class="user-group-edit-btn" onclick="startEditGroupInEditor('${mode}', ${idx})" title="${t("Редактировать", "Tahrirlaş")}">${editIconSvg}</button>
                  <button type="button" class="user-group-del-btn" onclick="removeGroupFromUserEditor('${mode}', '${g.replace(/'/g, "\'")}')" title="${t("Удалить", "Öçiriş")}">×</button>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    </div>
  `;
}

function startEditGroupInEditor(mode, idx) {
  editingGroupInline = { mode, index: idx };
  renderUserGroupsEditor(mode, true);
  setTimeout(() => {
    const inp = document.getElementById(`editGroupInp_${mode}_${idx}`);
    if (inp) {
      inp.focus();
      inp.select();
    }
  }, 20);
}

function cancelEditGroupInEditor(mode) {
  editingGroupInline = { mode: null, index: -1 };
  renderUserGroupsEditor(mode, true);
}

function saveEditedGroupInEditor(mode, idx) {
  const inp = document.getElementById(`editGroupInp_${mode}_${idx}`);
  if (!inp) return;
  const newName = inp.value.trim();
  if (!newName) {
    cancelEditGroupInEditor(mode);
    return;
  }
  const list = mode === "new" ? newUserGroupsList : editingUserGroupsList;
  const duplicate = list.some((g, i) => i !== idx && g.toLowerCase() === newName.toLowerCase());
  if (duplicate) {
    showToast(t("Такая группа уже есть в списке", "Bu guruh röyxatda allaqaçon bor"));
    return;
  }
  list[idx] = newName;
  editingGroupInline = { mode: null, index: -1 };
  renderUserGroupsEditor(mode, true);
}

function addGroupToUserEditor(mode) {
  const isNew = mode === "new";
  const inpId = isNew ? "nuGroupsInlineInput" : "euGroupsInlineInput";
  const inp = document.getElementById(inpId);
  if (!inp) return;
  const parts = parseTutorGroupsArray(inp.value);
  if (!parts.length) return;

  const list = isNew ? newUserGroupsList : editingUserGroupsList;
  parts.forEach(g => {
    if (!list.includes(g)) list.push(g);
  });

  renderUserGroupsEditor(mode, true);
  setTimeout(() => {
    const nextInp = document.getElementById(inpId);
    if (nextInp) nextInp.focus();
  }, 20);
}

function removeGroupFromUserEditor(mode, groupName) {
  editingGroupInline = { mode: null, index: -1 };
  if (mode === "new") {
    newUserGroupsList = newUserGroupsList.filter(g => g !== groupName);
  } else {
    editingUserGroupsList = editingUserGroupsList.filter(g => g !== groupName);
  }
  const list = mode === "new" ? newUserGroupsList : editingUserGroupsList;
  renderUserGroupsEditor(mode, list.length > 0);
}

function getCourseOptions() {
  return [
    { value: "1", label: `1 ${t("курс", "kurs")}` },
    { value: "2", label: `2 ${t("курс", "kurs")}` },
    { value: "3", label: `3 ${t("курс", "kurs")}` },
    { value: "4", label: `4 ${t("курс", "kurs")}` }
  ];
}

function syncUsersToGoogleDrive() {
  if (!currentUser || !sessionToken || typeof APPS_SCRIPT_URL === "undefined" || !APPS_SCRIPT_URL.includes("/exec")) return;
  const bodyObj = isFullAdmin()
    ? { action: "saveUsers", token: sessionToken, users: appState.users }
    : {
        action: "updateOwnProfile",
        token: sessionToken,
        profile: {
          name: currentUser.name,
          roleTitle: currentUser.roleTitle,
          dept: currentUser.dept,
          phone: currentUser.phone,
          email: currentUser.email,
          edu: currentUser.edu,
          bio: currentUser.bio,
          photo: currentUser.photo
        }
      };
  fetch(APPS_SCRIPT_URL, {
    method: "POST",
    headers: { "Content-Type": "text/plain;charset=utf-8" },
    body: JSON.stringify(bodyObj)
  }).catch(() => {});
}

function getUserRoleOptions() {
  return getAllRoles().map(r => ({
    value: r.value,
    label: r.label
  }));
}

function updateNewUserRoleVisibility() {
  const row = document.getElementById("nuRoleRow");
  const courseGroup = document.getElementById("nuCourseGroup");
  const groupsGroup = document.getElementById("nuGroupsGroup");
  const partialWrap = document.getElementById("nuPartialAdminWrap");
  const kpiBonusWrap = document.getElementById("nuShowKpiBonusWrap");
  const isTut = newUserRole === "tutor";
  const allowKpiBonus = (newUserRole === "admin" || newUserRole === "management");
  if (row) row.classList.toggle("is-tutor", isTut);
  if (courseGroup) courseGroup.classList.toggle("hidden", !isTut);
  if (groupsGroup) groupsGroup.classList.toggle("hidden", !isTut);
  if (partialWrap) partialWrap.classList.toggle("hidden", newUserRole === "admin");
  if (kpiBonusWrap) kpiBonusWrap.classList.toggle("hidden", !allowKpiBonus);
}

function updateEditUserRoleVisibility() {
  const row = document.getElementById("euRoleRow");
  const courseGroup = document.getElementById("euCourseGroup");
  const groupsGroup = document.getElementById("euGroupsGroup");
  const partialWrap = document.getElementById("euPartialAdminWrap");
  const kpiBonusWrap = document.getElementById("euShowKpiBonusWrap");
  const isTut = editingUserRole === "tutor";
  const allowKpiBonus = (editingUserRole === "admin" || editingUserRole === "management");
  if (row) row.classList.toggle("is-tutor", isTut);
  if (courseGroup) courseGroup.classList.toggle("hidden", !isTut);
  if (groupsGroup) groupsGroup.classList.toggle("hidden", !isTut);
  if (partialWrap) partialWrap.classList.toggle("hidden", editingUserRole === "admin");
  if (kpiBonusWrap) kpiBonusWrap.classList.toggle("hidden", !allowKpiBonus);
}

function ensureEditUserModal() {
  const existing = document.getElementById("editUserModal");
  if (existing) existing.remove();

  const modalHtml = `
    <div id="editUserModal" class="modal-backdrop hidden">
      <div class="modal-box">
        <div class="modal-head">
          <h3 class="modal-title">${t("Редактирование профиля", "Profilni tahrirlaş")}</h3>
          <button type="button" class="icon-circle-btn sm" onclick="closeEditUserModal()" aria-label="${t("Закрыть", "Yopiş")}">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>

        <div class="modal-body">
          <div class="form-group">
            <label class="form-label">${t("Ф.И.О. сотрудника", "Xodimning F.I.Ş.")}</label>
            <input type="text" id="euName" class="form-input" />
          </div>
          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">${t("Телефон (Telegram)", "Telefon (Telegram)")}</label>
              <input type="text" id="euPhone" class="form-input" placeholder="+998 90 000 00 00" />
            </div>
            <div class="form-group">
              <label class="form-label">${t("Дата рождения", "Tuğilgan sana")}</label>
              <input type="date" id="euBirthDate" class="form-input" />
            </div>
          </div>

          <div class="form-grid-2">
            <div class="form-group">
              <label class="form-label">${t("Логин", "Login")}</label>
              <input type="text" id="euLogin" class="form-input" />
            </div>
            <div class="form-group">
              <label class="form-label">${t("Пароль", "Parol")}</label>
              <input type="text" id="euPass" class="form-input" />
            </div>
          </div>

          <div class="user-role-row is-tutor" id="euRoleRow">
            <div class="form-group">
              <label class="form-label">${t("Роль в системе", "Tizimdagi roli")}</label>
              <div class="custom-select drop-up" id="euRoleWrap"></div>
            </div>
            <div class="form-group" id="euCourseGroup">
              <label class="form-label">${t("Курс", "Kurs")}</label>
              <div class="custom-select drop-up" id="euCourseWrap"></div>
            </div>
            <div class="form-group" id="euGroupsGroup">
              <label class="form-label">${t("Закрепленные группы", "Biriktirilgan guruhlar")}</label>
              <div id="euGroupsControlWrap"></div>
            </div>
          </div>

          <div class="form-group mt-6" id="euPartialAdminWrap">
            <label class="perm-checkbox-card">
              <input type="checkbox" id="euPartialAdmin" />
              <div>
                <div class="perm-title">${t("Частичные права администратора", "Qisman administrator huquqlari")}</div>
                <div class="perm-desc">${t("Полный доступ к управлению и удалению данных, но без вкладки «Пользователи»", "Ma’lumotlarni boşqariş va öçirişga töliq ruxsat, lekin «Foydalanuvçilar» bölimisiz")}</div>
              </div>
            </label>
          </div>

          <div class="form-group mt-6" id="euShowKpiBonusWrap">
            <label class="perm-checkbox-card">
              <input type="checkbox" id="euShowKpiBonus" />
              <div>
                <div class="perm-title">${t("Показывать графу надбавок в KPI", "KPI da ustama ustunini körsatiş")}</div>
                <div class="perm-desc">${t("Отображать столбец «Надбавка» в рейтинге тюторов (ПКМ №656)", "Tyutorlar reytingida «Ustama» ustunini körsatiş (VM 656-son qarori)")}</div>
              </div>
            </label>
          </div>
        </div>

        <div class="modal-foot">
          <button type="button" id="euDeleteBtn" class="btn-ghost hidden" data-del-trigger="1" style="margin-right:auto; color:var(--danger); border-color:rgba(239,68,68,0.3); background:rgba(239,68,68,0.08);" onclick="deleteUserFromEditModal(this)">
            <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
            <span>${t("Удалить", "Öçiriş")}</span>
          </button>
          <button type="button" class="btn-ghost" onclick="closeEditUserModal()">${t("Отмена", "Bekor qiliş")}</button>
          <button type="button" class="btn-orange" onclick="saveEditedUser()">${t("Сохранить изменения", "Özgarişlarni saqlaş")}</button>
        </div>
      </div>
    </div>
  `;

  document.body.insertAdjacentHTML("beforeend", modalHtml);
}

function openEditUserModal(userId) {
  if (!isFullAdmin()) return;
  const u = appState.users.find(x => x.id === userId);
  if (!u) return;

  ensureEditUserModal();
  editingUserId = userId;
  editingUserRole = u.role || "tutor";
  editingUserCourse = u.course ? String(u.course) : "1";

  document.getElementById("euName").value = u.name || "";
  const eph = document.getElementById("euPhone"); if (eph) eph.value = u.phone || "";
  const ebd = document.getElementById("euBirthDate"); if (ebd) ebd.value = u.birthDate || "";
  editingUserGroupsList = u.role === "tutor" ? parseTutorGroupsArray(u.groups) : [];
  renderUserGroupsEditor("edit", false);
  document.getElementById("euLogin").value = u.login || "";
  document.getElementById("euPass").value = u.pass || "";
  document.getElementById("euPartialAdmin").checked = !!u.partialAdmin;
  const euKpiCheck = document.getElementById("euShowKpiBonus");
  if (euKpiCheck) euKpiCheck.checked = !!u.showKpiBonus;

  const roleOpts = getUserRoleOptions();
  const onEditRoleChange = (v) => {
    editingUserRole = v;
    renderCustomSelect("euRoleWrap", roleOpts, v, onEditRoleChange);
    updateEditUserRoleVisibility();
  };
  renderCustomSelect("euRoleWrap", roleOpts, editingUserRole, onEditRoleChange);

  const courseOpts = getCourseOptions();
  const onEditCourseChange = (v) => {
    editingUserCourse = v;
    renderCustomSelect("euCourseWrap", courseOpts, v, onEditCourseChange);
  };
  renderCustomSelect("euCourseWrap", courseOpts, editingUserCourse, onEditCourseChange);
  updateEditUserRoleVisibility();

  const euDelBtn = document.getElementById("euDeleteBtn");
  if (euDelBtn) {
    euDelBtn.classList.toggle("hidden", !(u.id !== "admin" && isFullAdmin()));
  }

  document.getElementById("editUserModal").classList.remove("hidden");
}

function closeEditUserModal() {
  editingUserId = null;
  const modal = document.getElementById("editUserModal");
  if (modal) modal.classList.add("hidden");
}

function saveEditedUser() {
  if (!isFullAdmin() || !editingUserId) return;
  const u = appState.users.find(x => x.id === editingUserId);
  if (!u) return;

  const name = document.getElementById("euName").value.trim();
  const role = editingUserRole;
  const pendingEuInp = document.getElementById("euGroupsInlineInput");
  if (pendingEuInp && pendingEuInp.value.trim()) {
    parseTutorGroupsArray(pendingEuInp.value).forEach(g => {
      if (!editingUserGroupsList.includes(g)) editingUserGroupsList.push(g);
    });
  }
  const groups = role === "tutor"
    ? (editingUserGroupsList.length ? editingUserGroupsList.join(", ") : t("Не назначены", "Biriktirilmagan"))
    : "Все группы";
  const login = document.getElementById("euLogin").value.trim();
  const pass = document.getElementById("euPass").value.trim();
  const partialAdmin = role !== "admin" && !!document.getElementById("euPartialAdmin")?.checked;

  if (!name || !login || !pass) {
    showToast(t("Заполните Ф.И.О., логин и пароль", "F.I.Ş., login va parolni töldiring"));
    return;
  }

  const duplicateLogin = appState.users.some(item => item.id !== u.id && item.login === login);
  if (duplicateLogin) {
    showToast(t("Такой логин уже используется другим профилем", "Bu login boşqa profil tomonidan band qilingan"));
    return;
  }

  const foundRole = USER_ROLES.find(r => r.value === role);
  u.name = name;
  const ephSave = document.getElementById("euPhone"); if (ephSave) u.phone = ephSave.value.trim();
  const ebdSave = document.getElementById("euBirthDate"); if (ebdSave) u.birthDate = ebdSave.value || "";
  u.role = role;
  u.roleTitle = foundRole ? foundRole.ru : (u.roleTitle || "Тютор");
  u.course = role === "tutor" ? editingUserCourse : "";
  u.groups = groups;
  u.login = login;
  u.pass = pass;
  u.partialAdmin = partialAdmin;
  u.showKpiBonus = (role === "admin" || role === "management") && !!document.getElementById("euShowKpiBonus")?.checked;

  if (currentUser && currentUser.id === u.id) {
    currentUser = u;
    document.getElementById("navUsersBtn").classList.toggle("hidden", !isFullAdmin());
    updateHeaderAndGreeting();
  }

  saveState();
  syncUsersToGoogleDrive();
  closeEditUserModal();
  renderUsersAdminTable();
  showToast(`${t("Профиль обновлен и сохранен", "Profil yangilandi va saqlandi")}: ${u.name}`);
}

let userAdminFilters = { search: "", role: "all", course: "all", group: "all" };
let revealedUserPassIds = new Set();

function ensureUsersAdminToolbar() {
  const section = document.getElementById("view-users");
  if (!section) return;
  let toolbar = document.getElementById("usersAdminToolbar");
  if (!toolbar) {
    const card = section.querySelector(".bento-card");
    toolbar = document.createElement("div");
    toolbar.id = "usersAdminToolbar";
    toolbar.className = "st-all-toolbar";
    if (card) section.insertBefore(toolbar, card);
    else section.appendChild(toolbar);
  }

  const isTutorFilter = userAdminFilters.role === "tutor";
  toolbar.innerHTML = `
    <div class="st-search-group">
      <div class="st-search-box">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="usersAdminSearchInput" placeholder="${t("Поиск по Ф.И.О., логину, группам...", "F.I.Ş., login, guruhlar böyiça qidiriş...")}" value="${(userAdminFilters.search || "").replace(/"/g, '&quot;')}" oninput="onUsersAdminSearchInput(this.value)" />
      </div>
    </div>
    <div class="st-all-filters">
      <div class="custom-select" id="usersFilterRoleWrap"></div>
      <div class="custom-select ${isTutorFilter ? '' : 'hidden'}" id="usersFilterCourseWrap"></div>
      <div class="custom-select ${isTutorFilter ? '' : 'hidden'}" id="usersFilterGroupWrap"></div>
      <button type="button" class="btn-export" style="height:40px;" onclick="openTutorSubModal()" title="${t("Временная замена тютора (Отпуск / Больничный)", "Tyutorni vaqtinça almaştiriş (Ta’til / Kasallik)")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 3l4 4l-4 4"/><path d="M10 7l10 0"/><path d="M8 13l-4 4l4 4"/><path d="M4 17l9 0"/></svg>
        <span>${t("Замена тютора", "Tyutor almaştiriş")}</span>
      </button>
      <button type="button" class="btn-export" style="height:40px;" onclick="openTrashBinModal()" title="${t("Корзина удалённых записей (30 дней)", "Öçirilgan yozuvlar savatçasi (30 kun)")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
        <span>${t("Корзина", "Savatça")} (${(appState.trash || []).length})</span>
      </button>
      <button type="button" class="btn-export" style="height:40px;" onclick="openRoleEditorModal(null)" title="${t("Создать новую роль", "Yangi rol yaratiş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
        <span>${t("Новая роль", "Yangi rol")}</span>
      </button>
      <button type="button" class="btn-export" style="height:40px;" onclick="openAuditLogModal()" title="${t("Журнал действий пользователей", "Foydalanuvçilar harakatlari jurnali")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8l0 4l2 2"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>
        <span>${t("Журнал действий", "Harakatlar jurnali")}</span>
      </button>
      <button type="button" id="usersFilterResetBtn" class="btn-export sm hidden" onclick="resetUsersAdminFilters()">${t("Сбросить", "Tozalaş")}</button>
    </div>
  `;

  const roleOpts = [{ value: "all", label: t("Все роли", "Barça rollar") }].concat(getUserRoleOptions());
  renderCustomSelect("usersFilterRoleWrap", roleOpts, userAdminFilters.role, (val) => {
    userAdminFilters.role = val;
    if (val !== "tutor") {
      userAdminFilters.course = "all";
      userAdminFilters.group = "all";
    }
    ensureUsersAdminToolbar();
    renderUsersAdminTableRows();
  });

  if (isTutorFilter) {
    const courseOpts = [{ value: "all", label: t("Все курсы", "Barça kurslar") }].concat(getCourseOptions());
    renderCustomSelect("usersFilterCourseWrap", courseOpts, userAdminFilters.course, (val) => {
      userAdminFilters.course = val;
      userAdminFilters.group = "all";
      ensureUsersAdminToolbar();
      renderUsersAdminTableRows();
    });

    const invalidGroupLabels = new Set(["Все группы", "Не назначены", "Biriktirilmagan", "—", ""]);
    const tutorsForGroups = appState.users.filter(u =>
      u.role === "tutor" &&
      (userAdminFilters.course === "all" || String(u.course || "") === String(userAdminFilters.course))
    );
    const groupSet = new Set();
    tutorsForGroups.forEach(tr => {
      String(tr.groups || "")
        .split(",")
        .map(g => g.trim())
        .filter(g => g && !invalidGroupLabels.has(g))
        .forEach(g => groupSet.add(g));
    });
    const uniqueGroups = [...groupSet].sort((a, b) => a.localeCompare(b));
    if (userAdminFilters.group !== "all" && !uniqueGroups.includes(userAdminFilters.group)) {
      userAdminFilters.group = "all";
    }
    const groupOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
      .concat(uniqueGroups.map(g => ({ value: g, label: g })));
    renderCustomSelect("usersFilterGroupWrap", groupOpts, userAdminFilters.group, (val) => {
      userAdminFilters.group = val;
      renderUsersAdminTableRows();
    });
  }
}

function onUsersAdminSearchInput(val) {
  userAdminFilters.search = val || "";
  renderUsersAdminTableRows();
}

function resetUsersAdminFilters() {
  userAdminFilters = { search: "", role: "all", course: "all", group: "all" };
  ensureUsersAdminToolbar();
  renderUsersAdminTableRows();
}

function toggleUserPassVisibility(userId) {
  if (revealedUserPassIds.has(userId)) {
    revealedUserPassIds.delete(userId);
  } else {
    revealedUserPassIds.add(userId);
  }
  renderUsersAdminTableRows();
}


// ==================== СТАТИСТИКА РАЗМЕРА БД В GOOGLE DRIVE (АДМИН) ====================
let driveStorageStats = null;
let _isLoadingStorageStats = false;

function formatBytesSize(bytes) {
  const b = Number(bytes) || 0;
  if (b < 1024) return `${b} B`;
  if (b < 1024 * 1024) return `${(b / 1024).toFixed(1)} KB`;
  if (b < 1024 * 1024 * 1024) return `${(b / (1024 * 1024)).toFixed(2)} MB`;
  return `${(b / (1024 * 1024 * 1024)).toFixed(2)} GB`;
}

function renderDriveStorageStatsCard() {
  const card = document.getElementById("driveStorageStatsCard");
  if (!card) return;
  if (!currentUser || currentUser.role !== "admin") {
    card.classList.add("hidden");
    return;
  }
  card.classList.remove("hidden");

  const stats = driveStorageStats;
  const folderCount = stats && stats.folders ? Object.keys(stats.folders).length : 0;
  const photoStats = computeDbPhotoStats();
  const photoMbStr = `${(photoStats.bytes / (1024 * 1024)).toFixed(2)} ${t("МБ", "MB")}`;

  const pillsHtml = _isLoadingStorageStats
    ? `<div class="st-meta" style="margin-top:8px;">${t("Подсчёт размера всех папок в Google Drive...", "Google Drive dagi barça papkalar hajmi hisoblanmoqda...")}</div>`
    : `
      <div class="drive-stats-pills">
        <div class="drive-stat-pill">
          <span class="drive-stat-lbl">${t("Общий размер БД", "Umumiy baza hajmi")}</span>
          <span class="drive-stat-val accent">${stats ? formatBytesSize(stats.totalBytes) : "—"}</span>
        </div>
        <div class="drive-stat-pill">
          <span class="drive-stat-lbl">${t("Системные файлы", "Tizim fayllari")}</span>
          <span class="drive-stat-val">${stats ? `${formatBytesSize(stats.rootBytes)} (${stats.rootFilesCount || 0})` : "—"}</span>
        </div>
        <div class="drive-stat-pill">
          <span class="drive-stat-lbl">${t("Папок пользователей", "Foydalanuvçi papkalari")}</span>
          <span class="drive-stat-val">${stats ? folderCount : "—"}</span>
        </div>
        <div class="drive-stat-pill">
          <span class="drive-stat-lbl">${t("Количество фото", "Rasmlar soni")}</span>
          <span class="drive-stat-val blue">${photoStats.count}</span>
        </div>
        <div class="drive-stat-pill">
          <span class="drive-stat-lbl">${t("Общий размер фото", "Rasmlar umumiy hajmi")}</span>
          <span class="drive-stat-val emerald">${photoMbStr}</span>
        </div>
      </div>
    `;

  card.innerHTML = `
    <div style="display:flex; align-items:flex-start; justify-content:space-between; flex-wrap:wrap; gap:12px;">
      <div style="flex:1; min-width:260px;">
        <div style="display:flex; align-items:center; gap:8px;">
          ${getBrandIconSvg("gdrive", 18, 18)}
          <h3 class="card-title" style="margin:0;">${t("Хранилище БД (Google Drive)", "Ma’lumotlar bazasi hajmi (Google Drive)")}</h3>
        </div>
        ${pillsHtml}
      </div>
      <div class="admin-backup-actions">
        <button type="button" class="btn-export" onclick="exportFullBackupJson()" title="${t("Скачать полную резервную копию базы (JSON)", "Bazaning töliq zaxira nusxasini yuklab oliş (JSON)")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 11l5 5l5 -5"/><path d="M12 4l0 12"/></svg>
          <span>${t("Бэкап JSON", "Zaxira JSON")}</span>
        </button>
        <label class="btn-export cursor-pointer" title="${t("Восстановить базу из файла бэкапа JSON", "Zaxira JSON faylidan bazani tiklaş")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2 -2v-2"/><path d="M7 9l5 -5l5 5"/><path d="M12 4l0 12"/></svg>
          <span>${t("Восстановить", "Tiklaş")}</span>
          <input type="file" accept=".json,application/json" class="hidden" onchange="handleRestoreBackupJson(event)" />
        </label>
        <button type="button" class="btn-export" ${_isLoadingStorageStats ? "disabled" : ""} onclick="loadDriveStorageStats(true)">
          <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M20 11a8.1 8.1 0 0 0 -15.5 -2m-.5 -4v4h4"/><path d="M4 13a8.1 8.1 0 0 0 15.5 2m.5 4v-4h-4"/></svg>
          <span>${_isLoadingStorageStats ? t("Подсчёт...", "Hisoblanmoqda...") : t("Обновить размер", "Hajmni yangilaş")}</span>
        </button>
      </div>
    </div>
  `;
}

async function loadDriveStorageStats(forceToast = false) {
  if (_isLoadingStorageStats || !currentUser || currentUser.role !== "admin" || !sessionToken) return;
  if (typeof APPS_SCRIPT_URL === "undefined" || !APPS_SCRIPT_URL.includes("/exec")) return;

  _isLoadingStorageStats = true;
  renderDriveStorageStatsCard();

  try {
    const url = `${APPS_SCRIPT_URL}?action=getStorageStats&token=${encodeURIComponent(sessionToken)}&t=${Date.now()}`;
    const res = await fetch(url, { method: "GET", redirect: "follow" });
    const json = await res.json();
    if (json && json.status === "ok") {
      driveStorageStats = {
        totalBytes: Number(json.totalBytes) || 0,
        rootBytes: Number(json.rootBytes) || 0,
        rootFilesCount: Number(json.rootFilesCount) || 0,
        folders: json.folders || {}
      };
      if (forceToast) {
        showToast(`${t("Размер БД обновлён", "Baza hajmi yangilandi")}: ${formatBytesSize(driveStorageStats.totalBytes)}`);
      }
    } else if (forceToast) {
      showToast(t("Не удалось получить размер БД. Проверьте обновление Code.gs.", "Baza hajmini olib bölmadi. Code.gs yangilanganini tekşiring."));
    }
  } catch (err) {
    console.warn("Ошибка получения размера БД:", err);
    if (forceToast) {
      showToast(t("Ошибка запроса размера БД", "Baza hajmini olişda xatolik"));
    }
  } finally {
    _isLoadingStorageStats = false;
    renderDriveStorageStatsCard();
    renderUsersAdminTableRows();
  }
}

function renderUsersAdminTable() {
  ensureUsersAdminToolbar();
  renderDriveStorageStatsCard();
  renderTutorSubstitutionsCard();
  renderUsersAdminTableRows();
  if (!driveStorageStats && !_isLoadingStorageStats) {
    loadDriveStorageStats(false);
  }
}

function renderUsersAdminTableRows() {
  const table = document.getElementById("usersAdminTable");
  const resetBtn = document.getElementById("usersFilterResetBtn");
  if (!table) return;

  const q = (userAdminFilters.search || "").trim().toLowerCase();
  let list = [...(appState.users || [])];

  if (userAdminFilters.role !== "all") {
    list = list.filter(u => u.role === userAdminFilters.role);
  }
  if (userAdminFilters.role === "tutor") {
    if (userAdminFilters.course !== "all") {
      list = list.filter(u => String(u.course || "") === String(userAdminFilters.course));
    }
    if (userAdminFilters.group !== "all") {
      list = list.filter(u =>
        String(u.groups || "")
          .split(",")
          .map(g => g.trim())
          .includes(userAdminFilters.group)
      );
    }
  }
  if (q) {
    list = list.filter(u =>
      (u.name || "").toLowerCase().includes(q) ||
      (u.login || "").toLowerCase().includes(q) ||
      (u.groups || "").toLowerCase().includes(q) ||
      (u.driveFolder || "").toLowerCase().includes(q) ||
      localizeRoleTitle(u.role, u.roleTitle).toLowerCase().includes(q)
    );
  }

  const hasFilter = Boolean(
    q ||
    userAdminFilters.role !== "all" ||
    userAdminFilters.course !== "all" ||
    userAdminFilters.group !== "all"
  );
  if (resetBtn) resetBtn.classList.toggle("hidden", !hasFilter);

  const eyeSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 12a2 2 0 1 0 4 0a2 2 0 0 0 -4 0"/><path d="M21 12c-2.4 4 -5.4 6 -9 6c-3.6 0 -6.6 -2 -9 -6c2.4 -4 5.4 -6 9 -6c3.6 0 6.6 2 9 6"/></svg>';
  const eyeOffSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/></svg>';

  table.innerHTML = `
    <thead>
      <tr>
        <th>${t("Сотрудник", "Xodim")}</th>
        <th>${t("Роль", "Roli")}</th>
        <th>${t("Группы", "Guruhlar")}</th>
        <th>${t("Логин", "Login")}</th>
        <th>${t("Пароль", "Parol")}</th>
        <th>${t("Папка Google Drive", "Google Drive papkasi")}</th>
      </tr>
    </thead>
    <tbody>
      ${(() => {
        const uPg = paginateList(list, "users");
        window._lastUsersPg = uPg;
        return uPg.items.length ? uPg.items.map(u => {
        const isRevealed = revealedUserPassIds.has(u.id);
        const safePass = String(u.pass || "").replace(/"/g, '&quot;');
        return `
        <tr>
          <td>${renderUserBadgeHtml(u, { clickable: true, onclick: `openEditUserModal('${u.id}')`, title: t("Редактировать профиль", "Profilni tahrirlaş") })}</td>
          <td>
            ${(() => {
              const rm = getRoleMeta(u.role);
              const rc = rm.color || "#2563eb";
              return `<button type="button" class="user-role-pill clickable role-custom-colored" style="--rc:${rc}; --rc-bg:${hexToRgba(rc, 0.1)}; --rc-bd:${hexToRgba(rc, 0.28)};" onclick="openRoleEditorModal('${u.role}')" title="${t("Редактировать роль и цвет", "Rol va rangni tahrirlaş")}">${rm.label}</button>`;
            })()}
            ${u.partialAdmin && u.role !== "admin" ? `<span class="badge-pill partial-admin">${t("Част. админ", "Qisman admin")}</span>` : ""}
          </td>
          <td>${renderTutorGroupsTableCell(u)}</td>
          <td><code>${u.login}</code></td>
          <td>
            <div class="pass-mask-wrap">
              <input type="${isRevealed ? 'text' : 'password'}" id="passField_${u.id}" class="form-input pass-mask-input" value="${safePass}" readonly />
              <button type="button" class="pass-eye-btn" onclick="toggleUserPassVisibility('${u.id}')" title="${isRevealed ? t("Скрыть пароль", "Parolni yaşiriş") : t("Показать пароль", "Parolni körsatiş")}">
                ${isRevealed ? eyeOffSvg : eyeSvg}
              </button>
            </div>
          </td>
          <td>
            <div style="display:flex; flex-direction:column; gap:3px;">
              <span class="st-meta">${u.driveFolder}</span>
              ${(() => {
                if (!driveStorageStats || !driveStorageStats.folders) return "";
                const info = driveStorageStats.folders[u.id];
                if (!info) return `<span class="st-meta" style="font-size:11px; opacity:0.65;">0 B</span>`;
                return `<span class="badge-pill" style="width:fit-content; font-size:11px; padding:2px 8px;">${formatBytesSize(info.bytes)} • ${info.filesCount} ${t("ф.", "f.")}</span>`;
              })()}
            </div>
          </td>

        </tr>
      `;
      }).join("") : `
        <tr>
          <td colspan="6" style="text-align:center; padding:28px; color:var(--text-muted);">
            ${t("Пользователи по выбранным фильтрам не найдены.", "Tanlangan filtrlar böyiça foydalanuvçilar topilmadi.")}
          </td>
        </tr>
      `;
      })()}
    </tbody>
  `;
  let uPgBar = document.getElementById("usersPaginationWrap");
  if (!uPgBar && table.parentElement && table.parentElement.parentElement) {
    uPgBar = document.createElement("div");
    uPgBar.id = "usersPaginationWrap";
    table.parentElement.parentElement.appendChild(uPgBar);
  }
  if (uPgBar) {
    uPgBar.innerHTML = renderPaginationBar("users", window._lastUsersPg, "goToUsersPage");
  }
}

function updateUserPassword(userId) {
  if (!isFullAdmin()) return;
  const u = appState.users.find(x => x.id === userId);
  const newPass = document.getElementById(`passField_${userId}`).value.trim();
  if (!u || !newPass) return;
  u.pass = newPass;
  saveState();
  syncUsersToGoogleDrive();
  showToast(`${t("Новый пароль сохранен", "Yangi parol saqlandi")}: ${u.name}`);
}

function openNewUserModal() {
  if (!isFullAdmin()) return;
  newUserRole = "tutor";
  newUserCourse = "1";
  document.getElementById("nuName").value = "";
  document.getElementById("nuLogin").value = "";
  document.getElementById("nuPass").value = "";
  newUserGroupsList = [];
  renderUserGroupsEditor("new", false);
  const paCheck = document.getElementById("nuPartialAdmin");
  if (paCheck) paCheck.checked = false;
  const kpiCheck = document.getElementById("nuShowKpiBonus");
  if (kpiCheck) kpiCheck.checked = false;

  const roleOpts = getUserRoleOptions();
  const onRoleChange = (v) => {
    newUserRole = v;
    renderCustomSelect("nuRoleWrap", roleOpts, v, onRoleChange);
    updateNewUserRoleVisibility();
  };
  renderCustomSelect("nuRoleWrap", roleOpts, newUserRole, onRoleChange);

  const courseOpts = getCourseOptions();
  const onCourseChange = (v) => {
    newUserCourse = v;
    renderCustomSelect("nuCourseWrap", courseOpts, v, onCourseChange);
  };
  renderCustomSelect("nuCourseWrap", courseOpts, newUserCourse, onCourseChange);
  updateNewUserRoleVisibility();
  document.getElementById("newUserModal").classList.remove("hidden");
}

function createNewUser() {
  if (!isFullAdmin()) return;
  const name = document.getElementById("nuName").value.trim();
  const login = document.getElementById("nuLogin").value.trim();
  const pass = document.getElementById("nuPass").value.trim();
  const pendingNuInp = document.getElementById("nuGroupsInlineInput");
  if (pendingNuInp && pendingNuInp.value.trim()) {
    parseTutorGroupsArray(pendingNuInp.value).forEach(g => {
      if (!newUserGroupsList.includes(g)) newUserGroupsList.push(g);
    });
  }
  const groups = newUserRole === "tutor"
    ? (newUserGroupsList.length ? newUserGroupsList.join(", ") : t("Не назначены", "Biriktirilmagan"))
    : "Все группы";
  const partialAdmin = newUserRole !== "admin" && !!document.getElementById("nuPartialAdmin")?.checked;

  if (!name || !login || !pass) {
    showToast(t("Заполните Ф.И.О., логин и пароль", "F.I.Ş., login va parolni töldiring"));
    return;
  }
  if (appState.users.some(u => u.login === login)) {
    showToast(t("Такой логин уже существует", "Bunday login allaqaçon mavjud"));
    return;
  }

  const foundRole = USER_ROLES.find(r => r.value === newUserRole);
  appState.users.push({
    id: `user_${Date.now()}`,
    login,
    pass,
    name,
    phone: document.getElementById("nuPhone")?.value.trim() || "",
    birthDate: document.getElementById("nuBirthDate")?.value || "",
    role: newUserRole,
    roleTitle: foundRole ? foundRole.ru : "Тютор",
    course: newUserRole === "tutor" ? newUserCourse : "",
    partialAdmin,
    showKpiBonus: (newUserRole === "admin" || newUserRole === "management") && !!document.getElementById("nuShowKpiBonus")?.checked,
    dept: "Университет туризма",
    groups,
    driveFolder: `MyTutors_Private_${login}`,
    phone: "", email: "", edu: "", bio: "", photo: ""
  });

  saveState();
  syncUsersToGoogleDrive();
  closeModal("newUserModal");
  renderUsersAdminTable();
  showToast(`${t("Кабинет успешно открыт", "Kabinet muvaffaqiyatli oçildi")}: ${name}`);
}

function deleteUserAccount(userId, btnEl, onDeleted = null) {
  if (!isFullAdmin()) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    appState.users = appState.users.filter(u => u.id !== userId);
    saveState();
    syncUsersToGoogleDrive();
    if (typeof onDeleted === "function") onDeleted();
    renderUsersAdminTable();
    showToast(t("Профиль удален", "Profil öçirildi"));
  });
}

function deleteUserFromEditModal(btnEl) {
  if (!editingUserId || editingUserId === "admin") return;
  deleteUserAccount(editingUserId, btnEl, () => closeEditUserModal());
}

function closeModal(id) {
  document.getElementById(id).classList.add("hidden");
}


// ==================== КАСТОМНЫЕ НАПРАВЛЕНИЯ ВОЛОНТЕРСТВА (DROP-UP + МУЛЬТИВЫБОР + ПОИСК) ====================
let volSearchQuery = "";

function getAllVolunteerDirections() {
  const baseVals = VOLUNTEER_DIRECTIONS.map(v => v.value);
  const extras = new Set(appState.customVolunteers || []);
  (appState.students || []).forEach(s => {
    getStudentVolunteers(s).forEach(v => {
      if (!baseVals.includes(v)) extras.add(v);
    });
  });
  return [
    ...VOLUNTEER_DIRECTIONS.map(v => ({ value: v.value, label: currentLang === "oz" ? v.oz : v.ru })),
    ...[...extras].map(v => ({ value: v, label: v }))
  ];
}

function formatVolunteerTriggerLabel(selectedArr, allDirs) {
  if (!selectedArr || !selectedArr.length) {
    return t("Не состоит", "A’zo emas");
  }
  const labels = selectedArr.map(val => {
    const found = allDirs.find(d => d.value === val);
    return found ? found.label : val;
  });
  if (labels.length === 1) return labels[0];
  if (labels.length === 2) return `${labels[0]}, ${labels[1]}`;
  return `${labels[0]}, ${labels[1]} (+${labels.length - 2})`;
}

function renderStudentVolunteerSelect(keepOpen = false) {
  const wrap = document.getElementById("stVolunteerWrap");
  if (!wrap) return;
  wrap.classList.add("drop-up");

  const wasOpen = keepOpen || wrap.classList.contains("open");
  const allDirs = getAllVolunteerDirections();
  const selected = modalStudentState.volunteers || [];
  const triggerText = formatVolunteerTriggerLabel(selected, allDirs);

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('stVolunteerWrap'); setTimeout(() => { const i = document.getElementById('volSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 15l6 -6l6 6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="volSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск или новое направление...", "Qidiriş yoki yangi yönaliş...")}" value="${volSearchQuery}" oninput="renderVolunteerOptionsList()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addOrSelectVolunteer(this.value);}" />
      <div id="volOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderVolunteerOptionsList();
  renderStudentLanguagesArea();
}


function formatLanguagesTriggerLabel(selectedArr, allLangs) {
  if (!selectedArr || !selectedArr.length) {
    return t("Выберите языки...", "Tillarni tanlang...");
  }
  const labels = selectedArr.map(v => {
    const found = allLangs.find(l => l.value === v);
    return found ? found.label : v;
  });
  if (labels.length <= 2) return labels.join(", ");
  return `${labels[0]}, ${labels[1]} (+${labels.length - 2})`;
}

function renderStudentLanguagesArea(keepOpen = false) {
  const fieldWrap = document.getElementById("stLanguagesFieldWrap");
  const wrap = document.getElementById("stLanguagesWrap");
  if (!fieldWrap || !wrap) return;

  const hasVol = (modalStudentState.volunteers || []).length > 0;
  fieldWrap.classList.toggle("hidden", !hasVol);
  if (!hasVol) return;

  wrap.classList.add("drop-up");
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const allLangs = getAllVolunteerLanguages();
  const selected = modalStudentState.languages || [];
  const triggerText = formatLanguagesTriggerLabel(selected, allLangs);

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('stLanguagesWrap'); setTimeout(() => { const i = document.getElementById('stLangSearchInput'); if(i) i.focus(); }, 30);">
      <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap;">${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" style="flex-shrink:0;"><path d="M6 15l6 -6l6 6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="stLangSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск или добавить свой язык...", "Til qidiriş yoki yangi til qöşiş...")}" value="${stLangSearchQuery.replace(/"/g, '&quot;')}" oninput="renderStudentLanguagesOptionsList()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addOrSelectStudentLanguage(this.value);}" />
      <div id="stLangOptionsList" class="tg-tag-search-list"></div>
    </div>
  `;

  if (wasOpen) wrap.classList.add("open");
  renderStudentLanguagesOptionsList();
}

function renderStudentLanguagesOptionsList() {
  const listEl = document.getElementById("stLangOptionsList");
  const inp = document.getElementById("stLangSearchInput");
  if (!listEl) return;

  stLangSearchQuery = inp ? inp.value : "";
  const q = stLangSearchQuery.trim();
  const qLower = q.toLowerCase();
  const allLangs = getAllVolunteerLanguages();
  const selected = modalStudentState.languages || [];

  const matched = q
    ? allLangs.filter(l => isSimilarCategoryMatch(q, l.label) || isSimilarCategoryMatch(q, l.value))
    : allLangs;

  const exactExists = allLangs.some(l => l.label.toLowerCase() === qLower || l.value.toLowerCase() === qLower);

  let html = matched.map(l => {
    const checked = selected.includes(l.value);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleStudentLanguage('${l.value.replace(/'/g, "\\'")}')" />
        <span>${l.label}</span>
      </label>
    `;
  }).join("");

  if (q && !exactExists) {
    html += `
      <div class="tag-ac-item create-new" onclick="addOrSelectStudentLanguage('${q.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить язык", "Yangi til qöşiş")}: <strong>${q}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleStudentLanguage(val) {
  const arr = modalStudentState.languages || [];
  if (arr.includes(val)) {
    modalStudentState.languages = arr.filter(x => x !== val);
  } else {
    modalStudentState.languages = [...arr, val];
  }
  renderStudentLanguagesArea(true);
}

function addOrSelectStudentLanguage(rawVal) {
  const clean = convertUzbekLatinText(String(rawVal || "").trim());
  if (!clean) return;
  const allLangs = getAllVolunteerLanguages();
  const existing = allLangs.find(l => l.label.toLowerCase() === clean.toLowerCase() || l.value.toLowerCase() === clean.toLowerCase());
  const valToUse = existing ? existing.value : clean;

  if (!existing) {
    appState.customLanguages = [...new Set([...(appState.customLanguages || []), clean])];
    saveState();
  }
  if (!(modalStudentState.languages || []).includes(valToUse)) {
    modalStudentState.languages = [...(modalStudentState.languages || []), valToUse];
  }
  stLangSearchQuery = "";
  renderStudentLanguagesArea(true);
}

function renderVolunteerOptionsList() {
  const listEl = document.getElementById("volOptionsList");
  const inp = document.getElementById("volSearchInput");
  if (!listEl) return;

  volSearchQuery = inp ? inp.value : "";
  const q = volSearchQuery.trim().toLowerCase();
  const allDirs = getAllVolunteerDirections();
  const selected = modalStudentState.volunteers || [];

  const matched = q
    ? allDirs.filter(d => d.value !== "Не состоит" && (isSimilarCategoryMatch(q, d.label) || isSimilarCategoryMatch(q, d.value)))
    : allDirs;

  const exactExists = allDirs.some(d => d.label.toLowerCase() === q || d.value.toLowerCase() === q);

  let html = matched.map(d => {
    if (d.value === "Не состоит") {
      const isNone = selected.length === 0;
      return `
        <div class="cs-option ${isNone ? 'selected' : ''}" onclick="clearVolunteerDirections()">
          <span>${d.label}</span>
          ${isNone ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
        </div>
      `;
    }
    const isChecked = selected.includes(d.value);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${isChecked ? "checked" : ""} onchange="toggleVolunteerDirection('${d.value.replace(/'/g, "\\'")}')" />
        <span>${d.label}</span>
      </label>
    `;
  }).join("");

  if (volSearchQuery.trim() && !exactExists) {
    const cleanNew = volSearchQuery.trim();
    html += `
      <div class="tag-ac-item create-new" onclick="addOrSelectVolunteer('${cleanNew.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить направление", "Yangi yönaliş qöşiş")}: <strong>${cleanNew}</strong></span>
      </div>
    `;
  }

  listEl.innerHTML = html || `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function clearVolunteerDirections() {
  modalStudentState.volunteers = [];
  volSearchQuery = "";
  const wrap = document.getElementById("stVolunteerWrap");
  if (wrap) wrap.classList.remove("open");
  renderStudentVolunteerSelect(false);
}

function toggleVolunteerDirection(val) {
  if (!val || val === "Не состоит") {
    clearVolunteerDirections();
    return;
  }
  const current = modalStudentState.volunteers || [];
  if (current.includes(val)) {
    modalStudentState.volunteers = current.filter(x => x !== val);
  } else {
    modalStudentState.volunteers = [...current, val];
  }
  renderStudentVolunteerSelect(true);
}

function addOrSelectVolunteer(rawVal) {
  const clean = convertUzbekLatinText(String(rawVal || "").trim());
  if (!clean) return;
  const allDirs = getAllVolunteerDirections();
  const existing = allDirs.find(d => d.label.toLowerCase() === clean.toLowerCase() || d.value.toLowerCase() === clean.toLowerCase());

  if (existing) {
    if (existing.value === "Не состоит") {
      clearVolunteerDirections();
      return;
    }
    if (!(modalStudentState.volunteers || []).includes(existing.value)) {
      modalStudentState.volunteers = [...(modalStudentState.volunteers || []), existing.value];
    }
    volSearchQuery = "";
    renderStudentVolunteerSelect(true);
    return;
  }

  appState.customVolunteers = [clean, ...(appState.customVolunteers || [])];
  if (!(modalStudentState.volunteers || []).includes(clean)) {
    modalStudentState.volunteers = [...(modalStudentState.volunteers || []), clean];
  }
  volSearchQuery = "";
  saveState();
  renderStudentVolunteerSelect(true);
  showToast(`${t("Добавлено направление волонтерства", "Yangi volontyorlik yönalişi qöşildi")}: ${clean}`);
}

// ==================== КАСТОМНЫЕ СОЦИАЛЬНЫЕ КАТЕГОРИИ (МУЛЬТИВЫБОР + «ДРУГИЕ КАТЕГОРИИ») ====================
let isCustomSocialInputOpen = false;
let socialOtherSearchQuery = "";

function getAllSocialCategories() {
  const baseVals = SOCIAL_CATEGORIES.map(c => c.value);
  const extras = new Set(appState.customSocialCategories || []);
  (appState.students || []).forEach(s => {
    (s.social || []).forEach(c => {
      if (c && !baseVals.includes(c)) extras.add(c);
    });
  });
  return [
    ...SOCIAL_CATEGORIES.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru })),
    ...[...extras].map(c => ({ value: c, label: c }))
  ];
}

function toggleStudentSocialCategory(val) {
  const arr = modalStudentState.selectedSocial || [];
  if (arr.includes(val)) {
    modalStudentState.selectedSocial = arr.filter(x => x !== val);
  } else {
    modalStudentState.selectedSocial = [...arr, val];
  }
  renderStudentSocialArea();
}

function openCustomSocialInput() {
  isCustomSocialInputOpen = true;
  renderStudentSocialArea();
  const inp = document.getElementById("customSocialInput");
  if (inp) {
    inp.focus();
    updateCustomSocialAutocomplete();
  }
}

function closeCustomSocialInput() {
  isCustomSocialInputOpen = false;
  renderStudentSocialArea();
}

function addOrSelectCustomSocial(rawVal) {
  const clean = convertUzbekLatinText(String(rawVal || "").trim());
  if (!clean) return;

  const allCats = getAllSocialCategories();
  const existing = allCats.find(c => c.label.toLowerCase() === clean.toLowerCase() || c.value.toLowerCase() === clean.toLowerCase());
  const finalVal = existing ? existing.value : clean;

  if (!existing) {
    appState.customSocialCategories = [clean, ...(appState.customSocialCategories || [])];
    saveState();
  }

  if (!(modalStudentState.selectedSocial || []).includes(finalVal)) {
    modalStudentState.selectedSocial = [...(modalStudentState.selectedSocial || []), finalVal];
  }

  isCustomSocialInputOpen = false;
  renderStudentSocialArea();
}

function updateCustomSocialAutocomplete() {
  const inp = document.getElementById("customSocialInput");
  const menu = document.getElementById("customSocialAutocomplete");
  if (!inp || !menu) return;

  const q = inp.value.trim().toLowerCase();
  const allCats = getAllSocialCategories();
  const matches = q
    ? allCats.filter(c => isSimilarCategoryMatch(q, c.label) || isSimilarCategoryMatch(q, c.value))
    : allCats.slice(0, 6);

  const exactExists = allCats.some(c => c.label.toLowerCase() === q || c.value.toLowerCase() === q);

  let html = matches.slice(0, 6).map(c => `
    <div class="tag-ac-item" onmousedown="event.preventDefault(); addOrSelectCustomSocial('${c.value.replace(/'/g, "\\'")}')">
      <span>${c.label}</span>
      ${(modalStudentState.selectedSocial || []).includes(c.value) ? '<span style="color:var(--accent)">✓</span>' : ''}
    </div>
  `).join("");

  if (inp.value.trim() && !exactExists) {
    const cleanNew = inp.value.trim();
    html += `
      <div class="tag-ac-item create-new" onmousedown="event.preventDefault(); addOrSelectCustomSocial('${cleanNew.replace(/'/g, "\\'")}')">
        <span>+ ${t("Добавить категорию", "Yangi toifa qöşiş")}: <strong>${cleanNew}</strong></span>
      </div>
    `;
  }

  if (!html) {
    menu.classList.add("hidden");
  } else {
    menu.innerHTML = html;
    menu.classList.remove("hidden");
  }
}

function toggleOtherSocialDropdown(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("socialOtherDropdown");
  if (!dd) return;
  const wasOpen = dd.classList.contains("open");
  document.querySelectorAll(".social-other-dropdown.open").forEach(el => el.classList.remove("open"));
  if (!wasOpen) {
    dd.classList.add("open");
    const inp = document.getElementById("socialOtherSearchInput");
    if (inp) {
      inp.value = socialOtherSearchQuery;
      inp.focus();
      renderOtherSocialList();
    }
  }
}

function renderOtherSocialList() {
  const listEl = document.getElementById("socialOtherList");
  const inp = document.getElementById("socialOtherSearchInput");
  if (!listEl) return;

  socialOtherSearchQuery = inp ? inp.value : "";
  const q = socialOtherSearchQuery.trim().toLowerCase();
  const allCats = getAllSocialCategories();
  const extraCats = allCats.slice(5);
  const filtered = q
    ? extraCats.filter(c => c.label.toLowerCase().includes(q) || c.value.toLowerCase().includes(q))
    : extraCats;

  if (!filtered.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Категории не найдены", "Toifalar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = filtered.map(c => {
    const checked = (modalStudentState.selectedSocial || []).includes(c.value);
    return `
      <label class="social-check-option">
        <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleStudentSocialCategory('${c.value.replace(/'/g, "\\'")}')" />
        <span>${c.label}</span>
      </label>
    `;
  }).join("");
}

function renderStudentSocialArea() {
  const wrap = document.getElementById("stSocialChips");
  if (!wrap) return;

  const allCats = getAllSocialCategories();
  const first5 = allCats.slice(0, 5);
  const extraCats = allCats.slice(5);
  const selected = modalStudentState.selectedSocial || [];
  const selectedExtraCount = extraCats.filter(c => selected.includes(c.value)).length;

  let html = first5.map(cat => `
    <div class="tag-chip ${selected.includes(cat.value) ? 'active' : ''}" data-val="${cat.value}" onclick="toggleStudentSocialCategory('${cat.value.replace(/'/g, "\\'")}')">${cat.label}</div>
  `).join("");

  if (extraCats.length > 0) {
    html += `
      <div class="social-other-dropdown drop-up" id="socialOtherDropdown">
        <button type="button" class="tg-all-tags-trigger" onclick="toggleOtherSocialDropdown(event)">
          <span>${t("Другие категории", "Boşqa toifalar")}${selectedExtraCount ? ` (${selectedExtraCount})` : ""}</span>
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 15l6 -6l6 6"/></svg>
        </button>
        <div class="tg-all-tags-menu" onclick="event.stopPropagation()">
          <input type="text" id="socialOtherSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск категории...", "Toifa qidiriş...")}" oninput="renderOtherSocialList()" />
          <div id="socialOtherList" class="tg-tag-search-list"></div>
        </div>
      </div>
    `;
  }

  html += isCustomSocialInputOpen
    ? `
      <div class="custom-tag-inline-wrap">
        <input type="text" id="customSocialInput" class="custom-tag-input" placeholder="${t("Новая категория...", "Yangi toifa...")}" oninput="updateCustomSocialAutocomplete()" onkeydown="if(event.key==='Enter'){event.preventDefault(); addOrSelectCustomSocial(this.value);} else if(event.key==='Escape'){closeCustomSocialInput();}" />
        <button type="button" class="tag-chip custom-tag-btn" onclick="addOrSelectCustomSocial(document.getElementById('customSocialInput').value)">+</button>
        <div id="customSocialAutocomplete" class="tag-autocomplete-menu hidden" style="top:auto; bottom:calc(100% + 6px);"></div>
      </div>
    `
    : `
      <button type="button" class="tag-chip custom-tag-btn" onclick="openCustomSocialInput()">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 5l0 14"/><path d="M5 12l14 0"/></svg>
        <span>${t("Своя категория", "Öz toifam")}</span>
      </button>
    `;

  wrap.innerHTML = html;
}

// ==================== АВТОКОНВЕРТАЦИЯ НОВОГО УЗБЕКСКОГО ЛАТИНСКОГО АЛФАВИТА ====================
function formatPassportInput(el) {
  if (!el) return;
  const raw = String(el.value || "").toUpperCase();
  let letters = "";
  let digits = "";
  for (let i = 0; i < raw.length; i++) {
    const ch = raw[i];
    if (letters.length < 2) {
      if (/[A-Z]/.test(ch)) letters += ch;
    } else {
      if (/[0-9]/.test(ch) && digits.length < 7) digits += ch;
    }
  }
  el.value = digits.length > 0 ? `${letters} ${digits}` : letters;
}

const UZ_CONVERTER_EXCLUDED_IDS = new Set([
  "stGroup", "euGroups", "nuGroups",
  "stPassport", "stPinfl", "stHemisId",
  "stEmpOrg",
  "loginUsername", "loginPassword",
  "euLogin", "euPass", "nuLogin", "nuPass",
  "stPhone", "stEmpBossPhone", "profPhone", "profEmail",
  "hemisUrlInput", "tgUrlInput", "editTgUrl", "dormRoomSearchInput"
]);

function convertUzbekLatinText(str) {
  if (!str || typeof str !== "string") return str;

  // 1. Временно защищаем имя Ishoq (и любые формы: Ishoqbek, Ishoqjon, Ishoqxon, Ishoqov и т.д.)
  const placeholders = [];
  let text = str.replace(/\b(ishoq[a-zA-Z'‘’`]*)/gi, (match) => {
    const token = `__ISHOQ_GUARD_${placeholders.length}__`;
    placeholders.push(match);
    return token;
  });

  // 2. Конвертация o'/o`/o‘/o’ и g'/g`/g‘/g’ -> ö / Ö и ğ / Ğ
  text = text.replace(/O['`‘’ʻʼ]/g, "Ö").replace(/o['`‘’ʻʼ]/g, "ö");
  text = text.replace(/G['`‘’ʻʼ]/g, "Ğ").replace(/g['`‘’ʻʼ]/g, "ğ");

  // 3. Конвертация sh/Sh/SH -> ş/Ş и ch/Ch/CH -> ç/Ç
  text = text.replace(/SH/g, "Ş").replace(/Sh/g, "Ş").replace(/sh/g, "ş");
  text = text.replace(/CH/g, "Ç").replace(/Ch/g, "Ç").replace(/ch/g, "ç");

  // 4. Возвращаем защищенные формы Ishoq обратно
  text = text.replace(/__ISHOQ_GUARD_(\d+)__/g, (_, idx) => placeholders[Number(idx)] || "");
  return text;
}

function isForeignStudentRegion() {
  const reg = (modalStudentState && modalStudentState.region) ? String(modalStudentState.region).trim() : "";
  return Boolean(reg && !UZ_REGIONS.includes(reg));
}

function convertUzbekLatinTextPreservingQuotes(str) {
  if (!str || typeof str !== "string") return str;
  const placeholders = [];
  const protect = (match) => {
    const token = `__QUOTE_GUARD_${placeholders.length}__`;
    placeholders.push(match);
    return token;
  };

  // Защищаем завершенные фрагменты в кавычках ("...", «...», “...”, „...“)
  let text = str.replace(/"[^"]*"|«[^»]*»|“[^”]*”|„[^“”]*[“”]/g, protect);
  // Защищаем незавершенный ввод после открывающей кавычки, чтобы буквы не заменялись в процессе набора
  text = text.replace(/(?:"[^"]*|«[^»]*|“[^”]*|„[^“”]*)$/, protect);

  text = convertUzbekLatinText(text);
  return text.replace(/__QUOTE_GUARD_(\d+)__/g, (_, idx) => placeholders[Number(idx)] || "");
}

function shouldAutoConvertField(el) {
  if (!el) return false;
  const tag = (el.tagName || "").toUpperCase();
  if (tag !== "INPUT" && tag !== "TEXTAREA") return false;
  if (tag === "INPUT") {
    const type = (el.type || "text").toLowerCase();
    if (type !== "text" && type !== "search") return false;
  }
  if (el.id && UZ_CONVERTER_EXCLUDED_IDS.has(el.id)) return false;
  if (el.id === "stFullName" && isForeignStudentRegion()) return false;
  if (el.dataset && el.dataset.noUzConvert === "1") return false;
  return true;
}

document.addEventListener("input", (e) => {
  const el = e.target;
  if (!shouldAutoConvertField(el)) return;
  const oldVal = el.value;
  const newVal = el.id === "stEmpOrg"
    ? convertUzbekLatinTextPreservingQuotes(oldVal)
    : convertUzbekLatinText(oldVal);
  if (newVal !== oldVal) {
    const start = el.selectionStart;
    const diff = oldVal.length - newVal.length;
    el.value = newVal;
    if (typeof start === "number") {
      const nextPos = Math.max(0, start - diff);
      el.setSelectionRange(nextPos, nextPos);
    }
  }
}, true);


if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", restoreSession);
} else {
  restoreSession();
}


// ==================== 8. ЧАТ, ГРУППЫ, ЗАДАНИЯ, ОПРОСЫ И УВЕДОМЛЕНИЯ ====================
let chatDrawerOpen = false;
let activeChatTabId = "tasks"; // "tasks" или ID чата
let activeTasksSubtab = "active"; // "active" | "completed"
let activeTaskDiscussionId = null; // ID задачи, если открыт чат обсуждения конкретной задачи
let chatCreateMode = "direct";
let chatCreateSelectedIds = [];
let chatPendingAttachments = { images: [], files: [] };
let chatReplyTarget = null; // { id, senderId, senderName, text }
let chatEditTarget = null;  // { scopeType, scopeId, msgId }
let chatPendingMentions = []; // array of userIds
let chatMentionPopoverOpen = false;
let chatMentionSearch = "";

let editingTaskId = null;
let taskDraftColor = "#ef4444";
let taskDraftAssignees = [];
let taskDraftTodos = [];
let taskAssigneeSearch = "";

const CHAT_EMOJIS = [
  "😀","😊","👍","👏","🔥","✅","❤️","🎉","🙏","👌","🤝","💡",
  "📌","📎","📝","📅","⏰","⚠️","🚀","⭐","😅","🤔","👀","💪"
];

function addSystemNotification(targetUserIds, text, refType = "chat", refId = "tasks") {
  if (!Array.isArray(targetUserIds) || !targetUserIds.length) return;
  const nowStr = new Date().toLocaleString();
  targetUserIds.forEach(uid => {
    if (!uid || (currentUser && uid === currentUser.id)) return;
    appState.notifications.unshift({
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      userId: uid,
      text,
      refType,
      refId,
      read: false,
      time: nowStr
    });
  });
}

function getMyActiveAssignedTasks() {
  if (!currentUser) return [];
  return (appState.tasks || []).filter(tk =>
    tk.status === "active" &&
    Array.isArray(tk.assignees) &&
    tk.assignees.includes(currentUser.id)
  );
}

function updateChatIndicators() {
  if (!currentUser) return;
  const myActiveTasks = getMyActiveAssignedTasks();
  const unreadNotifs = (appState.notifications || []).filter(n => n.userId === currentUser.id && !n.read);

  const pulseEl = document.getElementById("chatLauncherPulse");
  const badgeEl = document.getElementById("chatLauncherBadge");
  const notifCountEl = document.getElementById("chatNotifCount");

  if (pulseEl) pulseEl.classList.toggle("hidden", myActiveTasks.length === 0);
  const totalCount = unreadNotifs.length + myActiveTasks.length;
  if (badgeEl) {
    badgeEl.textContent = totalCount;
    badgeEl.classList.toggle("hidden", totalCount === 0);
  }
  const mPulse = document.getElementById("mobileChatPulse");
  if (mPulse) mPulse.classList.toggle("hidden", myActiveTasks.length === 0);
  const mBadge = document.getElementById("mobileChatBadge");
  if (mBadge) {
    mBadge.textContent = totalCount;
    mBadge.classList.toggle("hidden", totalCount === 0);
  }
  if (notifCountEl) {
    notifCountEl.textContent = unreadNotifs.length;
    notifCountEl.classList.toggle("hidden", unreadNotifs.length === 0);
  }
}

function toggleChatDrawer(forceState) {
  const drawer = document.getElementById("chatDrawer");
  const backdrop = document.getElementById("chatDrawerBackdrop");
  if (!drawer || !backdrop) return;

  chatDrawerOpen = typeof forceState === "boolean" ? forceState : !chatDrawerOpen;
  drawer.classList.toggle("open", chatDrawerOpen);
  backdrop.classList.toggle("hidden", !chatDrawerOpen);
  drawer.setAttribute("aria-hidden", chatDrawerOpen ? "false" : "true");

  if (chatDrawerOpen) {
    renderChatDrawer();
  }
}

function renderChatDrawer() {
  if (!currentUser) return;
  updateChatIndicators();
  renderChatTabsBar();
  renderChatDrawerBody();
}

function getVisibleChatsForMe() {
  if (!currentUser) return [];
  return (appState.chats || []).filter(c =>
    Array.isArray(c.members) && c.members.includes(currentUser.id)
  );
}

function getChatDisplayName(chat) {
  if (!chat) return "";
  if (chat.type === "group") return chat.title || t("Группа", "Guruh");
  const otherId = (chat.members || []).find(id => id !== currentUser.id);
  const otherUser = appState.users.find(u => u.id === otherId);
  return otherUser ? otherUser.name : (chat.title || t("Чат", "Çat"));
}

function toggleChatHeaderDropdown(menuId, e) {
  if (e) e.stopPropagation();
  const target = document.getElementById(menuId);
  if (!target) return;
  const willOpen = target.classList.contains("hidden");
  document.querySelectorAll(".chat-dd-menu").forEach(m => m.classList.add("hidden"));
  if (willOpen) target.classList.remove("hidden");
}

function getChatLastActivity(chat) {
  if (!chat) return 0;
  if (chat.lastActivity) return Number(chat.lastActivity) || 0;
  if (Array.isArray(chat.messages) && chat.messages.length) {
    const last = chat.messages[chat.messages.length - 1];
    if (last && last.ts) return Number(last.ts) || 0;
  }
  const numFromId = Number(String(chat.id || "").replace(/\D/g, "")) || 0;
  return numFromId;
}

function renderChatTabsBar() {
  const bar = document.getElementById("chatTabsBar");
  if (!bar) return;

  const myActiveTasks = getMyActiveAssignedTasks();
  const chats = getVisibleChatsForMe();
  const directChats = chats
    .filter(c => c.type !== "group")
    .sort((a, b) => getChatLastActivity(b) - getChatLastActivity(a));
  const groupChats = chats
    .filter(c => c.type === "group")
    .sort((a, b) => getChatLastActivity(b) - getChatLastActivity(a));

  const activeChat = chats.find(c => c.id === activeChatTabId);
  const isDirectActive = Boolean(activeChat && activeChat.type !== "group");
  const isGroupActive = Boolean(activeChat && activeChat.type === "group");

  const directLabel = isDirectActive
    ? getChatDisplayName(activeChat)
    : `${t("Личные", "Şaxsiy")}${directChats.length ? ` (${directChats.length})` : ""}`;
  const groupLabel = isGroupActive
    ? getChatDisplayName(activeChat)
    : `${t("Группы", "Guruhlar")}${groupChats.length ? ` (${groupChats.length})` : ""}`;

  const renderMenuItems = (list, emptyText) => {
    if (!list.length) {
      return `<div class="st-meta" style="padding:8px 10px; text-align:center;">${emptyText}</div>`;
    }
    return list.map(c => {
      const otherId = c.type !== "group" ? (c.members || []).find(id => id !== currentUser.id) : null;
      const otherUser = otherId ? appState.users.find(u => u.id === otherId) : null;
      const labelHtml = otherUser
        ? renderUserBadgeHtml(otherUser)
        : `<span class="chat-dd-item-name">${getChatDisplayName(c)}</span>`;
      return `
      <div class="chat-dd-item ${activeChatTabId === c.id ? 'active' : ''}" onclick="selectChatTab('${c.id}')">
        ${labelHtml}
        <button type="button" class="chat-tab-del" data-del-trigger="1" onclick="event.stopPropagation(); deleteChatById('${c.id}', this)" title="${t("Удалить чат", "Çatni öçiriş")}">×</button>
      </div>
    `;
    }).join("");
  };

  bar.innerHTML = `
    <div class="chat-tab-pill tasks-tab ${activeChatTabId === 'tasks' ? 'active' : ''}" onclick="selectChatTab('tasks')">
      ${myActiveTasks.length > 0 ? '<span class="chat-pulse-dot"></span>' : ''}
      <span>${t("Задания", "Vazifalar")}</span>
    </div>

    <div class="chat-dd-wrap">
      <button type="button" class="chat-tab-pill ${isDirectActive ? 'active' : ''}" onclick="toggleChatHeaderDropdown('chatDirectDdMenu', event)">
        <span style="max-width:110px; overflow:hidden; text-overflow:ellipsis;">${directLabel}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>
      </button>
      <div class="chat-dd-menu hidden" id="chatDirectDdMenu" onclick="event.stopPropagation()">
        ${renderMenuItems(directChats, t("Нет личных чатов", "Şaxsiy çatlar yöq"))}
      </div>
    </div>

    <div class="chat-dd-wrap">
      <button type="button" class="chat-tab-pill ${isGroupActive ? 'active' : ''}" onclick="toggleChatHeaderDropdown('chatGroupDdMenu', event)">
        <span style="max-width:110px; overflow:hidden; text-overflow:ellipsis;">${groupLabel}</span>
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M6 9l6 6l6 -6"/></svg>
      </button>
      <div class="chat-dd-menu hidden" id="chatGroupDdMenu" onclick="event.stopPropagation()">
        ${renderMenuItems(groupChats, t("Нет групп", "Guruhlar yöq"))}
      </div>
    </div>
  `;
}

function selectChatTab(tabId) {
  document.querySelectorAll(".chat-dd-menu").forEach(m => m.classList.add("hidden"));
  activeChatTabId = tabId;
  activeTaskDiscussionId = null;
  chatMessageSearchQuery = "";
  chatReactionFilters = [];
  chatPendingAttachments = { images: [], files: [] };
  renderPendingAttachBar();
  renderChatDrawer();
}

function renderChatDrawerBody() {
  const body = document.getElementById("chatDrawerBody");
  const composer = document.getElementById("chatComposer");
  if (!body || !composer) return;
  ensureStage3Styles();

  // 1. Вкладка «Задания»
  if (activeChatTabId === "tasks") {
    if (activeTaskDiscussionId) {
      const task = (appState.tasks || []).find(tk => tk.id === activeTaskDiscussionId);
      if (!task) {
        activeTaskDiscussionId = null;
        renderChatDrawerBody();
        return;
      }
      markTaskSeenByCurrentUser(task, true);
      markChatContainerRead("task", task);
      composer.classList.remove("hidden");
      const author = appState.users.find(u => u.id === task.authorId);
      const allMsgs = task.messages || [];
      const msgs = filterChatMessagesByQuery(allMsgs, chatMessageSearchQuery);
      const deadlineBadge = renderTaskDeadlineBadge(task);
      const seenHtml = renderTaskSeenStatusHtml(task);
      const isSearching = Boolean((chatMessageSearchQuery || "").trim() || (chatReactionFilters && chatReactionFilters.length > 0));

      body.innerHTML = `
        <div class="task-card" style="border-left-color:${task.color || '#ff6b3d'}; flex-shrink:0;">
          <div class="task-card-head">
            <div>
              <button type="button" class="btn-export sm mb-8" onclick="activeTaskDiscussionId=null; chatMessageSearchQuery=''; chatReactionFilters=[]; renderChatDrawerBody();">← ${t("К списку заданий", "Vazifalar röyxatiga")}</button>
              <div class="task-title" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                <span>${task.title}</span>
                ${deadlineBadge}
              </div>
              <div class="st-meta">${t("Автор", "Muallif")}: ${author ? author.name : "—"} ${task.deadline ? `• ${t("Дедлайн", "Muddat")}: ${task.deadline.replace('T', ' ')}` : ""}</div>
            </div>
            ${task.status === "active" && task.authorId === currentUser.id ? `
              <button type="button" class="btn-orange sm" onclick="markTaskCompleted('${task.id}')">${t("Выполнено", "Bajarildi")}</button>
            ` : (task.status === "completed" && (task.authorId === currentUser.id || hasAdminPrivileges()) ? `
              <button type="button" class="btn-export sm" onclick="reopenTaskToActive('${task.id}')">${t("Вернуть в активные", "Faolga qaytariş")}</button>
            ` : "")}
          </div>
          ${seenHtml}
          ${(task.todos || []).length ? `
            <div class="task-todos-mini">
              ${task.todos.map((td, idx) => `
                <label class="todo-check-label" style="font-size:12px;">
                  <input type="checkbox" ${td.done ? "checked" : ""} onchange="toggleTaskTodoItem('${task.id}', ${idx})" />
                  <span style="${td.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${td.text}</span>
                </label>
              `).join("")}
            </div>
          ` : ""}
        </div>
        ${allMsgs.length ? renderChatSearchBarHtml(msgs.length, allMsgs.length) : ""}
        ${renderPinnedBannerHtml("task", task)}
        <div id="chatMessagesListWrap" style="display:flex; flex-direction:column; gap:10px;">
          ${msgs.length ? msgs.map(m => renderChatMessageBubble(m, "task", task.id)).join("") : `<div class="st-meta" style="text-align:center; padding:16px;">${isSearching ? t("По вашему запросу сообщений не найдено.", "Sörovingiz böyiça xabarlar topilmadi.") : t("Напишите комментарий или прикрепите отчет по заданию.", "Vazifa böyiça izoh yozing yoki hisobot biriktiring.")}</div>`}
        </div>
      `;
      if (!isSearching) body.scrollTop = body.scrollHeight;
      return;
    }

    composer.classList.add("hidden");
    const visibleTasks = (appState.tasks || []).filter(tk =>
      hasAdminPrivileges() ||
      tk.authorId === currentUser.id ||
      (Array.isArray(tk.assignees) && tk.assignees.includes(currentUser.id))
    );
    const activeCount = visibleTasks.filter(tk => tk.status === "active").length;
    const overdueCount = visibleTasks.filter(tk => isTaskOverdue(tk)).length;
    const doneCount = visibleTasks.filter(tk => tk.status === "completed").length;

    let filtered = visibleTasks;
    if (activeTasksSubtab === "overdue") {
      filtered = visibleTasks.filter(tk => isTaskOverdue(tk));
    } else {
      filtered = visibleTasks.filter(tk => tk.status === activeTasksSubtab);
    }

    body.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; flex-wrap:wrap;">
        <div class="subtabs-pills" style="padding-bottom:0;">
          <button type="button" class="subtab-btn ${activeTasksSubtab === 'active' ? 'active' : ''}" onclick="activeTasksSubtab='active'; renderChatDrawerBody()">${t("Активные", "Faol")} (${activeCount})</button>
          <button type="button" class="subtab-btn ${activeTasksSubtab === 'overdue' ? 'active' : ''}" style="${overdueCount > 0 && activeTasksSubtab !== 'overdue' ? 'color:#ef4444; border-color:rgba(239,68,68,0.35);' : ''}" onclick="activeTasksSubtab='overdue'; renderChatDrawerBody()">${t("Просроченные", "Muddati ötgan")} (${overdueCount})</button>
          <button type="button" class="subtab-btn ${activeTasksSubtab === 'completed' ? 'active' : ''}" onclick="activeTasksSubtab='completed'; renderChatDrawerBody()">${t("Выполненные", "Bajarilgan")} (${doneCount})</button>
        </div>
        ${hasAdminPrivileges() ? `
          <div style="display:flex; align-items:center; gap:6px;">
            <button type="button" class="btn-export sm" onclick="openTaskTemplatesModal()" title="${t("Шаблоны регулярных заданий", "Doimiy vazifalar şablonlari")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>
              <span>${t("Шаблоны", "Şablonlar")}</span>
            </button>
            <button type="button" class="btn-orange sm" onclick="openChatTaskModal()">+ ${t("Задание", "Vazifa")}</button>
          </div>
        ` : ""}
      </div>

      ${!filtered.length ? `<div class="empty-state" style="padding:28px 16px;">${activeTasksSubtab === 'overdue' ? t("Просроченных заданий нет.", "Muddati ötgan vazifalar yöq.") : t("Задач в этой вкладке пока нет.", "Uşbu bölimda vazifalar hozirça yöq.")}</div>` : filtered.map(tk => {
        const author = appState.users.find(u => u.id === tk.authorId);
        const assigneeNames = (tk.assignees || []).map(id => {
          const u = appState.users.find(x => x.id === id);
          return u ? u.name : id;
        }).join(", ");
        const isAssignedToMe = (tk.assignees || []).includes(currentUser.id);
        const isOverdue = isTaskOverdue(tk);
        const deadlineBadge = renderTaskDeadlineBadge(tk);
        const seenHtml = renderTaskSeenStatusHtml(tk);
        return `
          <div class="task-card ${isOverdue ? 'task-overdue' : ''}" style="border-left-color:${isOverdue ? '#ef4444' : (tk.color || '#ff6b3d')};">
            <div class="task-card-head">
              <div>
                <div class="task-title" style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  ${tk.status === 'active' && isAssignedToMe ? '<span class="chat-pulse-dot"></span>' : ''}
                  <span>${tk.title}</span>
                  ${deadlineBadge}
                </div>
                <div class="st-meta">${t("От", "Kimdan")}: ${author ? author.name : "—"} • ${t("Исполнители", "Ijroçilar")}: ${assigneeNames || "—"}</div>
                ${tk.deadline ? `<div class="st-meta" style="color:${isOverdue ? '#ef4444' : 'var(--accent)'}; font-weight:600;">${t("Дедлайн", "Muddat")}: ${tk.deadline.replace('T', ' ')}</div>` : ""}
              </div>
              ${hasAdminPrivileges() || tk.authorId === currentUser.id ? `
                <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
                  <button type="button" class="icon-circle-btn sm" onclick="openChatTaskModal('${tk.id}')" title="${t("Редактировать задание", "Vazifani tahrirlaş")}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"/><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"/><path d="M16 5l3 3"/></svg>
                  </button>
                  <button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteTaskById('${tk.id}', this)" title="${t("Удалить задание", "Vazifani öçiriş")}">
                    <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
                  </button>
                </div>
              ` : ""}
            </div>
            ${seenHtml}
            ${(tk.todos || []).length ? `
              <div class="task-todos-mini">
                ${tk.todos.map((td, idx) => `
                  <label class="todo-check-label" style="font-size:12px;">
                    <input type="checkbox" ${td.done ? "checked" : ""} onchange="toggleTaskTodoItem('${tk.id}', ${idx})" />
                    <span style="${td.done ? 'text-decoration:line-through; color:var(--text-muted);' : ''}">${td.text}</span>
                  </label>
                `).join("")}
              </div>
            ` : ""}
            <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-top:4px;">
              <button type="button" class="btn-export sm" onclick="openTaskDiscussion('${tk.id}')">
                ${t("Чат задачи", "Vazifa çati")} (${(tk.messages || []).length})
              </button>
              ${tk.status === "active" && tk.authorId === currentUser.id ? `
                <button type="button" class="btn-orange sm" onclick="markTaskCompleted('${tk.id}')">${t("Отметить выполненным", "Bajarildi")}</button>
              ` : (tk.status === "completed" && (tk.authorId === currentUser.id || hasAdminPrivileges()) ? `
                <button type="button" class="btn-export sm" onclick="reopenTaskToActive('${tk.id}')">${t("Вернуть в активные", "Faolga qaytariş")}</button>
              ` : "")}
            </div>
          </div>
        `;
      }).join("")}
    `;
    return;
  }

  // 2. Обычный или групповой чат
  const chat = (appState.chats || []).find(c => c.id === activeChatTabId);
  if (!chat) {
    activeChatTabId = "tasks";
    renderChatDrawer();
    return;
  }

  composer.classList.remove("hidden");
  markChatContainerRead("chat", chat);
  const allMsgs = chat.messages || [];
  const msgs = filterChatMessagesByQuery(allMsgs, chatMessageSearchQuery);
  const isSearching = Boolean((chatMessageSearchQuery || "").trim() || (chatReactionFilters && chatReactionFilters.length > 0));

  body.innerHTML = `
    ${allMsgs.length ? renderChatSearchBarHtml(msgs.length, allMsgs.length) : ""}
    ${renderPinnedBannerHtml("chat", chat)}
    <div id="chatMessagesListWrap" style="display:flex; flex-direction:column; gap:10px;">
      ${msgs.length
        ? msgs.map(m => renderChatMessageBubble(m, "chat", chat.id)).join("")
        : `<div class="empty-state" style="padding:30px 16px;">${isSearching ? t("По вашему запросу сообщений не найдено.", "Sörovingiz böyiça xabarlar topilmadi.") : t("История чата пуста. Напишите первое сообщение!", "Çat tarixi böş. Birinçi xabarni yozing!")}</div>`}
    </div>
  `;
  if (!isSearching) body.scrollTop = body.scrollHeight;
}

function formatChatTextWithMentions(text, mentionIds) {
  let safe = String(text || "");
  const ids = Array.isArray(mentionIds) ? [...new Set(mentionIds)] : [];
  const usedIds = new Set();

  ids.forEach(uid => {
    const u = (appState.users || []).find(x => x.id === uid);
    if (!u || !u.name) return;
    const token = "@" + u.name;
    if (safe.includes(token)) {
      usedIds.add(uid);
      const pill = renderUserBadgeHtml(u, {
        clickable: true,
        prefix: "@",
        onclick: `event.stopPropagation(); insertMentionIntoChatInput('${u.id}')`,
        title: t("Нажмите, чтобы отметить в ответе", "Javobda belgilaş uçun bosing")
      });
      safe = safe.split(token).join(pill);
    }
  });

  const extraPills = ids
    .filter(uid => !usedIds.has(uid))
    .map(uid => {
      const u = (appState.users || []).find(x => x.id === uid);
      if (!u) return "";
      return renderUserBadgeHtml(u, {
        clickable: true,
        prefix: "@",
        onclick: `event.stopPropagation(); insertMentionIntoChatInput('${u.id}')`
      });
    })
    .filter(Boolean)
    .join(" ");

  return `${extraPills ? `<div style="margin-bottom:4px; display:flex; flex-wrap:wrap; gap:4px;">${extraPills}</div>` : ""}${safe ? `<div>${safe}</div>` : ""}`;
}

function renderChatMessageBubble(m, scopeType, scopeId) {
  const isMine = m.senderId === currentUser.id;
  const sender = appState.users.find(u => u.id === m.senderId);
  const senderHtml = sender ? renderUserBadgeHtml(sender) : `<span>${t("Пользователь", "Foydalanuvçi")}</span>`;

  let contentHtml = "";

  if (m.replyTo) {
    const hasRefId = Boolean(m.replyTo.id);
    const safeRefId = hasRefId ? String(m.replyTo.id).replace(/'/g, "\'") : "";
    const clickAttr = hasRefId
      ? `onclick="event.stopPropagation(); scrollToChatMessage('${safeRefId}')" title="${t("Перейти к сообщению", "Xabarga ötiş")}"`
      : "";
    contentHtml += `
      <div class="chat-reply-quote ${hasRefId ? 'clickable' : ''}" ${clickAttr}>
        <div class="chat-reply-quote-author">${m.replyTo.senderName || ""}</div>
        <div class="chat-reply-quote-text">${m.replyTo.text || t("Вложение", "Fayl")}</div>
      </div>
    `;
  }

  contentHtml += formatChatTextWithMentions(m.text, m.mentions);

  const imgs = Array.isArray(m.images) ? [...m.images] : [];
  const files = Array.isArray(m.files) ? [...m.files] : [];
  if (m.attachment) {
    if (m.attachment.type === "image") imgs.push(m.attachment);
    else if (m.attachment.type === "file") files.push(m.attachment);
  }

  if (imgs.length) {
    const colClass = imgs.length === 1 ? "cols-1" : (imgs.length >= 3 ? "cols-3" : "");
    contentHtml += `
      <div class="chat-img-collage ${colClass}">
        ${imgs.map(im => `<img src="${im.dataUrl}" alt="${im.name || 'img'}" onclick="openLightbox('${im.dataUrl}')" />`).join("")}
      </div>
    `;
  }

  if (files.length) {
    contentHtml += `
      <div class="chat-files-stack">
        ${files.map(fl => `<a href="${fl.dataUrl}" download="${fl.name}" class="chat-msg-file">📄 ${fl.name}</a>`).join("")}
      </div>
    `;
  }

  if (m.poll) {
    const totalVotes = (m.poll.options || []).reduce((acc, o) => acc + (o.votes || []).length, 0);
    contentHtml += `
      <div class="chat-poll-box">
        <div style="font-weight:700; font-size:13px;">📊 ${m.poll.question}</div>
        <div style="font-size:11px; opacity:0.75;">${m.poll.multiple ? t("Можно выбрать несколько", "Bir neçta tanlaş mumkin") : t("Один вариант ответа", "Bitta javob")}</div>
        ${(m.poll.options || []).map((opt, idx) => {
          const votes = opt.votes || [];
          const votedByMe = votes.includes(currentUser.id);
          const pct = totalVotes ? Math.round((votes.length / totalVotes) * 100) : 0;
          return `
            <button type="button" class="chat-poll-opt ${votedByMe ? 'voted' : ''}" onclick="voteInChatPoll('${scopeType}', '${scopeId}', '${m.id}', ${idx})">
              <span>${opt.text}</span>
              <span>${votes.length} (${pct}%)</span>
            </button>
          `;
        }).join("")}
      </div>
    `;
  }

  const editBtn = `
    <button type="button" class="chat-msg-act-btn" onclick="startEditChatMessage('${scopeType}', '${scopeId}', '${m.id}')" title="${t("Редактировать", "Tahrirlaş")}">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 7h-1a2 2 0 0 0 -2 2v9a2 2 0 0 0 2 2h9a2 2 0 0 0 2 -2v-1"/><path d="M20.385 6.585a2.1 2.1 0 0 0 -2.97 -2.97l-8.415 8.385v3h3l8.385 -8.415z"/><path d="M16 5l3 3"/></svg>
    </button>
  `;
  const delBtn = `
    <button type="button" class="chat-msg-act-btn danger" data-del-trigger="1" onclick="deleteChatMessage('${scopeType}', '${scopeId}', '${m.id}', this)" title="${t("Удалить", "Öçiriş")}">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
    </button>
  `;
  const replyBtn = `
    <button type="button" class="chat-msg-act-btn" onclick="startReplyChatMessage('${scopeType}', '${scopeId}', '${m.id}')" title="${t("Ответить", "Javob beriş")}">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14l-4 -4l4 -4"/><path d="M5 10h11a4 4 0 1 1 0 8h-1"/></svg>
    </button>
  `;

  const myReactKey = getUserMessageReactionKey(m, currentUser ? currentUser.id : "");
  const reactBtn = `
    <div class="chat-react-wrap">
      <button type="button" class="chat-msg-act-btn ${myReactKey ? 'has-reacted' : ''}" onclick="toggleChatReactionPicker(event, this)" title="${t("Реакция", "Reaksiya")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/></svg>
      </button>
      <div class="chat-reaction-picker ${isMine ? 'align-right' : 'align-left'} hidden" onclick="event.stopPropagation()">
        ${CHAT_REACTIONS.map(r => `
          <button type="button" class="chat-reaction-pick-btn ${myReactKey === r.key ? 'active' : ''}" onclick="toggleMessageReaction('${scopeType}', '${scopeId}', '${m.id}', '${r.key}')" title="${currentLang === 'oz' ? r.oz : r.ru}">
            <img src="${r.src}" alt="${r.key}" />
          </button>
        `).join("")}
      </div>
    </div>
  `;

  const parentContainer = getChatMessagesContainer(scopeType, scopeId);
  const isPinned = Boolean(parentContainer && parentContainer.pinnedMsgId === m.id);
  const pinBtn = `
    <button type="button" class="chat-msg-act-btn ${isPinned ? 'has-reacted' : ''}" onclick="togglePinChatMessage('${scopeType}', '${scopeId}', '${m.id}')" title="${isPinned ? t("Открепить сообщение", "Xabarni ajratiş") : t("Закрепить сообщение", "Xabarni mahkamlaş")}">
      <svg xmlns="http://www.w3.org/2000/svg" width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>
    </button>
  `;
  const readChecksHtml = isMine ? renderMsgReadChecksHtml(parentContainer, m) : "";

  const hoverActions = isMine
    ? `<div class="chat-msg-hover-actions">${pinBtn}${reactBtn}${replyBtn}${editBtn}${delBtn}</div>`
    : `<div class="chat-msg-hover-actions">${replyBtn}${reactBtn}${pinBtn}</div>`;

  const reactionsFooterHtml = renderMessageReactionsFooterHtml(m, scopeType, scopeId);

  const bubbleHtml = `
    <div class="chat-msg-bubble ${isMine ? 'mine' : ''}">
      <div class="chat-msg-meta" style="align-items:center;">
        <span>${senderHtml}</span>
        <span>${m.time || ""}${m.edited ? `<span class="chat-edited-tag">(${t("изм.", "tahrir.")})</span>` : ""}${readChecksHtml}</span>
      </div>
      ${contentHtml}
      ${reactionsFooterHtml}
    </div>
  `;

  return `
    <div class="chat-msg-row ${isMine ? 'mine' : 'theirs'}" data-msg-id="${m.id}">
      ${isMine ? hoverActions + bubbleHtml : bubbleHtml + hoverActions}
    </div>
  `;
}

function scrollToChatMessage(msgId) {
  if (!msgId) return;
  const body = document.getElementById("chatDrawerBody");
  if (!body) return;
  const escapedId = (window.CSS && typeof CSS.escape === "function") ? CSS.escape(msgId) : String(msgId).replace(/"/g, '\"');
  const target = body.querySelector(`.chat-msg-row[data-msg-id="${escapedId}"]`);
  if (!target) {
    showToast(t("Исходное сообщение не найдено или было удалено", "Asl xabar topilmadi yoki öçirilgan"));
    return;
  }
  target.scrollIntoView({ behavior: "smooth", block: "center" });
  target.classList.remove("chat-msg-highlight");
  void target.offsetWidth;
  target.classList.add("chat-msg-highlight");
  clearTimeout(target._hlTimer);
  target._hlTimer = setTimeout(() => {
    target.classList.remove("chat-msg-highlight");
  }, 1700);
}

function getChatMessagesContainer(scopeType, scopeId) {
  return scopeType === "task"
    ? (appState.tasks || []).find(tk => tk.id === scopeId)
    : (appState.chats || []).find(c => c.id === scopeId);
}

function startReplyChatMessage(scopeType, scopeId, msgId) {
  const container = getChatMessagesContainer(scopeType, scopeId);
  if (!container) return;
  const msg = (container.messages || []).find(m => m.id === msgId);
  if (!msg) return;
  const sender = appState.users.find(u => u.id === msg.senderId);
  chatEditTarget = null;
  chatReplyTarget = {
    id: msg.id,
    senderId: msg.senderId,
    senderName: sender ? sender.name : t("Пользователь", "Foydalanuvçi"),
    text: msg.text || (msg.poll ? msg.poll.question : t("Вложение", "Fayl"))
  };
  renderChatContextBar();
  const inp = document.getElementById("chatMessageInput");
  if (inp) inp.focus();
}

function startEditChatMessage(scopeType, scopeId, msgId) {
  const container = getChatMessagesContainer(scopeType, scopeId);
  if (!container) return;
  const msg = (container.messages || []).find(m => m.id === msgId);
  if (!msg || msg.senderId !== currentUser.id) return;
  chatReplyTarget = null;
  chatEditTarget = { scopeType, scopeId, msgId };
  renderChatContextBar();
  const inp = document.getElementById("chatMessageInput");
  if (inp) {
    inp.value = msg.text || "";
    inp.focus();
  }
}

function cancelChatContextMode() {
  chatReplyTarget = null;
  chatEditTarget = null;
  renderChatContextBar();
}

function renderChatContextBar() {
  const bar = document.getElementById("chatContextBar");
  if (!bar) return;
  if (!chatReplyTarget && !chatEditTarget) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }
  bar.classList.remove("hidden");
  if (chatEditTarget) {
    bar.innerHTML = `
      <div class="chat-context-bar-text">
        <div class="chat-context-bar-title">${t("Редактирование сообщения", "Xabarni tahrirlaş")}</div>
        <div class="chat-context-bar-sub">${t("Измените текст и нажмите Enter", "Matnni özgartiring va Enter bosing")}</div>
      </div>
      <button type="button" class="icon-circle-btn sm" onclick="cancelChatContextMode()">×</button>
    `;
  } else if (chatReplyTarget) {
    bar.innerHTML = `
      <div class="chat-context-bar-text">
        <div class="chat-context-bar-title">${t("Ответ для", "Javob")}: ${chatReplyTarget.senderName}</div>
        <div class="chat-context-bar-sub">${chatReplyTarget.text}</div>
      </div>
      <button type="button" class="icon-circle-btn sm" onclick="cancelChatContextMode()">×</button>
    `;
  }
}

function deleteChatMessage(scopeType, scopeId, msgId, btnEl) {
  const container = getChatMessagesContainer(scopeType, scopeId);
  if (!container) return;
  const msg = (container.messages || []).find(m => m.id === msgId);
  if (!msg || msg.senderId !== currentUser.id) return;
  askConfirmDelete(btnEl, () => {
    container.messages = (container.messages || []).filter(m => m.id !== msgId);
    saveState(true);
    syncChatHubToCloud({ deletedMsgId: msgId });
    renderChatDrawerBody();
    showToast(t("Сообщение удалено", "Xabar öçirildi"));
  });
}

// --- @-Упоминания в групповых чатах и чатах заданий ---
function isMentionAllowedInActiveChat() {
  if (activeChatTabId === "tasks" && activeTaskDiscussionId) return true;
  const chat = (appState.chats || []).find(c => c.id === activeChatTabId);
  return Boolean(chat && chat.type === "group");
}

function handleChatMessageInput(e) {
  if (!isMentionAllowedInActiveChat()) {
    closeChatMentionPopover();
    return;
  }
  const val = e.target.value || "";
  if (/(^|\s)@$/.test(val)) {
    openChatMentionPopover();
  }
}

function handleChatMessageKeydown(e) {
  if (e.key === "Escape" && chatMentionPopoverOpen) {
    closeChatMentionPopover();
    return;
  }
  if (e.key === "Enter") {
    e.preventDefault();
    if (chatMentionPopoverOpen) {
      applySelectedChatMentions();
    } else {
      sendChatMessage();
    }
  }
}

function openChatMentionPopover() {
  chatMentionPopoverOpen = true;
  chatMentionSearch = "";
  renderChatMentionPopover();
}

function closeChatMentionPopover() {
  chatMentionPopoverOpen = false;
  const pop = document.getElementById("chatMentionPopover");
  if (pop) {
    pop.classList.add("hidden");
    pop.innerHTML = "";
  }
}

function renderChatMentionPopover() {
  const pop = document.getElementById("chatMentionPopover");
  if (!pop || !chatMentionPopoverOpen) return;
  pop.classList.remove("hidden");

  const q = (chatMentionSearch || "").trim().toLowerCase();
  const users = (appState.users || []).filter(u =>
    !q || (u.name || "").toLowerCase().includes(q) || localizeRoleTitle(u.role, u.roleTitle).toLowerCase().includes(q)
  );

  pop.innerHTML = `
    <input type="text" id="chatMentionSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск пользователя для отметки...", "Belgilaş uçun foydalanuvçini qidiriş...")}" value="${chatMentionSearch.replace(/"/g, '&quot;')}" oninput="chatMentionSearch=this.value; renderChatMentionPopover()" />
    <div class="chat-mention-list">
      ${users.length ? users.map(u => {
        const checked = chatPendingMentions.includes(u.id);
        return `
          <label class="social-check-option">
            <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleChatPendingMention('${u.id}')" />
            <span>${renderUserBadgeHtml(u)}</span>
          </label>
        `;
      }).join("") : `<div class="st-meta" style="padding:6px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`}
    </div>
    <div class="chat-mention-foot">
      <span class="st-meta">${t("Выбрано", "Tanlandi")}: ${chatPendingMentions.length}</span>
      <div style="display:flex; gap:6px;">
        <button type="button" class="btn-ghost-sm" onclick="closeChatMentionPopover()">${t("Отмена", "Bekor")}</button>
        <button type="button" class="btn-orange sm" onclick="applySelectedChatMentions()">${t("Отметить", "Belgilaş")}</button>
      </div>
    </div>
  `;
  const sInp = document.getElementById("chatMentionSearchInput");
  if (sInp) {
    sInp.focus();
    sInp.setSelectionRange(sInp.value.length, sInp.value.length);
  }
}

function toggleChatPendingMention(uid) {
  if (chatPendingMentions.includes(uid)) {
    chatPendingMentions = chatPendingMentions.filter(x => x !== uid);
  } else {
    chatPendingMentions.push(uid);
  }
  renderChatMentionPopover();
}

function applySelectedChatMentions() {
  const inp = document.getElementById("chatMessageInput");
  if (inp) {
    let text = inp.value || "";
    text = text.replace(/(^|\s)@$/, "$1");
    const tokens = chatPendingMentions.map(uid => {
      const u = (appState.users || []).find(x => x.id === uid);
      return u ? `@${u.name}` : "";
    }).filter(Boolean);
    const toAdd = tokens.filter(tok => !text.includes(tok));
    if (toAdd.length) {
      text = (text.trim() ? text.trim() + " " : "") + toAdd.join(" ") + " ";
    }
    inp.value = text;
    inp.focus();
  }
  closeChatMentionPopover();
}

function insertMentionIntoChatInput(userId) {
  const u = (appState.users || []).find(x => x.id === userId);
  if (!u) return;
  if (!chatPendingMentions.includes(userId)) {
    chatPendingMentions.push(userId);
  }
  const inp = document.getElementById("chatMessageInput");
  if (inp) {
    const tok = `@${u.name}`;
    if (!inp.value.includes(tok)) {
      inp.value = (inp.value.trim() ? inp.value.trim() + " " : "") + tok + " ";
    }
    inp.focus();
  }
}

// --- Создание чата / группы ---
function openChatCreateModal() {
  chatCreateMode = "direct";
  chatCreateSelectedIds = [];
  document.getElementById("chatNewGroupName").value = "";
  document.getElementById("chatMemberSearch").value = "";
  setChatCreateMode("direct");
  document.getElementById("chatCreateModal").classList.remove("hidden");
}

function setChatCreateMode(mode) {
  chatCreateMode = mode;
  chatCreateSelectedIds = [];
  document.getElementById("chatCreateDirectBtn").classList.toggle("active", mode === "direct");
  document.getElementById("chatCreateGroupBtn").classList.toggle("active", mode === "group");
  document.getElementById("chatGroupNameWrap").classList.toggle("hidden", mode !== "group");
  renderChatCreateMembersList();
}

function renderChatCreateMembersList() {
  const listEl = document.getElementById("chatCreateMembersList");
  if (!listEl) return;
  const q = (document.getElementById("chatMemberSearch").value || "").trim().toLowerCase();
  let others = (appState.users || []).filter(u => u.id !== currentUser.id);

  // В личном чате скрываем пользователей, с которыми уже есть активный диалог
  if (chatCreateMode === "direct") {
    const existingDirectPartnerIds = new Set();
    (appState.chats || []).forEach(c => {
      if (c.type === "direct" && Array.isArray(c.members) && c.members.includes(currentUser.id)) {
        c.members.forEach(id => { if (id !== currentUser.id) existingDirectPartnerIds.add(id); });
      }
    });
    others = others.filter(u => !existingDirectPartnerIds.has(u.id));
  }

  const matched = q ? others.filter(u => (u.name || "").toLowerCase().includes(q)) : others;

  listEl.innerHTML = matched.map(u => {
    const checked = chatCreateSelectedIds.includes(u.id);
    return `
      <label class="social-check-option">
        <input type="${chatCreateMode === 'direct' ? 'radio' : 'checkbox'}" name="chatMemberPick" ${checked ? "checked" : ""} onchange="toggleChatCreateMember('${u.id}')" />
        <span>${renderUserBadgeHtml(u)} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
      </label>
    `;
  }).join("") || `<div class="st-meta" style="padding:8px;">${t("Нет доступных собеседников", "Mavjud suhbatdoşlar yöq")}</div>`;
}

function toggleChatCreateMember(uid) {
  if (chatCreateMode === "direct") {
    chatCreateSelectedIds = [uid];
  } else {
    if (chatCreateSelectedIds.includes(uid)) {
      chatCreateSelectedIds = chatCreateSelectedIds.filter(x => x !== uid);
    } else {
      chatCreateSelectedIds.push(uid);
    }
  }
}

function confirmCreateChat() {
  if (!chatCreateSelectedIds.length) {
    showToast(t("Выберите хотя бы одного собеседника", "Kamida bitta suhbatdoş tanlang"));
    return;
  }

  if (chatCreateMode === "direct") {
    const targetId = chatCreateSelectedIds[0];
    const existing = (appState.chats || []).find(c =>
      c.type === "direct" && c.members.includes(currentUser.id) && c.members.includes(targetId)
    );
    if (existing) {
      activeChatTabId = existing.id;
      closeModal("chatCreateModal");
      renderChatDrawer();
      return;
    }
    const newChat = {
      id: `chat_${Date.now()}`,
      type: "direct",
      title: "",
      members: [currentUser.id, targetId],
      lastActivity: Date.now(),
      messages: []
    };
    appState.chats.push(newChat);
    addSystemNotification([targetId], `${currentUser.name} ${t("начал(а) с вами чат", "siz bilan çat boşladi")}`, "chat", newChat.id);
    activeChatTabId = newChat.id;
  } else {
    const title = document.getElementById("chatNewGroupName").value.trim() || t("Новая группа", "Yangi guruh");
    const members = [...new Set([currentUser.id, ...chatCreateSelectedIds])].sort();
    const existingGroup = (appState.chats || []).find(c => {
      if (c.type !== "group") return false;
      const cMembers = [...(c.members || [])].sort();
      return cMembers.length === members.length && cMembers.every((v, i) => v === members[i]) &&
        (c.title || "").trim().toLowerCase() === title.toLowerCase();
    });
    if (existingGroup) {
      activeChatTabId = existingGroup.id;
      closeModal("chatCreateModal");
      renderChatDrawer();
      showToast(t("Такая группа уже существует — открыт существующий чат", "Bunday guruh allaqaçon mavjud"));
      return;
    }
    const newGroup = {
      id: `grp_${Date.now()}`,
      type: "group",
      title,
      members,
      lastActivity: Date.now(),
      messages: []
    };
    appState.chats.push(newGroup);
    addSystemNotification(chatCreateSelectedIds, `${currentUser.name} ${t("добавил(а) вас в группу", "sizni guruhga qöşdi")}: «${title}»`, "chat", newGroup.id);
    activeChatTabId = newGroup.id;
  }

  saveState(true);
  syncChatHubToCloud();
  closeModal("chatCreateModal");
  renderChatDrawer();
}

function deleteChatById(chatId, btnEl) {
  askConfirmDelete(btnEl, () => {
    appState.chats = (appState.chats || []).filter(c => c.id !== chatId);
    if (activeChatTabId === chatId) activeChatTabId = "tasks";
    saveState(true);
    syncChatHubToCloud({ deletedChatId: chatId });
    renderChatDrawer();
    showToast(t("Чат удален", "Çat öçirildi"));
  });
}

// --- Задания (только админ / частичный админ) ---
function openChatTaskModal(taskId = null) {
  const existing = taskId ? (appState.tasks || []).find(tk => tk.id === taskId) : null;
  if (!existing && !hasAdminPrivileges()) return;
  if (existing && !hasAdminPrivileges() && existing.authorId !== currentUser.id) return;

  editingTaskId = existing ? existing.id : null;
  taskDraftColor = existing && existing.color ? existing.color : "#ef4444";
  taskDraftAssignees = existing && Array.isArray(existing.assignees) ? [...existing.assignees] : [];
  taskDraftTodos = existing && Array.isArray(existing.todos) ? JSON.parse(JSON.stringify(existing.todos)) : [];
  taskAssigneeSearch = "";

  const modalEl = document.getElementById("chatTaskModal");
  const titleEl = modalEl ? modalEl.querySelector(".modal-title") : null;
  const submitBtn = modalEl ? modalEl.querySelector(".modal-foot .btn-orange") : null;
  if (titleEl) {
    titleEl.textContent = existing
      ? t("Редактирование задания", "Vazifani tahrirlaş")
      : t("Новое задание", "Yangi vazifa");
  }
  if (submitBtn) {
    submitBtn.textContent = existing
      ? t("Сохранить изменения", "Özgarişlarni saqlaş")
      : t("Назначить задание", "Vazifa biriktiriş");
  }

  document.getElementById("taskTitleInput").value = existing ? (existing.title || "") : "";
  document.getElementById("taskDeadlineInput").value = existing ? (existing.deadline || "") : "";
  document.getElementById("taskTodoDraftInput").value = "";

  const colorOpts = [
    { value: "#ef4444", label: t("Красный (Срочно)", "Qizil (Şoşilinç)") },
    { value: "#ff6b3d", label: t("Оранжевый (Важно)", "Zarğaldoq (Muhim)") },
    { value: "#2563eb", label: t("Синий (Обычная)", "Kök (Oddiy)") },
    { value: "#10b981", label: t("Зеленый (Низкая)", "Yaşil (Past)") }
  ];
  const onColor = (v) => {
    taskDraftColor = v;
    renderCustomSelect("taskColorSelectWrap", colorOpts, v, onColor);
  };
  renderCustomSelect("taskColorSelectWrap", colorOpts, taskDraftColor, onColor);

  renderTaskAssigneesMultiSelect();
  renderDraftTaskTodos();
  ensureTaskModalSaveTemplateBtn();
  document.getElementById("chatTaskModal").classList.remove("hidden");
}

function renderTaskAssigneesMultiSelect(keepOpen = false) {
  const wrap = document.getElementById("taskAssigneesWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const label = !taskDraftAssignees.length
    ? t("Выберите исполнителей...", "Ijroçilarni tanlang...")
    : `${t("Выбрано", "Tanlandi")}: ${taskDraftAssignees.length}`;

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('taskAssigneesWrap')">
      <span>${label}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="taskAssSearch" class="tg-tag-search-input" placeholder="${t("Поиск...", "Qidiriş...")}" value="${taskAssigneeSearch}" oninput="taskAssigneeSearch=this.value; renderTaskAssigneesMultiSelect(true)" />
      <div class="tg-tag-search-list">
        ${(appState.users || []).filter(u => u.id !== currentUser.id && (u.name || "").toLowerCase().includes(taskAssigneeSearch.trim().toLowerCase())).map(u => `
          <label class="social-check-option">
            <input type="checkbox" ${taskDraftAssignees.includes(u.id) ? "checked" : ""} onchange="toggleTaskDraftAssignee('${u.id}')" />
            <span>${u.name}</span>
          </label>
        `).join("")}
      </div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
}

function toggleTaskDraftAssignee(uid) {
  if (taskDraftAssignees.includes(uid)) {
    taskDraftAssignees = taskDraftAssignees.filter(x => x !== uid);
  } else {
    taskDraftAssignees.push(uid);
  }
  renderTaskAssigneesMultiSelect(true);
}

function addDraftTaskTodo() {
  const inp = document.getElementById("taskTodoDraftInput");
  if (!inp) return;
  const val = inp.value.trim();
  if (!val) return;
  taskDraftTodos.push({ text: val, done: false });
  inp.value = "";
  renderDraftTaskTodos();
}

function renderDraftTaskTodos() {
  const el = document.getElementById("taskDraftTodosList");
  if (!el) return;
  el.innerHTML = taskDraftTodos.map((td, idx) => `
    <div class="todo-item-row">
      <span style="font-size:12px;">${td.text}</span>
      <button type="button" class="btn-del-icon" onclick="taskDraftTodos.splice(${idx},1); renderDraftTaskTodos();">×</button>
    </div>
  `).join("");
}

function saveNewTask() {
  const title = document.getElementById("taskTitleInput").value.trim();
  if (!title || !taskDraftAssignees.length) {
    showToast(t("Укажите название задачи и исполнителей", "Vazifa nomi va ijroçilarni tanlang"));
    return;
  }

  const deadlineVal = document.getElementById("taskDeadlineInput").value || "";

  if (editingTaskId) {
    const existing = (appState.tasks || []).find(tk => tk.id === editingTaskId);
    if (existing) {
      existing.title = title;
      existing.assignees = [...taskDraftAssignees];
      existing.deadline = deadlineVal;
      existing.color = taskDraftColor;
      existing.todos = JSON.parse(JSON.stringify(taskDraftTodos));
      addSystemNotification(taskDraftAssignees, `${currentUser.name} ${t("обновил(а) задание", "vazifani yangiladi")}: «${title}»`, "task", existing.id);
    }
    editingTaskId = null;
    saveState(true);
    syncChatHubToCloud();
    closeModal("chatTaskModal");
    renderChatDrawer();
    if (activeTab === "calendar") renderCalendarAndBlog();
    showToast(t("Задание обновлено", "Vazifa yangilandi"));
    return;
  }

  const newTask = {
    id: `task_${Date.now()}`,
    title,
    authorId: currentUser.id,
    assignees: [...taskDraftAssignees],
    deadline: deadlineVal,
    color: taskDraftColor,
    todos: JSON.parse(JSON.stringify(taskDraftTodos)),
    status: "active",
    messages: []
  };

  appState.tasks.unshift(newTask);
  addSystemNotification(taskDraftAssignees, `${currentUser.name} ${t("назначил(а) новое задание", "yangi vazifa biriktirdi")}: «${title}»`, "task", newTask.id);
  saveState(true);
  syncChatHubToCloud();
  closeModal("chatTaskModal");
  activeChatTabId = "tasks";
  activeTasksSubtab = "active";
  renderChatDrawer();
  if (activeTab === "calendar") renderCalendarAndBlog();
  showToast(t("Задание назначено", "Vazifa biriktirildi"));
}

function toggleTaskTodoItem(taskId, todoIdx) {
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task || !task.todos || !task.todos[todoIdx]) return;
  task.todos[todoIdx].done = !task.todos[todoIdx].done;
  markTaskSeenByCurrentUser(task, false);
  saveState(true);
  syncChatHubToCloud();
  renderChatDrawerBody();
}

function markTaskCompleted(taskId) {
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task || task.authorId !== currentUser.id) return;
  task.status = "completed";
  logAuditAction("task", `«${task.title}»`, t("Задание отмечено выполненным", "Vazifa bajarildi deb belgilandi"));
  addSystemNotification(task.assignees, `${currentUser.name} ${t("отметил(а) задание выполненным", "vazifani bajarildi deb belgiladi")}: «${task.title}»`, "task", task.id);
  saveState(true);
  syncChatHubToCloud();
  activeTaskDiscussionId = null;
  activeTasksSubtab = "completed";
  renderChatDrawer();
  if (activeTab === "calendar") renderCalendarAndBlog();
  showToast(t("Задача перенесена в выполненные", "Vazifa bajarilganlarga ötkazildi"));
}

let _pendingReopenTaskId = null;

function ensureTaskReopenModal() {
  let modal = document.getElementById("taskReopenReasonModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "taskReopenReasonModal";
  modal.className = "modal-backdrop hidden";
  modal.style.zIndex = "1350";
  modal.innerHTML = `
    <div class="modal-box" style="max-width:440px;">
      <div class="modal-head">
        <h3 class="modal-title" id="taskReopenModalTitle"></h3>
        <button type="button" class="icon-circle-btn sm" onclick="closeModal('taskReopenReasonModal')">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">
        <div class="st-meta mb-10" id="taskReopenModalSub" style="font-weight:600; color:var(--text);"></div>
        <div class="form-group" style="margin-bottom:0;">
          <label class="form-label" id="taskReopenReasonLabel"></label>
          <textarea id="taskReopenReasonInput" class="form-textarea" rows="3" style="min-height:84px;"></textarea>
        </div>
        <div class="form-group mt-12" style="margin-bottom:0;">
          <label class="form-label" id="taskReopenDeadlineLabel"></label>
          <input type="datetime-local" id="taskReopenDeadlineInput" class="form-input" />
        </div>
        <div id="taskReopenResetTodosWrap" class="hidden mt-12">
          <label class="perm-checkbox-card" style="padding:9px 12px;">
            <input type="checkbox" id="taskReopenResetTodosCheck" />
            <div>
              <div class="perm-title" id="taskReopenResetTodosLabel" style="font-size:12.5px;"></div>
            </div>
          </label>
        </div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn-ghost" id="taskReopenCancelBtn" onclick="closeModal('taskReopenReasonModal')"></button>
        <button type="button" class="btn-orange" id="taskReopenConfirmBtn" onclick="confirmReopenTaskToActive()"></button>
      </div>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal("taskReopenReasonModal");
  });
  document.body.appendChild(modal);

  const inp = document.getElementById("taskReopenReasonInput");
  if (inp) {
    inp.addEventListener("keydown", (e) => {
      if (e.key === "Enter" && !e.shiftKey) {
        e.preventDefault();
        confirmReopenTaskToActive();
      } else if (e.key === "Escape") {
        closeModal("taskReopenReasonModal");
      }
    });
  }
  return modal;
}

function reopenTaskToActive(taskId) {
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task || (task.authorId !== currentUser.id && !hasAdminPrivileges())) return;

  _pendingReopenTaskId = taskId;
  const modal = ensureTaskReopenModal();

  document.getElementById("taskReopenModalTitle").textContent = t("Возврат задания в активные", "Vazifani faolga qaytariş");
  document.getElementById("taskReopenModalSub").textContent = `«${task.title}»`;
  document.getElementById("taskReopenReasonLabel").textContent = t("Причина возврата", "Qaytariş sababi");
  const inp = document.getElementById("taskReopenReasonInput");
  inp.placeholder = t("Укажите, что нужно доработать (отправится в чат задачи и уведомление)...", "Nimalarni töğrilaş kerakligini yozing (vazifa çati va bildirişnomaga yuboriladi)...");
  inp.value = "";

  const dlLabel = document.getElementById("taskReopenDeadlineLabel");
  const dlInput = document.getElementById("taskReopenDeadlineInput");
  if (dlLabel && dlInput) {
    dlLabel.textContent = t("Новый дедлайн (необязательно)", "Yangi muddat (ixtiyoriy)");
    dlInput.value = task.deadline || "";
  }

  const hasDoneTodos = Array.isArray(task.todos) && task.todos.some(td => td && td.done);
  const resetWrap = document.getElementById("taskReopenResetTodosWrap");
  const resetCheck = document.getElementById("taskReopenResetTodosCheck");
  const resetLabel = document.getElementById("taskReopenResetTodosLabel");
  if (resetWrap && resetCheck && resetLabel) {
    resetWrap.classList.toggle("hidden", !hasDoneTodos);
    resetCheck.checked = false;
    resetLabel.textContent = t("Сбросить отметки выполненных пунктов To-Do", "Bajarilgan To-Do bandlari belgilarini tozalaş");
  }

  document.getElementById("taskReopenCancelBtn").textContent = t("Отмена", "Bekor qiliş");
  document.getElementById("taskReopenConfirmBtn").textContent = t("Вернуть в активные", "Faolga qaytariş");

  modal.classList.remove("hidden");
  setTimeout(() => inp.focus(), 40);
}

function confirmReopenTaskToActive() {
  const taskId = _pendingReopenTaskId;
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task || (task.authorId !== currentUser.id && !hasAdminPrivileges())) {
    closeModal("taskReopenReasonModal");
    return;
  }

  const inp = document.getElementById("taskReopenReasonInput");
  const reason = inp ? inp.value.trim() : "";
  const dlInput = document.getElementById("taskReopenDeadlineInput");
  const newDeadline = dlInput ? dlInput.value.trim() : "";
  const deadlineChanged = newDeadline && newDeadline !== (task.deadline || "");
  if (dlInput) {
    task.deadline = newDeadline;
  }

  const resetCheck = document.getElementById("taskReopenResetTodosCheck");
  if (resetCheck && resetCheck.checked && Array.isArray(task.todos)) {
    task.todos.forEach(td => { if (td) td.done = false; });
  }

  task.status = "active";
  if (!Array.isArray(task.messages)) task.messages = [];

  const dlFormatted = deadlineChanged ? newDeadline.replace("T", " ") : "";
  const dlSuffix = dlFormatted ? ` | ${t("Новый дедлайн", "Yangi muddat")}: ${dlFormatted}` : "";

  const nowTs = Date.now();
  const chatMsgText = (reason
    ? `${t("Задание возвращено в активные. Причина", "Vazifa faolga qaytarildi. Sababi")}: ${reason}`
    : t("Задание возвращено в активные.", "Vazifa faolga qaytarildi.")) + dlSuffix;

  task.messages.push({
    id: `msg_${nowTs}_${Math.random().toString(36).slice(2, 5)}`,
    ts: nowTs,
    senderId: currentUser.id,
    text: chatMsgText,
    images: [],
    files: [],
    poll: null,
    replyTo: null,
    mentions: [],
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  });

  const notifText = (reason
    ? `${currentUser.name} ${t("вернул(а) задание в активные", "vazifani qayta faol holatga qaytardi")}: «${task.title}» — ${t("Причина", "Sababi")}: ${reason}`
    : `${currentUser.name} ${t("вернул(а) задание в активные", "vazifani qayta faol holatga qaytardi")}: «${task.title}»`) + dlSuffix;

  logAuditAction("task", `«${task.title}»`, reason ? `${t("Возврат в активные", "Faolga qaytarildi")}: ${reason}` : t("Возврат задания в активные", "Vazifa faolga qaytarildi"));
  addSystemNotification(task.assignees, notifText, "task", task.id);

  _pendingReopenTaskId = null;
  closeModal("taskReopenReasonModal");
  saveState(true);
  syncChatHubToCloud();
  activeTaskDiscussionId = null;
  activeTasksSubtab = "active";
  renderChatDrawer();
  if (activeTab === "calendar") renderCalendarAndBlog();
  showToast(t("Задание возвращено в активные", "Vazifa faol vazifalarga qaytarildi"));
}

function deleteTaskById(taskId, btnEl) {
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (!task) return;
  if (!hasAdminPrivileges() && task.authorId !== currentUser.id) {
    showToast(t("Недостаточно прав для удаления", "Öçiriş uçun ruxsat yetarli emas"));
    return;
  }
  askConfirmDelete(btnEl, () => {
    appState.tasks = (appState.tasks || []).filter(tk => tk.id !== taskId);
    if (activeTaskDiscussionId === taskId) activeTaskDiscussionId = null;
    saveState(true);
    syncChatHubToCloud({ deletedTaskId: taskId });
    renderChatDrawer();
    if (activeTab === "calendar") renderCalendarAndBlog();
    showToast(t("Задание удалено", "Vazifa öçirildi"));
  });
}

// --- Прикрепления (скрепка), Эмодзи, Опросы и Отправка ---
function toggleChatAttachMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("chatAttachMenu");
  if (menu) menu.classList.toggle("hidden");
}

function triggerChatFilePicker(kind) {
  const menu = document.getElementById("chatAttachMenu");
  if (menu) menu.classList.add("hidden");
  const inp = document.getElementById(kind === "image" ? "chatImageInput" : "chatDocInput");
  if (inp) {
    inp.value = "";
    inp.click();
  }
}

function compressChatImageDataUrl(dataUrl, callback) {
  const img = new Image();
  img.onload = () => {
    const maxSide = 1024;
    const scale = Math.min(1, maxSide / Math.max(img.width, img.height));
    const canvas = document.createElement("canvas");
    canvas.width = Math.max(1, Math.round(img.width * scale));
    canvas.height = Math.max(1, Math.round(img.height * scale));
    const ctx = canvas.getContext("2d");
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    callback(canvas.toDataURL("image/jpeg", 0.72));
  };
  img.onerror = () => callback(dataUrl);
  img.src = dataUrl;
}

function handleChatFileSelected(e, kind) {
  const picked = Array.from(e.target.files || []);
  e.target.value = "";
  if (!picked.length) return;

  const bucket = kind === "image" ? chatPendingAttachments.images : chatPendingAttachments.files;
  const remaining = 10 - bucket.length;
  if (remaining <= 0) {
    showToast(t("Можно прикрепить не более 10 файлов этого типа", "Bu turdan köpi bilan 10 ta fayl biriktiriş mumkin"));
    return;
  }

  const toRead = picked.slice(0, remaining);
  if (picked.length > remaining) {
    showToast(t("Добавлены первые 10 вложений (лимит)", "Faqat birinçi 10 ta fayl qöşildi (limit)"));
  }

  const MAX_DOC_BYTES = 2 * 1024 * 1024; // 2 МБ на документ для стабильной синхронизации через Apps Script
  toRead.forEach(file => {
    if (kind === "file" && file.size > MAX_DOC_BYTES) {
      showToast(t(`Файл «${file.name}» больше 2 МБ — сожмите его перед отправкой`, `«${file.name}» fayli 2 MB dan katta — yuborişdan oldin siqing`));
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      if (kind === "image") {
        compressChatImageDataUrl(reader.result, (compressedUrl) => {
          bucket.push({
            type: kind,
            name: file.name,
            dataUrl: compressedUrl
          });
          renderPendingAttachBar();
        });
      } else {
        bucket.push({
          type: kind,
          name: file.name,
          dataUrl: reader.result
        });
        renderPendingAttachBar();
      }
    };
    reader.readAsDataURL(file);
  });
}

function removePendingChatAttachment(kind, idx) {
  if (kind === "image") chatPendingAttachments.images.splice(idx, 1);
  else chatPendingAttachments.files.splice(idx, 1);
  renderPendingAttachBar();
}

function renderPendingAttachBar() {
  const bar = document.getElementById("chatPendingAttach");
  if (!bar) return;
  const imgs = chatPendingAttachments.images || [];
  const files = chatPendingAttachments.files || [];
  if (!imgs.length && !files.length) {
    bar.classList.add("hidden");
    bar.innerHTML = "";
    return;
  }
  bar.classList.remove("hidden");
  bar.innerHTML = [
    ...imgs.map((im, i) => `<div class="chat-pending-chip"><span>🖼️ ${im.name}</span><button type="button" onclick="removePendingChatAttachment('image', ${i})">×</button></div>`),
    ...files.map((fl, i) => `<div class="chat-pending-chip"><span>📄 ${fl.name}</span><button type="button" onclick="removePendingChatAttachment('file', ${i})">×</button></div>`)
  ].join("");
}

function toggleChatEmojiPicker(e) {
  if (e) e.stopPropagation();
  const pop = document.getElementById("chatEmojiPopover");
  if (!pop) return;
  if (!pop.innerHTML) {
    pop.innerHTML = CHAT_EMOJIS.map(em => `<button type="button" class="chat-emoji-btn" onclick="insertChatEmoji('${em}')">${em}</button>`).join("");
  }
  pop.classList.toggle("hidden");
}

function insertChatEmoji(em) {
  const inp = document.getElementById("chatMessageInput");
  if (inp) {
    inp.value += em;
    inp.focus();
  }
}

function openChatPollModal() {
  const menu = document.getElementById("chatAttachMenu");
  if (menu) menu.classList.add("hidden");
  document.getElementById("pollQuestionInput").value = "";
  document.getElementById("pollMultipleCheck").checked = false;
  document.getElementById("pollOptionsInputs").innerHTML = `
    <input type="text" class="form-input mb-8 poll-opt-inp" placeholder="${t("Вариант 1", "1-variant")}" />
    <input type="text" class="form-input mb-8 poll-opt-inp" placeholder="${t("Вариант 2", "2-variant")}" />
  `;
  document.getElementById("chatPollModal").classList.remove("hidden");
}

function addPollOptionInput() {
  const wrap = document.getElementById("pollOptionsInputs");
  const count = wrap.querySelectorAll(".poll-opt-inp").length + 1;
  wrap.insertAdjacentHTML("beforeend", `<input type="text" class="form-input mb-8 poll-opt-inp" placeholder="${t("Вариант", "Variant")} ${count}" />`);
}

function submitChatPoll() {
  const question = document.getElementById("pollQuestionInput").value.trim();
  const opts = [...document.querySelectorAll(".poll-opt-inp")].map(i => i.value.trim()).filter(Boolean);
  if (!question || opts.length < 2) {
    showToast(t("Введите вопрос и минимум 2 варианта ответа", "Savol va kamida 2 ta variant kiriting"));
    return;
  }
  const pollObj = {
    question,
    multiple: document.getElementById("pollMultipleCheck").checked,
    options: opts.map(text => ({ text, votes: [] }))
  };
  closeModal("chatPollModal");
  sendChatMessage(pollObj);
}

function voteInChatPoll(scopeType, scopeId, msgId, optIdx) {
  const container = scopeType === "task"
    ? (appState.tasks || []).find(tk => tk.id === scopeId)
    : (appState.chats || []).find(c => c.id === scopeId);
  if (!container) return;
  const msg = (container.messages || []).find(m => m.id === msgId);
  if (!msg || !msg.poll) return;

  const opt = msg.poll.options[optIdx];
  if (!opt) return;
  if (!Array.isArray(opt.votes)) opt.votes = [];

  if (msg.poll.multiple) {
    if (opt.votes.includes(currentUser.id)) {
      opt.votes = opt.votes.filter(x => x !== currentUser.id);
    } else {
      opt.votes.push(currentUser.id);
    }
  } else {
    msg.poll.options.forEach(o => {
      o.votes = (o.votes || []).filter(x => x !== currentUser.id);
    });
    opt.votes.push(currentUser.id);
  }
  saveState(true);
  syncChatHubToCloud();
  renderChatDrawerBody();
}

function sendChatMessage(pollObj = null) {
  const inp = document.getElementById("chatMessageInput");
  const text = inp ? inp.value.trim() : "";

  // Режим редактирования собственного сообщения
  if (chatEditTarget && !pollObj) {
    if (!text) return;
    const container = getChatMessagesContainer(chatEditTarget.scopeType, chatEditTarget.scopeId);
    if (container) {
      const targetMsg = (container.messages || []).find(m => m.id === chatEditTarget.msgId);
      if (targetMsg && targetMsg.senderId === currentUser.id) {
        targetMsg.text = text;
        targetMsg.edited = true;
      }
    }
    if (inp) inp.value = "";
    cancelChatContextMode();
    saveState(true);
    syncChatHubToCloud();
    renderChatDrawerBody();
    return;
  }

  const imgs = (chatPendingAttachments.images || []).slice(0, 10);
  const files = (chatPendingAttachments.files || []).slice(0, 10);
  if (!text && !imgs.length && !files.length && !pollObj) return;

  // Определяем реальные упоминания в тексте
  const mentionedIds = [...new Set(chatPendingMentions.filter(uid => {
    const u = (appState.users || []).find(x => x.id === uid);
    return u && text.includes("@" + u.name);
  }))];

  const nowTs = Date.now();
  const msg = {
    id: `msg_${nowTs}_${Math.random().toString(36).slice(2, 5)}`,
    ts: nowTs,
    senderId: currentUser.id,
    text,
    images: imgs,
    files: files,
    poll: pollObj || null,
    replyTo: chatReplyTarget ? { ...chatReplyTarget } : null,
    mentions: mentionedIds,
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  };

  let refType = "chat";
  let refId = activeChatTabId;
  let chatTitle = "";

  if (activeChatTabId === "tasks" && activeTaskDiscussionId) {
    const task = (appState.tasks || []).find(tk => tk.id === activeTaskDiscussionId);
    if (!task) return;
    if (!Array.isArray(task.messages)) task.messages = [];
    task.messages.push(msg);
    refType = "task";
    refId = task.id;
    chatTitle = task.title;
  } else {
    const chat = (appState.chats || []).find(c => c.id === activeChatTabId);
    if (!chat) return;
    if (!Array.isArray(chat.messages)) chat.messages = [];
    chat.messages.push(msg);
    chat.lastActivity = nowTs;
    chatTitle = getChatDisplayName(chat);
  }

  // Уведомление об ответе на сообщение
  if (msg.replyTo && msg.replyTo.senderId && msg.replyTo.senderId !== currentUser.id) {
    addSystemNotification(
      [msg.replyTo.senderId],
      `${currentUser.name} ${t("ответил(а) на ваше сообщение в", "xabaringizga javob berdi")}: «${chatTitle}»`,
      refType,
      refId
    );
  }

  // Уведомления об @-упоминаниях
  if (mentionedIds.length) {
    addSystemNotification(
      mentionedIds,
      `${currentUser.name} ${t("отметил(а) вас в чате", "sizni çatda belgiladi")}: «${chatTitle}»`,
      refType,
      refId
    );
  }

  if (inp) inp.value = "";
  chatPendingAttachments = { images: [], files: [] };
  chatPendingMentions = [];
  cancelChatContextMode();
  closeChatMentionPopover();
  renderPendingAttachBar();
  saveState(true);
  syncChatHubToCloud();
  renderChatTabsBar();
  renderChatDrawerBody();
}

// --- Колокольчик уведомлений ---
function renderChatNotificationsDropdown() {
  const dd = document.getElementById("chatNotifDropdown");
  if (!dd || !currentUser) return;
  const myNotifs = (appState.notifications || []).filter(n => n.userId === currentUser.id);
  if (!myNotifs.length) {
    dd.innerHTML = `<div class="st-meta" style="padding:12px; text-align:center;">${t("Уведомлений пока нет", "Bildirişnomalar hozirça yöq")}</div>`;
    return;
  }
  dd.innerHTML = `
    <div style="display:flex; align-items:center; justify-content:space-between; padding:4px 6px 8px; border-bottom:1px solid var(--border); margin-bottom:4px;">
      <span style="font-size:12px; font-weight:700;">${t("Уведомления", "Bildirişnomalar")} (${myNotifs.length})</span>
      <button type="button" class="btn-ghost-sm" style="color:var(--danger); border-color:rgba(239,68,68,0.28); padding:3px 9px; font-size:11px;" onclick="clearAllChatNotifications(event)">${t("Очистить все", "Barçasini öçiriş")}</button>
    </div>
    ${myNotifs.slice(0, 30).map(n => `
      <div class="chat-notif-item ${n.read ? '' : 'unread'}" style="display:flex; align-items:flex-start; justify-content:space-between; gap:8px;" onclick="openNotificationTarget('${n.id}')">
        <div style="flex:1; min-width:0;">
          <div>${n.text}</div>
          <div class="st-meta">${n.time}</div>
        </div>
        <button type="button" class="chat-msg-act-btn danger" style="width:22px; height:22px; flex-shrink:0;" onclick="deleteSingleChatNotification('${n.id}', event)" title="${t("Удалить уведомление", "Bildirişnomani öçiriş")}">×</button>
      </div>
    `).join("")}
  `;
}

function toggleChatNotifications(e) {
  if (e) e.stopPropagation();
  const dd = document.getElementById("chatNotifDropdown");
  if (!dd) return;
  const willOpen = dd.classList.contains("hidden");
  dd.classList.toggle("hidden", !willOpen);
  if (willOpen) {
    renderChatNotificationsDropdown();
  }
}

function deleteSingleChatNotification(notifId, e) {
  if (e) e.stopPropagation();
  appState.notifications = (appState.notifications || []).filter(n => n.id !== notifId);
  saveState(true);
  syncChatHubToCloud({ deletedNotifId: notifId });
  updateChatIndicators();
  renderChatNotificationsDropdown();
}

function clearAllChatNotifications(e) {
  if (e) e.stopPropagation();
  if (!currentUser) return;
  appState.notifications = (appState.notifications || []).filter(n => n.userId !== currentUser.id);
  saveState(true);
  syncChatHubToCloud({ clearedNotifsUserId: currentUser.id });
  updateChatIndicators();
  renderChatNotificationsDropdown();
  showToast(t("Все уведомления удалены", "Barça bildirişnomalar öçirildi"));
}

function openNotificationTarget(notifId) {
  const n = (appState.notifications || []).find(x => x.id === notifId);
  if (!n) return;
  n.read = true;
  saveState(true);
  syncChatHubToCloud();
  const dd = document.getElementById("chatNotifDropdown");
  if (dd) dd.classList.add("hidden");

  if (["monitoring", "psych", "preventive"].includes(n.refType)) {
    toggleChatDrawer(false);
    jumpToDiaryRecord(n.refType, n.refId);
    return;
  }
  if (n.refType === "task") {
    activeChatTabId = "tasks";
    activeTaskDiscussionId = n.refId;
  } else if (n.refType === "chat") {
    activeChatTabId = n.refId;
    activeTaskDiscussionId = null;
  }
  renderChatDrawer();
  if (n.refMsgId) {
    setTimeout(() => scrollToChatMessage(n.refMsgId), 80);
  }
}


// ==================== ОБЩАЯ СИНХРОНИЗАЦИЯ ЧАТОВ, ЗАДАНИЙ И УВЕДОМЛЕНИЙ (GOOGLE DRIVE) ====================
// ==================== МГНОВЕННАЯ СИНХРОНИЗАЦИЯ ЧАТА ЧЕРЕЗ FIREBASE + ШИФРОВАНИЕ AES-256-GCM ====================
const FIREBASE_DB_URL = "https://mytutors-chat-default-rtdb.europe-west1.firebasedatabase.app/";
let firebaseDb = null;
let firebaseHubRef = null;
let firebasePresenceRef = null;
let firebaseMyPresenceRef = null;
let firebaseConnectedRef = null;
let chatHubLastHash = "";

// ==================== ЛЁГКИЙ ЗВУКОВОЙ СИГНАЛ НОВОГО СООБЩЕНИЯ (WEB AUDIO API) ====================
let _chatAudioCtx = null;
let chatHubInitialLoaded = false;
let chatKnownMsgIds = new Set();

function getChatAudioCtx() {
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return null;
  if (!_chatAudioCtx) _chatAudioCtx = new Ctx();
  if (_chatAudioCtx.state === "suspended") {
    _chatAudioCtx.resume().catch(() => {});
  }
  return _chatAudioCtx;
}

["pointerdown", "keydown"].forEach(evt => {
  window.addEventListener(evt, () => {
    if (_chatAudioCtx && _chatAudioCtx.state === "suspended") {
      _chatAudioCtx.resume().catch(() => {});
    }
  }, { passive: true });
});

function playIncomingChatSound() {
  try {
    const ctx = getChatAudioCtx();
    if (!ctx) return;
    const now = ctx.currentTime;

    const playTone = (freq, startOffset, duration, peakGain) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(freq, now + startOffset);
      gain.gain.setValueAtTime(0.0001, now + startOffset);
      gain.gain.exponentialRampToValueAtTime(peakGain, now + startOffset + 0.012);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + startOffset + duration);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + startOffset);
      osc.stop(now + startOffset + duration + 0.02);
    };

    // Чёткий и заметный двухтональный сигнал (A5 -> E6)
    playTone(880, 0, 0.16, 0.22);
    playTone(1318.5, 0.1, 0.24, 0.2);
  } catch (e) {}
}

function collectMyRelevantMessages(hub) {
  const res = [];
  if (!currentUser || !hub) return res;
  const uid = currentUser.id;
  (hub.chats || []).forEach(c => {
    if (Array.isArray(c.members) && c.members.includes(uid)) {
      (c.messages || []).forEach(m => { if (m && m.id) res.push(m); });
    }
  });
  (hub.tasks || []).forEach(tk => {
    const involved = tk.authorId === uid || (Array.isArray(tk.assignees) && tk.assignees.includes(uid));
    if (involved) {
      (tk.messages || []).forEach(m => { if (m && m.id) res.push(m); });
    }
  });
  return res;
}

let _cachedChatCryptoKey = null;

function bytesToBase64(bytes) {
  let binary = "";
  const chunk = 0x8000;
  for (let i = 0; i < bytes.length; i += chunk) {
    binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunk));
  }
  return btoa(binary);
}

function base64ToBytes(b64) {
  const binary = atob(b64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i++) {
    bytes[i] = binary.charCodeAt(i);
  }
  return bytes;
}

async function getChatCryptoKey() {
  if (!chatEncryptionSecret || !window.crypto || !window.crypto.subtle) return null;
  if (_cachedChatCryptoKey) return _cachedChatCryptoKey;
  const enc = new TextEncoder();
  const hash = await window.crypto.subtle.digest("SHA-256", enc.encode(chatEncryptionSecret));
  _cachedChatCryptoKey = await window.crypto.subtle.importKey(
    "raw",
    hash,
    { name: "AES-GCM" },
    false,
    ["encrypt", "decrypt"]
  );
  return _cachedChatCryptoKey;
}

async function encryptChatPayload(obj) {
  const key = await getChatCryptoKey();
  if (!key) return obj;
  const iv = window.crypto.getRandomValues(new Uint8Array(12));
  const plainBytes = new TextEncoder().encode(JSON.stringify(obj));
  const cipherBuf = await window.crypto.subtle.encrypt({ name: "AES-GCM", iv }, key, plainBytes);
  return {
    enc: true,
    v: 1,
    iv: bytesToBase64(iv),
    data: bytesToBase64(new Uint8Array(cipherBuf)),
    updatedAt: Date.now()
  };
}

async function decryptChatPayload(val) {
  if (!val) return null;
  if (!val.enc) return val;
  const key = await getChatCryptoKey();
  if (!key) return null;
  try {
    const iv = base64ToBytes(val.iv);
    const cipherBytes = base64ToBytes(val.data);
    const plainBuf = await window.crypto.subtle.decrypt({ name: "AES-GCM", iv }, key, cipherBytes);
    return JSON.parse(new TextDecoder().decode(plainBuf));
  } catch (err) {
    console.warn("Не удалось расшифровать данные чата:", err);
    return null;
  }
}

function getFirebaseDb() {
  if (firebaseDb) return firebaseDb;
  if (typeof firebase === "undefined" || !firebase.initializeApp || !firebase.database) {
    return null;
  }
  try {
    if (!firebase.apps || !firebase.apps.length) {
      firebase.initializeApp({ databaseURL: FIREBASE_DB_URL });
    }
    firebaseDb = firebase.database();
    return firebaseDb;
  } catch (err) {
    console.warn("Firebase init error:", err);
    return null;
  }
}

function normalizeFirebaseArray(val) {
  if (!val) return [];
  if (Array.isArray(val)) return val.filter(Boolean);
  if (typeof val === "object") return Object.values(val).filter(Boolean);
  return [];
}

let chatHubLoadedFromCloud = false;

function normalizeHubStructure(val) {
  if (!val || typeof val !== "object") {
    return { chats: [], tasks: [], notifications: [] };
  }
  return {
    chats: deduplicateById(normalizeFirebaseArray(val.chats)).map(c => ({
      ...c,
      members: normalizeFirebaseArray(c.members),
      messages: normalizeFirebaseArray(c.messages).map(m => ({
        ...m,
        images: normalizeFirebaseArray(m.images),
        files: normalizeFirebaseArray(m.files),
        mentions: normalizeFirebaseArray(m.mentions),
        poll: m.poll ? {
          ...m.poll,
          options: normalizeFirebaseArray(m.poll.options).map(o => ({
            ...o,
            votes: normalizeFirebaseArray(o.votes)
          }))
        } : null
      }))
    })),
    tasks: deduplicateById(normalizeFirebaseArray(val.tasks)).map(tk => ({
      ...tk,
      assignees: normalizeFirebaseArray(tk.assignees),
      todos: normalizeFirebaseArray(tk.todos),
      messages: normalizeFirebaseArray(tk.messages).map(m => ({
        ...m,
        images: normalizeFirebaseArray(m.images),
        files: normalizeFirebaseArray(m.files),
        mentions: normalizeFirebaseArray(m.mentions),
        poll: m.poll ? {
          ...m.poll,
          options: normalizeFirebaseArray(m.poll.options).map(o => ({
            ...o,
            votes: normalizeFirebaseArray(o.votes)
          }))
        } : null
      }))
    })),
    notifications: deduplicateById(normalizeFirebaseArray(val.notifications))
  };
}

function mergeMsgReactions(remoteReacts, localReacts) {
  const out = {};
  const norm = (v) => {
    if (!v) return null;
    if (typeof v === "string") return { k: v, t: 1 };
    if (typeof v === "object") return { k: v.k || null, t: Number(v.t) || 1 };
    return null;
  };
  const apply = (src) => {
    if (!src || typeof src !== "object") return;
    Object.keys(src).forEach(uid => {
      const entry = norm(src[uid]);
      if (!entry) return;
      if (!out[uid] || entry.t >= out[uid].t) {
        out[uid] = entry;
      }
    });
  };
  apply(remoteReacts);
  apply(localReacts);
  return Object.keys(out).length ? out : undefined;
}

function mergeMessagesById(remoteMsgs, localMsgs, deletedMsgId) {
  const map = new Map();
  (remoteMsgs || []).forEach(m => {
    if (m && m.id && m.id !== deletedMsgId) map.set(m.id, m);
  });
  (localMsgs || []).forEach(m => {
    if (!m || !m.id || m.id === deletedMsgId) return;
    const prev = map.get(m.id);
    if (!prev) {
      map.set(m.id, m);
    } else {
      const mergedReacts = mergeMsgReactions(prev.reactions, m.reactions);
      const next = { ...prev, ...m };
      if (mergedReacts) next.reactions = mergedReacts;
      else delete next.reactions;
      map.set(m.id, next);
    }
  });
  return Array.from(map.values()).sort((a, b) => (Number(a.ts) || 0) - (Number(b.ts) || 0));
}

function mergeChatHubData(remote, local, opts = {}) {
  const delChatId = opts.deletedChatId || null;
  const delTaskId = opts.deletedTaskId || null;
  const delMsgId = opts.deletedMsgId || null;
  const delNotifId = opts.deletedNotifId || null;
  const clearedUid = opts.clearedNotifsUserId || null;

  // 1. Merge chats
  const chatMap = new Map();
  (remote.chats || []).forEach(c => {
    if (c && c.id && c.id !== delChatId) chatMap.set(c.id, c);
  });
  (local.chats || []).forEach(c => {
    if (!c || !c.id || c.id === delChatId) return;
    const prev = chatMap.get(c.id);
    if (!prev) {
      chatMap.set(c.id, c);
    } else {
      const mergedReceipts = mergeReadReceiptsMap(prev.readReceipts, c.readReceipts);
      const pinTsPrev = Number(prev.pinnedUpdatedAt) || 0;
      const pinTsLocal = Number(c.pinnedUpdatedAt) || 0;
      chatMap.set(c.id, {
        ...prev,
        ...c,
        pinnedMsgId: pinTsLocal >= pinTsPrev ? c.pinnedMsgId : prev.pinnedMsgId,
        pinnedUpdatedAt: Math.max(pinTsPrev, pinTsLocal),
        readReceipts: mergedReceipts,
        members: [...new Set([...(prev.members || []), ...(c.members || [])])],
        messages: mergeMessagesById(prev.messages, c.messages, delMsgId)
      });
    }
  });

  // 2. Merge tasks
  const taskMap = new Map();
  (remote.tasks || []).forEach(tk => {
    if (tk && tk.id && tk.id !== delTaskId) taskMap.set(tk.id, tk);
  });
  (local.tasks || []).forEach(tk => {
    if (!tk || !tk.id || tk.id === delTaskId) return;
    const prev = taskMap.get(tk.id);
    if (!prev) {
      taskMap.set(tk.id, tk);
    } else {
      const mergedTaskReceipts = mergeReadReceiptsMap(prev.readReceipts, tk.readReceipts);
      const tPinPrev = Number(prev.pinnedUpdatedAt) || 0;
      const tPinLocal = Number(tk.pinnedUpdatedAt) || 0;
      taskMap.set(tk.id, {
        ...prev,
        ...tk,
        pinnedMsgId: tPinLocal >= tPinPrev ? tk.pinnedMsgId : prev.pinnedMsgId,
        pinnedUpdatedAt: Math.max(tPinPrev, tPinLocal),
        readReceipts: mergedTaskReceipts,
        seenBy: { ...(prev.seenBy || {}), ...(tk.seenBy || {}) },
        messages: mergeMessagesById(prev.messages, tk.messages, delMsgId)
      });
    }
  });

  // 3. Merge notifications
  const notifMap = new Map();
  (remote.notifications || []).forEach(n => {
    if (!n || !n.id) return;
    if (n.id === delNotifId) return;
    if (clearedUid && n.userId === clearedUid) return;
    notifMap.set(n.id, n);
  });
  (local.notifications || []).forEach(n => {
    if (!n || !n.id) return;
    if (n.id === delNotifId) return;
    if (clearedUid && n.userId === clearedUid) return;
    const prev = notifMap.get(n.id);
    notifMap.set(n.id, prev ? { ...prev, ...n, read: Boolean(prev.read || n.read) } : n);
  });

  const mergedNotifs = Array.from(notifMap.values())
    .sort((a, b) => (Number(b.ts) || 0) - (Number(a.ts) || 0))
    .slice(0, 150);

  return {
    chats: Array.from(chatMap.values()),
    tasks: Array.from(taskMap.values()),
    notifications: mergedNotifs
  };
}

async function syncChatHubToCloud(opts = {}) {
  if (!currentUser) return;
  const db = getFirebaseDb();
  if (!db) {
    showToast(t("Нет подключения к серверу чата (Firebase)", "Çat serveriga ulaniş yöq (Firebase)"));
    return;
  }

  let remoteHub = { chats: [], tasks: [], notifications: [] };
  let hadRemoteData = false;

  // Всегда подтягиваем актуальный снимок из Firebase перед записью, чтобы не затереть чужие сообщения
  try {
    const snap = await db.ref("chatHub").once("value");
    const rawRemote = snap.val();
    if (rawRemote) {
      hadRemoteData = true;
      const decrypted = await decryptChatPayload(rawRemote);
      if (!decrypted) {
        // Не смогли расшифровать существующие данные в облаке — прерываем запись, чтобы не затереть БД
        console.warn("Отмена записи chatHub: не удалось расшифровать текущие данные в Firebase.");
        return;
      }
      remoteHub = normalizeHubStructure(decrypted);
      chatHubLoadedFromCloud = true;
    } else {
      chatHubLoadedFromCloud = true;
    }
  } catch (readErr) {
    if (!chatHubLoadedFromCloud) {
      console.warn("Отмена записи chatHub до первой загрузки из облака:", readErr);
      return;
    }
  }

  const localHub = {
    chats: appState.chats || [],
    tasks: appState.tasks || [],
    notifications: (appState.notifications || []).slice(0, 150)
  };

  const merged = mergeChatHubData(remoteHub, localHub, opts);

  // Защита от случайного затирания непустой базы пустым массивом
  const remoteHadItems = (remoteHub.chats.length > 0 || remoteHub.tasks.length > 0);
  const mergedIsEmpty = (merged.chats.length === 0 && merged.tasks.length === 0);
  if (hadRemoteData && remoteHadItems && mergedIsEmpty && !opts.deletedChatId && !opts.deletedTaskId) {
    console.warn("Заблокирована попытка перезаписи непустого chatHub пустыми данными.");
    return;
  }

  appState.chats = merged.chats;
  appState.tasks = merged.tasks;
  appState.notifications = merged.notifications;
  safeSaveLocalState();

  // Firebase не допускает undefined в полях — очищаем через JSON-сериализацию
  const hubPayload = JSON.parse(JSON.stringify({
    chats: merged.chats,
    tasks: merged.tasks,
    notifications: merged.notifications,
    updatedAt: Date.now()
  }));

  chatHubLastHash = JSON.stringify({
    chats: hubPayload.chats,
    tasks: hubPayload.tasks,
    notifications: hubPayload.notifications
  });

  try {
    const payloadToStore = await encryptChatPayload(hubPayload);
    await db.ref("chatHub").set(payloadToStore);
  } catch (err) {
    console.warn("Firebase save error, fallback to Apps Script:", err);
    if (typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL.includes("/exec") && sessionToken) {
      try {
        await fetch(APPS_SCRIPT_URL, {
          method: "POST",
          headers: { "Content-Type": "text/plain;charset=utf-8" },
          body: JSON.stringify({
            action: "saveChatHub",
            token: sessionToken,
            hub: hubPayload
          })
        });
      } catch (_) {
        showToast(t("Ошибка синхронизации чата.", "Çatni sinxronlaşda xatolik."));
      }
    }
  }
}

let _isHardRefreshingChats = false;
async function forceHardRefreshChats() {
  if (_isHardRefreshingChats || !currentUser) return;
  _isHardRefreshingChats = true;
  const btn = document.getElementById("chatRefreshBtn");
  if (btn) btn.classList.add("syncing");
  try {
    // Полный фоновый сброс кэша ключей и переподключение к Firebase + Apps Script (аналог Ctrl+F5 для чатов)
    stopChatHubPolling();
    _cachedChatCryptoKey = null;
    chatHubLoadedFromCloud = false;

    if (sessionToken && typeof APPS_SCRIPT_URL !== "undefined" && APPS_SCRIPT_URL.includes("/exec")) {
      try {
        const res = await fetch(`${APPS_SCRIPT_URL}?action=getChatHub&token=${encodeURIComponent(sessionToken)}&_nocache=${Date.now()}`, {
          method: "GET",
          cache: "no-store",
          redirect: "follow"
        });
        const json = await res.json();
        if (json && json.status === "ok") {
          if (json.chatKey) {
            chatEncryptionSecret = String(json.chatKey);
            localStorage.setItem(CHAT_KEY_STORAGE, chatEncryptionSecret);
            _cachedChatCryptoKey = null;
          }
          if (Array.isArray(json.onlineUserIds)) {
            onlineUserIds = new Set(json.onlineUserIds);
          }
        }
      } catch (_) {}
    }

    const db = typeof getFirebaseDb === "function" ? getFirebaseDb() : null;
    if (db) {
      try {
        db.goOffline();
        await new Promise(r => setTimeout(r, 120));
        db.goOnline();
      } catch (_) {}
    }

    startChatHubPolling();

    if (db) {
      try {
        const snap = await db.ref("chatHub").once("value");
        const rawVal = snap.val();
        if (rawVal) {
          const val = await decryptChatPayload(rawVal);
          if (val) {
            appState.chats = deduplicateById(normalizeFirebaseArray(val.chats)).map(c => ({
              ...c,
              members: normalizeFirebaseArray(c.members),
              messages: normalizeFirebaseArray(c.messages).map(m => ({
                ...m,
                images: normalizeFirebaseArray(m.images),
                files: normalizeFirebaseArray(m.files),
                mentions: normalizeFirebaseArray(m.mentions),
                poll: m.poll ? {
                  ...m.poll,
                  options: normalizeFirebaseArray(m.poll.options).map(o => ({ ...o, votes: normalizeFirebaseArray(o.votes) }))
                } : null
              }))
            }));
            appState.tasks = deduplicateById(normalizeFirebaseArray(val.tasks)).map(tk => ({
              ...tk,
              assignees: normalizeFirebaseArray(tk.assignees),
              todos: normalizeFirebaseArray(tk.todos),
              messages: normalizeFirebaseArray(tk.messages).map(m => ({
                ...m,
                images: normalizeFirebaseArray(m.images),
                files: normalizeFirebaseArray(m.files),
                mentions: normalizeFirebaseArray(m.mentions),
                poll: m.poll ? {
                  ...m.poll,
                  options: normalizeFirebaseArray(m.poll.options).map(o => ({ ...o, votes: normalizeFirebaseArray(o.votes) }))
                } : null
              }))
            }));
            appState.notifications = deduplicateById(normalizeFirebaseArray(val.notifications));
            safeSaveLocalState();
          }
        }
      } catch (_) {}
    }

    if (typeof renderChatTabs === "function") renderChatTabs();
    if (typeof renderChatDrawerBody === "function") renderChatDrawerBody();
    if (typeof updateChatIndicators === "function") updateChatIndicators();
    showToast(t("Чаты обновлены", "Çatlar yangilandi"));
  } finally {
    if (btn) btn.classList.remove("syncing");
    _isHardRefreshingChats = false;
  }
}

function startChatHubPolling() {
  stopChatHubPolling();
  if (!currentUser) return;

  const db = getFirebaseDb();
  if (!db) {
    console.warn("Firebase SDK не загружен — чат работает локально.");
    return;
  }

  // 1. Мгновенная подписка на чаты, задания и уведомления (WebSockets + AES-256-GCM)
  firebaseHubRef = db.ref("chatHub");
  firebaseHubRef.on("value", async (snapshot) => {
    const rawVal = snapshot.val();
    if (!rawVal) {
      chatHubLoadedFromCloud = true;
      return;
    }

    const val = await decryptChatPayload(rawVal);
    if (!val) return;
    chatHubLoadedFromCloud = true;

    const incomingHub = {
      chats: deduplicateById(normalizeFirebaseArray(val.chats)).map(c => ({
        ...c,
        members: normalizeFirebaseArray(c.members),
        messages: normalizeFirebaseArray(c.messages).map(m => ({
          ...m,
          images: normalizeFirebaseArray(m.images),
          files: normalizeFirebaseArray(m.files),
          mentions: normalizeFirebaseArray(m.mentions),
          poll: m.poll ? {
            ...m.poll,
            options: normalizeFirebaseArray(m.poll.options).map(o => ({
              ...o,
              votes: normalizeFirebaseArray(o.votes)
            }))
          } : null
        }))
      })),
      tasks: deduplicateById(normalizeFirebaseArray(val.tasks)).map(tk => ({
        ...tk,
        assignees: normalizeFirebaseArray(tk.assignees),
        todos: normalizeFirebaseArray(tk.todos),
        messages: normalizeFirebaseArray(tk.messages).map(m => ({
          ...m,
          images: normalizeFirebaseArray(m.images),
          files: normalizeFirebaseArray(m.files),
          mentions: normalizeFirebaseArray(m.mentions),
          poll: m.poll ? {
            ...m.poll,
            options: normalizeFirebaseArray(m.poll.options).map(o => ({
              ...o,
              votes: normalizeFirebaseArray(o.votes)
            }))
          } : null
        }))
      })),
      notifications: deduplicateById(normalizeFirebaseArray(val.notifications))
    };

    const relevantMsgs = collectMyRelevantMessages(incomingHub);
    let hasNewIncomingMsg = false;
    if (chatHubInitialLoaded) {
      hasNewIncomingMsg = relevantMsgs.some(m => !chatKnownMsgIds.has(m.id) && m.senderId !== currentUser.id);
    } else {
      chatHubInitialLoaded = true;
    }
    chatKnownMsgIds = new Set(relevantMsgs.map(m => m.id));

    const nextHash = JSON.stringify(incomingHub);
    if (nextHash === chatHubLastHash) return;

    chatHubLastHash = nextHash;
    if (hasNewIncomingMsg) {
      playIncomingChatSound();
    }
    appState.chats = incomingHub.chats;
    appState.tasks = incomingHub.tasks;
    appState.notifications = incomingHub.notifications;
    safeSaveLocalState();

    updateChatIndicators();
    if (chatDrawerOpen) {
      renderChatTabsBar();
      renderChatDrawerBody();
    }
    if (activeTab === "calendar") {
      renderCalendarAndBlog();
    }
  });

  // 2. Мгновенный онлайн-статус пользователей (presence + onDisconnect)
  firebaseMyPresenceRef = db.ref(`presence/${currentUser.id}`);
  firebaseConnectedRef = db.ref(".info/connected");
  firebaseConnectedRef.on("value", (snap) => {
    if (snap.val() === true && firebaseMyPresenceRef) {
      firebaseMyPresenceRef.onDisconnect().remove();
      firebaseMyPresenceRef.set({
        id: currentUser.id,
        name: currentUser.name || "",
        ts: Date.now()
      });
    }
  });

  firebasePresenceRef = db.ref("presence");
  firebasePresenceRef.on("value", (snap) => {
    const data = snap.val() || {};
    const nextSet = new Set(Object.keys(data));
    if (currentUser && currentUser.id) nextSet.add(currentUser.id);
    const prevKey = [...onlineUserIds].sort().join(",");
    const nextKey = [...nextSet].sort().join(",");
    if (prevKey !== nextKey) {
      onlineUserIds = nextSet;
      if (chatDrawerOpen) {
        renderChatTabsBar();
        renderChatDrawerBody();
      }
      const activeEl = document.activeElement;
      const isTyping = activeEl && (activeEl.tagName === "INPUT" || activeEl.tagName === "TEXTAREA");
      if (!isTyping) renderAllViews();
    }
  });
}

function stopChatHubPolling() {
  chatHubLoadedFromCloud = false;
  chatHubInitialLoaded = false;
  chatKnownMsgIds = new Set();
  if (firebaseHubRef) {
    firebaseHubRef.off();
    firebaseHubRef = null;
  }
  if (firebasePresenceRef) {
    firebasePresenceRef.off();
    firebasePresenceRef = null;
  }
  if (firebaseConnectedRef) {
    firebaseConnectedRef.off();
    firebaseConnectedRef = null;
  }
  if (firebaseMyPresenceRef) {
    firebaseMyPresenceRef.remove().catch(() => {});
    firebaseMyPresenceRef = null;
  }
}


// ==================== ГЕНЕРАТОР КАРТОЧКИ СТУДЕНТА В ФОРМАТЕ DOCX (RU / ÖZ) ====================
const DEFAULT_DOCX_SILHOUETTE_B64 = "iVBORw0KGgoAAAANSUhEUgAAALQAAAC0BAMAAADP4xsBAAAAGFBMVEX////9/f3S0tJGRkYGBgYEBAQDAwMAAACZhURoAAAG0UlEQVR42u2aS37CNhCHLZMDSMABTKBhy+sXbxsw1gUcs29ksW5s4utX8gsM1sPIaruI1uHL+K+Z0WhGjqNeyEHz7XtI48N25gDoDLeA87rL8x9K6TkPNnBINpzgnAQhQ5Mgzw/ecGzg+tmRVuszyL88MBQaTbOYXld0TuFQZiM/pLcrwvuBJAFuRNuL5ANJAibZHZoGw0gC4OgBneDNEJJAd5fcoynJBpAEgN0PfVw49YzNhvOfsANNmJcYuwc+0q5F8pWh2XBBaPcKUmBodBgK0BSbqY0effpq9h4Z6eELjabESBHgHql4RTMDRcAok6CxiY/AhYRMTx/AjtRM7O/n0QDJ0Qb7CFyZ1CxHwf8lWuogNMmej0cF2iTUZWFuiIZv1Bp6Gf6if9H/kfMtLtJAJwaBPlHkEGvpifyi/8VTBllDp4PeYtrsNbAV6EmKnlVbXuEwqyNoC83CEVoShKQW0da20QCNFokc/fwFT1U9GRTYqpA5PR8yikA3uXEo0QYHmItjS2hFOJocu6prUgYtoq1d7lIT9LuteyNLIjIPiUwaOWga2bqjAzeXoJ8/vsqC8lNo8+vMqEMkyX3Ec4waRGB8FHoeMuoPOQCIskjybdjnA8gXoPHazGhJPB6NG5/wTXA8XozRog4AMXPq0kUyC02+io1DW2hBmTMEWiD2IIK41tBOd6+PDDHjgIvONJKZzwpEyY8Mge5UJBnCaoH7JbMB0KgTffaQLatPr44tNJ6voCX0+TVFdrROCMIDTMG60Cwa3/fGZrt/dEn9gZbGaQTOO3IfiTz2MaaKoF1HpB+/AVziNTRMquk4uy8YyHmF0DIwLEXQNHUekgifdkM/IEbBDqCfPtxMI5abgBvGZmUOGmUpGLePXnLegOKoZ0fN82YjuIzY7+dZa9J9YDVqkcbx6vnWAhwdGRq4ftAaRiN++CQ8cLwnKx3kuP6FH7Bwch1LB1lhahn+eA/BE3qz34z9LOZoABe1JEFeDP5BWWeSfOs5qL8YztzPwvLsRrUkUb4pLgP19T3KDzOnnyjMZHeOGZm/IYD8Ycs5LEj70sjGIYM83Th9RGHfPN7lpBA45mjgcEmS/AArShP9Eb5soL4oCIK5nwfxTWsCAXY/OB3qVxBw0QQ/CfODpykKF2N7vhzbXQ84ouSreeHTqiCC/EvvzdKtGLfoRUiD+jy8uz4F50znzRJgYuCf2xApcicY8Ytvnf2Bm9w9vPjZKgVnYuzyLHy4isPlkcd4lf0fMlZSCi4nczFa+TnmDQSAincRYZXrOiY2zAtnMjZy5rj2jGvbAzVFZV1WdzVKIia4mM3J2bGrSq/6AFW7CaCuG06ExWxGbstclxywKUaOszLMOydYCWfDbnee34vReF996y33VNQR5ewuH4ScLOjWsGxUoj+LppCwccTYq0c2AK84EPWYgLu7VOcAKp6NiHpSSXlQ3N9Z8kzc+hjPKw/ZFVVPKGx3JfgL3nVK2CcHsbh/NXGDMjIX/DDfSHp07FB22nuJFsJWEN7+jcbFPrJjYbKCnaXabdNy2+5rSxqReL0FZb0aroG7Ru5G3ujHeeuVmGRnKP5zwg5ujsYeQhtn7snnNUnQqn1kY4HPvbtBRYJmoqOtuwaKUVD7mg2nF0nvFI7RmDsFswbOWQYjVLGiG0XgWyhty6Liq1imgi5UDT7ueqJI+iyLeeqU1B8KVOManoivYxVxP69Kd+W/JqzsBcqpW52IawcJ5egKxzMVy6ixEn3dR8WLLw+VwVhoCMYRVaOb4kE+N8IrVPVy+BGssYvsnt24iMz3CqsrHPkLlOWv0kV00Wv0kjV+qLGLdYWhniyePmoROFrQ+RM5ttySFhqMAzWZVRhIC80qkRu0zi5eByvSiCm89IpWvEd5QLsx1UUjnV3kjq2JRjdodSzehqPydV39UPq0V4037weG6kc3FZrF5UQL3cSMttXMXd8uvdDqh3uTxur3UA9dxYx8Qsf/7orW2sVrpPdAu3p66Fu9rtGe5i5erVaEwemj3sbZUo/chKM+2vPDYdHxvkQnZIZ7olV5gaQvVQ2su4s1Gqh+cEXr7mKdRHqgp0lP9DhT/d2kQuvuYoNWHhxJdd/47otGE6KHpgdK+6FVL4UoPVfoqDda+Zl4W6LPPdEax3+NTnqg+W1epxTfZrTfKsdNcEqGR5fHjM7xH9Cn0Dr1IXkKDdwgpsOvosp3M2oD/eHoVfn9F6/ynRc7aF6KW7I6tYfOrG3jL/o+P1FP+ULy6ZjxbPk1R6NFaAsNfWvosR09WOpzRpbQp7VjSWpWOTu+PXQY20GT1Pmh1tChPTS1tv4BCTlVUKMLc7wAAAAASUVORK5CYII=";

const DOCX_CRC32_TABLE = (() => {
  const table = new Uint32Array(256);
  for (let i = 0; i < 256; i++) {
    let c = i;
    for (let k = 0; k < 8; k++) {
      c = (c & 1) ? (0xEDB88320 ^ (c >>> 1)) : (c >>> 1);
    }
    table[i] = c >>> 0;
  }
  return table;
})();

function docxCrc32(bytes) {
  let crc = 0xFFFFFFFF;
  for (let i = 0; i < bytes.length; i++) {
    crc = DOCX_CRC32_TABLE[(crc ^ bytes[i]) & 0xFF] ^ (crc >>> 8);
  }
  return (crc ^ 0xFFFFFFFF) >>> 0;
}

function buildDocxZipBlob(entries) {
  const enc = new TextEncoder();
  const localParts = [];
  const centralParts = [];
  let offset = 0;

  entries.forEach(entry => {
    const nameBytes = enc.encode(entry.name);
    const dataBytes = entry.data instanceof Uint8Array ? entry.data : enc.encode(String(entry.data));
    const crc = docxCrc32(dataBytes);
    const size = dataBytes.length;

    const lh = new Uint8Array(30 + nameBytes.length);
    const lhv = new DataView(lh.buffer);
    lhv.setUint32(0, 0x04034b50, true);
    lhv.setUint16(4, 20, true);
    lhv.setUint16(6, 0x0800, true);
    lhv.setUint16(8, 0, true);
    lhv.setUint16(10, 0, true);
    lhv.setUint16(12, 0, true);
    lhv.setUint32(14, crc, true);
    lhv.setUint32(18, size, true);
    lhv.setUint32(22, size, true);
    lhv.setUint16(26, nameBytes.length, true);
    lhv.setUint16(28, 0, true);
    lh.set(nameBytes, 30);

    localParts.push(lh, dataBytes);

    const ch = new Uint8Array(46 + nameBytes.length);
    const chv = new DataView(ch.buffer);
    chv.setUint32(0, 0x02014b50, true);
    chv.setUint16(4, 20, true);
    chv.setUint16(6, 20, true);
    chv.setUint16(8, 0x0800, true);
    chv.setUint16(10, 0, true);
    chv.setUint16(12, 0, true);
    chv.setUint16(14, 0, true);
    chv.setUint32(16, crc, true);
    chv.setUint32(20, size, true);
    chv.setUint32(24, size, true);
    chv.setUint16(28, nameBytes.length, true);
    chv.setUint16(30, 0, true);
    chv.setUint16(32, 0, true);
    chv.setUint16(34, 0, true);
    chv.setUint16(36, 0, true);
    chv.setUint32(38, 0, true);
    chv.setUint32(42, offset, true);
    ch.set(nameBytes, 46);

    centralParts.push(ch);
    offset += lh.length + dataBytes.length;
  });

  const centralSize = centralParts.reduce((sum, p) => sum + p.length, 0);
  const eocd = new Uint8Array(22);
  const ev = new DataView(eocd.buffer);
  ev.setUint32(0, 0x06054b50, true);
  ev.setUint16(4, 0, true);
  ev.setUint16(6, 0, true);
  ev.setUint16(8, entries.length, true);
  ev.setUint16(10, entries.length, true);
  ev.setUint32(12, centralSize, true);
  ev.setUint32(16, offset, true);
  ev.setUint16(20, 0, true);

  return new Blob([...localParts, ...centralParts, eocd], {
    type: "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  });
}

function base64ToUint8Array(b64) {
  const bin = atob(b64);
  const out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out;
}

function prepareDocxPhotoBytes(photoDataUrl) {
  return new Promise((resolve) => {
    const src = photoDataUrl || `data:image/png;base64,${DEFAULT_DOCX_SILHOUETTE_B64}`;
    const isSilhouette = !photoDataUrl;
    const img = new Image();
    img.onload = () => {
      try {
        const targetW = 360;
        const targetH = 480;
        const canvas = document.createElement("canvas");
        canvas.width = targetW;
        canvas.height = targetH;
        const ctx = canvas.getContext("2d");
        ctx.imageSmoothingEnabled = true;
        ctx.imageSmoothingQuality = "high";
        ctx.fillStyle = "#ffffff";
        ctx.fillRect(0, 0, targetW, targetH);

        if (isSilhouette) {
          const side = Math.min(targetW, targetH) - 16;
          const dx = Math.round((targetW - side) / 2);
          const dy = Math.round((targetH - side) / 2);
          ctx.drawImage(img, dx, dy, side, side);
        } else {
          const scale = Math.max(targetW / img.width, targetH / img.height);
          const sw = targetW / scale;
          const sh = targetH / scale;
          const sx = (img.width - sw) / 2;
          const sy = (img.height - sh) / 2;
          ctx.drawImage(img, sx, sy, sw, sh, 0, 0, targetW, targetH);
        }

        const jpgDataUrl = canvas.toDataURL("image/jpeg", 0.92);
        const rawB64 = jpgDataUrl.split(",")[1];
        resolve({ bytes: base64ToUint8Array(rawB64), ext: "jpg", contentType: "image/jpeg" });
      } catch (e) {
        resolve({ bytes: base64ToUint8Array(DEFAULT_DOCX_SILHOUETTE_B64), ext: "png", contentType: "image/png" });
      }
    };
    img.onerror = () => {
      resolve({ bytes: base64ToUint8Array(DEFAULT_DOCX_SILHOUETTE_B64), ext: "png", contentType: "image/png" });
    };
    img.src = src;
  });
}

function docxXmlEsc(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function docxRun(text, opts = {}) {
  const sz = opts.sz || 24; // 12pt default (half-points)
  const bold = opts.bold ? "<w:b/><w:bCs/>" : "";
  const italic = opts.italic ? "<w:i/><w:iCs/>" : "";
  const color = opts.color ? `<w:color w:val="${opts.color}"/>` : "";
  return `<w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>${bold}${italic}${color}<w:sz w:val="${sz}"/><w:szCs w:val="${sz}"/></w:rPr><w:t xml:space="preserve">${docxXmlEsc(text)}</w:t></w:r>`;
}

function docxPara(runsXml, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : "";
  const before = opts.before !== undefined ? opts.before : 0;
  const after = opts.after !== undefined ? opts.after : 80;
  const line = opts.line || 260;
  const indent = opts.left ? `<w:ind w:left="${opts.left}"/>` : "";
  const borderBottom = opts.borderBottom ? `<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="4" w:color="CBD5E1"/></w:pBdr>` : "";
  return `<w:p><w:pPr>${align}${borderBottom}<w:spacing w:before="${before}" w:after="${after}" w:line="${line}" w:lineRule="auto"/>${indent}</w:pPr>${runsXml}</w:p>`;
}

function formatDateDDMMYYYY(d = new Date()) {
  const dd = String(d.getDate()).padStart(2, "0");
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const yyyy = d.getFullYear();
  return `${dd}.${mm}.${yyyy}`;
}

function formatIsoToDDMMYYYY(iso) {
  const m = String(iso || "").match(/^(\d{4})-(\d{2})-(\d{2})/);
  return m ? `${m[3]}.${m[2]}.${m[1]}` : (iso || "—");
}

async function exportStudentCardDocx(studentId) {
  const s = (appState.students || []).find(x => x.id === studentId);
  if (!s) return;

  const isOz = currentLang === "oz";
  const L = (ru, oz) => (isOz ? oz : ru);
  const todayStr = formatDateDDMMYYYY(new Date());
  const hemisNum = (s.hemisId && String(s.hemisId).trim()) ? String(s.hemisId).trim() : L("б/н", "raqamsiz");
  const tutor = (appState.users || []).find(u => u.id === s.tutorId);

  const photoObj = await prepareDocxPhotoBytes(s.photo || "");

  // 1. Заголовок карточки
  const docTitle = isOz
    ? `TALABA KARTOÇKASI №${hemisNum} (${todayStr} holatiga köra)`
    : `КАРТОЧКА СТУДЕНТА №${hemisNum} (по состоянию на ${todayStr})`;

  // 2. Таблица шапки (Фото 3x4 слева + 7 строк справа)
  const fioValue = `${s.name || "—"}` + (s.isLeader ? ` (${L("Староста группы", "Guruh sardori")})` : "");
  const courseGroupValue = `${s.course || "—"} ${L("курс", "kurs")}, ${s.group || "—"}`;
  const tutorValue = tutor ? tutor.name : "—";
  const regionValue = s.region || "—";
  const passportPinflValue = `${s.passport || "—"} / ${s.pinfl || "—"}`;
  const studyFormValue = getLabelFromDict(STUDY_FORMS, s.studyForm || "contract");
  const phoneValue = s.phone || "—";

  const birthDateValue = s.birthDate ? formatIsoToDDMMYYYY(s.birthDate) : "—";
  const infoRows = [
    [L("Ф.И.О.:", "F.I.Ş.:"), fioValue],
    [L("Дата рождения:", "Tuğilgan sana:"), birthDateValue],
    [L("Курс и группа:", "Kurs va guruh:"), courseGroupValue],
    [L("Тютор:", "Tyutor:"), tutorValue],
    [L("Регион:", "Hudud (kelib çiqişi):"), regionValue],
    [L("Паспорт и ПИНФЛ:", "Pasport va JŞŞIR:"), passportPinflValue],
    [L("Форма обучения:", "Ta’lim şakli:"), studyFormValue],
    [L("Номер телефона:", "Telefon raqami:"), phoneValue]
  ];

  const photoDrawingXml = `<w:r><w:drawing><wp:inline distT="0" distB="0" distL="0" distR="0"><wp:extent cx="1080000" cy="1440000"/><wp:effectExtent l="0" t="0" r="0" b="0"/><wp:docPr id="1" name="StudentPhoto"/><wp:cNvGraphicFramePr><a:graphicFrameLocks xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main" noChangeAspect="1"/></wp:cNvGraphicFramePr><a:graphic xmlns:a="http://schemas.openxmlformats.org/drawingml/2006/main"><a:graphicData uri="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:pic xmlns:pic="http://schemas.openxmlformats.org/drawingml/2006/picture"><pic:nvPicPr><pic:cNvPr id="0" name="image1.${photoObj.ext}"/><pic:cNvPicPr/></pic:nvPicPr><pic:blipFill><a:blip r:embed="rId1"/><a:stretch><a:fillRect/></a:stretch></pic:blipFill><pic:spPr><a:xfrm><a:off x="0" y="0"/><a:ext cx="1080000" cy="1440000"/></a:xfrm><a:prstGeom prst="rect"><a:avLst/></a:prstGeom></pic:spPr></pic:pic></a:graphicData></a:graphic></wp:inline></w:drawing></w:r>`;

  const tableRowsXml = infoRows.map((pair, idx) => {
    const leftCell = idx === 0
      ? `<w:tc><w:tcPr><w:tcW w:w="2100" w:type="dxa"/><w:vMerge w:val="restart"/><w:vAlign w:val="top"/></w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr>${photoDrawingXml}</w:p></w:tc>`
      : `<w:tc><w:tcPr><w:tcW w:w="2100" w:type="dxa"/><w:vMerge/></w:tcPr><w:p><w:pPr><w:spacing w:before="0" w:after="0"/></w:pPr></w:p></w:tc>`;

    const rightCell = `<w:tc><w:tcPr><w:tcW w:w="7255" w:type="dxa"/><w:tcMar><w:left w:w="140" w:type="dxa"/><w:top w:w="40" w:type="dxa"/><w:bottom w:w="40" w:type="dxa"/></w:tcMar><w:vAlign w:val="center"/></w:tcPr>${docxPara(docxRun(pair[0] + " ", { bold: true, sz: 24 }) + docxRun(pair[1], { sz: 24 }), { before: 20, after: 40, line: 240 })}</w:tc>`;

    return `<w:tr>${leftCell}${rightCell}</w:tr>`;
  }).join("");

  const topTableXml = `<w:tbl><w:tblPr><w:tblW w:w="9355" w:type="dxa"/><w:tblBorders><w:top w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:left w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:bottom w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:right w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:insideH w:val="none" w:sz="0" w:space="0" w:color="auto"/><w:insideV w:val="none" w:sz="0" w:space="0" w:color="auto"/></w:tblBorders></w:tblPr><w:tblGrid><w:gridCol w:w="2100"/><w:gridCol w:w="7255"/></w:tblGrid>${tableRowsXml}</w:tbl>`;

  const bodyParts = [];
  bodyParts.push(docxPara(docxRun(docTitle, { bold: true, sz: 28, color: "14171F" }), { align: "center", before: 0, after: 180, borderBottom: true }));
  bodyParts.push(topTableXml);

  const addSectionHeader = (title) => {
    bodyParts.push(docxPara(docxRun(title, { bold: true, sz: 26, color: "14171F" }), { before: 180, after: 60 }));
  };

  const addInlineSection = (label, valueText) => {
    bodyParts.push(docxPara(
      docxRun(label + " ", { bold: true, sz: 26, color: "14171F" }) + docxRun(valueText, { sz: 24 }),
      { before: 140, after: 60 }
    ));
  };

  // 3. Данные о родителях
  addSectionHeader(L("Данные о родителях и родственниках:", "Ota-onalar va qarindoşlar haqida ma’lumot:"));
  const validFamily = (Array.isArray(s.family) ? s.family : []).filter(m =>
    m && ((m.name && m.name.trim()) || (m.phone && m.phone.trim()) || (m.work && m.work.trim()))
  );
  if (validFamily.length) {
    validFamily.forEach(mem => {
      const relLabel = mem.relation === "Другое..."
        ? (mem.customRelation || L("Родственник", "Qarindoşi"))
        : getLabelFromDict(RELATIVE_TYPES, mem.relation);
      const details = [
        mem.name ? mem.name.trim() : "—",
        mem.phone ? `${L("тел.", "tel.")}: ${mem.phone.trim()}` : "",
        mem.work ? `${L("место работы", "iş joyi")}: ${mem.work.trim()}` : ""
      ].filter(Boolean).join(", ");
      bodyParts.push(docxPara(
        docxRun(`• ${relLabel}: `, { bold: true, sz: 24 }) + docxRun(details, { sz: 24 }),
        { left: 260, before: 20, after: 40 }
      ));
    });
  } else {
    bodyParts.push(docxPara(docxRun(L("Данные не указаны.", "Ma’lumotlar kiritilmagan."), { italic: true, sz: 24, color: "6B7280" }), { left: 260, after: 60 }));
  }

  // 4. Социальный реестр
  const socListText = (Array.isArray(s.social) && s.social.length)
    ? s.social.map(c => getLabelFromDict(SOCIAL_CATEGORIES, c)).join(", ")
    : L("Не состоит.", "Röyxatda turmaydi.");
  addInlineSection(L("Социальный реестр:", "Ijtimoiy reestr:"), socListText);

  // 5. Волонтерство (с указанием языков)
  const vols = getStudentVolunteers(s);
  const langs = getStudentLanguages(s);
  const langsSuffix = (vols.length && langs.length)
    ? ` (${L("Владение языками", "Til bilişi")}: ${langs.map(l => getLabelFromDict(VOLUNTEER_LANGUAGES, l)).join(", ")})`
    : "";
  const volListText = vols.length
    ? vols.map(v => getLabelFromDict(VOLUNTEER_DIRECTIONS, v)).join(", ") + langsSuffix
    : L("Не состоит.", "A’zo emas.");
  addInlineSection(L("Волонтерство:", "Volontyorlik:"), volListText);

  // 6. Информация о жилье
  addSectionHeader(L("Информация о жилье:", "Turar joy ma’lumotlari:"));
  if (s.housingType === "dorm") {
    bodyParts.push(docxPara(
      docxRun(`${L("Общежитие, комната №", "Yotoqxona, xona №")} ${s.room || "—"}`, { bold: true, sz: 24 }),
      { left: 260, after: 40 }
    ));
    const mates = s.room
      ? (appState.students || []).filter(other => other.id !== s.id && other.housingType === "dorm" && String(other.room || "").trim() === String(s.room).trim())
      : [];
    const matesStr = mates.length
      ? mates.map(m => `${m.name} (${m.group})`).join(", ")
      : L("другие студенты в базе не зарегистрированы", "bazada boşqa talabalar qayd etilmagan");
    bodyParts.push(docxPara(
      docxRun(`${L("Соседи по комнате:", "Xonadoşlar:")} `, { bold: true, sz: 24 }) + docxRun(matesStr, { sz: 24 }),
      { left: 260, after: 60 }
    ));
  } else if (s.housingType === "rent") {
    bodyParts.push(docxPara(
      docxRun(`${L("Съемная квартира.", "Ijara xonadon.")} `, { bold: true, sz: 24 }) +
      docxRun(`${L("Адрес", "Manzil")}: ${s.address || "—"}. ${L("Владелец", "Uy egasi")}: ${s.landlord || "—"}.`, { sz: 24 }),
      { left: 260, after: 60 }
    ));
  } else if (s.housingType === "relatives") {
    bodyParts.push(docxPara(
      docxRun(`${L("Проживание у родственников.", "Qarindoşinikida yaşaydi.")} `, { bold: true, sz: 24 }) +
      docxRun(`${L("Адрес", "Manzil")}: ${s.address || "—"}. ${L("Родственник", "Qarindoşi")}: ${s.relativeHost || "—"}.`, { sz: 24 }),
      { left: 260, after: 60 }
    ));
  } else {
    bodyParts.push(docxPara(
      docxRun(`${L("Собственный дом.", "Öz uyi.")} `, { bold: true, sz: 24 }) +
      docxRun(`${L("Адрес", "Manzil")}: ${s.address || L("Постоянное место жительства", "Doimiy yaşaş joyi")}.`, { sz: 24 }),
      { left: 260, after: 60 }
    ));
  }

  // 7. Информация о трудоустройстве
  if (s.employed) {
    const empParts = [
      L("Трудоустроен(а)", "Iş bilan band"),
      s.empOrg ? `${L("организация", "taşkilot")}: ${s.empOrg}` : "",
      s.empPosition ? `${L("должность", "lavozimi")}: ${s.empPosition}` : "",
      s.empAddress ? `${L("адрес", "manzili")}: ${s.empAddress}` : "",
      s.empBossName ? `${L("руководитель", "rahbari")}: ${s.empBossName}${s.empBossPhone ? ` (${s.empBossPhone})` : ""}` : "",
      (s.empTimeFrom || s.empTimeTo) ? `${L("график", "iş vaqti")}: ${s.empTimeFrom || "—"}–${s.empTimeTo || "—"}` : "",
      s.empSalary ? `${L("зарплата", "oylik maoşi")}: ${formatSalaryUZS(s.empSalary)}` : ""
    ].filter(Boolean).join("; ") + ".";
    addInlineSection(L("Информация о трудоустройстве:", "Bandlik / iş joyi haqida ma’lumot:"), empParts);
  } else {
    addInlineSection(L("Информация о трудоустройстве:", "Bandlik / iş joyi haqida ma’lumot:"), L("Не трудоустроен(а).", "Iş bilan band emas."));
  }

  // 8. Семейное положение
  const maritalOpts = getMaritalStatusOptions(s.gender);
  const maritalObj = maritalOpts.find(o => o.value === (s.maritalStatus || "single")) || maritalOpts[0];
  let maritalText = maritalObj ? maritalObj.label : "—";
  if (s.maritalStatus === "married") {
    const spDetails = [
      s.spouseName ? `${L("супруг(а)", "turmuş örtoği")}: ${s.spouseName}` : "",
      s.spouseBirth ? `${L("дата рождения", "tuğilgan sanasi")}: ${formatIsoToDDMMYYYY(s.spouseBirth)}` : "",
      (s.childrenCount !== undefined && s.childrenCount !== "") ? `${L("детей", "farzandlar soni")}: ${s.childrenCount}` : ""
    ].filter(Boolean).join(", ");
    if (spDetails) maritalText += ` (${spDetails})`;
  }
  addInlineSection(L("Семейное положение:", "Oilaviy holati:"), maritalText + ".");

  // 8.5. Достижения, сертификаты и стипендии
  if (Array.isArray(s.achievements) && s.achievements.length) {
    const achStr = s.achievements.map(a => {
      const tp = getAchievementTypeLabel(a.type);
      return `${tp}: ${a.title || "—"}${a.date ? ` (${a.date})` : ""}${a.note ? ` — ${a.note}` : ""}`;
    }).join("; ") + ".";
    addInlineSection(L("Достижения, сертификаты и стипендии:", "Yutuqlar, sertifikatlar va stipendiyalar:"), achStr);
  }

  // 9. Записи из мониторинга и дневников (все записи по студенту)
  addSectionHeader(L("Записи из мониторинга и дневников:", "Monitoring va kundalik qaydlari:"));

  const getUserNameById = (uid) => {
    const u = (appState.users || []).find(x => x.id === uid);
    return u ? `${u.name} (${localizeRoleTitle(u.role, u.roleTitle)})` : "";
  };

  const formatConductors = (authorId, collaborators) => {
    const names = [];
    const main = getUserNameById(authorId);
    if (main) names.push(main);
    (Array.isArray(collaborators) ? collaborators : []).forEach(c => {
      if (!c) return;
      if (c.type === "user" && c.id && c.id !== authorId) {
        const nm = getUserNameById(c.id);
        if (nm) names.push(nm);
      } else if (c.name) {
        names.push(c.name);
      }
    });
    return names.length ? names.join(", ") : "—";
  };

  let totalDiaryBlocks = 0;

  // 9.1 Мониторинг студентов (тютор)
  const monRecs = (appState.monitoring || []).filter(m => m.studentId === s.id);
  if (monRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("1. Индивидуальный мониторинг (тютор):", "1. Individual monitoring (tyutor):"), { bold: true, sz: 24, color: "2563EB" }), { before: 80, after: 40 }));
    monRecs.forEach(rec => {
      const stLabel = rec.status === "archived" ? L("Архив / снят с учета", "Arxiv / hisobdan çiqarilgan") : L("Активный учет", "Faol hisobda");
      const catLabel = getLabelFromDict(MONITORING_CATEGORIES, rec.category);
      const extraMeta = [
        rec.debtAmount ? `${L("долг", "qarz")}: ${formatSalaryUZS(rec.debtAmount)}` : "",
        rec.partnerName ? `${L("вторая половинка", "ikkinçi yarmi")}: ${rec.partnerName} (${rec.partnerGroup || ""})` : ""
      ].filter(Boolean).join("; ");
      bodyParts.push(docxPara(
        docxRun(`[${stLabel}] ${catLabel}`, { bold: true, sz: 24 }) + (extraMeta ? docxRun(` — ${extraMeta}`, { sz: 24 }) : ""),
        { left: 200, before: 20, after: 30 }
      ));
      const conductedBy = getUserNameById(rec.tutorId) || tutorValue;
      (rec.entries || []).forEach(ent => {
        const tag = ent.type === "positive"
          ? ` [${L("Положительный результат", "Ijobiy natija")}]`
          : (ent.type === "reopened" ? ` [${L("Повторный учет", "Qayta hisob")}]` : "");
        bodyParts.push(docxPara(
          docxRun(`• ${formatIsoToDDMMYYYY(ent.date)}`, { bold: true, sz: 22 }) +
          docxRun(` (${conductedBy})${tag}: `, { italic: true, sz: 22, color: "4B5563" }) +
          docxRun(ent.text || "", { sz: 22 }),
          { left: 380, before: 10, after: 30 }
        ));
      });
    });
  }

  // 9.2 Психологические беседы
  const psychRecs = (appState.psychLogs || []).filter(x => x.studentId === s.id);
  if (psychRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("Психологические беседы:", "Psixologik suhbatlar:"), { bold: true, sz: 24, color: "059669" }), { before: 80, after: 40 }));
    psychRecs.forEach(rec => {
      (rec.entries || []).forEach(ent => {
        const typeLabel = getLabelFromDict(PSYCH_SESSION_TYPES, ent.type);
        const conductors = formatConductors(ent.authorId || rec.authorId, ent.collaborators);
        const outcomeTag = ent.outcome === "positive" ? ` [${L("Положительный исход", "Ijobiy natija")}]` : "";
        bodyParts.push(docxPara(
          docxRun(`• ${formatIsoToDDMMYYYY(ent.date)}${ent.time ? " " + ent.time : ""} — ${typeLabel}`, { bold: true, sz: 22 }) +
          docxRun(` (${conductors})${outcomeTag}: `, { italic: true, sz: 22, color: "4B5563" }) +
          docxRun(ent.text || "", { sz: 22 }),
          { left: 260, before: 10, after: 30 }
        ));
      });
    });
  }

  // 9.3 Профилактические беседы
  const prevRecs = (appState.preventiveLogs || []).filter(x => x.studentId === s.id);
  if (prevRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("Профилактические беседы:", "Profilaktik suhbatlar:"), { bold: true, sz: 24, color: "B45309" }), { before: 80, after: 40 }));
    prevRecs.forEach(rec => {
      (rec.entries || []).forEach(ent => {
        const typeLabel = getLabelFromDict(PREVENTIVE_SESSION_TYPES, ent.type);
        const conductors = formatConductors(ent.authorId || rec.authorId, ent.collaborators);
        const outcomeTag = ent.outcome === "positive" ? ` [${L("Положительный исход", "Ijobiy natija")}]` : "";
        bodyParts.push(docxPara(
          docxRun(`• ${formatIsoToDDMMYYYY(ent.date)}${ent.time ? " " + ent.time : ""} — ${typeLabel}`, { bold: true, sz: 22 }) +
          docxRun(` (${conductors})${outcomeTag}: `, { italic: true, sz: 22, color: "4B5563" }) +
          docxRun(ent.text || "", { sz: 22 }),
          { left: 260, before: 10, after: 30 }
        ));
      });
    });
  }

  // 9.4 Работа с родителями
  const pmRecs = (appState.parentMeetings || []).filter(pm => pm.studentId === s.id);
  if (pmRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("Работа с родителями:", "Ota-onalar bilan işlaş:"), { bold: true, sz: 24, color: "7C3AED" }), { before: 80, after: 40 }));
    pmRecs.forEach(pm => {
      const conductedBy = getUserNameById(pm.tutorId) || tutorValue;
      bodyParts.push(docxPara(
        docxRun(`• ${formatIsoToDDMMYYYY(pm.date)}`, { bold: true, sz: 22 }) +
        docxRun(` (${conductedBy}; ${pm.who || "—"}): `, { italic: true, sz: 22, color: "4B5563" }) +
        docxRun(pm.notes || "", { sz: 22 }),
        { left: 260, before: 10, after: 30 }
      ));
    });
  }

  // 9.5 Записи по общежитию
  const dormRecs = (appState.dormLogs || []).filter(d =>
    (Array.isArray(d.residents) && d.residents.some(r => r.id === s.id)) ||
    (s.housingType === "dorm" && s.room && String(d.room || "").trim() === String(s.room).trim())
  );
  if (dormRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("Записи по общежитию:", "Yotoqxona qaydlari:"), { bold: true, sz: 24, color: "14171F" }), { before: 80, after: 40 }));
    dormRecs.forEach(d => {
      getDormLogEntries(d).forEach(ent => {
        const catLabel = getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category);
        const conductors = formatConductors(ent.authorId || d.tutorId, ent.collaborators);
        bodyParts.push(docxPara(
          docxRun(`• ${formatIsoToDDMMYYYY(ent.date)}${ent.time ? " " + ent.time : ""} (${L("Комн. №", "Xona №")}${d.room}, ${catLabel})`, { bold: true, sz: 22 }) +
          docxRun(` [${conductors}]: `, { italic: true, sz: 22, color: "4B5563" }) +
          docxRun(ent.notes || "", { sz: 22 }),
          { left: 260, before: 10, after: 30 }
        ));
      });
    });
  }

  // 9.6 Заметки по съемной квартире
  const rentRecs = (appState.rentLogs || []).filter(r => r.studentId === s.id);
  if (rentRecs.length) {
    totalDiaryBlocks++;
    bodyParts.push(docxPara(docxRun(L("Заметки по съемной квартире:", "Ijara xonadon qaydlari:"), { bold: true, sz: 24, color: "14171F" }), { before: 80, after: 40 }));
    rentRecs.forEach(r => {
      getRentLogEntries(r).forEach(ent => {
        const catLabel = getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category);
        const conductors = formatConductors(ent.authorId || r.tutorId, ent.collaborators);
        bodyParts.push(docxPara(
          docxRun(`• ${formatIsoToDDMMYYYY(ent.date)}${ent.time ? " " + ent.time : ""} (${catLabel})`, { bold: true, sz: 22 }) +
          docxRun(` [${conductors}]: `, { italic: true, sz: 22, color: "4B5563" }) +
          docxRun(ent.notes || "", { sz: 22 }),
          { left: 260, before: 10, after: 30 }
        ));
      });
    });
  }

  if (totalDiaryBlocks === 0) {
    bodyParts.push(docxPara(
      docxRun(L("Записи в системе мониторинга и дневниках отсутствуют.", "Monitoring tizimi va kundaliklarda qaydlar mavjud emas."), { italic: true, sz: 24, color: "6B7280" }),
      { left: 260, after: 60 }
    ));
  }

  // Сборка OOXML документа (A4, поля как в шаблоне: верх 2см, низ 2см, лево 3см, право 1.5см)
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main" xmlns:r="http://schemas.openxmlformats.org/officeDocument/2006/relationships" xmlns:wp="http://schemas.openxmlformats.org/drawingml/2006/wordprocessingDrawing">
  <w:body>
    ${bodyParts.join("")}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1701" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Default Extension="${photoObj.ext}" ContentType="${photoObj.contentType}"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  const docRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/image" Target="media/image1.${photoObj.ext}"/>
</Relationships>`;

  const blob = buildDocxZipBlob([
    { name: "[Content_Types].xml", data: contentTypesXml },
    { name: "_rels/.rels", data: rootRelsXml },
    { name: "word/_rels/document.xml.rels", data: docRelsXml },
    { name: `word/media/image1.${photoObj.ext}`, data: photoObj.bytes },
    { name: "word/document.xml", data: documentXml }
  ]);

  const safeName = (s.name || "student").replace(/[\\/:*?"<>|]/g, "_").trim();
  const prefix = isOz ? "Talaba_kartockasi" : "Kartochka_studenta";
  const url = URL.createObjectURL(blob);
  triggerDownload(url, `${prefix}_${safeName}_${todayStr}.docx`);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  showToast(L("Карточка студента (DOCX) сформирована", "Talaba kartoçkasi (DOCX) tayyorlandi"));
}


// ==================== УМНЫЕ УВЕДОМЛЕНИЯ В КОЛОКОЛЬЧИК ЧАТА ====================
function notifyUsersViaBell(targetUserIds, text, refType = "monitoring", refId = "") {
  if (!Array.isArray(targetUserIds) || !targetUserIds.length || !currentUser) return;
  const nowStr = new Date().toLocaleString();
  let added = 0;
  [...new Set(targetUserIds)].forEach(uid => {
    if (!uid || uid === currentUser.id) return;
    appState.notifications.unshift({
      id: `notif_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      userId: uid,
      text,
      refType,
      refId,
      read: false,
      time: nowStr
    });
    added++;
  });
  if (added > 0) {
    saveState(true);
    if (typeof syncChatHubToCloud === "function") syncChatHubToCloud();
    if (typeof updateChatIndicators === "function") updateChatIndicators();
  }
}

// ==================== ИНДИКАТОР «ТРЕБУЕТ ВНИМАНИЯ» (КОНТРОЛЬ СРОКОВ) ====================
function renderAttentionAlerts() {
  const container = document.getElementById("attentionAlertsContainer");
  if (!container || !currentUser) return;

  const nowMs = Date.now();
  const dayMs = 86400000;
  const myActiveTasks = typeof getMyActiveAssignedTasks === "function" ? getMyActiveAssignedTasks() : [];

  // 1. Для Психолога
  if (currentUser.role === "psychologist") {
    const myPsych = (appState.psychLogs || []).filter(x => isUserInvolvedInSession(x, currentUser.id));
    const activePsych = myPsych.filter(x => x.status !== "archived");
    const stalePsych = activePsych.filter(x => {
      const entries = Array.isArray(x.entries) ? x.entries : [];
      const lastDate = entries.length ? entries[entries.length - 1].date : "";
      if (!lastDate) return true;
      return (nowMs - new Date(lastDate).getTime()) / dayMs > 14;
    });

    container.innerHTML = `
      <div class="bento-card">
        <div class="card-head" style="margin-bottom:12px;">
          <div>
            <h3 class="card-title">${t("Требует внимания", "E’tibor talab qiladigan holatlar")}</h3>
            <p class="card-sub">${t("Активные психологические беседы и назначенные задания", "Faol psixologik suhbatlar va biriktirilgan vazifalar")}</p>
          </div>
        </div>
        <div class="attention-grid">
          <div class="attention-card ${activePsych.length ? 'info' : 'ok'}" onclick="activeDiarySubtab='psych'; switchTab('diaries')">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M9 10l.01 0"/><path d="M15 10l.01 0"/><path d="M9.5 15a3.5 3.5 0 0 0 5 0"/></svg>
            </div>
            <div>
              <div class="attention-count">${activePsych.length}</div>
              <div class="attention-label">${t("Активные психологические беседы", "Faol psixologik suhbatlar")}</div>
            </div>
          </div>

          <div class="attention-card ${stalePsych.length ? 'danger' : 'ok'}" onclick="activeDiarySubtab='psych'; switchTab('diaries')">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>
            </div>
            <div>
              <div class="attention-count">${stalePsych.length}</div>
              <div class="attention-label">${t("Беседы без обновлений > 14 дн.", "14 kundan ortiq yangilanmagan suhbatlar")}</div>
            </div>
          </div>

          ${myActiveTasks.length > 0 ? `
          <div class="attention-card warn" onclick="activeChatTabId='tasks'; toggleChatDrawer(true)">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>
            </div>
            <div>
              <div class="attention-count">${myActiveTasks.length}</div>
              <div class="attention-label">${t("Активные задания", "Faol vazifalar")}</div>
            </div>
          </div>` : ""}
        </div>
      </div>
    `;
    return;
  }

  // 2. Для Инспектора
  if (currentUser.role === "inspector") {
    const myPrev = (appState.preventiveLogs || []).filter(x => isUserInvolvedInSession(x, currentUser.id));
    const activePrev = myPrev.filter(x => x.status !== "archived");
    const stalePrev = activePrev.filter(x => {
      const entries = Array.isArray(x.entries) ? x.entries : [];
      const lastDate = entries.length ? entries[entries.length - 1].date : "";
      if (!lastDate) return true;
      return (nowMs - new Date(lastDate).getTime()) / dayMs > 14;
    });

    container.innerHTML = `
      <div class="bento-card">
        <div class="card-head" style="margin-bottom:12px;">
          <div>
            <h3 class="card-title">${t("Требует внимания", "E’tibor talab qiladigan holatlar")}</h3>
            <p class="card-sub">${t("Активные профилактические беседы и назначенные задания", "Faol profilaktik suhbatlar va biriktirilgan vazifalar")}</p>
          </div>
        </div>
        <div class="attention-grid">
          <div class="attention-card ${activePrev.length ? 'info' : 'ok'}" onclick="activeDiarySubtab='preventive'; switchTab('diaries')">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 3a12 12 0 0 0 8.5 3a12 12 0 0 1 -8.5 15a12 12 0 0 1 -8.5 -15a12 12 0 0 0 8.5 -3"/></svg>
            </div>
            <div>
              <div class="attention-count">${activePrev.length}</div>
              <div class="attention-label">${t("Активные профилактические беседы", "Faol profilaktik suhbatlar")}</div>
            </div>
          </div>

          <div class="attention-card ${stalePrev.length ? 'danger' : 'ok'}" onclick="activeDiarySubtab='preventive'; switchTab('diaries')">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>
            </div>
            <div>
              <div class="attention-count">${stalePrev.length}</div>
              <div class="attention-label">${t("Беседы без обновлений > 14 дн.", "14 kundan ortiq yangilanmagan suhbatlar")}</div>
            </div>
          </div>

          ${myActiveTasks.length > 0 ? `
          <div class="attention-card warn" onclick="activeChatTabId='tasks'; toggleChatDrawer(true)">
            <div class="attention-icon">
              <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>
            </div>
            <div>
              <div class="attention-count">${myActiveTasks.length}</div>
              <div class="attention-label">${t("Активные задания", "Faol vazifalar")}</div>
            </div>
          </div>` : ""}
        </div>
      </div>
    `;
    return;
  }

  // 3. Для Тюторов, Руководства и Админа
  const students = getVisibleStudents();

  // Съёмные квартиры без проверки > 30 дней
  const rentStudents = students.filter(s => s.housingType === "rent");
  const overdueRent = rentStudents.filter(s => {
    const log = (appState.rentLogs || []).find(r => r.studentId === s.id);
    if (!log || !log.date) return true;
    return (nowMs - new Date(log.date).getTime()) / dayMs > 30;
  });

  // Комнаты общежития без проверки > 30 дней
  const dormRooms = [...new Set(students.filter(s => s.housingType === "dorm" && String(s.room || "").trim()).map(s => String(s.room).trim()))];
  const overdueDorm = dormRooms.filter(roomNum => {
    const log = (appState.dormLogs || []).find(d => String(d.room || "").trim() === roomNum);
    if (!log || !log.date) return true;
    return (nowMs - new Date(log.date).getTime()) / dayMs > 30;
  });

  // Активный мониторинг без записей > 14 дней
  const scopedMon = (appState.monitoring || []).filter(m => {
    if (m.status !== "active") return false;
    if (isTutorOnly() && m.tutorId !== currentUser.id) return false;
    if (!isTutorOnly() && dashFilters.tutor !== "all" && m.tutorId !== dashFilters.tutor) return false;
    return true;
  });
  const staleMon = scopedMon.filter(m => {
    const entries = Array.isArray(m.entries) ? m.entries : [];
    const lastDate = entries.length ? entries[entries.length - 1].date : "";
    if (!lastDate) return true;
    return (nowMs - new Date(lastDate).getTime()) / dayMs > 14;
  });

  // Незаполненные текстовые поля в карточке студента
  const incompleteSt = students.filter(s => getMissingStudentTextFields(s).length > 0);

  container.innerHTML = `
    <div class="bento-card">
      <div class="card-head" style="margin-bottom:12px;">
        <div>
          <h3 class="card-title">${t("Требует внимания", "E’tibor talab qiladigan holatlar")}</h3>
          <p class="card-sub">${t("Автоматический контроль сроков проверок и полноты базы студентов", "Tekşiruv muddatlari va talabalar bazasi töliqligining avtomatik nazorati")}</p>
        </div>
      </div>
      <div class="attention-grid">
        <div class="attention-card ${overdueRent.length ? 'warn' : 'ok'}" onclick="activeDiarySubtab='rent'; switchTab('diaries')">
          <div class="attention-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M5 12l-2 0l9 -9l9 9l-2 0"/><path d="M5 12v7a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-7"/></svg>
          </div>
          <div>
            <div class="attention-count">${overdueRent.length}</div>
            <div class="attention-label">${t("Съёмные кв. без проверки > 30 дн.", "30 kundan ortiq tekşirilmagan ijaralar")}</div>
          </div>
        </div>

        <div class="attention-card ${overdueDorm.length ? 'warn' : 'ok'}" onclick="openOverdueDormChessboard()">
          <div class="attention-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 21l18 0"/><path d="M5 21v-14l8 -4v18"/><path d="M19 21v-10l-6 -4"/><path d="M9 9l0 .01"/><path d="M9 12l0 .01"/><path d="M9 15l0 .01"/><path d="M9 18l0 .01"/></svg>
          </div>
          <div>
            <div class="attention-count">${overdueDorm.length}</div>
            <div class="attention-label">${t("Общежитие без проверки > 30 дн.", "30 kundan ortiq tekşirilmagan yotoqxona")}</div>
          </div>
        </div>

        <div class="attention-card ${staleMon.length ? 'danger' : 'ok'}" onclick="openForgottenCasesModal()">
          <div class="attention-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 9v4"/><path d="M10.363 3.591l-8.106 13.534a1.914 1.914 0 0 0 1.636 2.871h16.214a1.914 1.914 0 0 0 1.636 -2.87l-8.106 -13.536a1.914 1.914 0 0 0 -3.274 0z"/><path d="M12 16h.01"/></svg>
          </div>
          <div>
            <div class="attention-count">${staleMon.length}</div>
            <div class="attention-label">${t("Мониторинг без обновлений > 14 дн.", "14 kundan ortiq yangilanmagan monitoring")}</div>
          </div>
        </div>

        <div class="attention-card ${incompleteSt.length ? 'info' : 'ok'}" onclick="switchTab('students', 'all')">
          <div class="attention-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12h6"/><path d="M9 16h6"/></svg>
          </div>
          <div>
            <div class="attention-count">${incompleteSt.length}</div>
            <div class="attention-label">${t("Неполные карточки (ПИНФЛ / адрес / родители)", "Töliq töldirilmagan kartalar (JŞŞIR / manzil / ota-ona)")}</div>
          </div>
        </div>

        ${myActiveTasks.length > 0 ? `
        <div class="attention-card warn" onclick="activeChatTabId='tasks'; toggleChatDrawer(true)">
          <div class="attention-icon">
            <svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l2 2l4 -4"/></svg>
          </div>
          <div>
            <div class="attention-count">${myActiveTasks.length}</div>
            <div class="attention-label">${t("Активные задания", "Faol vazifalar")}</div>
          </div>
        </div>` : ""}
      </div>
    </div>
  `;
}

// ==================== АВТОМАТИЧЕСКИЙ KPI-РЕЙТИНГ ТЮТОРОВ, ПСИХОЛОГОВ И ИНСПЕКТОРОВ ====================
function computeTutorKpiMetrics(tutor) {
  const uid = tutor.id;
  const stList = (appState.students || []).filter(s => s.tutorId === uid);
  const stCount = stList.length;

  // 1. Полнота базы студентов (до 20 б.)
  let filledScore = 0;
  if (stCount > 0) {
    let sumRatio = 0;
    stList.forEach(s => {
      let pts = 0;
      if (String(s.phone || "").trim()) pts += 0.25;
      if (String(s.region || "").trim()) pts += 0.25;
      if (s.housingType === "dorm" ? String(s.room || "").trim() : String(s.address || "").trim()) pts += 0.25;
      if (Array.isArray(s.family) && s.family.some(f => String(f.phone || "").trim())) pts += 0.25;
      sumRatio += pts;
    });
    filledScore = Math.round((sumRatio / stCount) * 20);
  }

  // 2. Информационная работа — посты в Telegram (до 20 б.)
  const postsCount = (appState.tgPosts || []).filter(p =>
    p.authorId === uid || (p.collaborators || []).some(c => c.type === "user" && c.id === uid)
  ).length;
  const postsScore = Math.min(20, postsCount * 4);

  // 3. Контроль проживания — проверки общежитий и съёмных квартир (до 20 б.)
  const dormCount = (appState.dormLogs || []).filter(d => d.tutorId === uid).length;
  const rentCount = (appState.rentLogs || []).filter(r => r.tutorId === uid).length;
  const housingChecks = dormCount + rentCount;
  const housingScore = Math.min(20, housingChecks * 5);

  // 4. Индивидуальная работа — родители + мониторинг (до 20 б.)
  const pmCount = (appState.parentMeetings || []).filter(m => m.tutorId === uid).reduce((acc, m) => acc + getParentMeetingEntries(m).length, 0);
  const monEntriesCount = (appState.monitoring || [])
    .filter(m => m.tutorId === uid)
    .reduce((acc, m) => acc + ((m.entries || []).length), 0);
  const indivScore = Math.min(20, (pmCount + monEntriesCount) * 4);

  // 5. Исполнительская дисциплина — выполненные задания в чате (до 20 б.)
  const myTasks = (appState.tasks || []).filter(tk => Array.isArray(tk.assignees) && tk.assignees.includes(uid));
  const doneTasks = myTasks.filter(tk => tk.status === "completed").length;
  const tasksScore = myTasks.length === 0 ? 20 : Math.round((doneTasks / myTasks.length) * 20);

  const total = Math.min(100, filledScore + postsScore + housingScore + indivScore + tasksScore);
  const bonus = total >= 86 ? "+20%" : (total >= 71 ? "+10%" : "0%");
  const bonusClass = total >= 86 ? "high" : (total >= 71 ? "mid" : "low");

  return {
    tutor,
    stCount,
    postsCount,
    housingChecks,
    indivCount: pmCount + monEntriesCount,
    doneTasks,
    totalTasks: myTasks.length,
    filledScore,
    postsScore,
    housingScore,
    indivScore,
    tasksScore,
    total,
    bonus,
    bonusClass
  };
}

function computeSpecialistKpiMetrics(user, kind) {
  const uid = user.id;
  const stateKey = kind === "psych" ? "psychLogs" : "preventiveLogs";
  const logs = (appState[stateKey] || []).filter(x => isUserInvolvedInSession(x, uid));
  const sessionsCount = logs.reduce((acc, rec) => {
    const entries = Array.isArray(rec.entries) ? rec.entries : [];
    const matched = entries.filter(e =>
      e && (e.authorId === uid || (Array.isArray(e.collaborators) && e.collaborators.some(c => c && c.type === "user" && c.id === uid)))
    ).length;
    return acc + Math.max(matched, rec.authorId === uid ? 1 : 0);
  }, 0);
  // 1. Беседы (до 40 б., 5 б. за беседу)
  const sessionsScore = Math.min(40, sessionsCount * 5);

  // 2. Посты в Telegram (до 30 б., 6 б. за пост)
  const postsCount = (appState.tgPosts || []).filter(p =>
    p.authorId === uid || (p.collaborators || []).some(c => c.type === "user" && c.id === uid)
  ).length;
  const postsScore = Math.min(30, postsCount * 6);

  // 3. Выполнение заданий (до 30 б.)
  const myTasks = (appState.tasks || []).filter(tk => Array.isArray(tk.assignees) && tk.assignees.includes(uid));
  const doneTasks = myTasks.filter(tk => tk.status === "completed").length;
  const tasksScore = myTasks.length === 0 ? 30 : Math.round((doneTasks / myTasks.length) * 30);

  const total = Math.min(100, sessionsScore + postsScore + tasksScore);
  const bonus = total >= 86 ? "+20%" : (total >= 71 ? "+10%" : "0%");
  const bonusClass = total >= 86 ? "high" : (total >= 71 ? "mid" : "low");

  return {
    user,
    sessionsCount,
    sessionsScore,
    postsCount,
    postsScore,
    doneTasks,
    totalTasks: myTasks.length,
    tasksScore,
    total,
    bonus,
    bonusClass
  };
}

function computeCustomRoleKpiMetrics(user) {
  const uid = user.id;
  const postsCount = (appState.tgPosts || []).filter(p =>
    p.authorId === uid || (Array.isArray(p.collaborators) && p.collaborators.some(c => c && c.type === "user" && c.id === uid))
  ).length;
  const postsScore = Math.min(40, postsCount * 8);

  let diariesCount = 0;
  [appState.monitoring, appState.parentMeetings, appState.dormLogs, appState.rentLogs, appState.psychLogs, appState.preventiveLogs].forEach(arr => {
    (arr || []).forEach(rec => {
      if (isUserInvolvedInLog(rec, uid)) diariesCount++;
    });
  });
  const diariesScore = Math.min(30, diariesCount * 5);

  const myTasks = (appState.tasks || []).filter(tk => Array.isArray(tk.assignees) && tk.assignees.includes(uid));
  const doneTasks = myTasks.filter(tk => tk.status === "completed").length;
  const tasksScore = myTasks.length === 0 ? 30 : Math.round((doneTasks / myTasks.length) * 30);

  const total = Math.min(100, postsScore + diariesScore + tasksScore);
  const bonus = total >= 86 ? "+20%" : (total >= 71 ? "+10%" : "0%");
  const bonusClass = total >= 86 ? "high" : (total >= 71 ? "mid" : "low");

  return {
    user,
    postsCount,
    postsScore,
    diariesCount,
    diariesScore,
    doneTasks,
    totalTasks: myTasks.length,
    tasksScore,
    total,
    bonus,
    bonusClass
  };
}

function renderTutorKpiRating() {
  const container = document.getElementById("tutorKpiRatingContainer");
  if (!container || !currentUser) return;
  const ptsUnit = t("б.", "b.");

  // 1. Личная сводка KPI для Тютора
  if (currentUser.role === "tutor") {
    const m = computeTutorKpiMetrics(currentUser);
    const barColor = m.total >= 86 ? "#10b981" : (m.total >= 71 ? "#2563eb" : "#f59e0b");
    container.innerHTML = `
      <div class="bento-card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("Мой KPI-рейтинг", "Mening KPI reytingim")}</h3>
            <p class="card-sub">${t("Автоматический расчёт эффективности тюторской деятельности по 100-балльной шкале", "Tyutorlik faoliyati samaradorligining 100 ballik şkala böyiça avtomatik hisobi")}</p>
          </div>
          <div style="display:flex; align-items:center; gap:10px;">
            <span style="font-size:22px; font-weight:800; color:${barColor};">${m.total} / 100</span>
          </div>
        </div>
        <div class="kpi-personal-grid">
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Полнота базы", "Baza töliqligi")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.filledScore} / 20</div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Посты Telegram", "Telegram postlari")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.postsScore} / 20</div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Проверки жилья", "Turar joy tekşiruvi")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.housingScore} / 20</div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Родители и монитор.", "Ota-ona va monitoring")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.indivScore} / 20</div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Задания в чате", "Vazifalar ijrosi")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.tasksScore} / 20</div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // 2. Личная сводка KPI для Психолога и Инспектора
  if (currentUser.role === "psychologist" || currentUser.role === "inspector") {
    const isPsych = currentUser.role === "psychologist";
    const m = computeSpecialistKpiMetrics(currentUser, isPsych ? "psych" : "preventive");
    const barColor = m.total >= 86 ? "#10b981" : (m.total >= 71 ? "#2563eb" : "#f59e0b");
    container.innerHTML = `
      <div class="bento-card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${isPsych ? t("Мой KPI-рейтинг (Психолог)", "Mening KPI reytingim (Psixolog)") : t("Мой KPI-рейтинг (Инспектор)", "Mening KPI reytingim (Inspektor)")}</h3>
            <p class="card-sub">${isPsych ? t("Оценка по психологическим беседам, постам Telegram и заданиям", "Psixologik suhbatlar, Telegram postlari va vazifalar böyiça baholaş") : t("Оценка по профилактическим беседам, постам Telegram и заданиям", "Profilaktik suhbatlar, Telegram postlari va vazifalar böyiça baholaş")}</p>
          </div>
          <span style="font-size:22px; font-weight:800; color:${barColor};">${m.total} / 100</span>
        </div>
        <div class="kpi-personal-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
          <div class="kpi-crit-box">
            <div class="st-meta">${isPsych ? t("Психологические беседы", "Psixologik suhbatlar") : t("Профилактические беседы", "Profilaktik suhbatlar")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.sessionsScore} / 40 <span class="st-meta" style="font-size:12px;">(${m.sessionsCount})</span></div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Посты Telegram", "Telegram postlari")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.postsScore} / 30 <span class="st-meta" style="font-size:12px;">(${m.postsCount})</span></div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Выполнение заданий", "Vazifalar ijrosi")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.tasksScore} / 30 <span class="st-meta" style="font-size:12px;">(${m.doneTasks}/${m.totalTasks})</span></div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  // 2.5. Личная сводка KPI для Женского совета и всех новых (кастомных) ролей
  if (!isLeadershipRole()) {
    const m = computeCustomRoleKpiMetrics(currentUser);
    const barColor = m.total >= 86 ? "#10b981" : (m.total >= 71 ? "#2563eb" : "#f59e0b");
    const roleLabel = localizeRoleTitle(currentUser.role, currentUser.roleTitle);

    container.innerHTML = `
      <div class="bento-card">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("Мой KPI-рейтинг", "Mening KPI reytingim")} (${roleLabel})</h3>
            <p class="card-sub">${t("Личная статистика по постам Telegram, участию в дневниках и выполнению заданий", "Telegram postlari, kundaliklarda iştirok va vazifalar ijrosi böyiça şaxsiy statistika")}</p>
          </div>
          <span style="font-size:22px; font-weight:800; color:${barColor};">${m.total} / 100</span>
        </div>
        <div class="kpi-personal-grid" style="grid-template-columns: repeat(3, minmax(0, 1fr));">
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Посты Telegram", "Telegram postlari")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.postsScore} / 40 <span class="st-meta" style="font-size:12px;">(${m.postsCount})</span></div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Дневники и беседы", "Kundalik va suhbatlar")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.diariesScore} / 30 <span class="st-meta" style="font-size:12px;">(${m.diariesCount})</span></div>
          </div>
          <div class="kpi-crit-box">
            <div class="st-meta">${t("Выполнение заданий", "Vazifalar ijrosi")}</div>
            <div style="font-size:18px; font-weight:800; margin-top:4px;">${m.tasksScore} / 30 <span class="st-meta" style="font-size:12px;">(${m.doneTasks}/${m.totalTasks})</span></div>
          </div>
        </div>
      </div>
    `;
    return;
  }

  const showBonus = Boolean(currentUser && currentUser.showKpiBonus);
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const psychologists = (appState.users || []).filter(u => u.role === "psychologist");
  const inspectors = (appState.users || []).filter(u => u.role === "inspector");

  let html = "";

  // Таблица 1: Тюторы (с добавленным столбцом Задания)
  if (tutors.length) {
    const rows = tutors.map(computeTutorKpiMetrics).sort((a, b) => b.total - a.total);
    html += `
      <div class="bento-card mb-16">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("KPI-рейтинг тюторов", "Tyutorlar KPI reytingi")}</h3>
            <p class="card-sub">${t("100-балльная оценка: полнота базы, Telegram, проверки жилья, дневники и задания", "100 ballik baholaş: baza töliqligi, Telegram, turar joy tekşiruvi, kundaliklar va vazifalar")}</p>
          </div>
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <button type="button" class="btn-dark" style="height:40px;" onclick="captureMonthlyKpiSnapshot()" title="${t("Сохранить текущие баллы KPI в историю за этот месяц", "Joriy oy KPI natijalarini tarixga saqlaş")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 8v4l3 3"/><path d="M3.05 11a9 9 0 1 1 .5 4m-.5 5v-5h5"/></svg>
              <span>${t("Снимок KPI месяца", "Oylik KPI saqlaş")}</span>
            </button>
            <button type="button" class="btn-orange" style="height:40px;" onclick="openManagementSummaryModal()">
              <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5h-2a2 2 0 0 0 -2 2v12a2 2 0 0 0 2 2h10a2 2 0 0 0 2 -2v-12a2 2 0 0 0 -2 -2h-2"/><path d="M9 3m0 2a2 2 0 0 1 2 -2h2a2 2 0 0 1 2 2v0a2 2 0 0 1 -2 2h-2a2 2 0 0 1 -2 -2z"/><path d="M9 12l.01 0"/><path d="M13 12l2 0"/><path d="M9 16l.01 0"/><path d="M13 16l2 0"/></svg>
              <span>${t("Сводка за период", "Davr hisoboti")}</span>
            </button>
            <button type="button" class="btn-export" style="height:40px;" onclick="exportTutorKpiRatingExcel()" title="${t("Скачать таблицу KPI в Excel", "KPI jadvalini Excel formatida yuklab oliş")}">
            ${getBrandIconSvg("excel", 18, 18)}
            <span>${t("Excel / CSV", "Excel / CSV")}</span>
          </button>
          </div>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("Тютор", "Tyutor")}</th>
                <th>${t("Студенты", "Talabalar")}</th>
                <th>${t("Посты", "Postlar")}</th>
                <th>${t("Жильё", "Turar joy")}</th>
                <th>${t("Дневники", "Kundalik")}</th>
                <th>${t("Задания", "Vazifalar")}</th>
                <th>${t("Итоговый KPI", "Yakuniy KPI")}</th>
                ${showBonus ? `<th>${t("Надбавка", "Ustama")}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${rows.map((r, idx) => {
                const barColor = r.total >= 86 ? "#10b981" : (r.total >= 71 ? "#2563eb" : "#f59e0b");
                return `
                  <tr>
                    <td><strong>${idx + 1}</strong></td>
                    <td>${renderUserBadgeHtml(r.tutor, { clickable: true, extraClass: "kpi-user-pill-trigger", onclick: `openKpiUserPopover(event, '${r.tutor.id}')` })}</td>
                    <td>${r.stCount} <span class="st-meta">(${r.filledScore} ${ptsUnit})</span></td>
                    <td>${r.postsCount} <span class="st-meta">(${r.postsScore} ${ptsUnit})</span></td>
                    <td>${r.housingChecks} <span class="st-meta">(${r.housingScore} ${ptsUnit})</span></td>
                    <td>${r.indivCount} <span class="st-meta">(${r.indivScore} ${ptsUnit})</span></td>
                    <td>${r.doneTasks}/${r.totalTasks} <span class="st-meta">(${r.tasksScore} ${ptsUnit})</span></td>
                    <td style="white-space:nowrap;">
                      <div class="kpi-bar-track"><div class="kpi-bar-fill" style="width:${r.total}%; background:${barColor};"></div></div>
                      <strong>${r.total}</strong>
                    </td>
                    ${showBonus ? `<td><span class="kpi-bonus-pill ${r.bonusClass}">${r.bonus}</span></td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Таблица 2: Психологи
  if (psychologists.length) {
    const pRows = psychologists.map(u => computeSpecialistKpiMetrics(u, "psych")).sort((a, b) => b.total - a.total);
    html += `
      <div class="bento-card mb-16">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("KPI-рейтинг психологов", "Psixologlar KPI reytingi")}</h3>
            <p class="card-sub">${t("Оценка по психологическим беседам (включая партнерство), постам Telegram и заданиям", "Psixologik suhbatlar (hamkorlik bilan), Telegram postlari va vazifalar böyiça baholaş")}</p>
          </div>
          <button type="button" class="btn-export" style="height:40px;" onclick="exportRoleKpiExcel('psychologist')" title="${t("Скачать таблицу KPI в Excel", "KPI jadvalini Excel formatida yuklab oliş")}">
            ${getBrandIconSvg("excel", 18, 18)}
            <span>${t("Excel / CSV", "Excel / CSV")}</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("Психолог", "Psixolog")}</th>
                <th>${t("Психологические беседы", "Psixologik suhbatlar")}</th>
                <th>${t("Посты Telegram", "Telegram postlari")}</th>
                <th>${t("Задания", "Vazifalar")}</th>
                <th>${t("Итоговый KPI", "Yakuniy KPI")}</th>
                ${showBonus ? `<th>${t("Надбавка", "Ustama")}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${pRows.map((r, idx) => {
                const barColor = r.total >= 86 ? "#10b981" : (r.total >= 71 ? "#2563eb" : "#f59e0b");
                return `
                  <tr>
                    <td><strong>${idx + 1}</strong></td>
                    <td>${renderUserBadgeHtml(r.user, { clickable: true, extraClass: "kpi-user-pill-trigger", onclick: `openKpiUserPopover(event, '${r.user.id}')` })}</td>
                    <td>${r.sessionsCount} <span class="st-meta">(${r.sessionsScore} ${ptsUnit})</span></td>
                    <td>${r.postsCount} <span class="st-meta">(${r.postsScore} ${ptsUnit})</span></td>
                    <td>${r.doneTasks}/${r.totalTasks} <span class="st-meta">(${r.tasksScore} ${ptsUnit})</span></td>
                    <td style="white-space:nowrap;">
                      <div class="kpi-bar-track"><div class="kpi-bar-fill" style="width:${r.total}%; background:${barColor};"></div></div>
                      <strong>${r.total}</strong>
                    </td>
                    ${showBonus ? `<td><span class="kpi-bonus-pill ${r.bonusClass}">${r.bonus}</span></td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Таблица 3: Инспекторы
  if (inspectors.length) {
    const iRows = inspectors.map(u => computeSpecialistKpiMetrics(u, "preventive")).sort((a, b) => b.total - a.total);
    html += `
      <div class="bento-card mb-16">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("KPI-рейтинг инспекторов", "Inspektorlar KPI reytingi")}</h3>
            <p class="card-sub">${t("Оценка по профилактическим беседам (включая партнерство), постам Telegram и заданиям", "Profilaktik suhbatlar (hamkorlik bilan), Telegram postlari va vazifalar böyiça baholaş")}</p>
          </div>
          <button type="button" class="btn-export" style="height:40px;" onclick="exportRoleKpiExcel('inspector')" title="${t("Скачать таблицу KPI в Excel", "KPI jadvalini Excel formatida yuklab oliş")}">
            ${getBrandIconSvg("excel", 18, 18)}
            <span>${t("Excel / CSV", "Excel / CSV")}</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("Инспектор", "Inspektor")}</th>
                <th>${t("Профилактические беседы", "Profilaktik suhbatlar")}</th>
                <th>${t("Посты Telegram", "Telegram postlari")}</th>
                <th>${t("Задания", "Vazifalar")}</th>
                <th>${t("Итоговый KPI", "Yakuniy KPI")}</th>
                ${showBonus ? `<th>${t("Надбавка", "Ustama")}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${iRows.map((r, idx) => {
                const barColor = r.total >= 86 ? "#10b981" : (r.total >= 71 ? "#2563eb" : "#f59e0b");
                return `
                  <tr>
                    <td><strong>${idx + 1}</strong></td>
                    <td>${renderUserBadgeHtml(r.user, { clickable: true, extraClass: "kpi-user-pill-trigger", onclick: `openKpiUserPopover(event, '${r.user.id}')` })}</td>
                    <td>${r.sessionsCount} <span class="st-meta">(${r.sessionsScore} ${ptsUnit})</span></td>
                    <td>${r.postsCount} <span class="st-meta">(${r.postsScore} ${ptsUnit})</span></td>
                    <td>${r.doneTasks}/${r.totalTasks} <span class="st-meta">(${r.tasksScore} ${ptsUnit})</span></td>
                    <td style="white-space:nowrap;">
                      <div class="kpi-bar-track"><div class="kpi-bar-fill" style="width:${r.total}%; background:${barColor};"></div></div>
                      <strong>${r.total}</strong>
                    </td>
                    ${showBonus ? `<td><span class="kpi-bonus-pill ${r.bonusClass}">${r.bonus}</span></td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  }

  // Таблицы 4+: Женский совет и все созданные кастомные роли
  const excludedRoles = new Set(["admin", "management", "tutor", "psychologist", "inspector"]);
  const extraRoles = getAllRoles().filter(r => !excludedRoles.has(r.value));
  extraRoles.forEach(roleObj => {
    const roleUsers = (appState.users || []).filter(u => u.role === roleObj.value);
    if (!roleUsers.length) return;
    const rRows = roleUsers.map(computeCustomRoleKpiMetrics).sort((a, b) => b.total - a.total);
    const safeRoleVal = String(roleObj.value).replace(/'/g, "\'");
    html += `
      <div class="bento-card mb-16">
        <div class="card-head">
          <div>
            <h3 class="card-title">${t("KPI-рейтинг", "KPI reytingi")}: ${roleObj.label}</h3>
            <p class="card-sub">${t("Оценка по постам Telegram, участию в дневниках/беседах и выполнению заданий", "Telegram postlari, kundalik/suhbatlarda iştirok va vazifalar ijrosi böyiça baholaş")}</p>
          </div>
          <button type="button" class="btn-export" style="height:40px;" onclick="exportRoleKpiExcel('${safeRoleVal}')" title="${t("Скачать таблицу KPI в Excel", "KPI jadvalini Excel formatida yuklab oliş")}">
            ${getBrandIconSvg("excel", 18, 18)}
            <span>${t("Excel / CSV", "Excel / CSV")}</span>
          </button>
        </div>
        <div class="table-responsive">
          <table class="data-table">
            <thead>
              <tr>
                <th>#</th>
                <th>${t("Сотрудник", "Xodim")}</th>
                <th>${t("Посты Telegram", "Telegram postlari")}</th>
                <th>${t("Дневники и беседы", "Kundalik va suhbatlar")}</th>
                <th>${t("Задания", "Vazifalar")}</th>
                <th>${t("Итоговый KPI", "Yakuniy KPI")}</th>
                ${showBonus ? `<th>${t("Надбавка", "Ustama")}</th>` : ""}
              </tr>
            </thead>
            <tbody>
              ${rRows.map((r, idx) => {
                const barColor = r.total >= 86 ? "#10b981" : (r.total >= 71 ? "#2563eb" : "#f59e0b");
                return `
                  <tr>
                    <td><strong>${idx + 1}</strong></td>
                    <td>${renderUserBadgeHtml(r.user, { clickable: true, extraClass: "kpi-user-pill-trigger", onclick: `openKpiUserPopover(event, '${r.user.id}')` })}</td>
                    <td>${r.postsCount} <span class="st-meta">(${r.postsScore} ${ptsUnit})</span></td>
                    <td>${r.diariesCount} <span class="st-meta">(${r.diariesScore} ${ptsUnit})</span></td>
                    <td>${r.doneTasks}/${r.totalTasks} <span class="st-meta">(${r.tasksScore} ${ptsUnit})</span></td>
                    <td style="white-space:nowrap;">
                      <div class="kpi-bar-track"><div class="kpi-bar-fill" style="width:${r.total}%; background:${barColor};"></div></div>
                      <strong>${r.total}</strong>
                    </td>
                    ${showBonus ? `<td><span class="kpi-bonus-pill ${r.bonusClass}">${r.bonus}</span></td>` : ""}
                  </tr>
                `;
              }).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `;
  });

  container.innerHTML = html;
}

function sanitizeExcelSheetName(name, usedSet) {
  let clean = String(name || "Sheet").replace(/[\\/\?\*\[\]:]/g, "_").trim().slice(0, 28) || "Sheet";
  let candidate = clean;
  let n = 2;
  while (usedSet && usedSet.has(candidate.toLowerCase())) {
    candidate = `${clean.slice(0, 25)}_${n++}`;
  }
  if (usedSet) usedSet.add(candidate.toLowerCase());
  return candidate;
}

function exportRoleKpiExcel(roleValue) {
  if (typeof XLSX === "undefined") {
    showToast(t("Библиотека Excel загружается, попробуйте через пару секунд", "Excel kutubxonasi yuklanmoqda, biroz kuting"));
    return;
  }
  const roleUsers = (appState.users || []).filter(u => u.role === roleValue);
  if (!roleUsers.length) {
    showToast(t("Нет данных для выгрузки", "Yuklab oliş uçun ma’lumotlar yöq"));
    return;
  }

  const showBonusCol = Boolean(currentUser && currentUser.showKpiBonus);
  const roleMeta = getRoleMeta(roleValue);
  const isSpec = (roleValue === "psychologist" || roleValue === "inspector");
  const sheetData = [];

  if (isSpec) {
    const isPsych = roleValue === "psychologist";
    const rows = roleUsers.map(u => computeSpecialistKpiMetrics(u, isPsych ? "psych" : "preventive")).sort((a, b) => b.total - a.total);
    const headers = [
      "#",
      roleMeta.label,
      isPsych ? t("Психологические беседы", "Psixologik suhbatlar") : t("Профилактические беседы", "Profilaktik suhbatlar"),
      t("Баллы за беседы (40)", "Suhbatlar balli (40)"),
      t("Посты Telegram", "Telegram postlari"),
      t("Баллы за посты (30)", "Postlar balli (30)"),
      t("Выполнено заданий", "Bajarilgan vazifalar"),
      t("Баллы за задания (30)", "Vazifalar balli (30)"),
      t("Итоговый KPI", "Yakuniy KPI")
    ];
    if (showBonusCol) headers.push(t("Надбавка", "Ustama"));
    sheetData.push(headers);
    rows.forEach((r, idx) => {
      const rowArr = [idx + 1, r.user.name, r.sessionsCount, r.sessionsScore, r.postsCount, r.postsScore, `${r.doneTasks}/${r.totalTasks}`, r.tasksScore, r.total];
      if (showBonusCol) rowArr.push(r.bonus);
      sheetData.push(rowArr);
    });
  } else {
    const rows = roleUsers.map(computeCustomRoleKpiMetrics).sort((a, b) => b.total - a.total);
    const headers = [
      "#",
      t("Сотрудник", "Xodim"),
      t("Посты Telegram", "Telegram postlari"),
      t("Баллы за посты (40)", "Postlar balli (40)"),
      t("Дневники и беседы", "Kundalik va suhbatlar"),
      t("Баллы за дневники (30)", "Kundalik balli (30)"),
      t("Выполнено заданий", "Bajarilgan vazifalar"),
      t("Баллы за задания (30)", "Vazifalar balli (30)"),
      t("Итоговый KPI", "Yakuniy KPI")
    ];
    if (showBonusCol) headers.push(t("Надбавка", "Ustama"));
    sheetData.push(headers);
    rows.forEach((r, idx) => {
      const rowArr = [idx + 1, r.user.name, r.postsCount, r.postsScore, r.diariesCount, r.diariesScore, `${r.doneTasks}/${r.totalTasks}`, r.tasksScore, r.total];
      if (showBonusCol) rowArr.push(r.bonus);
      sheetData.push(rowArr);
    });
  }

  const wb = XLSX.utils.book_new();
  const sheetName = sanitizeExcelSheetName(`KPI_${roleMeta.label}`);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sheetData), sheetName);

  const dateStr = new Date().toISOString().slice(0, 10);
  const safeFileRole = String(roleMeta.label || roleValue).replace(/[^\wЀ-ӿ-]+/g, "_").slice(0, 32);
  XLSX.writeFile(wb, `MyTutors_KPI_${safeFileRole}_${dateStr}.xlsx`);
  showToast(t("Таблица KPI скачана в Excel", "KPI jadvali Excel formatida yuklab olindi"));
}

// ==================== СВОДНЫЙ ОФИЦИАЛЬНЫЙ ОТЧЁТ В 1 КЛИК (EXCEL .XLSX) ====================
function exportSummaryExcelReport() {
  if (typeof XLSX === "undefined") {
    showToast(t("Библиотека Excel загружается, попробуйте через пару секунд", "Excel kutubxonasi yuklanmoqda, biroz kuting"));
    return;
  }
  const students = getVisibleStudents();
  const wb = XLSX.utils.book_new();

  // Лист 1: Сводка по группам (Жильё и Пол)
  const groups = [...new Set(students.map(s => s.group).filter(Boolean))].sort();
  const sheet1Data = [
    [t("Группа", "Guruh"), t("Всего", "Jami"), t("М", "E"), t("Ж", "A"), t("Общежитие", "Yotoqxona"), t("Съёмная кв.", "Ijara"), t("У родственников", "Qarindoş"), t("Свой дом", "Öz uyi"), t("Работают", "Işlaydi")]
  ];
  groups.forEach(g => {
    const gs = students.filter(s => s.group === g);
    sheet1Data.push([
      g,
      gs.length,
      gs.filter(s => s.gender === "М").length,
      gs.filter(s => s.gender === "Ж").length,
      gs.filter(s => s.housingType === "dorm").length,
      gs.filter(s => s.housingType === "rent").length,
      gs.filter(s => s.housingType === "relatives").length,
      gs.filter(s => s.housingType === "own").length,
      gs.filter(s => s.employed === true).length
    ]);
  });
  sheet1Data.push([
    t("ИТОГО", "JAMI"),
    students.length,
    students.filter(s => s.gender === "М").length,
    students.filter(s => s.gender === "Ж").length,
    students.filter(s => s.housingType === "dorm").length,
    students.filter(s => s.housingType === "rent").length,
    students.filter(s => s.housingType === "relatives").length,
    students.filter(s => s.housingType === "own").length,
    students.filter(s => s.employed === true).length
  ]);
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sheet1Data), "Groups_Housing");

  // Лист 2: Соцреестр и Волонтёрство по курсам
  const sheet2Data = [
    [t("Курс", "Kurs"), t("Всего студентов", "Jami talabalar"), t("Соцреестр", "Ijtimoiy reestr"), t("Волонтёры", "Volontyorlar"), t("Грант", "Grant"), t("Контракт", "Kontrakt")]
  ];
  ["1", "2", "3", "4"].forEach(c => {
    const cs = students.filter(s => String(s.course) === c);
    if (!cs.length) return;
    sheet2Data.push([
      `${c} ${t("курс", "kurs")}`,
      cs.length,
      cs.filter(s => Array.isArray(s.social) && s.social.length > 0).length,
      cs.filter(s => getStudentVolunteers(s).length > 0).length,
      cs.filter(s => s.studyForm && s.studyForm !== "contract").length,
      cs.filter(s => !s.studyForm || s.studyForm === "contract").length
    ]);
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sheet2Data), "Courses_Social");

  // Лист 3: KPI-рейтинг тюторов (ПКМ №656)
  const tutors = isTutorOnly() ? [currentUser] : (appState.users || []).filter(u => u.role === "tutor");
  const kpiRows = tutors.map(computeTutorKpiMetrics).sort((a, b) => b.total - a.total);
  const showBonusCol = Boolean(currentUser && currentUser.showKpiBonus);
  const kpiHead = ["№", t("Тютор", "Tyutor"), t("Студенты", "Talabalar"), t("Полнота (20)", "Töliqlik (20)"), t("Telegram (20)", "Telegram (20)"), t("Жильё (20)", "Turar joy (20)"), t("Дневники (20)", "Kundalik (20)"), t("Задания (20)", "Vazifalar (20)"), t("Итого KPI", "Jami KPI")];
  if (showBonusCol) kpiHead.push(t("Надбавка", "Ustama"));
  const sheet3Data = [kpiHead];
  kpiRows.forEach((r, i) => {
    const rowArr = [i + 1, r.tutor.name, r.stCount, r.filledScore, r.postsScore, r.housingScore, r.indivScore, r.tasksScore, r.total];
    if (showBonusCol) rowArr.push(r.bonus);
    sheet3Data.push(rowArr);
  });
  XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(sheet3Data), "KPI_Rating_656");

  // Дополнительные листы KPI (Психологи, Инспекторы, Женский совет и кастомные роли) для руководства/админа
  if (isLeadershipRole()) {
    const usedSheetNames = new Set(["groups_housing", "courses_social", "kpi_rating_656"]);
    const appendSpecSheet = (roleKey, kind, defaultName) => {
      const usersList = (appState.users || []).filter(u => u.role === roleKey);
      if (!usersList.length) return;
      const meta = getRoleMeta(roleKey);
      const sRows = usersList.map(u => computeSpecialistKpiMetrics(u, kind)).sort((a, b) => b.total - a.total);
      const head = ["№", meta.label, kind === "psych" ? t("Психол. беседы (40)", "Psix. suhbat (40)") : t("Проф. беседы (40)", "Prof. suhbat (40)"), t("Telegram (30)", "Telegram (30)"), t("Задания (30)", "Vazifalar (30)"), t("Итого KPI", "Jami KPI")];
      if (showBonusCol) head.push(t("Надбавка", "Ustama"));
      const data = [head];
      sRows.forEach((r, i) => {
        const arr = [i + 1, r.user.name, `${r.sessionsCount} (${r.sessionsScore})`, `${r.postsCount} (${r.postsScore})`, `${r.doneTasks}/${r.totalTasks} (${r.tasksScore})`, r.total];
        if (showBonusCol) arr.push(r.bonus);
        data.push(arr);
      });
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), sanitizeExcelSheetName(defaultName, usedSheetNames));
    };

    appendSpecSheet("psychologist", "psych", "KPI_Psychologists");
    appendSpecSheet("inspector", "preventive", "KPI_Inspectors");

    const excludedRoles = new Set(["admin", "management", "tutor", "psychologist", "inspector"]);
    getAllRoles().filter(r => !excludedRoles.has(r.value)).forEach(roleObj => {
      const usersList = (appState.users || []).filter(u => u.role === roleObj.value);
      if (!usersList.length) return;
      const rRows = usersList.map(computeCustomRoleKpiMetrics).sort((a, b) => b.total - a.total);
      const head = ["№", t("Сотрудник", "Xodim"), t("Telegram (40)", "Telegram (40)"), t("Дневники (30)", "Kundalik (30)"), t("Задания (30)", "Vazifalar (30)"), t("Итого KPI", "Jami KPI")];
      if (showBonusCol) head.push(t("Надбавка", "Ustama"));
      const data = [head];
      rRows.forEach((r, i) => {
        const arr = [i + 1, r.user.name, `${r.postsCount} (${r.postsScore})`, `${r.diariesCount} (${r.diariesScore})`, `${r.doneTasks}/${r.totalTasks} (${r.tasksScore})`, r.total];
        if (showBonusCol) arr.push(r.bonus);
        data.push(arr);
      });
      XLSX.utils.book_append_sheet(wb, XLSX.utils.aoa_to_sheet(data), sanitizeExcelSheetName(`KPI_${roleObj.label}`, usedSheetNames));
    });
  }

  const dateStr = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `MyTutors_Summary_Report_${dateStr}.xlsx`);
  showToast(t("Сводный отчёт Excel сформирован и скачан", "Yiğma Excel hisobot yuklab olindi"));
}

// ==================== ИМПОРТ СТУДЕНТОВ НАПРЯМУЮ ИЗ EXCEL (HEMIS .XLSX / .CSV) ====================
function handleHemisExcelDrop(e) {
  e.preventDefault();
  const dz = document.getElementById("hemisDropzone");
  if (dz) dz.classList.remove("dragover");
  const file = e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0];
  if (file) handleHemisExcelFile(file);
}

function handleHemisExcelFile(file) {
  if (!file) return;
  if (typeof XLSX === "undefined") {
    showToast(t("Библиотека Excel не загружена", "Excel kutubxonasi yuklanmadi"));
    return;
  }
  const statusEl = document.getElementById("hemisExcelStatus");
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type: "array" });
      const firstSheet = wb.Sheets[wb.SheetNames[0]];
      const rows = XLSX.utils.sheet_to_json(firstSheet, { defval: "" });
      if (!rows.length) {
        showToast(t("Файл пустой", "Fayl böş"));
        return;
      }

      const pickCol = (row, patterns) => {
        const keys = Object.keys(row);
        for (const pat of patterns) {
          const found = keys.find(k => pat.test(String(k).toLowerCase()));
          if (found !== undefined && String(row[found]).trim() !== "") return String(row[found]).trim();
        }
        return "";
      };

      const targetTutorId = isTutorOnly() ? currentUser.id : "tutor1";
      let added = 0;
      let updated = 0;

      rows.forEach((row, idx) => {
        const name = pickCol(row, [/ф\.?и\.?о/, /f\.?i\.?s/, /fish/, /фиш/, /full\s*name/, /студент/, /talaba/, /name/]);
        if (!name) return;
        const group = pickCol(row, [/груп/, /guruh/, /group/]) || "TR-101";
        const courseRaw = pickCol(row, [/курс/, /kurs/, /course/]);
        const course = (courseRaw.match(/[1-4]/) || ["1"])[0];
        const genderRaw = pickCol(row, [/пол/, /jins/, /gender/]).toUpperCase();
        const gender = (genderRaw.startsWith("Ж") || genderRaw.startsWith("A") || genderRaw.startsWith("F")) ? "Ж" : "М";
        const phone = pickCol(row, [/тел/, /tel/, /phone/]);
        const pinfl = pickCol(row, [/пинфл/, /pinfl/, /jshshir/, /jşşir/]).replace(/\D/g, "").slice(0, 14);
        const hemisId = pickCol(row, [/hemis/, /id/]);
        const passport = pickCol(row, [/пасп/, /pasp/]);

        const existing = appState.students.find(s =>
          (hemisId && s.hemisId && String(s.hemisId) === String(hemisId)) ||
          (pinfl && s.pinfl && String(s.pinfl) === String(pinfl)) ||
          (s.name.toLowerCase() === name.toLowerCase() && s.group.toLowerCase() === group.toLowerCase())
        );

        if (existing) {
          if (phone) existing.phone = phone;
          if (pinfl) existing.pinfl = pinfl;
          if (hemisId) existing.hemisId = hemisId;
          if (passport) existing.passport = passport;
          existing.group = group;
          existing.course = course;
          updated++;
        } else {
          appState.students.unshift({
            id: `hemis_${Date.now()}_${idx}_${Math.random().toString(36).slice(2, 5)}`,
            name,
            group,
            course,
            gender,
            phone,
            pinfl,
            hemisId,
            passport,
            tutorId: targetTutorId,
            studyForm: "contract",
            housingType: "own",
            room: "", address: "", landlord: "", relativeHost: "",
            employed: false, empOrg: "", empPosition: "", empAddress: "",
            empBossName: "", empBossPhone: "", empTimeFrom: "", empTimeTo: "", empSalary: "",
            family: [], social: [], volunteer: []
          });
          added++;
        }
      });

      saveState();
      syncSpecificTutorFolder(targetTutorId);
      if (statusEl) {
        statusEl.textContent = `${file.name} — ${t("Добавлено", "Qöşildi")}: ${added}, ${t("Обновлено", "Yangilandi")}: ${updated}`;
      }
      closeModal("hemisModal");
      renderAllViews();
      showToast(`${t("Excel импорт завершён", "Excel import yakunlandi")}: +${added} / ↻${updated}`);
    } catch (err) {
      console.error("HEMIS Excel import error:", err);
      showToast(t("Не удалось прочитать Excel файл", "Excel faylni öqib bölmadi"));
    }
  };
  reader.readAsArrayBuffer(file);
}


// ==================== ИНДИКАТОР НЕПОЛНОЙ ЗАПОЛНЕННОСТИ ТЕКСТОВЫХ ПОЛЕЙ СТУДЕНТА ====================
function getMissingStudentTextFields(s) {
  if (!s) return [];
  const missing = [];
  const isEmpty = (v) => !String(v === undefined || v === null ? "" : v).trim();

  if (isEmpty(s.name)) missing.push(t("Ф.И.О.", "F.I.Ş."));
  if (isEmpty(s.birthDate)) missing.push(t("Дата рождения", "Tuğilgan sana"));
  if (isEmpty(s.phone)) missing.push(t("Телефон", "Telefon"));
  if (isEmpty(s.passport)) missing.push(t("Паспорт", "Pasport"));
  if (isEmpty(s.pinfl)) missing.push(t("ПИНФЛ", "JŞŞIR"));
  if (isEmpty(s.hemisId)) missing.push("HEMIS ID");

  // Текстовые поля проживания в зависимости от выбранного типа жилья
  if (s.housingType === "dorm") {
    if (isEmpty(s.room)) missing.push(t("Комната общежития", "Yotoqxona xonasi"));
  } else if (s.housingType === "rent") {
    if (isEmpty(s.address)) missing.push(t("Адрес квартиры", "Ijara manzili"));
    if (isEmpty(s.landlord)) missing.push(t("Владелец квартиры", "Uy egasi"));
  } else if (s.housingType === "relatives") {
    if (isEmpty(s.address)) missing.push(t("Адрес", "Manzil"));
    if (isEmpty(s.relativeHost)) missing.push(t("Данные родственника", "Qarindoşi ma’lumoti"));
  } else {
    if (isEmpty(s.address)) missing.push(t("Адрес дома", "Uy manzili"));
  }

  // Текстовые поля работы (только если студент трудоустроен)
  if (s.employed === true) {
    if (isEmpty(s.empOrg)) missing.push(t("Организация", "Taşkilot"));
    if (isEmpty(s.empPosition)) missing.push(t("Должность", "Lavozim"));
    if (isEmpty(s.empAddress)) missing.push(t("Адрес работы", "Iş joyi manzili"));
    if (isEmpty(s.empBossName)) missing.push(t("Руководитель", "Rahbar F.I.Ş."));
    if (isEmpty(s.empBossPhone)) missing.push(t("Тел. руководителя", "Rahbar telefoni"));
  }

  // Текстовое поле супруга(и) (только если в браке)
  if (s.maritalStatus === "married" && isEmpty(s.spouseName)) {
    missing.push(t("Ф.И.О. супруга(и)", "Turmuş örtoğining F.I.Ş."));
  }

  // Языки владения (обязательно, если указано волонтерство)
  if (getStudentVolunteers(s).length > 0 && getStudentLanguages(s).length === 0) {
    missing.push(t("Языки волонтёра", "Volontyor tillari"));
  }

  // Данные родителей/родственников (должен быть заполнен хотя бы один родственник: Ф.И.О. и телефон)
  const hasParentFilled = Array.isArray(s.family) && s.family.some(f => !isEmpty(f.name) && !isEmpty(f.phone));
  if (!hasParentFilled) {
    missing.push(t("Контакты родителей", "Ota-ona ma’lumotlari"));
  }

  return missing;
}

function renderStudentIncompleteDotHtml(s) {
  const missing = getMissingStudentTextFields(s);
  if (!missing.length) return "";
  const tip = `${t("Не заполнены поля", "Töldirilmagan maydonlar")}: ${missing.join(", ")}`;
  return `<span class="st-incomplete-dot" title="${tip.replace(/"/g, '&quot;')}"></span>`;
}


// ==================== ЭКСПОРТ ТАБЛИЦЫ KPI-РЕЙТИНГА ТЮТОРОВ В EXCEL (.XLSX) ====================
function exportTutorKpiRatingExcel() {
  if (typeof XLSX === "undefined") {
    showToast(t("Библиотека Excel загружается, попробуйте через пару секунд", "Excel kutubxonasi yuklanmoqda, biroz kuting"));
    return;
  }
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  if (!tutors.length) {
    showToast(t("Нет данных для выгрузки", "Yuklab oliş uçun ma’lumotlar yöq"));
    return;
  }

  const showBonusCol = Boolean(currentUser && currentUser.showKpiBonus);
  const rows = tutors.map(computeTutorKpiMetrics).sort((a, b) => b.total - a.total);

  const headers = [
    "#",
    t("Тютор", "Tyutor"),
    t("Студенты", "Talabalar"),
    t("Баллы за базу", "Baza balli"),
    t("Посты", "Postlar"),
    t("Баллы за посты", "Postlar balli"),
    t("Жильё", "Turar joy"),
    t("Баллы за жильё", "Turar joy balli"),
    t("Дневники", "Kundalik"),
    t("Баллы за дневники", "Kundalik balli"),
    t("Баллы за задания", "Vazifalar balli"),
    t("Итоговый KPI", "Yakuniy KPI")
  ];
  if (showBonusCol) headers.push(t("Надбавка", "Ustama"));

  const sheetData = [headers];
  rows.forEach((r, idx) => {
    const rowArr = [
      idx + 1,
      r.tutor.name,
      r.stCount,
      r.filledScore,
      r.postsCount,
      r.postsScore,
      r.housingChecks,
      r.housingScore,
      r.indivCount,
      r.indivScore,
      r.tasksScore,
      r.total
    ];
    if (showBonusCol) rowArr.push(r.bonus);
    sheetData.push(rowArr);
  });

  const wb = XLSX.utils.book_new();
  const ws = XLSX.utils.aoa_to_sheet(sheetData);
  XLSX.utils.book_append_sheet(wb, ws, "KPI_Rating_656");

  const dateStr = new Date().toISOString().slice(0, 10);
  XLSX.writeFile(wb, `MyTutors_KPI_Rating_${dateStr}.xlsx`);
  showToast(t("Таблица KPI скачана в Excel", "KPI jadvali Excel formatida yuklab olindi"));
}


// ==================== ЭТАП 1: ШАБЛОНЫ DOCX, СВОДКА РУКОВОДСТВА И ДНИ РОЖДЕНИЯ ====================
function stage1XmlEsc(str) {
  return String(str === undefined || str === null ? "" : str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

function stage1DocxParagraph(text, opts = {}) {
  const align = opts.align ? `<w:jc w:val="${opts.align}"/>` : "";
  const spBefore = opts.before !== undefined ? opts.before : 0;
  const spAfter = opts.after !== undefined ? opts.after : 120;
  const indent = opts.firstLine ? `<w:ind w:firstLine="${opts.firstLine}"/>` : "";
  const bold = opts.bold ? "<w:b/>" : "";
  const italic = opts.italic ? "<w:i/>" : "";
  const size = opts.size ? opts.size * 2 : 24; // default 12pt
  const color = opts.color ? `<w:color w:val="${opts.color}"/>` : "";
  return `<w:p><w:pPr>${align}<w:spacing w:before="${spBefore}" w:after="${spAfter}" w:line="276" w:lineRule="auto"/>${indent}</w:pPr><w:r><w:rPr><w:rFonts w:ascii="Times New Roman" w:hAnsi="Times New Roman" w:cs="Times New Roman"/>${bold}${italic}${color}<w:sz w:val="${size}"/><w:szCs w:val="${size}"/></w:rPr><w:t xml:space="preserve">${stage1XmlEsc(text)}</w:t></w:r></w:p>`;
}

function buildSimpleTemplateDocxBlob(paragraphsXml) {
  const documentXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">
  <w:body>
    ${paragraphsXml}
    <w:sectPr>
      <w:pgSz w:w="11906" w:h="16838"/>
      <w:pgMar w:top="1134" w:right="850" w:bottom="1134" w:left="1417" w:header="708" w:footer="708" w:gutter="0"/>
    </w:sectPr>
  </w:body>
</w:document>`;

  const contentTypesXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">
  <Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>
  <Default Extension="xml" ContentType="application/xml"/>
  <Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>
</Types>`;

  const rootRelsXml = `<?xml version="1.0" encoding="UTF-8" standalone="yes"?>
<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">
  <Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>
</Relationships>`;

  return buildDocxZipBlob([
    { name: "[Content_Types].xml", data: contentTypesXml },
    { name: "_rels/.rels", data: rootRelsXml },
    { name: "word/document.xml", data: documentXml }
  ]);
}

let _docTemplateStudentId = null;

function ensureStudentDocTemplatesModal() {
  let modal = document.getElementById("studentDocTemplatesModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "studentDocTemplatesModal";
  modal.className = "modal-backdrop hidden";
  modal.style.zIndex = "1360";
  modal.innerHTML = `
    <div class="modal-box" style="max-width:520px;">
      <div class="modal-head">
        <h3 class="modal-title" id="docTplModalTitle"></h3>
        <button type="button" class="icon-circle-btn sm" onclick="closeModal('studentDocTemplatesModal')">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">
        <div class="st-meta mb-12" id="docTplStudentSubtitle" style="font-weight:700; color:var(--text);"></div>
        <div class="form-group">
          <label class="form-label" id="docTplNoteLabel"></label>
          <input type="text" id="docTplExtraNoteInput" class="form-input" />
        </div>
        <div id="docTplCardsList" style="display:grid; gap:10px;"></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn-ghost" id="docTplCloseBtn" onclick="closeModal('studentDocTemplatesModal')"></button>
      </div>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal("studentDocTemplatesModal");
  });
  document.body.appendChild(modal);
  return modal;
}

function openStudentDocTemplatesModal(studentId) {
  const s = (appState.students || []).find(x => x.id === studentId);
  if (!s) return;
  _docTemplateStudentId = studentId;
  const modal = ensureStudentDocTemplatesModal();

  document.getElementById("docTplModalTitle").textContent = t("Генератор документов (DOCX)", "Hujjatlar generatori (DOCX)");
  document.getElementById("docTplStudentSubtitle").textContent = `${s.name} • ${s.group} (${s.course} ${t("курс", "kurs")})`;
  document.getElementById("docTplNoteLabel").textContent = t("Дополнительный комментарий / основание (необязательно)", "Qöşimça izoh / asos (ixtiyoriy)");
  const extraInp = document.getElementById("docTplExtraNoteInput");
  extraInp.value = "";
  extraInp.placeholder = t("Например: сумма долга, количество пропусков или место предъявления...", "Masalan: qarz summasi, qoldirilgan darslar yoki taqdim etiliş joyi...");
  document.getElementById("docTplCloseBtn").textContent = t("Закрыть", "Yopiş");

  const templates = [
    {
      key: "characteristic",
      title: t("Характеристика студента", "Talaba tavsifnomasi"),
      desc: t("Официальная характеристика с курсом, группой, статусом старосты и общественной активностью", "Kurs, guruh, sardorlik va jamoat faolligi körsatilgan rasmiy tavsifnoma")
    },
    {
      key: "volunteer_rec",
      title: t("Рекомендательное письмо волонтёру", "Volontyor uçun tavsiyanoma"),
      desc: t("Подставляет направления волонтёрства и языки из карточки студента", "Talaba kartasidagi volontyorlik yönalişlari va tillarni avtomatik qöşadi")
    },
    {
      key: "housing_act",
      title: t("Акт обследования жилищных условий", "Turar joy şaroitlarini örganiş dalolatnomasi"),
      desc: t("Автоподстановка типа жилья, комнаты/адреса, владельца и даты проверки", "Turar joy turi, xona/manzil, uy egasi va tekşiruv sanasini avtomatik kiritadi")
    },
    {
      key: "parent_notice",
      title: t("Уведомление родителям (прогулы / долг)", "Ota-onalarga ogohlantiriş xati (davomat / qarz)"),
      desc: t("Официальное обращение к родителям с контактами тютора и данными мониторинга", "Tyutor aloqa raqamlari va monitoring ma’lumotlari bilan rasmiy xat")
    }
  ];

  document.getElementById("docTplCardsList").innerHTML = templates.map(tpl => `
    <div class="bento-card" style="padding:12px 14px; display:flex; align-items:center; justify-content:space-between; gap:12px; box-shadow:none; border:1px solid var(--border);">
      <div>
        <div style="font-weight:700; font-size:13.5px; color:var(--text);">${tpl.title}</div>
        <div class="st-meta" style="margin-top:2px;">${tpl.desc}</div>
      </div>
      <button type="button" class="btn-export sm" style="flex-shrink:0;" onclick="generateStudentTemplateDocx('${tpl.key}')">
        ${getBrandIconSvg("word", 15, 15)}
        <span>DOCX</span>
      </button>
    </div>
  `).join("");

  modal.classList.remove("hidden");
}

function generateStudentTemplateDocx(templateKey) {
  const s = (appState.students || []).find(x => x.id === _docTemplateStudentId);
  if (!s) return;

  const isOz = currentLang === "oz";
  const L = (ru, oz) => (isOz ? oz : ru);
  const todayStr = formatDateDDMMYYYY(new Date());
  const tutor = (appState.users || []).find(u => u.id === s.tutorId);
  const tutorName = tutor ? tutor.name : (currentUser ? currentUser.name : "—");
  const tutorPhone = (tutor && tutor.phone) ? tutor.phone : ((currentUser && currentUser.phone) ? currentUser.phone : "");
  const extraNote = (document.getElementById("docTplExtraNoteInput")?.value || "").trim();

  const univHeader = L(
    "МЕЖДУНАРОДНЫЙ УНИВЕРСИТЕТ ТУРИЗМА И КУЛЬТУРНОГО НАСЛЕДИЯ «ШЁЛКОВЫЙ ПУТЬ»",
    "«IPAK YÖLI» TURIZM VA MADANIY MEROS XALQARO UNIVERSITETI"
  );

  const vols = getStudentVolunteers(s).map(v => getLabelFromDict(VOLUNTEER_DIRECTIONS, v));
  const langs = getStudentLanguages(s).map(l => getLabelFromDict(VOLUNTEER_LANGUAGES, l));
  const studyFormStr = getLabelFromDict(STUDY_FORMS, s.studyForm || "contract");
  const familyList = Array.isArray(s.family) ? s.family.filter(f => f && (f.name || f.phone)) : [];
  const parentLine = familyList.length
    ? familyList.map(f => `${f.name || f.relation}${f.phone ? ` (${f.phone})` : ""}`).join(", ")
    : L("Родителям / законным представителям", "Ota-onasi / qonuniy vakillariga");

  let pXml = "";
  let filePrefix = "Document";

  if (templateKey === "characteristic") {
    filePrefix = isOz ? "Tavsifnoma" : "Xarakteristika";
    pXml += stage1DocxParagraph(univHeader, { align: "center", bold: true, size: 11, after: 180 });
    pXml += stage1DocxParagraph(L("ХАРАКТЕРИСТИКА", "TAVSIFNOMA"), { align: "center", bold: true, size: 14, after: 60 });
    pXml += stage1DocxParagraph(
      L(`на студента(ку) ${s.course || "—"} курса группы ${s.group || "—"} — ${s.name}`, `${s.course || "—"}-kurs ${s.group || "—"} guruhi talabasi ${s.name}ga`),
      { align: "center", italic: true, size: 12, after: 200 }
    );
    pXml += stage1DocxParagraph(
      L(
        `${s.name}${s.birthDate ? ` (${s.birthDate} г.р.)` : ""} обучается в Международном университете туризма и культурного наследия «Шёлковый путь» на ${s.course || "—"} курсе в группе ${s.group || "—"} (${studyFormStr}). Постоянный регион проживания: ${s.region || "не указан"}.`,
        `${s.name}${s.birthDate ? ` (${s.birthDate} yilda tuğilgan)` : ""} «Ipak yöli» turizm va madaniy meros xalqaro universitetining ${s.course || "—"}-kurs ${s.group || "—"} guruhida (${studyFormStr}) tahsil oladi. Doimiy yaşaş hududi: ${s.region || "kiritilmagan"}.`
      ),
      { align: "both", firstLine: 708 }
    );
    if (Array.isArray(s.achievements) && s.achievements.length) {
      const achListText = s.achievements.map(a => `${getAchievementTypeLabel(a.type)} — ${a.title || ""}${a.date ? ` (${a.date})` : ""}`).join("; ");
      pXml += stage1DocxParagraph(
        L(`Имеет следующие достижения, сертификаты и награды: ${achListText}.`, `Quyidagi yutuqlar, sertifikatlar va mukofotlarga ega: ${achListText}.`),
        { align: "both", firstLine: 708 }
      );
    }
    if (s.isLeader) {
      pXml += stage1DocxParagraph(
        L(
          "Является старостой академической группы, ответственно организует взаимодействие студентов с деканатом и тюторской службой, проявляет лидерские качества и дисциплинированность.",
          "Akademik guruh sardori sifatida talabalar, dekanat va tyutorlik xizmati örtasida samarali aloqani ta’minlaydi, taşabbuskorlik va intizomliligi bilan ajralib turadi."
        ),
        { align: "both", firstLine: 708 }
      );
    }
    if (vols.length) {
      pXml += stage1DocxParagraph(
        L(
          `Активно участвует в общественной жизни университета и волонтёрском движении (${vols.join(", ")}).${langs.length ? ` Владеет языками: ${langs.join(", ")}.` : ""}`,
          `Universitetning ijtimoiy hayotida va volontyorlik harakatida (${vols.join(", ")}) faol iştirok etadi.${langs.length ? ` Biladigan tillari: ${langs.join(", ")}.` : ""}`
        ),
        { align: "both", firstLine: 708 }
      );
    }
    pXml += stage1DocxParagraph(
      L(
        "В общении с преподавателями и одногруппниками вежлив(а), соблюдает правила внутреннего распорядка университета.",
        "Professor-öqituvçilar va guruhdoşlari bilan muomalada xuşmuomala, universitet içki tartib-qoidalariga qat’iy rioya qiladi."
      ),
      { align: "both", firstLine: 708 }
    );
    if (extraNote) {
      pXml += stage1DocxParagraph(
        L(`Характеристика выдана для предъявления: ${extraNote}.`, `Tavsifnoma taqdim etiliş joyi / qöşimça: ${extraNote}.`),
        { align: "both", firstLine: 708 }
      );
    }
    pXml += stage1DocxParagraph("", { after: 200 });
    pXml += stage1DocxParagraph(`${L("Тютор группы:", "Guruh tyutori:")} ___________________  ${tutorName}`, { after: 120 });
    pXml += stage1DocxParagraph(`${L("Дата выдачи:", "Berilgan sana:")} ${todayStr}`, { after: 60 });
  } else if (templateKey === "volunteer_rec") {
    filePrefix = isOz ? "Volontyor_tavsiyanoma" : "Rekomendatelnoe_pismo";
    pXml += stage1DocxParagraph(univHeader, { align: "center", bold: true, size: 11, after: 180 });
    pXml += stage1DocxParagraph(L("РЕКОМЕНДАТЕЛЬНОЕ ПИСЬМО", "TAVSIYANOMA"), { align: "center", bold: true, size: 14, after: 200 });
    pXml += stage1DocxParagraph(
      L(
        `Настоящим подтверждается, что ${s.name}, студент(ка) ${s.course || "—"} курса группы ${s.group || "—"}, является активным участником волонтёрских программ университета.`,
        `Uşbu tavsiyanoma orqali ${s.course || "—"}-kurs ${s.group || "—"} guruhi talabasi ${s.name} universitet volontyorlik dasturlarining faol iştirokçisi ekanligi tasdiqlanadi.`
      ),
      { align: "both", firstLine: 708 }
    );
    pXml += stage1DocxParagraph(
      L(
        `Направления волонтёрской деятельности: ${vols.length ? vols.join(", ") : "общеуниверситетские мероприятия и форумы"}. Владение иностранными языками: ${langs.length ? langs.join(", ") : "уточняется"}.`,
        `Volontyorlik yönalişlari: ${vols.length ? vols.join(", ") : "umumuniversitet tadbirlari va xalqaro forumlar"}. Til bilişi: ${langs.length ? langs.join(", ") : "aniqlanmoqda"}.`
      ),
      { align: "both", firstLine: 708 }
    );
    pXml += stage1DocxParagraph(
      L(
        "За время участия в международных и республиканских мероприятиях зарекомендовал(а) себя как ответственный, коммуникабельный и стрессоустойчивый волонтёр, способный эффективно работать в команде.",
        "Xalqaro va respublika miqyosidagi tadbirlarda özini mas’uliyatli, kirşimli va jamoada samarali işlay oladigan volontyor sifatida namoyon etdi."
      ),
      { align: "both", firstLine: 708 }
    );
    if (extraNote) {
      pXml += stage1DocxParagraph(extraNote, { align: "both", firstLine: 708 });
    }
    pXml += stage1DocxParagraph("", { after: 200 });
    pXml += stage1DocxParagraph(`${L("Тютор / Координатор:", "Tyutor / Koordinator:")} ___________________  ${tutorName}`, { after: 120 });
    pXml += stage1DocxParagraph(`${L("Дата:", "Sana:")} ${todayStr}`, { after: 60 });
  } else if (templateKey === "housing_act") {
    filePrefix = isOz ? "Turar_joy_dalolatnoma" : "Akt_obsledovaniya_jilya";
    const hTypeStr = s.housingType === "dorm"
      ? L(`Общежитие (комната № ${s.room || "—"})`, `Yotoqxona (${s.room || "—"}-xona)`)
      : s.housingType === "rent"
        ? L("Съемная квартира", "Ijara xonadon")
        : s.housingType === "relatives"
          ? L("Проживание у родственников", "Qarindoşinikida yaşaş")
          : L("Собственный дом", "Öz uyi");

    pXml += stage1DocxParagraph(univHeader, { align: "center", bold: true, size: 11, after: 180 });
    pXml += stage1DocxParagraph(L("АКТ ОБСЛЕДОВАНИЯ ЖИЛИЩНЫХ УСЛОВИЙ СТУДЕНТА", "TALABANING TURAR JOY ŞAROITLARINI ÖRGANIŞ DALOLATNOMASI"), { align: "center", bold: true, size: 13, after: 160 });
    pXml += stage1DocxParagraph(`${L("г. Самарканд", "Samarqand şahri")} — ${todayStr}`, { align: "right", after: 160 });
    pXml += stage1DocxParagraph(`${L("Студент:", "Talaba:")} ${s.name} (${s.course || "—"} ${L("курс", "kurs")}, ${s.group || "—"})`, { after: 80 });
    pXml += stage1DocxParagraph(`${L("Телефон студента:", "Talaba telefoni:")} ${s.phone || "—"}`, { after: 80 });
    pXml += stage1DocxParagraph(`${L("Тип проживания:", "Turar joy turi:")} ${hTypeStr}`, { after: 80 });
    if (s.address) pXml += stage1DocxParagraph(`${L("Адрес:", "Manzil:")} ${s.address}`, { after: 80 });
    if (s.landlord) pXml += stage1DocxParagraph(`${L("Владелец жилья:", "Uy egasi:")} ${s.landlord}`, { after: 80 });
    if (s.relativeHost) pXml += stage1DocxParagraph(`${L("Родственник:", "Qarindoşi:")} ${s.relativeHost}`, { after: 80 });
    pXml += stage1DocxParagraph(
      L(
        "В ходе обследования проверены санитарно-гигиеническое состояние, соблюдение правил пожарной безопасности, наличие условий для самостоятельной подготовки к занятиям и соблюдение правил проживания.",
        "Örganiş davomida sanitariya-gigiyena holati, yonğin xavfsizligi qoidalariga rioya etilişi, darslarga mustaqil tayyorlaniş şaroitlari hamda yaşaş tartib-qoidalari tekşirildi."
      ),
      { align: "both", firstLine: 708, before: 120 }
    );
    pXml += stage1DocxParagraph(
      `${L("Заключение / замечания:", "Xulosa va izohlar:")} ${extraNote || L("Условия проживания соответствуют установленным требованиям.", "Yaşaş şaroitlari belgilangan talablarga javob beradi.")}`,
      { align: "both", firstLine: 708 }
    );
    pXml += stage1DocxParagraph("", { after: 200 });
    pXml += stage1DocxParagraph(`${L("Тютор:", "Tyutor:")} ___________________  ${tutorName}`, { after: 100 });
    pXml += stage1DocxParagraph(`${L("Студент:", "Talaba:")} ___________________  ${s.name}`, { after: 60 });
  } else {
    filePrefix = isOz ? "Ota_onalarga_xat" : "Uvedomlenie_roditelyam";
    const activeMons = (appState.monitoring || []).filter(m => m.studentId === s.id && m.status === "active");
    const monSummary = activeMons.length
      ? activeMons.map(m => `${getLabelFromDict(MONITORING_CATEGORIES, m.category)}${m.debtAmount ? ` (${formatSalaryUZS(m.debtAmount)})` : ""}`).join(", ")
      : L("учебная дисциплина и посещаемость занятий", "öquv intizomi va darslarga qatnaşiş");

    pXml += stage1DocxParagraph(univHeader, { align: "center", bold: true, size: 11, after: 180 });
    pXml += stage1DocxParagraph(L("ОФИЦИАЛЬНОЕ УВЕДОМЛЕНИЕ РОДИТЕЛЯМ", "OTA-ONALARGA RASMIY OGOHLANTIRIŞ XATI"), { align: "center", bold: true, size: 13, after: 140 });
    pXml += stage1DocxParagraph(`${L("Кому:", "Kimga:")} ${parentLine}`, { align: "right", italic: true, after: 160 });
    pXml += stage1DocxParagraph(
      L(
        `Уважаемые родители! Администрация и тюторская служба университета доводят до вашего сведения, что у вашего ребёнка — студента(ки) ${s.course || "—"} курса группы ${s.group || "—"} ${s.name} — зафиксированы вопросы, требующие внимания: ${extraNote || monSummary}.`,
        `Hurmatli ota-onalar! Universitet ma’muriyati va tyutorlik xizmati farzandingiz — ${s.course || "—"}-kurs ${s.group || "—"} guruhi talabasi ${s.name} böyiça e’tibor talab qiladigan holatlar qayd etilganini ma’lum qiladi: ${extraNote || monSummary}.`
      ),
      { align: "both", firstLine: 708 }
    );
    pXml += stage1DocxParagraph(
      L(
        "Просим Вас в ближайшее время связаться с закреплённым тютором для обсуждения ситуации и совместного устранения выявленных замечаний.",
        "Vaziyatni muhokama qiliş va mavjud kamçiliklarni birgalikda bartaraf etiş uçun yaqin kunlarda guruh tyutori bilan boğlanişingizni söraymiz."
      ),
      { align: "both", firstLine: 708 }
    );
    pXml += stage1DocxParagraph("", { after: 180 });
    pXml += stage1DocxParagraph(`${L("Закреплённый тютор:", "Biriktirilgan tyutor:")} ${tutorName}${tutorPhone ? ` (тел.: ${tutorPhone})` : ""}`, { after: 100 });
    pXml += stage1DocxParagraph(`${L("Дата:", "Sana:")} ${todayStr}`, { after: 60 });
  }

  const blob = buildSimpleTemplateDocxBlob(pXml);
  const safeName = (s.name || "student").replace(/[\\/:*?"<>|]/g, "_").trim();
  const url = URL.createObjectURL(blob);
  triggerDownload(url, `${filePrefix}_${safeName}_${todayStr}.docx`);
  setTimeout(() => URL.revokeObjectURL(url), 5000);
  closeModal("studentDocTemplatesModal");
  showToast(L("Документ (DOCX) успешно сформирован", "Hujjat (DOCX) muvaffaqiyatli yaratildi"));
}

function ensureStudentModalTemplatesBtn(studentId) {
  const modal = document.getElementById("studentModal");
  if (!modal) return;
  const foot = modal.querySelector(".modal-foot");
  if (!foot) return;
  let btn = document.getElementById("stModalDocTemplatesBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "stModalDocTemplatesBtn";
    btn.className = "btn-export";
    btn.style.marginRight = "auto";
    foot.insertBefore(btn, foot.firstChild);
  }
  if (!studentId) {
    btn.classList.add("hidden");
    return;
  }
  btn.classList.remove("hidden");
  btn.innerHTML = `${getBrandIconSvg("word", 15, 15)} <span>${t("Шаблоны DOCX", "DOCX şablonlar")}</span>`;
  btn.onclick = () => openStudentDocTemplatesModal(studentId);
}

// --- 2. Еженедельная / периодическая сводка для руководства ---
let _mgmtSummaryRowsCache = [];
let _mgmtSummaryPeriod = { from: "", to: "" };

function ensureManagementSummaryModal() {
  let modal = document.getElementById("managementSummaryModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "managementSummaryModal";
  modal.className = "modal-backdrop hidden";
  modal.style.zIndex = "1355";
  modal.innerHTML = `
    <div class="modal-box" style="max-width:860px;">
      <div class="modal-head">
        <div>
          <h3 class="modal-title" id="mgmtSumTitle"></h3>
          <div class="st-meta" id="mgmtSumSub"></div>
        </div>
        <button type="button" class="icon-circle-btn sm" onclick="closeModal('managementSummaryModal')">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-body">
        <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; flex-wrap:wrap; margin-bottom:14px;">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap;">
            <input type="date" id="mgmtSumFrom" class="form-input" style="width:155px;" onchange="renderManagementSummaryReport()" />
            <span class="st-meta">—</span>
            <input type="date" id="mgmtSumTo" class="form-input" style="width:155px;" onchange="renderManagementSummaryReport()" />
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
            <button type="button" class="btn-export sm" onclick="setMgmtSummaryPreset(7)" id="mgmtPreset7"></button>
            <button type="button" class="btn-export sm" onclick="setMgmtSummaryPreset(30)" id="mgmtPreset30"></button>
            <button type="button" class="btn-export sm" onclick="setMgmtSummaryPreset('month')" id="mgmtPresetMonth"></button>
          </div>
        </div>
        <div id="mgmtSumTotalsBar" style="display:grid; grid-template-columns:repeat(4,1fr); gap:10px; margin-bottom:14px;"></div>
        <div id="mgmtSumTableWrap" class="table-responsive"></div>
      </div>
      <div class="modal-foot">
        <button type="button" class="btn-export" onclick="exportManagementSummaryCsv()" id="mgmtSumExportBtn"></button>
        <button type="button" class="btn-ghost" onclick="closeModal('managementSummaryModal')" id="mgmtSumCloseBtn"></button>
      </div>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal("managementSummaryModal");
  });
  document.body.appendChild(modal);
  return modal;
}

function setMgmtSummaryPreset(preset) {
  const now = new Date();
  const toStr = now.toISOString().slice(0, 10);
  let fromDate = new Date(now);
  if (preset === "month") {
    fromDate = new Date(now.getFullYear(), now.getMonth(), 1);
  } else {
    fromDate.setDate(now.getDate() - Number(preset || 7));
  }
  const fromStr = fromDate.toISOString().slice(0, 10);
  const fEl = document.getElementById("mgmtSumFrom");
  const tEl = document.getElementById("mgmtSumTo");
  if (fEl) fEl.value = fromStr;
  if (tEl) tEl.value = toStr;
  renderManagementSummaryReport();
}

function openManagementSummaryModal() {
  const modal = ensureManagementSummaryModal();
  document.getElementById("mgmtSumTitle").textContent = t("Сводка работы тюторов за период", "Tyutorlar faoliyati böyiça davr hisoboti");
  document.getElementById("mgmtSumSub").textContent = t("Проверки жилья, беседы с родителями и студентами, публикации Telegram и снятие с мониторинга", "Turar joy tekşiruvlari, suhbatlar, Telegram postlari va monitoringdan çiqarilganlar");
  document.getElementById("mgmtPreset7").textContent = t("7 дней", "7 kun");
  document.getElementById("mgmtPreset30").textContent = t("30 дней", "30 kun");
  document.getElementById("mgmtPresetMonth").textContent = t("Этот месяц", "Joriy oy");
  document.getElementById("mgmtSumExportBtn").innerHTML = `${getBrandIconSvg("excel", 16, 16)} <span>${t("Скачать Excel / CSV", "Excel / CSV yuklab oliş")}</span>`;
  document.getElementById("mgmtSumCloseBtn").textContent = t("Закрыть", "Yopiş");
  setMgmtSummaryPreset(7);
  modal.classList.remove("hidden");
}

function renderManagementSummaryReport() {
  const from = document.getElementById("mgmtSumFrom")?.value || "";
  const to = document.getElementById("mgmtSumTo")?.value || "";
  _mgmtSummaryPeriod = { from, to };

  const inRange = (dStr) => {
    const d = String(dStr || "").slice(0, 10);
    if (!d) return false;
    if (from && d < from) return false;
    if (to && d > to) return false;
    return true;
  };

  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const rows = tutors.map(tr => {
    const postsCount = (appState.tgPosts || []).filter(p =>
      (p.authorId === tr.id || (p.collaborators || []).some(c => c && c.type === "user" && c.id === tr.id)) &&
      inRange(p.date)
    ).length;

    let housingChecks = 0;
    (appState.dormLogs || []).filter(d => d.tutorId === tr.id).forEach(d => {
      housingChecks += getDormLogEntries(d).filter(e => inRange(e.date)).length;
    });
    (appState.rentLogs || []).filter(r => r.tutorId === tr.id).forEach(r => {
      housingChecks += getRentLogEntries(r).filter(e => inRange(e.date)).length;
    });

    let talksCount = 0;
    let resolvedMonCount = 0;
    (appState.monitoring || []).filter(m => m.tutorId === tr.id).forEach(m => {
      (m.entries || []).forEach(e => {
        if (inRange(e.date)) {
          talksCount++;
          if (e.type === "positive") resolvedMonCount++;
        }
      });
    });
    (appState.parentMeetings || []).filter(pm => pm.tutorId === tr.id).forEach(pm => {
      getParentMeetingEntries(pm).forEach(e => {
        if (inRange(e.date)) talksCount++;
      });
    });

    const totalActivity = postsCount + housingChecks + talksCount + resolvedMonCount;
    return {
      tutorName: tr.name,
      groups: tr.groups || "—",
      postsCount,
      housingChecks,
      talksCount,
      resolvedMonCount,
      totalActivity
    };
  }).sort((a, b) => b.totalActivity - a.totalActivity);

  _mgmtSummaryRowsCache = rows;

  const sumPosts = rows.reduce((s, r) => s + r.postsCount, 0);
  const sumHousing = rows.reduce((s, r) => s + r.housingChecks, 0);
  const sumTalks = rows.reduce((s, r) => s + r.talksCount, 0);
  const sumResolved = rows.reduce((s, r) => s + r.resolvedMonCount, 0);

  document.getElementById("mgmtSumTotalsBar").innerHTML = `
    <div class="kpi-crit-box"><div class="st-meta">${t("Посты Telegram", "Telegram postlari")}</div><div style="font-size:20px; font-weight:800; color:var(--accent);">${sumPosts}</div></div>
    <div class="kpi-crit-box"><div class="st-meta">${t("Проверки жилья", "Turar joy tekşiruvi")}</div><div style="font-size:20px; font-weight:800; color:var(--blue);">${sumHousing}</div></div>
    <div class="kpi-crit-box"><div class="st-meta">${t("Беседы / дневники", "Suhbat va kundalik")}</div><div style="font-size:20px; font-weight:800; color:var(--text);">${sumTalks}</div></div>
    <div class="kpi-crit-box"><div class="st-meta">${t("Снято с мониторинга", "Monitoringdan çiqdi")}</div><div style="font-size:20px; font-weight:800; color:var(--emerald);">${sumResolved}</div></div>
  `;

  document.getElementById("mgmtSumTableWrap").innerHTML = rows.length ? `
    <table class="data-table">
      <thead>
        <tr>
          <th>${t("Тютор", "Tyutor")}</th>
          <th>${t("Telegram", "Telegram")}</th>
          <th>${t("Проверки жилья", "Turar joy")}</th>
          <th>${t("Беседы", "Suhbatlar")}</th>
          <th>${t("Снято с учёта", "Hisobdan çiqdi")}</th>
          <th>${t("Всего", "Jami")}</th>
        </tr>
      </thead>
      <tbody>
        ${rows.map(r => `
          <tr>
            <td><strong>${r.tutorName}</strong><div class="st-meta">${r.groups}</div></td>
            <td>${r.postsCount}</td>
            <td>${r.housingChecks}</td>
            <td>${r.talksCount}</td>
            <td><span class="badge-pill work">${r.resolvedMonCount}</span></td>
            <td><strong>${r.totalActivity}</strong></td>
          </tr>
        `).join("")}
      </tbody>
    </table>
  ` : `<div class="empty-state">${t("Тюторы не найдены", "Tyutorlar topilmadi")}</div>`;
}

function exportManagementSummaryCsv() {
  if (!_mgmtSummaryRowsCache.length) return;
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const headers = [
    t("Тютор", "Tyutor"),
    t("Группы", "Guruhlar"),
    t("Посты Telegram", "Telegram postlari"),
    t("Проверки жилья", "Turar joy tekşiruvlari"),
    t("Беседы (мониторинг и родители)", "Suhbatlar"),
    t("Снято с мониторинга", "Monitoringdan çiqarildi"),
    t("Итого действий", "Jami faollik")
  ];
  const lines = _mgmtSummaryRowsCache.map(r => [
    r.tutorName, r.groups, r.postsCount, r.housingChecks, r.talksCount, r.resolvedMonCount, r.totalActivity
  ].map(esc).join(";"));
  const csv = "\uFEFF" + [headers.map(esc).join(";"), ...lines].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  triggerDownload(URL.createObjectURL(blob), `mytutors_summary_${_mgmtSummaryPeriod.from || "start"}_${_mgmtSummaryPeriod.to || "end"}.csv`);
  showToast(t("Сводка выгружена в CSV", "Davr hisoboti CSV ga yuklandi"));
}

// --- 3. Дни рождения студентов (поле в карточке + календарь + колокольчик) ---
function ensureStudentBirthDateField() {
  if (document.getElementById("stBirthDate")) return;
  const phoneInput = document.getElementById("stPhone");
  if (!phoneInput) return;
  const phoneGroup = phoneInput.closest(".form-group");
  if (!phoneGroup || !phoneGroup.parentElement) return;

  const wrap = document.createElement("div");
  wrap.className = "form-group";
  wrap.innerHTML = `
    <label class="form-label" id="stBirthDateLabel">${t("Дата рождения", "Tuğilgan sana")}</label>
    <input type="date" id="stBirthDate" class="form-input" />
  `;
  phoneGroup.insertAdjacentElement("afterend", wrap);
}

function getCalendarBirthdays(year, monthIndex) {
  const mm = String(monthIndex + 1).padStart(2, "0");
  const students = getRoleScopedStudents();
  const res = [];

  students.forEach(s => {
    if (!s.birthDate || String(s.birthDate).length < 10) return;
    const parts = String(s.birthDate).split("-");
    if (parts.length !== 3) return;
    const bYear = Number(parts[0]);
    const bMonth = parts[1];
    const bDay = parts[2];
    if (bMonth !== mm) return;

    const age = bYear > 1950 ? (year - bYear) : null;
    res.push({
      id: `bday_${s.id}_${year}`,
      isBirthday: true,
      studentId: s.id,
      date: `${year}-${bMonth}-${bDay}`,
      time: "09:00",
      color: "#ec4899",
      title: `${s.name} (${s.group})`,
      desc: age !== null && age > 0
        ? `${t("Исполняется", "Yoşga töldi")}: ${age} ${t("лет", "yoş")} • ${s.phone || ""}`
        : `${s.course} ${t("курс", "kurs")} • ${s.phone || ""}`
    });
  });

  return res;
}

function checkTodayBirthdayNotifications() {
  if (!currentUser) return;
  const now = new Date();
  const todayKey = now.toISOString().slice(0, 10);
  const mmdd = todayKey.slice(5, 10);
  const storageFlag = `mytutors_bday_notified_${currentUser.id}_${todayKey}`;
  if (localStorage.getItem(storageFlag)) return;

  const myStudents = getRoleScopedStudents();
  const todayBdays = myStudents.filter(s => s.birthDate && String(s.birthDate).slice(5, 10) === mmdd);
  if (!todayBdays.length) return;

  localStorage.setItem(storageFlag, "1");
  const names = todayBdays.map(s => `${s.name} (${s.group})`).join(", ");
  addSystemNotification(
    [currentUser.id],
    `${t("Сегодня день рождения у студента(ов)", "Bugun talaba(lar)ning tuğilgan kuni")}: ${names}`,
    "birthday",
    todayBdays[0].id
  );
  if (typeof updateChatIndicators === "function") updateChatIndicators();
}


// ==================== ЭТАП 2: ШАХМАТКА ОБЩЕЖИТИЯ, ЗАБЫТЫЕ КЕЙСЫ И AUDIT LOG ====================
function ensureStage2Styles() {
  if (document.getElementById("stage2DynamicStyles")) return;
  const st = document.createElement("style");
  st.id = "stage2DynamicStyles";
  st.textContent = `
    .dorm-chess-floor { margin-bottom: 18px; }
    .dorm-chess-floor-head {
      display: flex; align-items: center; justify-content: space-between;
      margin-bottom: 10px; padding: 6px 12px; border-radius: 12px;
      background: var(--surface-alt); border: 1px solid var(--border);
      font-size: 13px; font-weight: 800; color: var(--text);
    }
    .dorm-chess-grid {
      display: grid; grid-template-columns: repeat(auto-fill, minmax(195px, 1fr)); gap: 12px;
    }
    .dorm-room-tile {
      background: var(--surface); border: 1px solid var(--border);
      border-top: 4px solid #10b981; border-radius: 16px; padding: 13px;
      cursor: pointer; transition: transform 0.16s ease, box-shadow 0.16s ease;
      display: flex; flex-direction: column; justify-content: space-between; gap: 8px;
    }
    .dorm-room-tile:hover { transform: translateY(-2px); box-shadow: var(--shadow-md); }
    .dorm-room-tile.status-warn { border-top-color: #f59e0b; }
    .dorm-room-tile.status-danger { border-top-color: #ef4444; background: rgba(239, 68, 68, 0.03); }
    .dorm-room-top { display: flex; align-items: center; justify-content: space-between; gap: 6px; }
    .dorm-room-num { font-size: 16px; font-weight: 800; color: var(--text); }
    .dorm-room-cap {
      font-size: 11px; font-weight: 700; padding: 2px 8px; border-radius: 999px;
      background: var(--surface-alt); border: 1px solid var(--border); color: var(--text-muted);
    }
    .dorm-room-res-list { font-size: 12px; color: var(--text); display: flex; flex-direction: column; gap: 2px; }
    .dorm-room-res-list div { white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
    .dorm-room-foot {
      display: flex; align-items: center; justify-content: space-between; gap: 6px;
      padding-top: 8px; border-top: 1px solid var(--border); font-size: 11px; color: var(--text-muted);
    }
    .dorm-status-dot { width: 8px; height: 8px; border-radius: 50%; display: inline-block; flex-shrink: 0; }
    .audit-row-item {
      display: flex; align-items: flex-start; justify-content: space-between; gap: 12px;
      padding: 10px 12px; border-radius: 12px; background: var(--surface-alt); border: 1px solid var(--border);
    }
  `;
  document.head.appendChild(st);
}

function setDormViewMode(mode) {
  activeDormViewMode = mode === "grid" ? "grid" : "cards";
  renderStudentsSection();
}

function openOverdueDormChessboard() {
  activeHousingFilter = "dorm";
  activeDormViewMode = "grid";
  switchTab("students", "housing");
}

function getDormRoomMeta(roomNum, roomStudents) {
  const rStr = String(roomNum || "").trim();
  const logs = (appState.dormLogs || []).filter(d => String(d.room || "").trim() === rStr);
  const allEntries = [];
  logs.forEach(d => {
    getDormLogEntries(d).forEach(e => allEntries.push(e));
  });
  allEntries.sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
  const lastEntry = allEntries[0] || null;
  const lastDate = lastEntry ? lastEntry.date : "";

  const nowMs = Date.now();
  const dayMs = 86400000;
  const daysSince = lastDate ? Math.floor((nowMs - new Date(lastDate).getTime()) / dayMs) : null;
  const isOverdue = daysSince === null || daysSince > 30;

  const problemCategories = new Set([
    "Коммунальные проблемы",
    "Проблема с конкретными жильцами",
    "Неуплата за жильё",
    "Конфликт с...",
    "Запрос о переселении"
  ]);
  const hasOpenProblem = Boolean(lastEntry && problemCategories.has(lastEntry.category));

  let status = "ok";
  if (hasOpenProblem) status = "danger";
  else if (isOverdue) status = "warn";

  return {
    room: rStr,
    students: roomStudents,
    allEntries,
    lastEntry,
    lastDate,
    daysSince,
    isOverdue,
    hasOpenProblem,
    status
  };
}

function renderDormChessboardHtml(list) {
  ensureStage2Styles();
  const roomMap = new Map();
  list.forEach(s => {
    const r = String(s.room || "").trim() || t("Без комнаты", "Xonasiz");
    if (!roomMap.has(r)) roomMap.set(r, []);
    roomMap.get(r).push(s);
  });

  // Группировка по этажам (первая цифра 3-значного номера, напр. 204 -> 2 этаж)
  const floorMap = new Map();
  [...roomMap.entries()].forEach(([roomNum, stArr]) => {
    let floorKey = t("Прочие комнаты", "Boşqa xonalar");
    const digits = roomNum.replace(/\D/g, "");
    if (digits.length >= 3) {
      floorKey = `${digits[0]} ${t("этаж", "qavat")}`;
    } else if (digits.length === 2) {
      floorKey = `1 ${t("этаж", "qavat")}`;
    }
    if (!floorMap.has(floorKey)) floorMap.set(floorKey, []);
    floorMap.get(floorKey).push(getDormRoomMeta(roomNum, stArr));
  });

  const sortedFloors = [...floorMap.entries()].sort((a, b) => a[0].localeCompare(b[0], undefined, { numeric: true }));

  const legendHtml = `
    <div style="display:flex; align-items:center; flex-wrap:wrap; gap:14px; margin-bottom:14px; font-size:12px; color:var(--text-muted);">
      <span style="display:inline-flex; align-items:center; gap:6px;"><span class="dorm-status-dot" style="background:#10b981;"></span> ${t("Проверено (< 30 дн.)", "Tekşirilgan (< 30 kun)")}</span>
      <span style="display:inline-flex; align-items:center; gap:6px;"><span class="dorm-status-dot" style="background:#f59e0b;"></span> ${t("Давно без обхода (> 30 дн.)", "Tekşirilmagan (> 30 kun)")}</span>
      <span style="display:inline-flex; align-items:center; gap:6px;"><span class="dorm-status-dot" style="background:#ef4444;"></span> ${t("Есть открытая проблема", "Oçiq muammo bor")}</span>
    </div>
  `;

  return legendHtml + sortedFloors.map(([floorLabel, rooms]) => {
    rooms.sort((a, b) => a.room.localeCompare(b.room, undefined, { numeric: true }));
    const totalRes = rooms.reduce((sum, r) => sum + r.students.length, 0);
    return `
      <div class="dorm-chess-floor">
        <div class="dorm-chess-floor-head">
          <span>${floorLabel}</span>
          <span class="st-meta">${t("Комнат", "Xonalar")}: ${rooms.length} • ${t("Студентов", "Talabalar")}: ${totalRes}</span>
        </div>
        <div class="dorm-chess-grid">
          ${rooms.map(r => {
            const stClass = r.status === "danger" ? "status-danger" : (r.status === "warn" ? "status-warn" : "");
            const statusText = r.hasOpenProblem
              ? getLabelFromDict(DORM_CHECK_CATEGORIES, r.lastEntry.category)
              : (r.lastDate ? `${t("Обход", "Tekşiruv")}: ${r.lastDate}` : t("Обхода не было", "Tekşirilmagan"));
            const safeRoomArg = r.room.replace(/'/g, "\\'");
            return `
              <div class="dorm-room-tile ${stClass}" onclick="openDormRoomDetailModal('${safeRoomArg}')">
                <div>
                  <div class="dorm-room-top">
                    <span class="dorm-room-num">№ ${r.room}</span>
                    <span class="dorm-room-cap">${r.students.length} ${t("чел.", "k.")}</span>
                  </div>
                  <div class="dorm-room-res-list mt-6">
                    ${r.students.slice(0, 4).map(st => `<div>• ${st.name}</div>`).join("")}
                    ${r.students.length > 4 ? `<div class="st-meta">+${r.students.length - 4} ${t("ещё", "yana")}</div>` : ""}
                  </div>
                </div>
                <div class="dorm-room-foot">
                  <span style="overflow:hidden; text-overflow:ellipsis; white-space:nowrap; ${r.hasOpenProblem ? 'color:#ef4444; font-weight:700;' : ''}">${statusText}</span>
                </div>
              </div>
            `;
          }).join("")}
        </div>
      </div>
    `;
  }).join("");
}

function ensureDormRoomDetailModal() {
  let modal = document.getElementById("dormRoomDetailModal");
  if (modal) return modal;
  modal = document.createElement("div");
  modal.id = "dormRoomDetailModal";
  modal.className = "modal-backdrop hidden";
  modal.style.zIndex = "1355";
  modal.innerHTML = `
    <div class="modal-box" style="max-width:600px;">
      <div class="modal-head">
        <h3 class="modal-title" id="dormRoomDetailTitle"></h3>
        <button type="button" class="icon-circle-btn sm" onclick="closeModal('dormRoomDetailModal')">
          <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      </div>
      <div class="modal-body" id="dormRoomDetailBody"></div>
      <div class="modal-foot">
        <button type="button" class="btn-ghost" onclick="closeModal('dormRoomDetailModal')" id="dormRoomDetailCloseBtn"></button>
        <button type="button" class="btn-orange" id="dormRoomDetailCheckBtn"></button>
      </div>
    </div>
  `;
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal("dormRoomDetailModal");
  });
  document.body.appendChild(modal);
  return modal;
}

function openDormRoomDetailModal(roomNum) {
  const modal = ensureDormRoomDetailModal();
  const rStr = String(roomNum || "").trim();
  const residents = (appState.students || []).filter(s => s.housingType === "dorm" && String(s.room || "").trim() === rStr);
  const meta = getDormRoomMeta(rStr, residents);

  document.getElementById("dormRoomDetailTitle").textContent = `${t("Комната общежития №", "Yotoqxona xonasi №")} ${rStr}`;
  document.getElementById("dormRoomDetailCloseBtn").textContent = t("Закрыть", "Yopiş");
  const checkBtn = document.getElementById("dormRoomDetailCheckBtn");
  checkBtn.textContent = `+ ${t("Зафиксировать проверку", "Tekşiruvni qayd etiş")}`;
  checkBtn.onclick = () => {
    closeModal("dormRoomDetailModal");
    openDormLogModal(rStr);
  };

  const resHtml = residents.length
    ? residents.map(s => {
        const tr = appState.users.find(u => u.id === s.tutorId);
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:8px 10px; border-radius:10px; background:var(--surface-alt); border:1px solid var(--border); margin-bottom:6px;">
            <div>
              <strong style="cursor:pointer;" onclick="closeModal('dormRoomDetailModal'); openStudentModal('${s.id}')">${s.name}</strong>
              <div class="st-meta">${s.group} • ${s.course} ${t("курс", "kurs")} • ${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}</div>
            </div>
            <button type="button" class="btn-link-orange" onclick="closeModal('dormRoomDetailModal'); openStudentModal('${s.id}')">${t("Карточка", "Karta")}</button>
          </div>
        `;
      }).join("")
    : `<div class="st-meta">${t("Жильцов не найдено", "Talabalar topilmadi")}</div>`;

  const logsHtml = meta.allEntries.length
    ? meta.allEntries.slice(0, 6).map(e => `
        <div class="diary-entry-item">
          <div class="diary-entry-date">${e.date || "—"} • <strong>${getLabelFromDict(DORM_CHECK_CATEGORIES, e.category || "")}</strong></div>
          <div>${e.notes || ""}</div>
        </div>
      `).join("")
    : `<div class="st-meta">${t("Проверок этой комнаты ещё не проводилось.", "Bu xonada hali tekşiruv ötkazilmagan.")}</div>`;

  document.getElementById("dormRoomDetailBody").innerHTML = `
    <div class="form-label mb-8">${t("ПРОЖИВАЮЩИЕ СТУДЕНТЫ", "YAŞOVÇI TALABALAR")} (${residents.length})</div>
    <div class="mb-16">${resHtml}</div>
    <div class="form-label mb-8">${t("ИСТОРИЯ ПРОВЕРОК КОМНАТЫ", "XONA TEKŞIRUVLARI TARIXI")} (${meta.allEntries.length})</div>
    <div class="diary-entries">${logsHtml}</div>
  `;

  modal.classList.remove("hidden");
}

// --- Сигналы о «забытых» кейсах (Модалка + Уведомление в колокольчик) ---
function getStaleMonitoringCases() {
  const nowMs = Date.now();
  const dayMs = 86400000;
  const scopedMon = (appState.monitoring || []).filter(m => {
    if (m.status !== "active") return false;
    if (isTutorOnly() && m.tutorId !== currentUser.id) return false;
    if (!isTutorOnly() && dashFilters.tutor !== "all" && m.tutorId !== dashFilters.tutor) return false;
    return true;
  });
  return scopedMon.map(m => {
    const entries = Array.isArray(m.entries) ? m.entries : [];
    const lastDate = entries.length ? entries[entries.length - 1].date : "";
    const days = lastDate ? Math.floor((nowMs - new Date(lastDate).getTime()) / dayMs) : 999;
    return { rec: m, lastDate, days };
  }).filter(x => x.days > 14).sort((a, b) => b.days - a.days);
}

function openForgottenCasesModal() {
  let modal = document.getElementById("forgottenCasesModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "forgottenCasesModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1355";
    modal.innerHTML = `
      <div class="modal-box" style="max-width:640px;">
        <div class="modal-head">
          <h3 class="modal-title" id="forgottenCasesTitle"></h3>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('forgottenCasesModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" id="forgottenCasesBody"></div>
        <div class="modal-foot">
          <button type="button" class="btn-ghost" onclick="closeModal('forgottenCasesModal')" id="forgottenCasesCloseBtn"></button>
        </div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal("forgottenCasesModal");
    });
    document.body.appendChild(modal);
  }

  const staleList = getStaleMonitoringCases();
  document.getElementById("forgottenCasesTitle").textContent = t("Забытые кейсы мониторинга (> 14 дней без записей)", "14 kundan ortiq yangilanmagan monitoring qaydlari");
  document.getElementById("forgottenCasesCloseBtn").textContent = t("Закрыть", "Yopiş");

  document.getElementById("forgottenCasesBody").innerHTML = staleList.length
    ? staleList.map(({ rec, lastDate, days }) => {
        const st = (appState.students || []).find(s => s.id === rec.studentId);
        const tr = (appState.users || []).find(u => u.id === rec.tutorId);
        return `
          <div style="display:flex; align-items:center; justify-content:space-between; gap:10px; padding:10px 12px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border); border-left:4px solid #ef4444; margin-bottom:8px;">
            <div>
              <strong>${st ? st.name : rec.studentName}</strong> <span class="st-meta">(${st ? st.group : ""})</span>
              <div class="st-meta">${getLabelFromDict(MONITORING_CATEGORIES, rec.category)} • ${t("Тютор", "Tyutor")}: ${tr ? tr.name : "—"}</div>
              <div class="st-meta" style="color:#ef4444; font-weight:600;">${lastDate ? `${t("Последняя запись", "Oxirgi qayd")}: ${lastDate} (${days} ${t("дн.", "kun")})` : t("Записей ещё не было", "Hali qayd kiritilmagan")}</div>
            </div>
            <button type="button" class="btn-orange sm" onclick="closeModal('forgottenCasesModal'); jumpToDiaryRecord('monitoring', '${rec.id}')">${t("Открыть", "Oçiş")}</button>
          </div>
        `;
      }).join("")
    : `<div class="empty-state">${t("Все активные кейсы мониторинга обновлялись в последние 14 дней!", "Barça faol monitoring qaydlari oxirgi 14 kun içida yangilangan!")}</div>`;

  modal.classList.remove("hidden");
}

function checkForgottenCasesBellNotifications() {
  if (!currentUser || (currentUser.role !== "tutor" && !hasAdminPrivileges())) return;
  const todayKey = new Date().toISOString().slice(0, 10);
  const flagKey = `mytutors_stale_notified_${currentUser.id}_${todayKey}`;
  if (localStorage.getItem(flagKey)) return;

  const staleMon = getStaleMonitoringCases();
  const students = getRoleScopedStudents();
  const nowMs = Date.now();
  const dayMs = 86400000;
  const dormRooms = [...new Set(students.filter(s => s.housingType === "dorm" && String(s.room || "").trim()).map(s => String(s.room).trim()))];
  const overdueDormCount = dormRooms.filter(roomNum => {
    const log = (appState.dormLogs || []).find(d => String(d.room || "").trim() === roomNum);
    if (!log || !log.date) return true;
    return (nowMs - new Date(log.date).getTime()) / dayMs > 30;
  }).length;

  if (!staleMon.length && !overdueDormCount) return;
  localStorage.setItem(flagKey, "1");

  const parts = [];
  if (staleMon.length) parts.push(`${t("мониторинг без обновлений > 14 дн.", "14 kundan ortiq yangilanmagan monitoring")}: ${staleMon.length}`);
  if (overdueDormCount) parts.push(`${t("комнат без обхода > 30 дн.", "30 kundan ortiq tekşirilmagan xonalar")}: ${overdueDormCount}`);

  addSystemNotification(
    [currentUser.id],
    `${t("Напоминание о забытых кейсах", "Unutilgan holatlar eslatmasi")} — ${parts.join("; ")}`,
    "monitoring",
    staleMon[0] ? staleMon[0].rec.id : ""
  );
  if (typeof updateChatIndicators === "function") updateChatIndicators();
}

// --- Журнал действий (Audit Log) для администратора ---
function logAuditAction(type, target, details = "") {
  if (!currentUser) return;
  if (!Array.isArray(appState.auditLog)) appState.auditLog = [];
  const now = new Date();
  const dateStr = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
  appState.auditLog.unshift({
    id: `aud_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    ts: Date.now(),
    date: dateStr,
    actorId: currentUser.id,
    actorName: currentUser.name,
    actorRole: currentUser.role,
    type,
    target: String(target || ""),
    details: String(details || "")
  });
  appState.auditLog = appState.auditLog.slice(0, 300);
}

let _auditFilterType = "all";
let _auditSearchQuery = "";

function openAuditLogModal() {
  if (!hasAdminPrivileges()) return;
  ensureStage2Styles();
  let modal = document.getElementById("auditLogModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "auditLogModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1360";
    modal.innerHTML = `
      <div class="modal-box" style="max-width:780px;">
        <div class="modal-head">
          <div>
            <h3 class="modal-title" id="auditModalTitle"></h3>
            <div class="st-meta" id="auditModalSub"></div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('auditLogModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div style="display:flex; align-items:center; gap:8px; flex-wrap:wrap; margin-bottom:12px;">
            <input type="text" id="auditSearchInput" class="form-input" style="flex:1; min-width:200px;" oninput="_auditSearchQuery=this.value; renderAuditLogList()" />
            <div class="custom-select" id="auditTypeFilterWrap" style="min-width:200px;"></div>
          </div>
          <div id="auditLogListContainer" style="display:flex; flex-direction:column; gap:8px; max-height:54vh; overflow-y:auto;"></div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-export" onclick="exportAuditLogCsv()" id="auditExportBtn"></button>
          <button type="button" class="btn-ghost" onclick="closeModal('auditLogModal')" id="auditCloseBtn"></button>
        </div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal("auditLogModal");
    });
    document.body.appendChild(modal);
  }

  _auditFilterType = "all";
  _auditSearchQuery = "";
  document.getElementById("auditModalTitle").textContent = t("Журнал действий (Audit Log)", "Harakatlar jurnali (Audit Log)");
  document.getElementById("auditModalSub").textContent = t("История изменений карточек студентов, смен тюторов, снятий с учёта и удалений", "Talaba kartalari özgarişlari, tyutor almaşişi, hisobdan çiqariş va öçirişlar tarixi");
  const sInp = document.getElementById("auditSearchInput");
  sInp.value = "";
  sInp.placeholder = t("Поиск по сотруднику, студенту, описанию...", "Xodim, talaba, tavsif böyiça qidiriş...");
  document.getElementById("auditExportBtn").innerHTML = `${getBrandIconSvg("excel", 16, 16)} <span>${t("Экспорт CSV", "CSV eksport")}</span>`;
  document.getElementById("auditCloseBtn").textContent = t("Закрыть", "Yopiş");

  renderAuditTypeFilterSelect();

  renderAuditLogList();
  modal.classList.remove("hidden");
}

function renderAuditTypeFilterSelect() {
  const opts = [
    { value: "all", label: t("Все действия", "Barça harakatlar") },
    { value: "student_create", label: t("Добавление студентов", "Talaba qöşiş") },
    { value: "student_edit", label: t("Правки карточек", "Karta tahrirlari") },
    { value: "tutor_change", label: t("Смена тютора", "Tyutor almaşişi") },
    { value: "monitoring_archive", label: t("Снятие с мониторинга", "Monitoringdan çiqariş") },
    { value: "task", label: t("Задания", "Vazifalar") },
    { value: "delete", label: t("Удаления", "Öçirişlar") }
  ];
  renderCustomSelect("auditTypeFilterWrap", opts, _auditFilterType, (val) => {
    _auditFilterType = val;
    renderAuditTypeFilterSelect();
    renderAuditLogList();
  });
}

function getAuditTypeBadge(type) {
  const map = {
    student_create: { lbl: t("Новый студент", "Yangi talaba"), cls: "work" },
    student_edit: { lbl: t("Правка карты", "Karta tahriri"), cls: "" },
    tutor_change: { lbl: t("Смена тютора", "Tyutor almaşdi"), cls: "rel" },
    monitoring_archive: { lbl: t("Снят с учёта", "Hisobdan çiqdi"), cls: "work" },
    task: { lbl: t("Задание", "Vazifa"), cls: "rent" },
    delete: { lbl: t("Удаление", "Öçiriş"), cls: "rent" }
  };
  const item = map[type] || { lbl: type || "—", cls: "" };
  const extraStyle = type === "delete" ? 'style="background:rgba(239,68,68,0.12); color:#ef4444;"' : "";
  return `<span class="badge-pill ${item.cls}" ${extraStyle}>${item.lbl}</span>`;
}

function renderAuditLogList() {
  const wrap = document.getElementById("auditLogListContainer");
  if (!wrap) return;
  const q = (_auditSearchQuery || "").trim().toLowerCase();
  let list = [...(appState.auditLog || [])];
  if (_auditFilterType !== "all") {
    list = list.filter(x => x.type === _auditFilterType);
  }
  if (q) {
    list = list.filter(x =>
      (x.actorName || "").toLowerCase().includes(q) ||
      (x.target || "").toLowerCase().includes(q) ||
      (x.details || "").toLowerCase().includes(q)
    );
  }

  if (!list.length) {
    wrap.innerHTML = `<div class="empty-state" style="padding:26px;">${t("Записей в журнале пока нет.", "Jurnalda hozirça yozuvlar yöq.")}</div>`;
    return;
  }

  wrap.innerHTML = list.map(item => `
    <div class="audit-row-item">
      <div style="min-width:0; flex:1;">
        <div style="display:flex; align-items:center; flex-wrap:wrap; gap:8px; margin-bottom:3px;">
          ${getAuditTypeBadge(item.type)}
          <strong>${item.target || "—"}</strong>
        </div>
        <div class="st-meta">${item.details}</div>
      </div>
      <div style="text-align:right; flex-shrink:0;">
        <div style="font-size:12px; font-weight:700;">${item.actorName || "—"}</div>
        <div class="st-meta">${item.date || ""}</div>
      </div>
    </div>
  `).join("");
}

function exportAuditLogCsv() {
  const list = appState.auditLog || [];
  if (!list.length) {
    showToast(t("Журнал пуст", "Jurnal böş"));
    return;
  }
  const esc = v => `"${String(v ?? "").replace(/"/g, '""')}"`;
  const headers = [t("Дата и время", "Sana va vaqt"), t("Сотрудник", "Xodim"), t("Тип", "Turi"), t("Объект", "Obyekt"), t("Описание", "Tavsif")];
  const rows = list.map(i => [i.date, i.actorName, i.type, i.target, i.details].map(esc).join(";"));
  const csv = "\uFEFF" + [headers.map(esc).join(";"), ...rows].join("\r\n");
  const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
  triggerDownload(URL.createObjectURL(blob), `mytutors_audit_log_${new Date().toISOString().slice(0, 10)}.csv`);
  showToast(t("Журнал действий выгружен в CSV", "Harakatlar jurnali CSV ga yuklandi"));
}


// ==================== ЭТАП 3: ШАБЛОНЫ ЗАДАНИЙ, СТАТУС ПРОЧТЕНИЯ, ПОИСК ПО ЧАТУ И ПРОСРОЧЕННЫЕ ====================
let chatMessageSearchQuery = "";

function ensureStage3Styles() {
  if (document.getElementById("stage3DynamicStyles")) return;
  const st = document.createElement("style");
  st.id = "stage3DynamicStyles";
  st.textContent = `
    .chat-search-bar {
      display: flex; align-items: center; gap: 6px;
      padding: 6px 10px; border-radius: 12px;
      background: var(--surface); border: 1px solid var(--border);
      position: sticky; top: 0; z-index: 5; flex-shrink: 0;
    }
    .chat-search-bar input {
      flex: 1; border: none; outline: none; background: transparent;
      color: var(--text); font-size: 12.5px; font-family: inherit;
    }
    .chat-search-count {
      font-size: 11px; font-weight: 700; color: var(--text-muted); white-space: nowrap;
    }
    .task-overdue {
      background: rgba(239, 68, 68, 0.03);
    }
    .task-dl-badge {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px 7px; border-radius: 999px; font-size: 10.5px; font-weight: 700;
    }
    .task-dl-badge.overdue { background: rgba(239, 68, 68, 0.14); color: #ef4444; }
    .task-dl-badge.soon { background: rgba(245, 158, 11, 0.16); color: #d97706; }
    .task-seen-bar {
      display: flex; align-items: center; flex-wrap: wrap; gap: 5px;
      margin-top: 6px; padding-top: 6px; border-top: 1px dashed var(--border);
      font-size: 11px; color: var(--text-muted);
    }
    .task-seen-chip {
      display: inline-flex; align-items: center; gap: 4px;
      padding: 2px 7px; border-radius: 999px; font-size: 11px; font-weight: 600;
      border: 1px solid var(--border); background: var(--surface-alt); color: var(--text-muted);
    }
    .task-seen-chip.seen {
      border-color: rgba(16, 185, 129, 0.35); background: rgba(16, 185, 129, 0.1); color: #10b981;
    }
  `;
  document.head.appendChild(st);
}

// --- 1. Просроченные и скорые дедлайны ---
function isTaskOverdue(tk) {
  if (!tk || tk.status !== "active" || !tk.deadline) return false;
  const ts = new Date(tk.deadline).getTime();
  return !isNaN(ts) && ts < Date.now();
}

function isTaskDueSoon(tk) {
  if (!tk || tk.status !== "active" || !tk.deadline) return false;
  const ts = new Date(tk.deadline).getTime();
  if (isNaN(ts)) return false;
  const diff = ts - Date.now();
  return diff >= 0 && diff <= 86400000;
}

function renderTaskDeadlineBadge(tk) {
  if (isTaskOverdue(tk)) {
    return `<span class="task-dl-badge overdue">${t("Просрочено", "Muddati ötgan")}</span>`;
  }
  if (isTaskDueSoon(tk)) {
    return `<span class="task-dl-badge soon">${t("Скоро дедлайн", "Muddat yaqin")}</span>`;
  }
  return "";
}

// --- 2. Статус «Прочитано / Принято в работу» ---
function openTaskDiscussion(taskId) {
  activeTaskDiscussionId = taskId;
  chatMessageSearchQuery = "";
  chatReactionFilters = [];
  const task = (appState.tasks || []).find(tk => tk.id === taskId);
  if (task) markTaskSeenByCurrentUser(task, true);
  renderChatDrawerBody();
}

function markTaskSeenByCurrentUser(task, shouldSync = true) {
  if (!task || !currentUser) return false;
  const isAssignee = Array.isArray(task.assignees) && task.assignees.includes(currentUser.id);
  if (!isAssignee) return false;
  if (!task.seenBy || typeof task.seenBy !== "object") task.seenBy = {};
  if (task.seenBy[currentUser.id]) return false;

  const now = new Date();
  task.seenBy[currentUser.id] = `${now.toISOString().slice(0, 10)} ${now.toTimeString().slice(0, 5)}`;
  if (shouldSync) {
    saveState(true);
    syncChatHubToCloud();
  }
  return true;
}

function renderTaskSeenStatusHtml(task) {
  if (!task || !currentUser) return "";
  if (task.authorId !== currentUser.id && !hasAdminPrivileges()) return "";
  const assignees = Array.isArray(task.assignees) ? task.assignees : [];
  if (!assignees.length) return "";
  const seenMap = (task.seenBy && typeof task.seenBy === "object") ? task.seenBy : {};
  const seenCount = assignees.filter(uid => Boolean(seenMap[uid])).length;

  const checkSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12l5 5l10 -10"/></svg>`;
  const clockSvg = `<svg xmlns="http://www.w3.org/2000/svg" width="11" height="11" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 7v5l3 3"/></svg>`;

  return `
    <div class="task-seen-bar">
      <span style="font-weight:700;">${t("Принято в работу", "Körildi / qabul qilindi")}: ${seenCount}/${assignees.length}</span>
      ${assignees.map(uid => {
        const u = (appState.users || []).find(x => x.id === uid);
        const name = u ? u.name : uid;
        const seenAt = seenMap[uid];
        const tip = seenAt
          ? `${t("Открыл(а) задачу", "Vazifani oçgan vaqti")}: ${seenAt}`
          : t("Ещё не открывал(а) задачу", "Hali vazifani oçmagan");
        return `<span class="task-seen-chip ${seenAt ? 'seen' : ''}" title="${tip}">${seenAt ? checkSvg : clockSvg}<span>${name}</span></span>`;
      }).join("")}
    </div>
  `;
}

// --- 3. Реакции и Поиск по перепискам внутри чатов и чатов задач ---
const CHAT_REACTIONS = [
  { key: "like", src: "reactions/like.svg", ru: "Нравится", oz: "Yoqdi" },
  { key: "heart", src: "reactions/heart.svg", ru: "Любимое", oz: "Yoqimli" },
  { key: "haha", src: "reactions/haha.svg", ru: "Смешно", oz: "Kulgili" },
  { key: "wow", src: "reactions/wow.svg", ru: "Удивление", oz: "Hayrat" },
  { key: "cry", src: "reactions/cry.svg", ru: "Грустно", oz: "Ğamgin" },
  { key: "angry", src: "reactions/angry.svg", ru: "Злость", oz: "Ğazab" }
];

let chatReactionFilters = [];

function getActiveReactionsMap(msg) {
  const out = {};
  if (!msg || !msg.reactions || typeof msg.reactions !== "object") return out;
  Object.keys(msg.reactions).forEach(uid => {
    const val = msg.reactions[uid];
    const k = typeof val === "string" ? val : (val && typeof val === "object" ? val.k : null);
    if (k && CHAT_REACTIONS.some(r => r.key === k)) {
      out[uid] = k;
    }
  });
  return out;
}

function getUserMessageReactionKey(msg, userId) {
  if (!userId) return "";
  const active = getActiveReactionsMap(msg);
  return active[userId] || "";
}

function renderMessageReactionsFooterHtml(msg, scopeType, scopeId) {
  const active = getActiveReactionsMap(msg);
  const grouped = {};
  Object.keys(active).forEach(uid => {
    const k = active[uid];
    if (!grouped[k]) grouped[k] = [];
    grouped[k].push(uid);
  });

  const keys = Object.keys(grouped);
  if (!keys.length) return "";

  const orderMap = {};
  CHAT_REACTIONS.forEach((r, i) => { orderMap[r.key] = i; });

  const sorted = keys
    .map(k => ({ key: k, users: grouped[k], count: grouped[k].length }))
    .sort((a, b) => (b.count - a.count) || ((orderMap[a.key] ?? 99) - (orderMap[b.key] ?? 99)));

  const myUid = currentUser ? currentUser.id : "";

  return `
    <div class="chat-msg-reactions-footer">
      ${sorted.map(item => {
        const meta = CHAT_REACTIONS.find(r => r.key === item.key);
        const isMine = item.users.includes(myUid);
        const names = item.users.map(uid => {
          const u = (appState.users || []).find(x => x.id === uid);
          return u ? u.name : uid;
        }).join(", ");
        const tip = `${meta ? (currentLang === "oz" ? meta.oz : meta.ru) : item.key}: ${names}`;
        return `
          <button type="button" class="chat-reaction-pill ${isMine ? 'active' : ''}" onclick="toggleMessageReaction('${scopeType}', '${scopeId}', '${msg.id}', '${item.key}')" title="${tip.replace(/"/g, '&quot;')}">
            <img src="${meta ? meta.src : 'reactions/like.svg'}" class="chat-reaction-svg" alt="${item.key}" />
            <span class="chat-reaction-count">${item.count}</span>
          </button>
        `;
      }).join("")}
    </div>
  `;
}

function toggleChatReactionPicker(e, btnEl) {
  if (e) e.stopPropagation();
  const wrap = btnEl ? btnEl.closest(".chat-react-wrap") : null;
  const picker = wrap ? wrap.querySelector(".chat-reaction-picker") : null;
  const row = btnEl ? btnEl.closest(".chat-msg-row") : null;
  if (!picker) return;

  const wasHidden = picker.classList.contains("hidden");
  document.querySelectorAll(".chat-reaction-picker").forEach(p => p.classList.add("hidden"));
  document.querySelectorAll(".chat-msg-row.picker-open").forEach(r => r.classList.remove("picker-open"));

  if (wasHidden) {
    picker.style.left = "";
    picker.style.right = "";
    picker.style.top = "";
    picker.style.bottom = "";
    picker.classList.remove("hidden");
    if (row) row.classList.add("picker-open");

    // Автоматическая корректировка позиции, чтобы панель реакций не выходила за края чат-окна
    const container = document.getElementById("chatDrawerBody") || document.getElementById("chatDrawer");
    const bounds = container
      ? container.getBoundingClientRect()
      : { left: 0, right: window.innerWidth, top: 0, bottom: window.innerHeight };
    const pad = 10;
    const wrapRect = wrap.getBoundingClientRect();
    const pRect = picker.getBoundingClientRect();

    let desiredLeft = pRect.left;
    const minLeft = bounds.left + pad;
    const maxLeft = Math.max(minLeft, bounds.right - pad - pRect.width);
    if (desiredLeft < minLeft) desiredLeft = minLeft;
    if (desiredLeft > maxLeft) desiredLeft = maxLeft;

    picker.style.left = `${Math.round(desiredLeft - wrapRect.left)}px`;
    picker.style.right = "auto";

    if (pRect.top < bounds.top + 8) {
      picker.style.bottom = "auto";
      picker.style.top = "calc(100% + 8px)";
    }
  }
}

function toggleMessageReaction(scopeType, scopeId, msgId, reactionKey) {
  if (!currentUser) return;
  const container = getChatMessagesContainer(scopeType, scopeId);
  if (!container) return;
  const msg = (container.messages || []).find(m => m.id === msgId);
  if (!msg) return;

  if (!msg.reactions || typeof msg.reactions !== "object") {
    msg.reactions = {};
  }

  const prevKey = getUserMessageReactionKey(msg, currentUser.id);
  const now = Date.now();
  const isAddingOrChanging = prevKey !== reactionKey;
  if (!isAddingOrChanging) {
    msg.reactions[currentUser.id] = { k: null, t: now };
  } else {
    msg.reactions[currentUser.id] = { k: reactionKey, t: now };
  }

  // Уведомление в колокольчик автору сообщения (если реакцию поставил другой пользователь)
  if (isAddingOrChanging && msg.senderId && msg.senderId !== currentUser.id) {
    const reactMeta = CHAT_REACTIONS.find(r => r.key === reactionKey);
    const reactLabel = reactMeta ? (currentLang === "oz" ? reactMeta.oz : reactMeta.ru) : reactionKey;
    const rawSnippet = String(msg.text || "").trim().replace(/\s+/g, " ");
    const snippet = rawSnippet
      ? (rawSnippet.length > 42 ? rawSnippet.slice(0, 42) + "…" : rawSnippet)
      : (msg.poll ? msg.poll.question : t("сообщение", "xabar"));
    appState.notifications = appState.notifications || [];
    appState.notifications.unshift({
      id: `notif_${now}_${Math.random().toString(36).slice(2, 6)}`,
      userId: msg.senderId,
      text: `${currentUser.name} ${t("поставил(а) реакцию", "reaksiya bildirdi")} «${reactLabel}» ${t("на ваше сообщение", "xabaringizga")}: «${snippet}»`,
      refType: scopeType === "task" ? "task" : "chat",
      refId: scopeId,
      refMsgId: msgId,
      read: false,
      time: new Date().toLocaleString()
    });
  }

  document.querySelectorAll(".chat-reaction-picker").forEach(p => p.classList.add("hidden"));
  document.querySelectorAll(".chat-msg-row.picker-open").forEach(r => r.classList.remove("picker-open"));

  saveState(true);
  syncChatHubToCloud();
  if (typeof updateChatIndicators === "function") updateChatIndicators();

  const body = document.getElementById("chatDrawerBody");
  const prevScroll = body ? body.scrollTop : 0;
  renderChatDrawerBody();
  if (body) body.scrollTop = prevScroll;
}

function filterChatMessagesByQuery(msgs, query, reactionFilters = chatReactionFilters) {
  const q = String(query || "").trim().toLowerCase();
  const rFilters = Array.isArray(reactionFilters) ? reactionFilters : [];
  if (!q && !rFilters.length) return msgs;

  return (msgs || []).filter(m => {
    if (rFilters.length) {
      const activeVals = Object.values(getActiveReactionsMap(m));
      if (!rFilters.some(rk => activeVals.includes(rk))) return false;
    }
    if (!q) return true;
    if ((m.text || "").toLowerCase().includes(q)) return true;
    const sender = (appState.users || []).find(u => u.id === m.senderId);
    if (sender && (sender.name || "").toLowerCase().includes(q)) return true;
    if (Array.isArray(m.files) && m.files.some(f => (f.name || "").toLowerCase().includes(q))) return true;
    if (m.poll && (m.poll.question || "").toLowerCase().includes(q)) return true;
    return false;
  });
}

function toggleChatReactFilterMenu(e) {
  if (e) e.stopPropagation();
  const menu = document.getElementById("chatReactFilterMenu");
  if (!menu) return;
  menu.classList.toggle("hidden");
}

function toggleChatReactionFilter(key) {
  if (chatReactionFilters.includes(key)) {
    chatReactionFilters = chatReactionFilters.filter(k => k !== key);
  } else {
    chatReactionFilters = [...chatReactionFilters, key];
  }
  renderChatDrawerBody();
  const menu = document.getElementById("chatReactFilterMenu");
  if (menu) menu.classList.remove("hidden");
}

function renderChatSearchBarHtml(foundCount, totalCount) {
  const q = (chatMessageSearchQuery || "").replace(/"/g, "&quot;");
  const hasQ = Boolean((chatMessageSearchQuery || "").trim());
  const hasReacts = chatReactionFilters.length > 0;
  const hasAnyFilter = hasQ || hasReacts;

  const filterTriggerContent = hasReacts
    ? `<span class="chat-rf-mini-icons">${chatReactionFilters.slice(0, 3).map(k => {
        const meta = CHAT_REACTIONS.find(r => r.key === k);
        return meta ? `<img src="${meta.src}" alt="${k}" />` : "";
      }).join("")}</span>${chatReactionFilters.length > 3 ? `<span class="chat-rf-more">+${chatReactionFilters.length - 3}</span>` : ""}`
    : `<svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M7 11v8a1 1 0 0 1 -1 1h-2a1 1 0 0 1 -1 -1v-7a1 1 0 0 1 1 -1h3a4 4 0 0 0 4 -4v-1a2 2 0 0 1 4 0v5h3a2 2 0 0 1 2 2l-1 5a2 3 0 0 1 -2 2h-7a3 3 0 0 1 -3 -3"/></svg>`;

  return `
    <div class="chat-search-toolbar">
      <div class="chat-search-bar" style="flex:1; min-width:0;">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="var(--text-muted)" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="chatMsgSearchInput" value="${q}" placeholder="${t("Поиск по сообщениям...", "Xabarlar böyiça qidiriş...")}" oninput="onChatMsgSearchInput(this.value)" />
        ${hasAnyFilter ? `<span class="chat-search-count">${foundCount} / ${totalCount}</span>` : ""}
      </div>
      <div class="chat-react-filter-wrap">
        <button type="button" class="chat-react-filter-btn ${hasReacts ? 'active' : ''}" onclick="toggleChatReactFilterMenu(event)" title="${t("Фильтр по реакциям", "Reaksiyalar böyiça filtr")}">
          ${filterTriggerContent}
        </button>
        <div id="chatReactFilterMenu" class="chat-react-filter-menu hidden" onclick="event.stopPropagation()">
          <div class="cs-divider-label" style="padding-top:2px;">${t("Фильтр по реакциям", "Reaksiyalar böyiça filtr")}</div>
          ${CHAT_REACTIONS.map(r => `
            <label class="social-check-option chat-rf-opt">
              <input type="checkbox" ${chatReactionFilters.includes(r.key) ? "checked" : ""} onchange="toggleChatReactionFilter('${r.key}')" />
              <img src="${r.src}" class="chat-reaction-svg" alt="${r.key}" />
              <span>${currentLang === "oz" ? r.oz : r.ru}</span>
            </label>
          `).join("")}
        </div>
      </div>
      ${hasAnyFilter ? `
        <button type="button" class="chat-filter-reset-btn" onclick="clearChatMsgSearch()" title="${t("Сбросить фильтры", "Filtrlarni tozalaş")}">
          <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
        </button>
      ` : ""}
    </div>
  `;
}

function onChatMsgSearchInput(val) {
  chatMessageSearchQuery = val || "";
  const listWrap = document.getElementById("chatMessagesListWrap");
  if (!listWrap) {
    renderChatDrawerBody();
    return;
  }

  let allMsgs = [];
  let ctxType = "chat";
  let ctxId = activeChatTabId;
  if (activeChatTabId === "tasks" && activeTaskDiscussionId) {
    const task = (appState.tasks || []).find(tk => tk.id === activeTaskDiscussionId);
    if (task) {
      allMsgs = task.messages || [];
      ctxType = "task";
      ctxId = task.id;
    }
  } else {
    const chat = (appState.chats || []).find(c => c.id === activeChatTabId);
    if (chat) allMsgs = chat.messages || [];
  }

  const msgs = filterChatMessagesByQuery(allMsgs, chatMessageSearchQuery, chatReactionFilters);
  const hasAnyFilter = Boolean(chatMessageSearchQuery.trim() || chatReactionFilters.length > 0);
  listWrap.innerHTML = msgs.length
    ? msgs.map(m => renderChatMessageBubble(m, ctxType, ctxId)).join("")
    : `<div class="empty-state" style="padding:24px 16px;">${hasAnyFilter ? t("По вашему запросу сообщений не найдено.", "Sörovingiz böyiça xabarlar topilmadi.") : t("Сообщений пока нет.", "Hozirça xabarlar yöq.")}</div>`;

  // Обновляем счётчик и кнопку сброса без потери фокуса инпута
  const toolbar = listWrap.previousElementSibling;
  if (toolbar && toolbar.classList.contains("chat-search-toolbar")) {
    const bar = toolbar.querySelector(".chat-search-bar");
    if (bar) {
      let cntEl = bar.querySelector(".chat-search-count");
      if (hasAnyFilter) {
        if (!cntEl) {
          cntEl = document.createElement("span");
          cntEl.className = "chat-search-count";
          bar.appendChild(cntEl);
        }
        cntEl.textContent = `${msgs.length} / ${allMsgs.length}`;
      } else if (cntEl) {
        cntEl.remove();
      }
    }
    let resetBtn = toolbar.querySelector(".chat-filter-reset-btn");
    if (hasAnyFilter && !resetBtn) {
      resetBtn = document.createElement("button");
      resetBtn.type = "button";
      resetBtn.className = "chat-filter-reset-btn";
      resetBtn.title = t("Сбросить фильтры", "Filtrlarni tozalaş");
      resetBtn.onclick = clearChatMsgSearch;
      resetBtn.innerHTML = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>';
      toolbar.appendChild(resetBtn);
    } else if (!hasAnyFilter && resetBtn) {
      resetBtn.remove();
    }
  }
}

function clearChatMsgSearch() {
  chatMessageSearchQuery = "";
  chatReactionFilters = [];
  renderChatDrawerBody();
}

// --- 4. Шаблоны регулярных заданий ---
function getDefaultTaskTemplates() {
  const allTutorIds = (appState.users || []).filter(u => u.role === "tutor").map(u => u.id);
  return [
    {
      id: "tpl_builtin_dorm_check",
      builtin: true,
      title: t("Ежемесячный обход общежития", "Oylik yotoqxona tekşiruvi"),
      color: "#ff6b3d",
      assignees: allTutorIds,
      todos: [
        { text: t("Проверить санитарно-гигиеническое состояние комнат", "Xonalarning sanitariya-gigiyena holatini tekşiriş"), done: false },
        { text: t("Зафиксировать результаты в дневнике общежития", "Natijalarni yotoqxona kundaligiga qayd etiş"), done: false },
        { text: t("Прикрепить фото/краткий отчёт в чат задачи", "Vazifa çatiga qisqa hisobot yuboriş"), done: false }
      ]
    },
    {
      id: "tpl_builtin_social_audit",
      builtin: true,
      title: t("Сверка социального реестра и контактов", "Ijtimoiy reestr va kontaktlarni yangilaş"),
      color: "#2563eb",
      assignees: allTutorIds,
      todos: [
        { text: t("Проверить полноту карточек студентов (ПИНФЛ, адрес, родители)", "Talaba kartalari töliqligini tekşiriş (JŞŞIR, manzil, ota-ona)"), done: false },
        { text: t("Актуализировать статусы социально уязвимых категорий", "Ijtimoiy toifalar holatini yangilaş"), done: false }
      ]
    }
  ];
}

function getAllTaskTemplates() {
  const custom = Array.isArray(appState.taskTemplates) ? appState.taskTemplates : [];
  return [...custom, ...getDefaultTaskTemplates()];
}

function ensureTaskModalSaveTemplateBtn() {
  const modal = document.getElementById("chatTaskModal");
  if (!modal) return;
  const foot = modal.querySelector(".modal-foot");
  if (!foot) return;
  let btn = document.getElementById("taskSaveAsTemplateBtn");
  if (!btn) {
    btn = document.createElement("button");
    btn.type = "button";
    btn.id = "taskSaveAsTemplateBtn";
    btn.className = "btn-export sm";
    btn.style.marginRight = "auto";
    btn.onclick = saveCurrentDraftAsTaskTemplate;
    foot.insertBefore(btn, foot.firstChild);
  }
  btn.textContent = t("Сохранить как шаблон", "Şablon sifatida saqlaş");
}

function saveCurrentDraftAsTaskTemplate() {
  const title = (document.getElementById("taskTitleInput")?.value || "").trim();
  if (!title) {
    showToast(t("Введите название задания для шаблона", "Şablon uçun vazifa nomini kiriting"));
    return;
  }
  if (!Array.isArray(appState.taskTemplates)) appState.taskTemplates = [];
  const tpl = {
    id: `tpl_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    title,
    color: taskDraftColor || "#ff6b3d",
    assignees: [...(taskDraftAssignees || [])],
    todos: (taskDraftTodos || []).map(td => ({ text: td.text, done: false }))
  };
  appState.taskTemplates.unshift(tpl);
  saveState();
  showToast(t("Шаблон задания сохранён", "Vazifa şabloni saqlandi"));
}

function openTaskTemplatesModal() {
  if (!hasAdminPrivileges()) return;
  let modal = document.getElementById("taskTemplatesModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "taskTemplatesModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1355";
    modal.innerHTML = `
      <div class="modal-box" style="max-width:540px;">
        <div class="modal-head">
          <div>
            <h3 class="modal-title" id="taskTplModalTitle"></h3>
            <div class="st-meta" id="taskTplModalSub"></div>
          </div>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('taskTemplatesModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body" id="taskTplModalBody" style="display:flex; flex-direction:column; gap:10px; max-height:60vh; overflow-y:auto;"></div>
        <div class="modal-foot">
          <button type="button" class="btn-ghost" id="taskTplCloseBtn" onclick="closeModal('taskTemplatesModal')"></button>
        </div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal("taskTemplatesModal");
    });
    document.body.appendChild(modal);
  }

  document.getElementById("taskTplModalTitle").textContent = t("Шаблоны регулярных заданий", "Doimiy vazifalar şablonlari");
  document.getElementById("taskTplModalSub").textContent = t("Выберите шаблон — название, исполнители и чек-лист To-Do подставятся автоматически", "Şablonni tanlang — nomi, ijroçilar va To-Do bandlari avtomatik töldiriladi");
  document.getElementById("taskTplCloseBtn").textContent = t("Закрыть", "Yopiş");
  renderTaskTemplatesModalBody();
  modal.classList.remove("hidden");
}

function renderTaskTemplatesModalBody() {
  const body = document.getElementById("taskTplModalBody");
  if (!body) return;
  const list = getAllTaskTemplates();
  body.innerHTML = list.map(tpl => {
    const assCount = (tpl.assignees || []).length;
    const todoCount = (tpl.todos || []).length;
    return `
      <div class="task-card" style="border-left-color:${tpl.color || '#ff6b3d'};">
        <div class="task-card-head">
          <div>
            <div class="task-title">${tpl.title}</div>
            <div class="st-meta">${t("Исполнителей", "Ijroçilar")}: ${assCount} • To-Do: ${todoCount}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button type="button" class="btn-orange sm" onclick="applyTaskTemplate('${tpl.id}')">${t("Использовать", "Qöllaş")}</button>
            ${!tpl.builtin ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteTaskTemplate('${tpl.id}', this)" title="${t("Удалить шаблон", "Şablonni öçiriş")}">
              <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 7l16 0"/><path d="M10 11l0 6"/><path d="M14 11l0 6"/><path d="M5 7l1 12a2 2 0 0 0 2 2h8a2 2 0 0 0 2 -2l1 -12"/><path d="M9 7v-3a1 1 0 0 1 1 -1h4a1 1 0 0 1 1 1v3"/></svg>
            </button>` : ""}
          </div>
        </div>
        ${todoCount ? `<div class="st-meta" style="margin-top:4px;">${tpl.todos.map(td => `• ${td.text}`).join("<br/>")}</div>` : ""}
      </div>
    `;
  }).join("");
}

function applyTaskTemplate(tplId) {
  const tpl = getAllTaskTemplates().find(x => x.id === tplId);
  if (!tpl) return;
  closeModal("taskTemplatesModal");
  openChatTaskModal();
  document.getElementById("taskTitleInput").value = tpl.title || "";
  taskDraftColor = tpl.color || "#ff6b3d";
  taskDraftAssignees = (tpl.assignees || []).filter(uid => (appState.users || []).some(u => u.id === uid && u.id !== currentUser.id));
  taskDraftTodos = (tpl.todos || []).map(td => ({ text: td.text, done: false }));

  const colorOpts = [
    { value: "#ef4444", label: t("Красный (Срочно)", "Qizil (Şoşilinç)") },
    { value: "#ff6b3d", label: t("Оранжевый (Важно)", "Zarğaldoq (Muhim)") },
    { value: "#2563eb", label: t("Синий (Обычная)", "Kök (Oddiy)") },
    { value: "#10b981", label: t("Зеленый (Низкая)", "Yaşil (Past)") }
  ];
  const onColor = (v) => {
    taskDraftColor = v;
    renderCustomSelect("taskColorSelectWrap", colorOpts, v, onColor);
  };
  renderCustomSelect("taskColorSelectWrap", colorOpts, taskDraftColor, onColor);
  renderTaskAssigneesMultiSelect();
  renderDraftTaskTodos();
}

function deleteTaskTemplate(tplId, btnEl) {
  askConfirmDelete(btnEl, () => {
    appState.taskTemplates = (appState.taskTemplates || []).filter(x => x.id !== tplId);
    saveState();
    renderTaskTemplatesModalBody();
    showToast(t("Шаблон удалён", "Şablon öçirildi"));
  });
}


// ==================== СОЗДАНИЕ И РЕДАКТИРОВАНИЕ РОЛЕЙ (12 ЦВЕТОВ + GOOGLE DRIVE) ====================
let _editingRoleValue = null;
let _editingRoleColor = ROLE_COLOR_PALETTE[0].hex;

function openRoleEditorModal(roleValue = null) {
  if (!isFullAdmin()) return;
  let modal = document.getElementById("roleEditorModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "roleEditorModal";
    modal.className = "modal-backdrop hidden";
    modal.style.zIndex = "1370";
    modal.innerHTML = `
      <div class="modal-box" style="max-width:460px;">
        <div class="modal-head">
          <h3 class="modal-title" id="roleEditorModalTitle"></h3>
          <button type="button" class="icon-circle-btn sm" onclick="closeModal('roleEditorModal')">
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
          </button>
        </div>
        <div class="modal-body">
          <div class="form-group">
            <label class="form-label" id="roleEditorNameLabel"></label>
            <input type="text" id="roleEditorNameInput" class="form-input" oninput="updateRolePreviewPill()" />
          </div>
          <div class="form-group">
            <label class="form-label" id="roleEditorColorLabel"></label>
            <div class="role-color-grid" id="roleColorPaletteGrid"></div>
          </div>
          <div class="form-group" style="margin-bottom:0;">
            <label class="form-label" id="roleEditorPreviewLabel"></label>
            <div id="roleEditorPreviewWrap" style="padding:10px 12px; border-radius:12px; background:var(--surface-alt); border:1px solid var(--border);"></div>
          </div>
        </div>
        <div class="modal-foot">
          <button type="button" class="btn-ghost" onclick="closeModal('roleEditorModal')" id="roleEditorCancelBtn"></button>
          <button type="button" class="btn-orange" onclick="saveRoleEditorModal()" id="roleEditorSaveBtn"></button>
        </div>
      </div>
    `;
    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeModal("roleEditorModal");
    });
    document.body.appendChild(modal);
  }

  _editingRoleValue = roleValue || null;
  const existing = roleValue ? getRoleMeta(roleValue) : null;
  _editingRoleColor = existing ? existing.color : ROLE_COLOR_PALETTE[0].hex;

  document.getElementById("roleEditorModalTitle").textContent = existing
    ? t("Редактирование роли", "Rolni tahrirlaş")
    : t("Новая роль", "Yangi rol");
  document.getElementById("roleEditorNameLabel").textContent = t("Название роли", "Rol nomi");
  document.getElementById("roleEditorColorLabel").textContent = t("Цвет плашки", "Plaşka rangi");
  document.getElementById("roleEditorPreviewLabel").textContent = t("Предпросмотр", "Oldindan köriş");
  document.getElementById("roleEditorCancelBtn").textContent = t("Отменить", "Bekor qiliş");
  document.getElementById("roleEditorSaveBtn").textContent = t("Сохранить", "Saqlaş");

  const nameInp = document.getElementById("roleEditorNameInput");
  nameInp.placeholder = t("Например: Декан, Координатор...", "Masalan: Dekan, Koordinator...");
  nameInp.value = existing ? existing.label : "";

  renderRoleColorPalette();
  updateRolePreviewPill();
  modal.classList.remove("hidden");
  setTimeout(() => nameInp.focus(), 40);
}

function renderRoleColorPalette() {
  const grid = document.getElementById("roleColorPaletteGrid");
  if (!grid) return;
  grid.innerHTML = ROLE_COLOR_PALETTE.map(c => `
    <button type="button" class="role-color-swatch ${_editingRoleColor === c.hex ? 'active' : ''}" style="background:${c.hex};" title="${c.name}" onclick="selectRoleEditorColor('${c.hex}')">
      ${_editingRoleColor === c.hex ? '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="3"><path d="M5 12l5 5l10 -10"/></svg>' : ''}
    </button>
  `).join("");
}

function selectRoleEditorColor(hex) {
  _editingRoleColor = hex;
  renderRoleColorPalette();
  updateRolePreviewPill();
}

function updateRolePreviewPill() {
  const wrap = document.getElementById("roleEditorPreviewWrap");
  if (!wrap) return;
  const val = (document.getElementById("roleEditorNameInput")?.value || "").trim() || t("Название роли", "Rol nomi");
  const rc = _editingRoleColor || "#2563eb";
  wrap.innerHTML = `<span class="user-role-pill role-custom-colored" style="--rc:${rc}; --rc-bg:${hexToRgba(rc, 0.1)}; --rc-bd:${hexToRgba(rc, 0.28)};">${val}</span>`;
}

function saveRoleEditorModal() {
  if (!isFullAdmin()) return;
  const name = (document.getElementById("roleEditorNameInput")?.value || "").trim();
  if (!name) {
    showToast(t("Введите название роли", "Rol nomini kiriting"));
    return;
  }

  if (!Array.isArray(appState.customRoles)) appState.customRoles = [];

  const roleVal = _editingRoleValue || `role_${Date.now()}`;
  const idx = appState.customRoles.findIndex(r => r.value === roleVal);
  const entry = { value: roleVal, name, color: _editingRoleColor || "#2563eb" };

  if (idx !== -1) {
    appState.customRoles[idx] = entry;
  } else {
    appState.customRoles.push(entry);
  }

  saveState();
  closeModal("roleEditorModal");
  updateHeaderAndGreeting();
  renderUsersAdminTable();
  showToast(_editingRoleValue ? t("Роль обновлена", "Rol yangilandi") : t("Новая роль создана", "Yangi rol yaratildi"));
}


// ==================== НОВЫЕ МОДУЛИ (v93): ДОСТИЖЕНИЯ, BULK ACTIONS, VCF, СВЕТОФОР РИСКОВ, ИСТОРИЯ KPI, PIN/READ ЧАТА, БЭКАП, PWA ====================

// --- A. Достижения, сертификаты и стипендии в карточке студента ---
const ACHIEVEMENT_TYPES = [
  { value: "cert", ru: "IELTS / CEFR / Сертификат", oz: "IELTS / CEFR / Sertifikat" },
  { value: "scholarship", ru: "Именная стипендия", oz: "Nomli stipendiya" },
  { value: "olympiad", ru: "Олимпиада / Конкурс", oz: "Olimpiada / Tanlov" },
  { value: "sport", ru: "Спорт / Культура", oz: "Sport / Madaniyat" },
  { value: "other", ru: "Другое достижение", oz: "Boşqa yutuq" }
];

function getAchievementTypeLabel(val) {
  const found = ACHIEVEMENT_TYPES.find(x => x.value === val);
  return found ? (currentLang === "oz" ? found.oz : found.ru) : (val || "—");
}

function renderStudentAchievementsRows() {
  const container = document.getElementById("studentAchievementsContainer");
  if (!container) return;
  if (!Array.isArray(tempStudentAchievements) || !tempStudentAchievements.length) {
    container.innerHTML = `<div class="st-meta" style="padding:4px 2px;">${t("Достижения и сертификаты пока не добавлены.", "Yutuq va sertifikatlar hali qöşilmagan.")}</div>`;
    return;
  }
  container.innerHTML = tempStudentAchievements.map((ach, idx) => `
    <div class="ach-row">
      <div class="custom-select" id="achTypeSelect_${idx}"></div>
      <input type="text" class="form-input" placeholder="${t("Название / балл (напр. IELTS 7.5)", "Nomi / ball (masalan: IELTS 7.5)")}" value="${(ach.title || "").replace(/"/g, '&quot;')}" onchange="tempStudentAchievements[${idx}].title = this.value" />
      <input type="date" class="form-input" value="${ach.date || ""}" onchange="tempStudentAchievements[${idx}].date = this.value" />
      <input type="text" class="form-input" placeholder="${t("Комментарий / место", "Izoh / örin")}" value="${(ach.note || "").replace(/"/g, '&quot;')}" onchange="tempStudentAchievements[${idx}].note = this.value" />
      <button type="button" class="btn-del-icon" data-del-trigger="1" onclick="removeStudentAchievementRow(${idx}, this)" title="${t("Удалить", "Öçiriş")}">
        <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M18 6l-12 12"/><path d="M6 6l12 12"/></svg>
      </button>
    </div>
  `).join("");

  const opts = ACHIEVEMENT_TYPES.map(x => ({ value: x.value, label: currentLang === "oz" ? x.oz : x.ru }));
  tempStudentAchievements.forEach((ach, idx) => {
    renderCustomSelect(`achTypeSelect_${idx}`, opts, ach.type || "cert", (val) => {
      tempStudentAchievements[idx].type = val;
      renderStudentAchievementsRows();
    });
  });
}

function addStudentAchievementRow() {
  tempStudentAchievements.push({ type: "cert", title: "", date: new Date().toISOString().slice(0, 10), note: "" });
  renderStudentAchievementsRows();
}

function removeStudentAchievementRow(idx, btnEl) {
  askConfirmDelete(btnEl, () => {
    tempStudentAchievements.splice(idx, 1);
    renderStudentAchievementsRows();
  });
}

// --- B. Массовые операции (Bulk Actions) и перевод на курс ---
function toggleSelectStudentRow(stId, checked) {
  if (checked) selectedStudentIds.add(stId);
  else selectedStudentIds.delete(stId);
  renderStudentsAllTable();
}

function toggleSelectAllStudentsOnPage(checked) {
  const pg = window._lastStPg;
  if (!pg || !Array.isArray(pg.items)) return;
  pg.items.forEach(s => {
    if (checked) selectedStudentIds.add(s.id);
    else selectedStudentIds.delete(s.id);
  });
  renderStudentsAllTable();
}

function selectAllFilteredStudents() {
  getFilteredStudentsForTable().forEach(s => selectedStudentIds.add(s.id));
  renderStudentsAllTable();
}

function bulkPromoteStudentsCourse() {
  const ids = [...selectedStudentIds];
  if (!ids.length) return;
  if (!confirm(t(`Перевести выбранных студентов (${ids.length}) на следующий курс (+1)? Студенты 4 курса останутся на 4 курсе.`, `Tanlangan talabalarni (${ids.length}) keyingi kursga (+1) ötkazişni tasdiqlaysizmi?`))) return;

  const touchedTutors = new Set();
  let updated = 0;
  (appState.students || []).forEach(s => {
    if (!selectedStudentIds.has(s.id)) return;
    const cur = parseInt(s.course, 10) || 1;
    if (cur < 4) {
      s.course = String(cur + 1);
      touchedTutors.add(s.tutorId);
      updated++;
    }
  });

  saveState();
  touchedTutors.forEach(tid => syncSpecificTutorFolder(tid));
  selectedStudentIds.clear();
  logAuditAction("student_edit", `${t("Массовый перевод курса", "Ommaviy kurs ötkaziş")}`, `${t("Обновлено студентов", "Yangilangan talabalar")}: ${updated}`);
  renderAllViews();
  showToast(`${t("Переведено на следующий курс", "Keyingi kursga ötkazildi")}: ${updated}`);
}

function openBulkTransferModal() {
  if (!hasAdminPrivileges() || !selectedStudentIds.size) return;
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  if (!tutors.length) return;
  const listStr = tutors.map((tr, i) => `${i + 1}. ${tr.name}`).join("\n");
  const pick = prompt(`${t("Выберите номер нового тютора для выбранных студентов", "Tanlangan talabalar uçun yangi tyutor raqamini kiriting")} (${selectedStudentIds.size}):\n\n${listStr}`);
  const idx = parseInt(pick, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx >= tutors.length) return;

  const newTutor = tutors[idx];
  const touched = new Set([newTutor.id]);
  let count = 0;
  (appState.students || []).forEach(s => {
    if (!selectedStudentIds.has(s.id)) return;
    if (s.tutorId) touched.add(s.tutorId);
    s.tutorId = newTutor.id;
    count++;
  });
  saveState();
  touched.forEach(tid => syncSpecificTutorFolder(tid));
  selectedStudentIds.clear();
  logAuditAction("tutor_change", `${newTutor.name}`, `${t("Массовая передача студентов", "Talabalarni ommaviy ötkaziş")}: ${count}`);
  renderAllViews();
  showToast(`${t("Передано тютору", "Tyutorga ötkazildi")} ${newTutor.name}: ${count}`);
}

function openBulkVolunteerModal() {
  if (!selectedStudentIds.size) return;
  const dirs = getAllVolunteerDirections().filter(d => d.value !== "Не состоит");
  const listStr = dirs.map((d, i) => `${i + 1}. ${d.label}`).join("\n");
  const pick = prompt(`${t("Выберите номер направления волонтёрства для добавления", "Qöşiş uçun volontyorlik yönalişi raqamini kiriting")} (${selectedStudentIds.size}):\n\n${listStr}`);
  const idx = parseInt(pick, 10) - 1;
  if (isNaN(idx) || idx < 0 || idx >= dirs.length) return;

  const chosenVal = dirs[idx].value;
  const touched = new Set();
  let count = 0;
  (appState.students || []).forEach(s => {
    if (!selectedStudentIds.has(s.id)) return;
    const cur = getStudentVolunteers(s);
    if (!cur.includes(chosenVal)) {
      s.volunteer = [...cur, chosenVal];
      if (s.tutorId) touched.add(s.tutorId);
      count++;
    }
  });
  saveState();
  touched.forEach(tid => syncSpecificTutorFolder(tid));
  selectedStudentIds.clear();
  renderAllViews();
  showToast(`${t("Направление назначено студентам", "Yönaliş talabalarga biriktirildi")}: ${count}`);
}

// --- C. Экспорт контактов в телефон (.vcf vCard 3.0) ---
function exportStudentsVcf(onlySelected = false) {
  const list = onlySelected
    ? (appState.students || []).filter(s => selectedStudentIds.has(s.id))
    : getFilteredStudentsForTable();
  if (!list.length) {
    showToast(t("Нет студентов для экспорта контактов", "Kontaktlarni yuklab oliş uçun talabalar yöq"));
    return;
  }

  const cards = [];
  list.forEach(s => {
    const cleanPhone = String(s.phone || "").trim();
    if (cleanPhone) {
      const fn = `${s.name} (${s.group || ""})`.trim();
      cards.push([
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${fn}`,
        `N:;${fn};;;`,
        `TEL;TYPE=CELL:${cleanPhone}`,
        `ORG:SRIUTCH ${s.group || ""}`,
        `NOTE:${t("Курс", "Kurs")}: ${s.course || "—"}`,
        "END:VCARD"
      ].join("\r\n"));
    }
    (s.family || []).forEach(mem => {
      const mp = String(mem.phone || "").trim();
      if (!mp) return;
      const rel = mem.relation === "Другое..." ? (mem.customRelation || t("Родственник", "Qarindoş")) : getLabelFromDict(RELATIVE_TYPES, mem.relation);
      const pFn = `${mem.name || rel} (${rel} — ${s.name}, ${s.group || ""})`;
      cards.push([
        "BEGIN:VCARD",
        "VERSION:3.0",
        `FN:${pFn}`,
        `N:;${pFn};;;`,
        `TEL;TYPE=CELL:${mp}`,
        `ORG:${t("Родители", "Ota-ona")} ${s.group || ""}`,
        "END:VCARD"
      ].join("\r\n"));
    });
  });

  if (!cards.length) {
    showToast(t("У выбранных студентов не заполнены номера телефонов", "Tanlangan talabalarda telefon raqamlari kiritilmagan"));
    return;
  }

  const blob = new Blob([cards.join("\r\n")], { type: "text/vcard;charset=utf-8;" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(URL.createObjectURL(blob), `MyTutors_Contacts_${dateStr}.vcf`);
  showToast(`${t("Скачано контактов (.vcf)", "Yuklab olingan kontaktlar (.vcf)")}: ${cards.length}`);
}

// --- D. Автоматический индекс риска («Светофор») ---
function computeStudentRisk(s) {
  let score = 0;
  const reasons = [];
  const nowMs = Date.now();
  const dayMs = 86400000;

  const activeMons = (appState.monitoring || []).filter(m => m.studentId === s.id && m.status === "active");
  if (activeMons.length) {
    score += 3;
    reasons.push(`${t("Мониторинг", "Monitoring")}: ${activeMons.map(m => getLabelFromDict(MONITORING_CATEGORIES, m.category)).join(", ")}`);
    if (activeMons.some(m => m.debtAmount && Number(m.debtAmount) > 0)) {
      score += 2;
      reasons.push(t("Долг по контракту", "Kontrakt qarzi"));
    }
  }

  const activePsych = (appState.psychLogs || []).some(x => x.studentId === s.id && x.status !== "archived");
  if (activePsych) {
    score += 2;
    reasons.push(t("На учёте у психолога", "Psixolog nazoratida"));
  }

  const activePrev = (appState.preventiveLogs || []).some(x => x.studentId === s.id && x.status !== "archived");
  if (activePrev) {
    score += 2;
    reasons.push(t("На учёте у инспектора", "Inspektor nazoratida"));
  }

  if (s.housingType === "rent") {
    const rLog = (appState.rentLogs || []).find(r => r.studentId === s.id);
    const entries = rLog ? getRentLogEntries(rLog) : [];
    const lastDate = entries.length ? entries[entries.length - 1].date : "";
    const lastMs = lastDate ? new Date(lastDate).getTime() : 0;
    if (!lastMs || (nowMs - lastMs) > 30 * dayMs) {
      score += 2;
      reasons.push(t("Съёмная кв. не проверялась >30 дн.", "Ijara xonadon >30 kun tekşirilmagan"));
    }
  }

  if (!s.phone || !s.passport) {
    score += 1;
    reasons.push(t("Неполная карточка", "Karta töliq emas"));
  }

  const level = score >= 4 ? "red" : (score >= 2 ? "yellow" : "green");
  return { score, level, reasons };
}

function renderRiskTrafficLight() {
  const container = document.getElementById("riskTrafficLightContainer");
  if (!container || !currentUser) return;
  const students = getVisibleStudents();
  if (!students.length) {
    container.innerHTML = "";
    return;
  }
  let red = 0, yellow = 0, green = 0;
  students.forEach(s => {
    const r = computeStudentRisk(s);
    if (r.level === "red") red++;
    else if (r.level === "yellow") yellow++;
    else green++;
  });

  container.innerHTML = `
    <div class="bento-card risk-strip-card">
      <div>
        <h3 class="card-title">${t("Индекс риска студентов", "Talabalar xavf indeksi")}</h3>
        <p class="card-sub">${t("Автоматическая оценка по мониторингу, долгам, психологу/инспектору и проверкам съёмного жилья", "Monitoring, qarzlar, psixolog/inspektor va ijara tekşiruvlari böyiça avtomatik baholaş")}</p>
      </div>
      <div class="risk-pills-row">
        <button type="button" class="risk-stat-pill red" onclick="openStudentsByRisk('red')">
          <span class="risk-dot red"></span>
          <span>${t("Высокий риск", "Yuqori xavf")}: ${red}</span>
        </button>
        <button type="button" class="risk-stat-pill yellow" onclick="openStudentsByRisk('yellow')">
          <span class="risk-dot yellow"></span>
          <span>${t("Средний риск", "Örta xavf")}: ${yellow}</span>
        </button>
        <button type="button" class="risk-stat-pill green" onclick="openStudentsByRisk('green')">
          <span class="risk-dot green"></span>
          <span>${t("Норма", "Me’yorda")}: ${green}</span>
        </button>
      </div>
    </div>
  `;
}

function openStudentsByRisk(level) {
  studentListFilters.risk = level;
  paginationState.students = 1;
  switchTab("students", "all");
}

// --- E. История KPI по месяцам (снимки рейтинга) ---
let kpiHistoryChartInstance = null;

function captureMonthlyKpiSnapshot() {
  if (!isLeadershipRole()) return;
  const now = new Date();
  const defaultMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthKey = prompt(t("Введите месяц снимка (ГГГГ-ММ):", "KPI saqlanadigan oyni kiriting (YYYY-MM):"), defaultMonth);
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey.trim())) return;

  const cleanMonth = monthKey.trim();
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  const scores = {};
  let sum = 0;
  tutors.forEach(tr => {
    const m = computeTutorKpiMetrics(tr);
    scores[tr.id] = { name: tr.name, total: m.total };
    sum += m.total;
  });
  const avg = tutors.length ? Math.round(sum / tutors.length) : 0;

  appState.kpiHistory = (appState.kpiHistory || []).filter(x => x.month !== cleanMonth);
  appState.kpiHistory.push({
    id: `kpi_snap_${cleanMonth}`,
    month: cleanMonth,
    avg,
    scores,
    savedAt: new Date().toISOString()
  });
  appState.kpiHistory.sort((a, b) => a.month.localeCompare(b.month));
  saveState();
  renderKpiHistoryChart();
  showToast(`${t("Снимок KPI сохранён за", "KPI natijalari saqlandi")}: ${cleanMonth}`);
}

function renderKpiHistoryChart() {
  const container = document.getElementById("kpiHistoryChartContainer");
  if (!container || !currentUser) return;
  const history = (appState.kpiHistory || []).slice().sort((a, b) => String(a.month || "").localeCompare(String(b.month || "")));
  if (!history.length) {
    container.innerHTML = "";
    return;
  }

  const isTutor = currentUser.role === "tutor";
  const categories = history.map(h => h.month);
  const series = [];

  if (isTutor) {
    series.push({
      name: currentUser.name,
      data: history.map(h => (h.scores && h.scores[currentUser.id]) ? h.scores[currentUser.id].total : 0)
    });
    series.push({
      name: t("Средний по университету", "Universitet böyiça örtaça"),
      data: history.map(h => Number(h.avg) || 0)
    });
  } else {
    series.push({
      name: t("Средний KPI тюторов", "Tyutorlar örtaça KPI"),
      data: history.map(h => Number(h.avg) || 0)
    });
    if (dashFilters.tutor !== "all") {
      const tr = (appState.users || []).find(u => u.id === dashFilters.tutor);
      if (tr) {
        series.push({
          name: tr.name,
          data: history.map(h => (h.scores && h.scores[tr.id]) ? h.scores[tr.id].total : 0)
        });
      }
    }
  }

  container.innerHTML = `
    <div class="bento-card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${t("Динамика KPI по месяцам", "Oylar böyiça KPI dinamikasi")}</h3>
          <p class="card-sub">${t("История зафиксированных ежемесячных показателей эффективности", "Har oylik qayd etilgan samaradorlik körsatkiçlari tarixi")}</p>
        </div>
      </div>
      <div id="kpiHistoryApexChart"></div>
    </div>
  `;

  const isDark = document.body.classList.contains("dark");
  const textColor = isDark ? "#9ca3af" : "#6b7280";
  if (kpiHistoryChartInstance) kpiHistoryChartInstance.destroy();
  kpiHistoryChartInstance = new ApexCharts(document.querySelector("#kpiHistoryApexChart"), {
    chart: { type: "area", height: 240, toolbar: { show: false }, background: "transparent", fontFamily: "Onest, sans-serif" },
    series,
    colors: ["#ff6b3d", "#2563eb"],
    stroke: { curve: "smooth", width: 3 },
    fill: { type: "gradient", gradient: { opacityFrom: 0.28, opacityTo: 0.02 } },
    dataLabels: { enabled: true },
    xaxis: { categories, labels: { style: { colors: textColor } } },
    yaxis: { min: 0, max: 100, labels: { style: { colors: textColor } } },
    grid: { borderColor: isDark ? "#2a2f3d" : "#eef0f4", strokeDashArray: 4 },
    legend: { position: "top", horizontalAlign: "right", labels: { colors: textColor } }
  });
  kpiHistoryChartInstance.render();
}

// --- F. Закреплённые сообщения и отметка «Прочитано» в чате ---
function mergeReadReceiptsMap(remoteMap, localMap) {
  const out = {};
  const apply = (m) => {
    if (!m || typeof m !== "object") return;
    Object.keys(m).forEach(uid => {
      const ts = Number(m[uid]) || 0;
      if (ts > (out[uid] || 0)) out[uid] = ts;
    });
  };
  apply(remoteMap);
  apply(localMap);
  return out;
}

function togglePinChatMessage(scopeType, scopeId, msgId) {
  const container = getChatMessagesContainer(scopeType, scopeId);
  if (!container) return;
  const now = Date.now();
  if (container.pinnedMsgId === msgId) {
    container.pinnedMsgId = null;
    showToast(t("Сообщение откреплено", "Xabar ajratildi"));
  } else {
    container.pinnedMsgId = msgId;
    showToast(t("Сообщение закреплено", "Xabar mahkamlandi"));
  }
  container.pinnedUpdatedAt = now;
  saveState(true);
  syncChatHubToCloud();
  renderChatDrawerBody();
}

function renderPinnedBannerHtml(scopeType, container) {
  if (!container || !container.pinnedMsgId) return "";
  const msg = (container.messages || []).find(m => m.id === container.pinnedMsgId);
  if (!msg) return "";
  const snippet = String(msg.text || "").trim() || (msg.poll ? msg.poll.question : t("Вложение", "Fayl"));
  return `
    <div class="chat-pinned-banner" onclick="scrollToChatMessage('${msg.id}')">
      <div class="chat-pinned-text">
        <div class="chat-pinned-label">
          <svg xmlns="http://www.w3.org/2000/svg" width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3"><path d="M15 4.5l-4 4l-4 1.5l-1.5 1.5l7 7l1.5 -1.5l1.5 -4l4 -4"/><path d="M9 15l-4.5 4.5"/><path d="M14.5 4l5.5 5.5"/></svg>
          <span>${t("Закреплённое сообщение", "Mahkamlangan xabar")}</span>
        </div>
        <div class="chat-pinned-snippet">${snippet.replace(/</g, "&lt;")}</div>
      </div>
      <button type="button" class="icon-circle-btn sm" style="width:24px; height:24px;" onclick="event.stopPropagation(); togglePinChatMessage('${scopeType}', '${container.id}', '${msg.id}')" title="${t("Открепить", "Ajratiş")}">×</button>
    </div>
  `;
}

let _lastReadReceiptSyncAt = 0;
function markChatContainerRead(scopeType, container) {
  if (!container || !currentUser) return;
  const msgs = container.messages || [];
  if (!msgs.length) return;
  const latestTs = Number(msgs[msgs.length - 1].ts) || Date.now();
  if (!container.readReceipts || typeof container.readReceipts !== "object") {
    container.readReceipts = {};
  }
  const prevTs = Number(container.readReceipts[currentUser.id]) || 0;
  if (latestTs > prevTs) {
    container.readReceipts[currentUser.id] = latestTs;
    saveState(true);
    const now = Date.now();
    if (now - _lastReadReceiptSyncAt > 1500) {
      _lastReadReceiptSyncAt = now;
      syncChatHubToCloud();
    }
  }
}

function renderMsgReadChecksHtml(container, m) {
  if (!container || !m) return "";
  const receipts = container.readReceipts || {};
  const msgTs = Number(m.ts) || 0;
  const readers = Object.keys(receipts).filter(uid => uid !== m.senderId && Number(receipts[uid]) >= msgTs);
  if (!readers.length) {
    return `<span class="chat-read-checks" title="${t("Доставлено", "Yetkazildi")}">✓</span>`;
  }
  const readerNames = readers.map(uid => {
    const u = (appState.users || []).find(x => x.id === uid);
    return u ? u.name : uid;
  }).join(", ");
  return `<span class="chat-read-checks read" title="${t("Прочитано", "Öqildi")}: ${readerNames.replace(/"/g, '&quot;')}">✓✓</span>`;
}

// --- G. Резервное копирование и восстановление базы (JSON, только Админ) ---
function exportFullBackupJson() {
  if (!currentUser || currentUser.role !== "admin") return;
  const payload = {
    exportedAt: new Date().toISOString(),
    exportedBy: currentUser.name,
    version: "mytutors_v93",
    state: appState
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: "application/json;charset=utf-8;" });
  const dateStr = new Date().toISOString().slice(0, 10);
  triggerDownload(URL.createObjectURL(blob), `MyTutors_Backup_${dateStr}.json`);
  showToast(t("Полный бэкап базы скачан (JSON)", "Baza zaxira nusxasi yuklab olindi (JSON)"));
}

function handleRestoreBackupJson(e) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file || !currentUser || currentUser.role !== "admin") return;
  if (!confirm(t("Восстановить базу из выбранного файла бэкапа? Текущие локальные данные будут заменены и синхронизированы.", "Tanlangan zaxira faylidan bazani tiklaşni tasdiqlaysizmi?"))) return;

  const reader = new FileReader();
  reader.onload = () => {
    try {
      const parsed = JSON.parse(reader.result);
      const rawState = parsed && parsed.state ? parsed.state : parsed;
      if (!rawState || typeof rawState !== "object" || !Array.isArray(rawState.students)) {
        showToast(t("Некорректный формат файла бэкапа", "Zaxira fayli formati notöğri"));
        return;
      }
      appState = sanitizeAppState(rawState);
      saveState();
      if (Array.isArray(appState.users) && appState.users.length && typeof saveUsersToCloud === "function") {
        saveUsersToCloud();
      }
      const tutorIds = new Set((appState.students || []).map(s => s.tutorId).filter(Boolean));
      tutorIds.forEach(tid => syncSpecificTutorFolder(tid));
      syncChatHubToCloud();
      renderAllViews();
      showToast(t("База успешно восстановлена из бэкапа!", "Baza zaxira nusxasidan muvaffaqiyatli tiklandi!"));
    } catch (err) {
      showToast(t("Ошибка чтения файла бэкапа", "Zaxira faylini öqişda xatolik"));
    }
  };
  reader.readAsText(file, "UTF-8");
}

// --- H. Поддержка установки PWA ---
let _deferredPwaPrompt = null;
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  _deferredPwaPrompt = e;
});

async function triggerPwaInstall() {
  if (!_deferredPwaPrompt) {
    showToast(t("Откройте меню браузера и выберите «Установить приложение»", "Brauzer menyusidan «Ilovani örnatiş» bandini tanlang"));
    return;
  }
  _deferredPwaPrompt.prompt();
  await _deferredPwaPrompt.userChoice;
  _deferredPwaPrompt = null;
}


// ==================== НОВЫЕ МОДУЛИ (v94): ГЛОБАЛЬНЫЙ ПОИСК, ДНИ РОЖДЕНИЯ, KPI-ИНФОКАРТОЧКА, TELEGRAM ФИЛЬТРЫ, КАРТА АРЕНДЫ, GPS/ФОТО, DOCX ОТЧЁТ, ПОСЕЩАЕМОСТЬ, HEMIS DIFF ====================

// --- 1. Глобальный поиск (Ctrl+K) ---
document.addEventListener("keydown", (e) => {
  if ((e.ctrlKey || e.metaKey) && String(e.key || "").toLowerCase() === "k") {
    if (!currentUser) return;
    e.preventDefault();
    openGlobalSearchModal();
  }
});

function openGlobalSearchModal() {
  const modal = document.getElementById("globalSearchModal");
  if (!modal) return;
  modal.classList.remove("hidden");
  const inp = document.getElementById("globalSearchInput");
  if (inp) {
    inp.value = "";
    inp.placeholder = t("Поиск по студентам, комнатам, постам Telegram, дневникам, задачам...", "Talabalar, xonalar, Telegram postlar, kundaliklar, vazifalar böyiça qidiriş...");
    setTimeout(() => inp.focus(), 40);
  }
  renderGlobalSearchResults("");
}

function renderGlobalSearchResults(rawQuery) {
  const box = document.getElementById("globalSearchResults");
  if (!box) return;
  const q = String(rawQuery || "").trim().toLowerCase();
  if (!q) {
    box.innerHTML = `<div class="st-meta" style="text-align:center; padding:24px 10px;">${t("Начните вводить ФИО студента, группу, номер комнаты, тег или задачу...", "Talaba F.I.Ş., guruh, xona raqami, teg yoki vazifa nomini kiriting...")}</div>`;
    return;
  }

  let html = "";
  const students = getRoleScopedStudents().filter(s =>
    (s.name || "").toLowerCase().includes(q) ||
    (s.group || "").toLowerCase().includes(q) ||
    String(s.room || "").toLowerCase().includes(q) ||
    (s.phone || "").toLowerCase().includes(q) ||
    (s.hemisId || "").toLowerCase().includes(q)
  ).slice(0, 8);

  if (students.length) {
    html += `<div class="gs-group-title">${t("Студенты", "Talabalar")} (${students.length})</div>`;
    html += students.map(s => `
      <div class="gs-item" onclick="closeModal('globalSearchModal'); openStudentModal('${s.id}');">
        <div>
          <div class="gs-item-title">${s.name}</div>
          <div class="gs-item-sub">${s.group} • ${s.course} ${t("курс", "kurs")}${s.room ? ` • ${t("Комн.", "Xona")} ${s.room}` : ""} • ${s.phone || ""}</div>
        </div>
        <span class="badge-pill">${t("Карточка", "Karta")}</span>
      </div>
    `).join("");
  }

  const posts = (appState.tgPosts || []).filter(p =>
    (p.text || "").toLowerCase().includes(q) ||
    (p.tags || []).join(" ").toLowerCase().includes(q) ||
    (p.url || "").toLowerCase().includes(q)
  ).slice(0, 5);
  if (posts.length) {
    html += `<div class="gs-group-title">${t("Посты Telegram", "Telegram postlar")} (${posts.length})</div>`;
    html += posts.map(p => `
      <div class="gs-item" onclick="closeModal('globalSearchModal'); tgSearchQuery='${q.replace(/'/g, "\\'")}'; switchTab('telegram');">
        <div>
          <div class="gs-item-title">${p.date || ""} • ${(p.tags || []).slice(0, 3).join(" ")}</div>
          <div class="gs-item-sub">${String(p.text || "").slice(0, 90)}</div>
        </div>
        <span class="badge-pill">Telegram</span>
      </div>
    `).join("");
  }

  const tasks = (appState.tasks || []).filter(tk => (tk.title || "").toLowerCase().includes(q)).slice(0, 5);
  if (tasks.length) {
    html += `<div class="gs-group-title">${t("Задания", "Vazifalar")} (${tasks.length})</div>`;
    html += tasks.map(tk => `
      <div class="gs-item" onclick="closeModal('globalSearchModal'); toggleChatDrawer(true); activeChatTabId='tasks'; activeTaskDiscussionId='${tk.id}'; renderChatDrawer();">
        <div>
          <div class="gs-item-title">${tk.title}</div>
          <div class="gs-item-sub">${tk.deadline ? tk.deadline.replace("T", " ") : ""}</div>
        </div>
        <span class="badge-pill rent">${t("Задача", "Vazifa")}</span>
      </div>
    `).join("");
  }

  const mons = (appState.monitoring || []).filter(m =>
    (m.studentName || "").toLowerCase().includes(q) ||
    (m.category || "").toLowerCase().includes(q)
  ).slice(0, 5);
  if (mons.length) {
    html += `<div class="gs-group-title">${t("Мониторинг", "Monitoring")} (${mons.length})</div>`;
    html += mons.map(m => `
      <div class="gs-item" onclick="closeModal('globalSearchModal'); jumpToDiaryRecord('monitoring', '${m.id}');">
        <div>
          <div class="gs-item-title">${m.studentName || ""}</div>
          <div class="gs-item-sub">${getLabelFromDict(MONITORING_CATEGORIES, m.category)}</div>
        </div>
        <span class="badge-pill rel">${t("Дневник", "Kundalik")}</span>
      </div>
    `).join("");
  }

  box.innerHTML = html || `<div class="empty-state" style="padding:26px;">${t("По вашему запросу ничего не найдено.", "Sörovingiz böyiça heç narsa topilmadi.")}</div>`;
}

// --- 2. Виджет «Дни рождения (7 дней)» — студенты и сотрудники ---
function getDaysUntilBirthday(isoBirthDate) {
  if (!isoBirthDate || !/^\d{4}-\d{2}-\d{2}$/.test(isoBirthDate)) return 999;
  const parts = isoBirthDate.split("-");
  const mm = parseInt(parts[1], 10) - 1;
  const dd = parseInt(parts[2], 10);
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  let next = new Date(now.getFullYear(), mm, dd);
  if (next < today) next = new Date(now.getFullYear() + 1, mm, dd);
  return Math.round((next - today) / 86400000);
}

function renderBirthdaysWidget() {
  const container = document.getElementById("birthdaysWidgetContainer");
  if (!container || !currentUser) return;

  const upcoming = [];
  getVisibleStudents().forEach(s => {
    const diff = getDaysUntilBirthday(s.birthDate);
    if (diff >= 0 && diff <= 7) {
      upcoming.push({ type: "student", id: s.id, name: s.name, sub: `${s.group} (${t("Студент", "Talaba")})`, phone: s.phone || "", diff, date: s.birthDate });
    }
  });
  (appState.users || []).forEach(u => {
    const diff = getDaysUntilBirthday(u.birthDate);
    if (diff >= 0 && diff <= 7) {
      upcoming.push({ type: "staff", id: u.id, name: u.name, sub: localizeRoleTitle(u.role, u.roleTitle), phone: u.phone || "", diff, date: u.birthDate });
    }
  });

  upcoming.sort((a, b) => a.diff - b.diff);
  if (!upcoming.length) {
    container.innerHTML = "";
    return;
  }

  container.innerHTML = `
    <div class="bento-card">
      <div class="card-head" style="margin-bottom:6px;">
        <div>
          <h3 class="card-title">${t("Ближайшие дни рождения (7 дней)", "Yaqin tuğilgan kunlar (7 kun)")}</h3>
          <p class="card-sub">${t("Студенты и сотрудники университета", "Universitet talabalari va xodimlari")}</p>
        </div>
      </div>
      <div class="bday-list-row">
        ${upcoming.map(item => {
          const when = item.diff === 0
            ? `<span class="badge-pill rent">${t("Сегодня!", "Bugun!")}</span>`
            : `<span class="badge-pill">${t("Через", "")} ${item.diff} ${t("дн.", "kundan söng")}</span>`;
          const digits = String(item.phone || "").replace(/\D/g, "");
          const greetText = encodeURIComponent(t(`С днём рождения, ${item.name}! Желаем успехов и благополучия!`, `Tuğilgan kuningiz bilan, ${item.name}! Sizga ulkan muvaffaqiyatlar tilaymiz!`));
          const tgBtn = digits
            ? `<a href="https://t.me/+${digits}?text=${greetText}" target="_blank" rel="noopener noreferrer" class="btn-export sm" title="${t("Поздравить в Telegram", "Telegram da tabriklaş")}">${getBrandIconSvg("telegram", 14, 14)}</a>`
            : "";
          return `
            <div class="bday-chip-card ${item.diff === 0 ? 'today' : ''}">
              <div>
                <div style="font-weight:700; font-size:13px;">${item.name}</div>
                <div class="st-meta">${item.sub} • ${item.date.slice(5).split("-").reverse().join(".")}</div>
              </div>
              <div style="display:flex; align-items:center; gap:6px;">
                ${when}
                ${tgBtn}
              </div>
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

// --- 3. Инфокарточка-тултип пользователя в таблицах KPI на Дашборде ---
function openKpiUserPopover(e, userId) {
  if (e) e.stopPropagation();
  const pop = document.getElementById("kpiUserPopover");
  const u = (appState.users || []).find(x => x.id === userId);
  if (!pop || !u) return;

  const isOnline = isUserOnline(u.id);
  const statusHtml = isOnline
    ? `<span style="color:#10b981; font-weight:700;">● ${t("Онлайн", "Onlayn")}</span>`
    : `<span style="color:var(--text-muted);">○ ${t("Оффлайн", "Oflayn")}</span>`;
  const birthStr = u.birthDate
    ? u.birthDate.split("-").reverse().join(".")
    : t("Не указана", "Kiritilmagan");

  let lastActionRow = "";
  if (isLeadershipRole()) {
    const lastLog = (appState.auditLog || []).find(a => a.userId === u.id || a.userName === u.name);
    const actText = lastLog
      ? `${lastLog.details || lastLog.action || "—"} ${lastLog.target ? `(${lastLog.target})` : ""} • ${lastLog.time || ""}`
      : t("Нет записей в логе", "Logda yozuvlar yöq");
    lastActionRow = `
      <tr>
        <td>${t("Последнее действие:", "Oxirgi harakat:")}</td>
        <td>${actText}</td>
      </tr>
    `;
  }

  pop.innerHTML = `
    <div class="kpi-pop-name">
      <span>${u.name}</span>
      <button type="button" class="icon-circle-btn sm" style="width:22px; height:22px; font-size:13px;" onclick="document.getElementById('kpiUserPopover').classList.add('hidden')">×</button>
    </div>
    <table class="kpi-pop-table">
      <tr>
        <td>${t("Роль на сайте:", "Saytdagi roli:")}</td>
        <td>${localizeRoleTitle(u.role, u.roleTitle)}</td>
      </tr>
      <tr>
        <td>${t("Статус:", "Holati:")}</td>
        <td>${statusHtml}</td>
      </tr>
      <tr>
        <td>${t("Дата рождения:", "Tuğilgan sana:")}</td>
        <td>${birthStr}</td>
      </tr>
      ${lastActionRow}
    </table>
  `;

  pop.classList.remove("hidden");
  const trigger = e && e.currentTarget ? e.currentTarget : (e ? e.target : null);
  const rect = trigger ? trigger.getBoundingClientRect() : { left: window.innerWidth / 2, top: window.innerHeight / 2, width: 0, height: 0 };
  const popRect = pop.getBoundingClientRect();
  const pad = 12;

  let left = rect.left + rect.width / 2 - popRect.width / 2;
  if (left < pad) left = pad;
  if (left + popRect.width > window.innerWidth - pad) left = window.innerWidth - popRect.width - pad;

  let top = rect.top - popRect.height - 10;
  if (top < pad) top = rect.bottom + 10;
  if (top + popRect.height > window.innerHeight - pad) top = Math.max(pad, window.innerHeight - popRect.height - pad);

  pop.style.left = `${Math.round(left)}px`;
  pop.style.top = `${Math.round(top)}px`;
}

// --- 4. Telegram: Умный поиск + мультивыбор авторов + очистка фильтров ---
function onTgSmartSearchInput(val) {
  tgSearchQuery = val || "";
  paginationState.telegram = 1;
  renderTelegramSection();
  const inp = document.getElementById("tgSmartSearchInput");
  if (inp) {
    inp.focus();
    inp.setSelectionRange(inp.value.length, inp.value.length);
  }
}

function resetAllTgFilters() {
  activeTgTagFilter = "all";
  activeTgAuthorFilter = "all";
  tgFilterAuthors = [];
  tgFilterAuthorSearch = "";
  tgSearchQuery = "";
  paginationState.telegram = 1;
  renderTelegramSection();
}

function renderTgFilterAuthorsSelect(keepOpen = false) {
  const wrap = document.getElementById("tgFilterAuthorsWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  let triggerLabel = t("Авторы: Все", "Mualliflar: Barçasi");
  if (tgFilterAuthors.length === 1) {
    const u = (appState.users || []).find(x => x.id === tgFilterAuthors[0]);
    triggerLabel = u ? u.name : triggerLabel;
  } else if (tgFilterAuthors.length > 1) {
    triggerLabel = `${t("Авторы", "Mualliflar")}: ${tgFilterAuthors.length}`;
  }

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('tgFilterAuthorsWrap'); setTimeout(() => { const i = document.getElementById('tgFilterAuthorSearchInput'); if(i) i.focus(); }, 30);">
      <span>${triggerLabel}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" onclick="event.stopPropagation()">
      <input type="text" id="tgFilterAuthorSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск автора...", "Muallif qidiriş...")}" value="${tgFilterAuthorSearch.replace(/"/g, '&quot;')}" oninput="renderTgFilterAuthorsList()" />
      <div id="tgFilterAuthorsList" class="tg-tag-search-list"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderTgFilterAuthorsList();
}

function renderTgFilterAuthorsList() {
  const listEl = document.getElementById("tgFilterAuthorsList");
  const inp = document.getElementById("tgFilterAuthorSearchInput");
  if (!listEl) return;
  tgFilterAuthorSearch = inp ? inp.value : "";
  const q = tgFilterAuthorSearch.trim().toLowerCase();
  const users = (appState.users || []).filter(u => !q || (u.name || "").toLowerCase().includes(q));

  listEl.innerHTML = users.length
    ? users.map(u => {
        const checked = tgFilterAuthors.includes(u.id);
        return `
          <label class="social-check-option">
            <input type="checkbox" ${checked ? "checked" : ""} onchange="toggleTgFilterAuthor('${u.id}')" />
            <span>${u.name}</span>
          </label>
        `;
      }).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function toggleTgFilterAuthor(uid) {
  if (tgFilterAuthors.includes(uid)) {
    tgFilterAuthors = tgFilterAuthors.filter(x => x !== uid);
  } else {
    tgFilterAuthors = [...tgFilterAuthors, uid];
  }
  paginationState.telegram = 1;
  renderTelegramSection();
  const wrap = document.getElementById("tgFilterAuthorsWrap");
  if (wrap) wrap.classList.add("open");
}

// --- 5. Шаблоны быстрых сообщений для Telegram ---
function openTgQuickMsgModal(studentId) {
  const s = (appState.students || []).find(x => x.id === studentId);
  if (!s) return;
  const body = document.getElementById("tgQuickMsgBody");
  const title = document.getElementById("tgQuickMsgTitle");
  if (!body) return;
  if (title) title.textContent = `${t("Telegram-шаблоны", "Telegram şablonlar")}: ${s.name}`;

  const debtRec = (appState.monitoring || []).find(m => m.studentId === s.id && m.status === "active" && m.debtAmount);
  const debtStr = debtRec ? formatSalaryUZS(debtRec.debtAmount) : t("имеющуюся сумму", "mavjud summani");
  const digits = String(s.phone || "").replace(/\D/g, "");

  const templates = [
    {
      name: t("Напоминание о контракте", "Kontrakt tölovi eslatmasi"),
      text: t(
        `Здравствуйте, ${s.name} (${s.group})! Напоминаем о необходимости погасить задолженность по контракту (${debtStr}) в ближайшее время.`,
        `Assalomu alaykum, ${s.name} (${s.group})! Kontrakt tölovi böyiça qarzdorlikni (${debtStr}) yaqin kunlarda tölaşingizni eslatib ötamiz.`
      )
    },
    {
      name: t("Приглашение на индивидуальную беседу", "Individual suhbatga taklif"),
      text: t(
        `Здравствуйте, ${s.name}! Прошу подойти на индивидуальную беседу к тютору. Укажите удобное время сегодня или завтра.`,
        `Assalomu alaykum, ${s.name}! Tyutor bilan individual suhbatga kelişingizni sörayman. Bugun yoki ertaga qulay vaqtingizni yozib yuboring.`
      )
    },
    {
      name: t("Уведомление о проверке жилья", "Turar joy tekşiruvi haqida"),
      text: t(
        `Здравствуйте, ${s.name}! Планируется плановая проверка условий проживания (${s.address || (s.room ? `комн. ${s.room}` : "жильё")}). Пожалуйста, будьте на связи.`,
        `Assalomu alaykum, ${s.name}! Yaşaş şaroitingizni rejali örganiş rejalashtirilmoqda. Iltimos, aloqada böling.`
      )
    }
  ];

  body.innerHTML = templates.map((tpl, i) => `
    <div class="tg-tpl-card">
      <div style="font-weight:700; font-size:13px; margin-bottom:6px;">${tpl.name}</div>
      <textarea id="tgQuickTplText_${i}" class="form-textarea" rows="2" style="min-height:66px; font-size:12.5px;">${tpl.text}</textarea>
      <div style="display:flex; justify-content:flex-end; gap:8px; margin-top:8px;">
        <button type="button" class="btn-export sm" onclick="navigator.clipboard.writeText(document.getElementById('tgQuickTplText_${i}').value); showToast('${t("Текст скопирован", "Matn nusxalandi")}');">${t("Копировать", "Nusxalaş")}</button>
        ${digits
          ? `<button type="button" class="btn-orange sm" onclick="window.open('https://t.me/+${digits}?text=' + encodeURIComponent(document.getElementById('tgQuickTplText_${i}').value), '_blank')">${t("Открыть в Telegram", "Telegram da oçiş")}</button>`
          : `<span class="st-meta">${t("Нет номера телефона", "Telefon raqami yöq")}</span>`}
      </div>
    </div>
  `).join("");

  document.getElementById("tgQuickMsgModal").classList.remove("hidden");
}

// --- 6. Общая интерактивная карта съёмных квартир (Leaflet) ---
let _rentLeafletMap = null;

function parseCoordsFromMapLink(url) {
  const str = String(url || "").trim();
  if (!str) return null;
  let m = str.match(/@(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (m) return [parseFloat(m[1]), parseFloat(m[2])];
  m = str.match(/[?&](?:q|ll)=(-?\d+\.\d+),(-?\d+\.\d+)/);
  if (m) return [parseFloat(m[1]), parseFloat(m[2])];
  m = str.match(/(-?\d+\.\d+)\s*,\s*(-?\d+\.\d+)/);
  if (m) return [parseFloat(m[1]), parseFloat(m[2])];
  return null;
}

function renderRentMapSectionHtml(rentStudents) {
  const withCoords = rentStudents.filter(s => parseCoordsFromMapLink(s.mapLink));
  return `
    <div class="bento-card">
      <div class="card-head">
        <div>
          <h3 class="card-title">${t("Карта съёмных квартир", "Ijara xonadonlar xaritasi")}</h3>
          <p class="card-sub">${t("На карте отмечено квартир с координатами", "Xaritada koordinatali xonadonlar")}: <strong>${withCoords.length}</strong> ${t("из", "dan")} ${rentStudents.length}</p>
        </div>
      </div>
      <div id="rentMapCanvas" class="rent-map-canvas"></div>
    </div>
  `;
}

function initRentLeafletMap(rentStudents) {
  const el = document.getElementById("rentMapCanvas");
  if (!el || typeof L === "undefined") return;
  if (_rentLeafletMap) {
    _rentLeafletMap.remove();
    _rentLeafletMap = null;
  }
  _rentLeafletMap = L.map(el).setView([39.6542, 66.9597], 13);
  L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
    maxZoom: 19,
    attribution: "© OpenStreetMap"
  }).addTo(_rentLeafletMap);

  const bounds = [];
  rentStudents.forEach(s => {
    const coords = parseCoordsFromMapLink(s.mapLink);
    if (!coords) return;
    const risk = computeStudentRisk(s);
    const color = risk.level === "red" ? "#ef4444" : (risk.level === "yellow" ? "#f59e0b" : "#10b981");
    const marker = L.circleMarker(coords, {
      radius: 9,
      fillColor: color,
      color: "#ffffff",
      weight: 2,
      fillOpacity: 0.92
    }).addTo(_rentLeafletMap);
    marker.bindPopup(`
      <strong>${s.name}</strong> (${s.group})<br/>
      ${s.address || ""}<br/>
      <a href="${s.mapLink}" target="_blank" rel="noopener noreferrer">${t("Маршрут", "Yönaliş")}</a>
    `);
    bounds.push(coords);
  });

  if (bounds.length) {
    _rentLeafletMap.fitBounds(bounds, { padding: [30, 30], maxZoom: 15 });
  }
}

// --- 7. Мобильный «Быстрый обход» с GPS и фото ---
let _pendingDormVisitPhoto = "";
let _pendingRentVisitPhoto = "";

function captureRentGpsLocation() {
  if (!navigator.geolocation) {
    showToast(t("Геолокация не поддерживается браузером", "Brauzer geolokatsiyani qöllab-quvvatlamaydi"));
    return;
  }
  showToast(t("Определение GPS-координат...", "GPS koordinatalar aniqlanmoqda..."));
  navigator.geolocation.getCurrentPosition(
    (pos) => {
      const lat = pos.coords.latitude.toFixed(6);
      const lng = pos.coords.longitude.toFixed(6);
      const url = `https://maps.google.com/?q=${lat},${lng}`;
      const st = (appState.students || []).find(s => s.id === rentModalState.studentId);
      if (st) {
        st.mapLink = url;
        saveState();
        syncSpecificTutorFolder(st.tutorId);
      }
      const stEl = document.getElementById("rentVisitPhotoStatus");
      if (stEl) stEl.textContent = `GPS: ${lat}, ${lng}`;
      showToast(t("GPS-точка сохранена в карточке студента!", "GPS nuqta talaba kartasiga saqlandi!"));
    },
    () => showToast(t("Не удалось получить GPS (разрешите доступ к геолокации)", "GPS olib bölmadi (geolokatsiyaga ruxsat bering)")),
    { enableHighAccuracy: true, timeout: 10000 }
  );
}

function handleFieldVisitPhoto(e, kind) {
  const file = e.target.files && e.target.files[0];
  e.target.value = "";
  if (!file) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maxW = 900;
      const scale = Math.min(1, maxW / img.width);
      const c = document.createElement("canvas");
      c.width = Math.round(img.width * scale);
      c.height = Math.round(img.height * scale);
      c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
      const compressed = c.toDataURL("image/jpeg", 0.75);
      if (kind === "dorm") {
        _pendingDormVisitPhoto = compressed;
        const el = document.getElementById("dormVisitPhotoStatus");
        if (el) el.textContent = t("Фото прикреплено ✓", "Rasm biriktirildi ✓");
      } else {
        _pendingRentVisitPhoto = compressed;
        const el = document.getElementById("rentVisitPhotoStatus");
        if (el) el.textContent = t("Фото прикреплено ✓", "Rasm biriktirildi ✓");
      }
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

// --- 8. Готовый ежемесячный отчёт тютора в DOCX (1 клик) ---
async function exportMonthlyTutorReportDocx() {
  const now = new Date();
  const defMonth = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, "0")}`;
  const monthKey = prompt(t("Укажите месяц отчёта (ГГГГ-ММ):", "Hisobot oyini kiriting (YYYY-MM):"), defMonth);
  if (!monthKey || !/^\d{4}-\d{2}$/.test(monthKey.trim())) return;
  const mKey = monthKey.trim();

  const targetTutor = (currentUser.role === "tutor")
    ? currentUser
    : (dashFilters.tutor !== "all" ? (appState.users || []).find(u => u.id === dashFilters.tutor) : currentUser);
  const isOz = currentLang === "oz";
  const L = (ru, oz) => (isOz ? oz : ru);

  const students = (targetTutor && targetTutor.role === "tutor")
    ? (appState.students || []).filter(s => s.tutorId === targetTutor.id)
    : getVisibleStudents();
  const posts = (appState.tgPosts || []).filter(p => (p.date || "").startsWith(mKey) && (!targetTutor || targetTutor.role !== "tutor" || p.authorId === targetTutor.id));
  const monEntries = [];
  (appState.monitoring || []).forEach(m => {
    if (targetTutor && targetTutor.role === "tutor" && m.tutorId !== targetTutor.id) return;
    (m.entries || []).forEach(e => { if ((e.date || "").startsWith(mKey)) monEntries.push({ name: m.studentName, cat: m.category, date: e.date, text: e.text }); });
  });
  const pmEntries = [];
  (appState.parentMeetings || []).forEach(pm => {
    if (targetTutor && targetTutor.role === "tutor" && pm.tutorId !== targetTutor.id) return;
    getParentMeetingEntries(pm).forEach(e => { if ((e.date || "").startsWith(mKey)) pmEntries.push({ name: pm.studentName, date: e.date, who: e.who, text: e.notes }); });
  });

  let pXml = "";
  pXml += stage1DocxParagraph(L("МЕЖДУНАРОДНЫЙ УНИВЕРСИТЕТ ТУРИЗМА И КУЛЬТУРНОГО НАСЛЕДИЯ «ШЁЛКОВЫЙ ПУТЬ»", "«IPAK YÖLI» TURIZM VA MADANIY MEROS XALQARO UNIVERSITETI"), { align: "center", bold: true, size: 11, after: 140 });
  pXml += stage1DocxParagraph(L(`ЕЖЕМЕСЯЧНЫЙ ОТЧЁТ ТЮТОРА ЗА ${mKey}`, `${mKey} OYI UÇUN TYUTOR HISOBOTI`), { align: "center", bold: true, size: 14, after: 160 });
  pXml += stage1DocxParagraph(`${L("Сотрудник", "Xodim")}: ${targetTutor ? targetTutor.name : currentUser.name}   |   ${L("Всего студентов", "Jami talabalar")}: ${students.length}`, { size: 11, after: 120 });
  pXml += stage1DocxParagraph(`${L("1. Публикации в Telegram", "1. Telegram naşrlari")} (${posts.length}):`, { bold: true, size: 12, after: 60 });
  if (posts.length) {
    posts.forEach((p, i) => {
      pXml += stage1DocxParagraph(`${i + 1}. (${p.date}) ${String(p.text || "").slice(0, 180)} — ${p.url}`, { size: 10.5, after: 50 });
    });
  } else {
    pXml += stage1DocxParagraph(L("За выбранный месяц публикаций нет.", "Tanlangan oyda naşrlar yöq."), { italic: true, size: 10.5, after: 80 });
  }

  pXml += stage1DocxParagraph(`${L("2. Индивидуальный мониторинг", "2. Individual monitoring")} (${monEntries.length}):`, { bold: true, size: 12, after: 60 });
  if (monEntries.length) {
    monEntries.forEach((e, i) => {
      pXml += stage1DocxParagraph(`${i + 1}. ${e.date} — ${e.name} [${e.cat}]: ${e.text}`, { size: 10.5, after: 50 });
    });
  } else {
    pXml += stage1DocxParagraph(L("Записей за месяц нет.", "Oy davomida qaydlar yöq."), { italic: true, size: 10.5, after: 80 });
  }

  pXml += stage1DocxParagraph(`${L("3. Работа с родителями", "3. Ota-onalar bilan işlaş")} (${pmEntries.length}):`, { bold: true, size: 12, after: 60 });
  if (pmEntries.length) {
    pmEntries.forEach((e, i) => {
      pXml += stage1DocxParagraph(`${i + 1}. ${e.date} — ${e.name} (${e.who}): ${e.text}`, { size: 10.5, after: 50 });
    });
  } else {
    pXml += stage1DocxParagraph(L("Записей за месяц нет.", "Oy davomida qaydlar yöq."), { italic: true, size: 10.5, after: 80 });
  }

  if (targetTutor && targetTutor.role === "tutor") {
    const kpi = computeTutorKpiMetrics(targetTutor);
    pXml += stage1DocxParagraph(`${L("4. Итоговый показатель KPI (ПКМ №656)", "4. Yakuniy KPI körsatkiçi (VM 656)")}: ${kpi.total} / 100`, { bold: true, size: 12, after: 140 });
  }

  pXml += stage1DocxParagraph(`${L("Дата", "Sana")}: ${formatDateDDMMYYYY(new Date())}                    ${L("Подпись", "Imzo")}: __________________ / ${targetTutor ? targetTutor.name : currentUser.name}`, { size: 11, after: 60 });

  const blob = buildStage1SimpleDocxBlob(pXml);
  triggerDownload(URL.createObjectURL(blob), `MyTutors_Report_${mKey}.docx`);
  showToast(t("Ежемесячный отчёт DOCX сформирован!", "Oylik hisobot DOCX tayyorlandi!"));
}

// --- 9. Чек-лист посещаемости мероприятий календаря ---
let _attendanceEventId = "";
let _attendanceDraftSet = new Set();

function getScopedStudentsForAttendanceEvent(ev) {
  let list = getRoleScopedStudents();
  if (!ev) return list;
  const key = String(ev.inspectionKey || "");
  if (key.startsWith("dorm_")) {
    const room = key.slice(5).trim();
    return list.filter(s => s.housingType === "dorm" && String(s.room || "").trim() === room);
  }
  if (key.startsWith("rent_")) {
    const sid = key.slice(5).trim();
    return list.filter(s => s.id === sid);
  }
  return list;
}

function openEventAttendanceModal(eventId) {
  const ev = (appState.calendarEvents || []).find(x => x.id === eventId);
  if (!ev) return;
  _attendanceEventId = eventId;
  const scopedIds = new Set(getScopedStudentsForAttendanceEvent(ev).map(s => s.id));
  const initialAttendees = (Array.isArray(ev.attendees) ? ev.attendees : []).filter(id => scopedIds.has(id));
  _attendanceDraftSet = new Set(initialAttendees);

  const titleEl = document.getElementById("eventAttendanceTitle");
  if (titleEl) titleEl.textContent = `${t("Посещаемость", "Davomat")}: ${ev.title}`;

  const body = document.getElementById("eventAttendanceBody");
  if (body) {
    body.innerHTML = `
      <div style="display:flex; align-items:center; justify-content:space-between; gap:8px; margin-bottom:10px;">
        <input type="text" id="attStudentsSearchInput" class="form-input" style="flex:1;" placeholder="${t("Поиск по Ф.И.О. или группе...", "F.I.Ş. yoki guruh böyiça qidiriş...")}" oninput="renderEventAttendanceOptions(this.value)" />
        <span class="badge-pill" id="attSelectedCountBadge">${t("Отмечено", "Belgilangan")}: ${_attendanceDraftSet.size}</span>
      </div>
      <div class="att-students-list" id="attStudentsOptionsList"></div>
    `;
  }
  renderEventAttendanceOptions("");
  document.getElementById("eventAttendanceModal").classList.remove("hidden");
}

function toggleEventAttendanceStudent(sid) {
  if (_attendanceDraftSet.has(sid)) _attendanceDraftSet.delete(sid);
  else _attendanceDraftSet.add(sid);
  const badge = document.getElementById("attSelectedCountBadge");
  if (badge) badge.textContent = `${t("Отмечено", "Belgilangan")}: ${_attendanceDraftSet.size}`;
  const q = document.getElementById("attStudentsSearchInput")?.value || "";
  renderEventAttendanceOptions(q);
}

function renderEventAttendanceOptions(searchQ) {
  const listEl = document.getElementById("attStudentsOptionsList");
  if (!listEl) return;
  const ev = (appState.calendarEvents || []).find(x => x.id === _attendanceEventId);
  const q = String(searchQ || "").trim().toLowerCase();
  const students = getScopedStudentsForAttendanceEvent(ev).filter(s =>
    !q || (s.name || "").toLowerCase().includes(q) || (s.group || "").toLowerCase().includes(q)
  );
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M5 12l5 5l10 -10"/></svg>';

  if (!students.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:10px; text-align:center;">${t("Подходящие студенты не найдены", "Mos talabalar topilmadi")}</div>`;
    return;
  }

  listEl.innerHTML = students.map(s => {
    const isSel = _attendanceDraftSet.has(s.id);
    return `
      <div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleEventAttendanceStudent('${s.id}')">
        <span>${s.name} <span class="st-meta">(${s.group})</span></span>
        ${isSel ? checkSvg : ''}
      </div>
    `;
  }).join("");
}

function saveEventAttendance() {
  const ev = (appState.calendarEvents || []).find(x => x.id === _attendanceEventId);
  if (!ev) return;
  ev.attendees = [..._attendanceDraftSet];
  saveState();
  closeModal("eventAttendanceModal");
  renderCalendarAndBlog();
  showToast(`${t("Посещаемость сохранена", "Davomat saqlandi")}: ${ev.attendees.length}`);
}

// --- 10. HEMIS Diff предпросмотр перед импортом ---
let _pendingHemisDiff = null;

const _origHandleHemisExcelFile = typeof handleHemisExcelFile === "function" ? handleHemisExcelFile : null;
window.handleHemisExcelFile = function(file) {
  if (!file || typeof XLSX === "undefined") {
    if (_origHandleHemisExcelFile) return _origHandleHemisExcelFile(file);
    return;
  }
  const reader = new FileReader();
  reader.onload = (ev) => {
    try {
      const data = new Uint8Array(ev.target.result);
      const wb = XLSX.read(data, { type: "array" });
      const rows = XLSX.utils.sheet_to_json(wb.Sheets[wb.SheetNames[0]], { defval: "" });
      if (!rows.length) {
        showToast(t("Файл пустой", "Fayl böş"));
        return;
      }
      const pick = (row, pats) => {
        const ks = Object.keys(row);
        for (const p of pats) {
          const f = ks.find(k => p.test(String(k).toLowerCase()));
          if (f !== undefined && String(row[f]).trim()) return String(row[f]).trim();
        }
        return "";
      };

      const existing = appState.students || [];
      const toAdd = [];
      const toUpdate = [];
      const incomingKeys = new Set();

      rows.forEach(r => {
        const name = pick(r, [/ф\.?и\.?о/, /f\.?i\.?sh/, /name/, /ism/, /студент/, /talaba/]);
        if (!name) return;
        const group = pick(r, [/групп/, /guruh/, /group/]) || "TR-101";
        const course = (pick(r, [/курс/, /kurs/, /course/]).match(/\d/) || ["1"])[0];
        const phone = pick(r, [/тел/, /phone/, /raqam/]);
        const hemisId = pick(r, [/hemis/, /id_number/, /student_id/]);
        const pinfl = pick(r, [/пинфл/, /pinfl/, /jshshir/, /jşşir/]);
        const genderRaw = pick(r, [/пол/, /jins/, /gender/]).toUpperCase();
        const gender = (genderRaw.startsWith("Ж") || genderRaw.startsWith("A") || genderRaw.startsWith("F")) ? "Ж" : "М";

        const key = hemisId || name.toLowerCase();
        incomingKeys.add(key);
        const match = existing.find(s => (hemisId && s.hemisId === hemisId) || (s.name || "").toLowerCase() === name.toLowerCase());
        if (!match) {
          toAdd.push({ name, group, course, gender, phone, hemisId, pinfl });
        } else if (match.group !== group || String(match.course) !== String(course)) {
          toUpdate.push({ existingId: match.id, name: match.name, oldGroup: match.group, newGroup: group, oldCourse: match.course, newCourse: course });
        }
      });

      const scoped = getRoleScopedStudents();
      const missingCount = scoped.filter(s => !incomingKeys.has(s.hemisId || (s.name || "").toLowerCase())).length;
      _pendingHemisDiff = { toAdd, toUpdate };

      const box = document.getElementById("hemisDiffPreviewBox");
      if (box) {
        box.classList.remove("hidden");
        box.innerHTML = `
          <div class="hemis-diff-card">
            <div style="font-weight:800;">${t("Предпросмотр изменений HEMIS (Diff)", "HEMIS özgarişlarini oldindan köriş (Diff)")}</div>
            <div class="hemis-diff-stats">
              <span class="badge-pill house">+ ${t("Новых", "Yangi")}: ${toAdd.length}</span>
              <span class="badge-pill">${t("Изменилась группа/курс", "Guruh/kurs özgaradi")}: ${toUpdate.length}</span>
              <span class="badge-pill rent">${t("Нет в новом файле", "Yangi faylda yöq")}: ${missingCount}</span>
            </div>
            <button type="button" class="btn-orange sm" onclick="applyPendingHemisDiff()">${t("Применить изменения без дублей", "Dublikatsiz qöllash")}</button>
          </div>
        `;
      }
    } catch (err) {
      if (_origHandleHemisExcelFile) _origHandleHemisExcelFile(file);
    }
  };
  reader.readAsArrayBuffer(file);
};

function applyPendingHemisDiff() {
  if (!_pendingHemisDiff) return;
  const targetTutorId = isTutorOnly() ? currentUser.id : "tutor1";
  const { toAdd, toUpdate } = _pendingHemisDiff;

  toAdd.forEach((st, i) => {
    appState.students.unshift({
      id: `hemis_${Date.now()}_${i}_${Math.random().toString(36).slice(2, 5)}`,
      name: st.name,
      group: st.group,
      course: st.course,
      gender: st.gender,
      phone: st.phone,
      hemisId: st.hemisId,
      pinfl: st.pinfl,
      tutorId: targetTutorId,
      studyForm: "contract",
      housingType: "own",
      room: "", address: "", landlord: "", relativeHost: "",
      employed: false, family: [], achievements: [], social: [], volunteer: []
    });
  });

  toUpdate.forEach(u => {
    const s = (appState.students || []).find(x => x.id === u.existingId);
    if (s) {
      s.group = u.newGroup;
      s.course = u.newCourse;
    }
  });

  saveState();
  syncSpecificTutorFolder(targetTutorId);
  _pendingHemisDiff = null;
  const box = document.getElementById("hemisDiffPreviewBox");
  if (box) { box.innerHTML = ""; box.classList.add("hidden"); }
  closeModal("hemisModal");
  renderAllViews();
  showToast(`${t("HEMIS обновлён", "HEMIS yangilandi")}: +${toAdd.length}, ${t("обновлено", "yangilandi")}: ${toUpdate.length}`);
}

function computeDbPhotoStats() {
  let count = 0;
  let bytes = 0;
  const addPhoto = (src) => {
    if (!src || typeof src !== "string") return;
    const trimmed = src.trim();
    if (!trimmed) return;
    count++;
    const commaIdx = trimmed.indexOf(",");
    if (trimmed.startsWith("data:") && commaIdx !== -1) {
      const b64 = trimmed.slice(commaIdx + 1).replace(/=+$/, "");
      bytes += Math.round((b64.length * 3) / 4);
    } else {
      bytes += trimmed.length;
    }
  };

  (appState.students || []).forEach(s => addPhoto(s && s.photo));
  (appState.users || []).forEach(u => addPhoto(u && u.photo));
  (appState.dormLogs || []).forEach(d => {
    if (d && Array.isArray(d.entries)) d.entries.forEach(e => addPhoto(e && e.photo));
  });
  (appState.rentLogs || []).forEach(r => {
    if (r && Array.isArray(r.entries)) r.entries.forEach(e => addPhoto(e && e.photo));
  });
  (appState.chats || []).forEach(c => {
    (c && c.messages || []).forEach(m => {
      if (m && Array.isArray(m.images)) m.images.forEach(img => addPhoto(img));
    });
  });
  (appState.tasks || []).forEach(tk => {
    (tk && tk.messages || []).forEach(m => {
      if (m && Array.isArray(m.images)) m.images.forEach(img => addPhoto(img));
    });
  });

  return { count, bytes };
}


// ==================== ЛЕНТА ФОТО ОБХОДОВ НА ДАШБОРДЕ И ЛАЙТБОКС С КНОПКОЙ «ПОДРОБНЕЕ» ====================
let _lbGalleryPhotos = [];
let _lbGalleryIndex = 0;

function getEntryAllPhotos(ent) {
  if (!ent) return [];
  const raw = [];
  if (ent.photo) raw.push(ent.photo);
  if (Array.isArray(ent.photos)) {
    ent.photos.forEach(p => { if (p) raw.push(p); });
  }
  return [...new Set(raw)];
}

function selectLightboxGalleryPhoto(idx) {
  if (!_lbGalleryPhotos.length) return;
  const total = _lbGalleryPhotos.length;
  _lbGalleryIndex = ((idx % total) + total) % total;
  const imgEl = document.getElementById("lightboxImg");
  if (imgEl) imgEl.src = _lbGalleryPhotos[_lbGalleryIndex];
  const counterEl = document.getElementById("lbGalleryCounter");
  if (counterEl) counterEl.textContent = `${_lbGalleryIndex + 1} / ${total}`;
  document.querySelectorAll(".lb-thumb-item").forEach((el, i) => {
    el.classList.toggle("active", i === _lbGalleryIndex);
  });
}

function openVisitPhotoLightbox(kind, recId, entryIdx) {
  const list = kind === "dorm" ? (appState.dormLogs || []) : (appState.rentLogs || []);
  const rec = list.find(x => x.id === recId);
  if (!rec) return;
  const entries = kind === "dorm" ? getDormLogEntries(rec) : getRentLogEntries(rec);
  const ent = entries[entryIdx] || entries.find(e => getEntryAllPhotos(e).length > 0);
  const photos = getEntryAllPhotos(ent);
  if (!ent || !photos.length) return;

  _lbGalleryPhotos = photos;
  _lbGalleryIndex = 0;

  const author = (appState.users || []).find(u => u.id === (ent.authorId || rec.tutorId));
  const titleStr = kind === "dorm"
    ? `${t("Общежитие — Комната №", "Yotoqxona — Xona №")} ${rec.room}`
    : `${rec.studentName}${rec.studentGroup ? ` (${rec.studentGroup})` : ""}`;
  const catLabel = getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category);
  const subDetail = kind === "dorm"
    ? (rec.residents && rec.residents.length ? `${t("Жильцы", "Xonadoşlar")}: ${rec.residents.map(r => r.name).slice(0, 3).join(", ")}` : "")
    : (rec.address ? `${t("Адрес", "Manzil")}: ${rec.address}` : "");
  const notesSnippet = ent.notes ? String(ent.notes).slice(0, 110) + (String(ent.notes).length > 110 ? "…" : "") : "";

  const thumbsHtml = photos.length > 1 ? `
    <div class="lb-thumbs-bar">
      ${photos.map((src, i) => `
        <button type="button" class="lb-thumb-item ${i === 0 ? 'active' : ''}" onclick="selectLightboxGalleryPhoto(${i})">
          <img src="${src}" alt="Thumb ${i + 1}" />
        </button>
      `).join("")}
    </div>
  ` : "";

  const caption = `
    <div class="lb-cap-name">${titleStr}${photos.length > 1 ? ` <span id="lbGalleryCounter" style="font-size:12px; opacity:0.8; font-weight:600; margin-left:6px;">1 / ${photos.length}</span>` : ""}</div>
    <div class="lb-cap-meta">${ent.date || ""}${ent.time ? ` ${ent.time}` : ""} • ${catLabel}${author ? ` • ${author.name}` : ""}</div>
    ${subDetail ? `<div class="lb-cap-meta">${subDetail}</div>` : ""}
    ${notesSnippet ? `<div class="lb-cap-meta" style="opacity:0.92; margin-top:4px;">${notesSnippet}</div>` : ""}
    ${thumbsHtml}
    <div class="lb-cap-actions">
      ${photos.length > 1 ? `<button type="button" class="btn-export sm" onclick="selectLightboxGalleryPhoto(_lbGalleryIndex - 1)">‹</button>` : ""}
      <button type="button" class="btn-orange sm" onclick="closeModal('lightboxModal'); jumpToDiaryRecord('${kind}', '${rec.id}');">${t("Подробнее", "Batafsil")}</button>
      ${photos.length > 1 ? `<button type="button" class="btn-export sm" onclick="selectLightboxGalleryPhoto(_lbGalleryIndex + 1)">›</button>` : ""}
    </div>
  `;
  openLightbox(photos[0], caption);
}

// ==================== УЛУЧШЕННАЯ ЛЕНТА ФОТО ОБХОДОВ (КОЛЛАЖИ + ВКЛАДКИ + ГОРИЗОНТАЛЬНЫЙ СКРОЛЛ + DRAG) ====================
let visitFeedFilter = "all"; // all | dorm | rent

function setVisitFeedFilter(f) {
  visitFeedFilter = f;
  renderVisitPhotosFeed();
}

function scrollVisitPhotosStrip(dir) {
  const strip = document.getElementById("visitPhotosStrip");
  if (!strip) return;
  strip.scrollBy({ left: dir * 320, behavior: "smooth" });
}

function initVisitStripDragScroll() {
  const strip = document.getElementById("visitPhotosStrip");
  if (!strip || strip.dataset.dragInit) return;
  strip.dataset.dragInit = "1";
  let isDown = false, startX = 0, scrollLeft = 0, moved = false;

  strip.addEventListener("mousedown", (e) => {
    if (e.button !== 0) return;
    isDown = true;
    moved = false;
    strip.classList.add("dragging");
    startX = e.pageX - strip.offsetLeft;
    scrollLeft = strip.scrollLeft;
  });
  window.addEventListener("mouseup", () => {
    if (!isDown) return;
    isDown = false;
    strip.classList.remove("dragging");
  });
  strip.addEventListener("mousemove", (e) => {
    if (!isDown) return;
    e.preventDefault();
    const x = e.pageX - strip.offsetLeft;
    const walk = (x - startX) * 1.25;
    if (Math.abs(walk) > 5) moved = true;
    strip.scrollLeft = scrollLeft - walk;
  });
  strip.addEventListener("click", (e) => {
    if (moved) {
      e.preventDefault();
      e.stopPropagation();
      moved = false;
    }
  }, true);
}

function renderVisitPhotosFeed() {
  const container = document.getElementById("visitPhotosFeedContainer");
  if (!container || !currentUser) return;

  const items = [];
  const dorms = isLeadershipRole()
    ? (appState.dormLogs || [])
    : (appState.dormLogs || []).filter(d => isUserInvolvedInLog(d, currentUser.id));
  const rents = isLeadershipRole()
    ? (appState.rentLogs || [])
    : (appState.rentLogs || []).filter(r => isUserInvolvedInLog(r, currentUser.id));

  dorms.forEach(d => {
    if (!isTutorOnly() && dashFilters.tutor !== "all" && d.tutorId !== dashFilters.tutor) return;
    getDormLogEntries(d).forEach((ent, idx) => {
      const photos = getEntryAllPhotos(ent);
      if (photos.length) {
        items.push({
          kind: "dorm",
          recId: d.id,
          entryIdx: idx,
          photos,
          date: ent.date || "",
          time: ent.time || "",
          title: `${t("Комната №", "Xona №")} ${d.room}`,
          badge: t("Общежитие", "Yotoqxona"),
          cat: getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category)
        });
      }
    });
  });

  rents.forEach(r => {
    if (!isTutorOnly() && dashFilters.tutor !== "all" && r.tutorId !== dashFilters.tutor) return;
    getRentLogEntries(r).forEach((ent, idx) => {
      const photos = getEntryAllPhotos(ent);
      if (photos.length) {
        items.push({
          kind: "rent",
          recId: r.id,
          entryIdx: idx,
          photos,
          date: ent.date || "",
          time: ent.time || "",
          title: `${r.studentName}${r.studentGroup ? ` (${r.studentGroup})` : ""}`,
          badge: t("Съемная квартира", "Ijara xonadon"),
          cat: getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category)
        });
      }
    });
  });

  items.sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  if (!items.length) {
    container.innerHTML = "";
    return;
  }

  const dormCount = items.filter(i => i.kind === "dorm").length;
  const rentCount = items.filter(i => i.kind === "rent").length;
  const filtered = visitFeedFilter === "all" ? items : items.filter(i => i.kind === visitFeedFilter);

  container.innerHTML = `
    <div class="bento-card">
      <div class="card-head" style="margin-bottom:8px; align-items:center;">
        <div>
          <h3 class="card-title">${t("Лента фотографий обходов", "Tekşiruv rasmlari lentasi")}</h3>
          <p class="card-sub">${t("Нажмите на фото для просмотра подробностей и перехода к карточке проверки", "Batafsil ma’lumot va tekşiruv kartasiga ötiş uçun rasm ustiga bosing")}</p>
        </div>
        <div class="visit-feed-controls">
          <div class="pill-tabs-sm" style="margin-top:0;">
            <button type="button" class="pill-sm ${visitFeedFilter === 'all' ? 'active' : ''}" onclick="setVisitFeedFilter('all')">${t("Все фото", "Barça rasmlar")} (${items.length})</button>
            <button type="button" class="pill-sm ${visitFeedFilter === 'dorm' ? 'active' : ''}" onclick="setVisitFeedFilter('dorm')">${t("Общежитие", "Yotoqxona")} (${dormCount})</button>
            <button type="button" class="pill-sm ${visitFeedFilter === 'rent' ? 'active' : ''}" onclick="setVisitFeedFilter('rent')">${t("Съемные квартиры", "Ijara xonadonlar")} (${rentCount})</button>
          </div>
          <button type="button" class="visit-strip-nav-btn" onclick="scrollVisitPhotosStrip(-1)" title="${t("Влево", "Çapga")}">‹</button>
          <button type="button" class="visit-strip-nav-btn" onclick="scrollVisitPhotosStrip(1)" title="${t("Вправо", "Öngga")}">›</button>
        </div>
      </div>
      <div class="visit-feed-carousel-wrap">
        ${filtered.length ? `
          <div class="visit-photos-strip" id="visitPhotosStrip">
            ${filtered.map(it => {
              const mediaHtml = it.photos.length > 1
                ? `<div class="visit-feed-collage c-${Math.min(4, it.photos.length)}">
                    ${it.photos.slice(0, 4).map(src => `<img src="${src}" alt="${it.title.replace(/"/g, '&quot;')}" loading="lazy" draggable="false" />`).join("")}
                  </div>
                  <span class="visit-feed-count-badge">${it.photos.length} ${t("фото", "rasm")}</span>`
                : `<img src="${it.photos[0]}" alt="${it.title.replace(/"/g, '&quot;')}" loading="lazy" draggable="false" />`;
              return `
                <div class="visit-feed-item" onclick="openVisitPhotoLightbox('${it.kind}', '${it.recId}', ${it.entryIdx})">
                  ${mediaHtml}
                  <span class="visit-feed-badge ${it.kind}">${it.badge}</span>
                  <div class="visit-feed-overlay">
                    <div class="visit-feed-title">${it.title}</div>
                    <div class="visit-feed-meta">${it.date} • ${it.cat}</div>
                  </div>
                </div>
              `;
            }).join("")}
          </div>
        ` : `<div class="st-meta" style="padding:16px 0; text-align:center;">${t("В этой категории фотографий пока нет.", "Bu toifada rasmlar hozirça yöq.")}</div>`}
      </div>
    </div>
  `;
  initVisitStripDragScroll();
}

// ==================== QALQON ФИЛЬТР ====================
function toggleStudentQalqonFilter() {
  studentListFilters.qalqonOnly = !studentListFilters.qalqonOnly;
  const btn = document.getElementById("stQalqonOnlyBtn");
  if (btn) btn.classList.toggle("active", studentListFilters.qalqonOnly);
  paginationState.students = 1;
  renderStudentsAllTable();
}

// ==================== АВТОПОДБОР ПАРТНЁРОВ ПО РОЛИ + МЕДИА (ФОТО ДО 10 / ФАЙЛЫ) ====================
function findUsersByRoleMatcher(kind) {
  const users = appState.users || [];
  const roleMatches = (u) => {
    const r = String(u.role || "").toLowerCase();
    const rt = String(localizeRoleTitle(u.role, u.roleTitle) || "").toLowerCase();
    if (kind === "psych") return r === "psychologist" || rt.includes("психолог") || rt.includes("psixolog");
    if (kind === "preventive") return r === "inspector" || rt.includes("инспектор") || rt.includes("inspektor");
    if (kind === "sport") return r.includes("sport") || rt.includes("спорт") || rt.includes("sport");
    if (kind === "dorm_pedagogue") return r.includes("dorm") || r.includes("yotoq") || rt.includes("общежити") || rt.includes("yotoqxona");
    if (kind === "womens_council") return r === "womens_council" || rt.includes("жен") || rt.includes("xotin");
    return false;
  };
  return users.filter(roleMatches);
}

function getAutoPartnersForDiaryKind(kind) {
  if (!currentUser) return [];
  const matchedUsers = findUsersByRoleMatcher(kind);
  // Если создатель сам имеет эту роль — форма партнёров остаётся свободной
  if (matchedUsers.some(u => u.id === currentUser.id)) return [];
  return matchedUsers.map(u => ({ type: "user", id: u.id, name: u.name }));
}

const _diaryMediaDraft = {
  mon: { photos: [], files: [] },
  session: { photos: [], files: [] },
  special: { photos: [], files: [] }
};

function handleDiaryMediaUpload(e, scope, mediaType) {
  const files = Array.from(e.target.files || []);
  e.target.value = "";
  if (!files.length) return;
  if (!_diaryMediaDraft[scope]) _diaryMediaDraft[scope] = { photos: [], files: [] };

  if (mediaType === "photos") {
    const remain = Math.max(0, 10 - _diaryMediaDraft[scope].photos.length);
    const slice = files.slice(0, remain);
    if (!slice.length) {
      showToast(t("Максимум 10 фото на запись", "Har bir qaydga maksimal 10 ta rasm"));
      return;
    }
    slice.forEach(file => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const c = document.createElement("canvas");
          c.width = Math.round(img.width * scale);
          c.height = Math.round(img.height * scale);
          c.getContext("2d").drawImage(img, 0, 0, c.width, c.height);
          _diaryMediaDraft[scope].photos.push(c.toDataURL("image/jpeg", 0.72));
          updateDiaryMediaStatusLabel(scope);
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  } else {
    files.slice(0, 5).forEach(file => {
      if (file.size > 4 * 1024 * 1024) {
        showToast(`${file.name}: ${t("файл больше 4 МБ", "fayl 4 MB dan katta")}`);
        return;
      }
      const reader = new FileReader();
      reader.onload = () => {
        _diaryMediaDraft[scope].files.push({ name: file.name, dataUrl: reader.result });
        updateDiaryMediaStatusLabel(scope);
      };
      reader.readAsDataURL(file);
    });
  }
}

function clearDiaryMediaDraft(scope) {
  _diaryMediaDraft[scope] = { photos: [], files: [] };
  updateDiaryMediaStatusLabel(scope);
}

function consumeDiaryMediaDraft(scope) {
  const d = _diaryMediaDraft[scope] || { photos: [], files: [] };
  const result = {
    photos: [...(d.photos || [])],
    files: [...(d.files || [])]
  };
  _diaryMediaDraft[scope] = { photos: [], files: [] };
  updateDiaryMediaStatusLabel(scope);
  return result;
}

function renderQuickMediaBarHtml(scope) {
  const safeScope = String(scope).replace(/'/g, "\'");
  return `
    <div class="field-visit-bar" style="margin-top:8px;">
      <label class="btn-export sm cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/></svg>
        <span>${t("Фото (до 10)", "Rasmlar (10 taça)")}</span>
        <input type="file" accept="image/*" multiple class="hidden" onchange="handleDiaryMediaUpload(event, '${safeScope}', 'photos')" />
      </label>
      <label class="btn-export sm cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5"/></svg>
        <span>${t("Файлы / Протокол", "Fayllar / Bayonnoma")}</span>
        <input type="file" multiple class="hidden" onchange="handleDiaryMediaUpload(event, '${safeScope}', 'files')" />
      </label>
      <span id="${scope}MediaStatus" class="st-meta"></span>
    </div>
  `;
}

function updateDiaryMediaStatusLabel(scope) {
  const el = document.getElementById(`${scope}MediaStatus`);
  if (!el) return;
  const d = _diaryMediaDraft[scope] || { photos: [], files: [] };
  const parts = [];
  if (d.photos.length) parts.push(`${t("Фото", "Rasmlar")}: ${d.photos.length}/10`);
  if (d.files.length) parts.push(`${t("Файлы", "Fayllar")}: ${d.files.length}`);
  if (!parts.length) {
    el.innerHTML = "";
    return;
  }
  const safeScope = String(scope).replace(/'/g, "\'");
  el.innerHTML = `${parts.join(" • ")} <button type="button" class="btn-ghost-sm" style="margin-left:4px; padding:1px 6px; font-size:11px;" onclick="clearDiaryMediaDraft('${safeScope}')" title="${t("Очистить вложения", "Ilovalarni tozalaş")}">×</button>`;
}

function renderDiaryEntryMediaHtml(ent, skipPhoto = "") {
  if (!ent) return "";
  const photos = (Array.isArray(ent.photos) ? ent.photos.filter(Boolean) : []).filter(src => !skipPhoto || src !== skipPhoto);
  const files = Array.isArray(ent.files) ? ent.files.filter(f => f && f.dataUrl) : [];
  let html = "";
  if (photos.length) {
    html += `<div class="diary-media-gallery">${photos.map(src => `<img src="${src}" loading="lazy" onclick="openLightbox('${src}')" />`).join("")}</div>`;
  }
  if (files.length) {
    html += `<div class="diary-files-list">${files.map(f => `<a href="${f.dataUrl}" download="${(f.name || "file").replace(/"/g, '&quot;')}" class="diary-file-pill">📎 ${f.name || "Файл"}</a>`).join("")}</div>`;
  }
  return html;
}

// ==================== 3 НОВЫХ РАЗДЕЛА МОНИТОРИНГА: СПОРТ-КЛУБ / ПЕДАГОГ ТТЖ / ЖЕНСОВЕТ ====================
const SPORT_CATEGORIES = [
  { value: "Физ. зарядка", ru: "Физическая зарядка", oz: "Ertalabki badantarbiya" },
  { value: "Тренировка", ru: "Тренировка", oz: "Maşğulot / Trenirovka" },
  { value: "Соревнования", ru: "Проведённые соревнования", oz: "Ötkazilgan musobaqalar" },
  { value: "Травма", ru: "Фиксирование травмы", oz: "Jarohatni qayd etiş" },
  { value: "Освобождение от спорта", ru: "Неспособность участвовать в занятиях спортом", oz: "Sport maşğulotlariga qatnaşa olmaslik" },
  { value: "Другое...", ru: "Другое...", oz: "Boşqa..." }
];

const SPORT_VENUES = [
  { value: "Спортзал", ru: "Спортзал", oz: "Sport zal" },
  { value: "Бассейн", ru: "Бассейн", oz: "Basseyn" },
  { value: "Общежитие", ru: "Общежитие", oz: "Yotoqxona" },
  { value: "Другое...", ru: "Другое...", oz: "Boşqa..." }
];

const DORM_PED_CATEGORIES = [
  { value: "Просветительские работы", ru: "Просветительские работы", oz: "Ma’rifiy işlar" },
  { value: "Творческие кружки", ru: "Творческие кружки", oz: "Ijodiy tögaraklar" },
  { value: "Обход комнат", ru: "Обход комнат", oz: "Xonalarni aylanib çiqiş" },
  { value: "Выдворение с комнаты", ru: "Выдворение с комнаты", oz: "Xonadan çiqariş" },
  { value: "Перевод в другую комнату", ru: "Перевод студента из одной комнаты в другую", oz: "Talabani boşqa xonaga köçiriş" },
  { value: "Общение с родителями", ru: "Общение с родителями", oz: "Ota-onalar bilan muloqot" },
  { value: "Деятельность команды Qalqon", ru: "Деятельность команды Qalqon", oz: "Qalqon jamoasi faoliyati" }
];

const WOMENS_COUNCIL_CATEGORIES = [
  { value: "Адаптация и бытовые условия", ru: "Адаптация и бытовые условия", oz: "Moslaşuv va maişiy şaroitlar" },
  { value: "Психоэмоциональная поддержка", ru: "Психоэмоциональная поддержка", oz: "Psixo-emotsional qöllab-quvvatlaş" },
  { value: "Семейные и личные вопросы", ru: "Семейные и личные вопросы", oz: "Oilaviy va şaxsiy masalalar" },
  { value: "Культура поведения и внешний вид", ru: "Культура поведения и внешний вид", oz: "Odob-axloq va taşqi köriniş madaniyati" },
  { value: "Профилактика конфликтов", ru: "Профилактика конфликтов и защита прав", oz: "Nizolar profilaktikasi va huquqlarni himoya qiliş" },
  { value: "Поддержка соц. реестра", ru: "Поддержка студенток из соц. реестра", oz: "Ijtimoiy reestrdagi talaba-qizlarni qöllab-quvvatlaş" },
  { value: "Свободная тема...", ru: "Свободная тема...", oz: "Erkin mavzu..." }
];

const specialDiaryFilters = {
  sport: { search: "", author: "all", category: "all", dateFrom: "", dateTo: "" },
  dorm_pedagogue: { search: "", author: "all", category: "all", dateFrom: "", dateTo: "" },
  womens_council: { search: "", author: "all", category: "all", dateFrom: "", dateTo: "" }
};

let specialModalState = {
  kind: "sport",
  category: "",
  venue: "Спортзал",
  studentIds: [],
  groups: [],
  courses: [],
  room: "",
  roomTo: "",
  parentWho: [],
  parentMode: "in_person",
  collaborators: []
};

function getSpecialDiaryConfig(kind) {
  if (kind === "sport") {
    return {
      storeKey: "sportLogs",
      title: t("Записи спорт-клуба", "Sport klubi qaydlari"),
      sub: t("Физ. зарядки, тренировки, соревнования, травмы и освобождения", "Badantarbiya, maşğulotlar, musobaqalar, jarohatlar va ozod qilişlar"),
      categories: SPORT_CATEGORIES
    };
  }
  if (kind === "dorm_pedagogue") {
    return {
      storeKey: "dormPedagogueLogs",
      title: t("Записи педагога-воспитателя общежития", "TTJ tarbiyaçi-pedagogning qaydlari"),
      sub: t("Просветительские работы, кружки, обходы, переселения, родители и команда Qalqon", "Ma’rifiy işlar, tögaraklar, tekşiruvlar, köçirişlar, ota-onalar va Qalqon jamoasi"),
      categories: DORM_PED_CATEGORIES
    };
  }
  return {
    storeKey: "womensCouncilLogs",
    title: t("Записи женсовета", "Xotin-qizlar kengaşi qaydlari"),
    sub: t("Индивидуальная и групповая работа со студентками университета", "Universitet talaba-qizlari bilan individual va guruhli işlaş"),
    categories: WOMENS_COUNCIL_CATEGORIES
  };
}

function renderSpecialDiaryTab(kind) {
  const area = document.getElementById("diariesContentArea");
  if (!area) return;
  const cfg = getSpecialDiaryConfig(kind);
  const f = specialDiaryFilters[kind];

  area.innerHTML = `
    <div class="subtabs-row">
      <div>
        <h3 class="card-title">${cfg.title}</h3>
        <p class="card-sub">${cfg.sub}</p>
      </div>
      <button type="button" class="btn-orange" onclick="openSpecialDiaryModal('${kind}')">+ ${t("Новая запись", "Yangi qayd")}</button>
    </div>

    <div class="diary-list-toolbar">
      <div class="st-search-box diary-list-search">
        <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M10 10m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M21 21l-6 -6"/></svg>
        <input type="text" id="spSearch_${kind}" placeholder="${t("Умный поиск по студентам, теме, тексту, месту...", "Talaba, mavzu, matn, joy böyiça aqlli qidiriş...")}" value="${(f.search || "").replace(/"/g, '&quot;')}" oninput="specialDiaryFilters['${kind}'].search=this.value; renderSpecialDiaryCards('${kind}')" />
      </div>
      <div class="diary-list-filters">
        <div class="custom-select" id="spFilterCatWrap_${kind}" style="min-width:190px;"></div>
        <input type="date" class="form-input diary-date-input" value="${f.dateFrom || ""}" onchange="specialDiaryFilters['${kind}'].dateFrom=this.value; renderSpecialDiaryCards('${kind}')" />
        <input type="date" class="form-input diary-date-input" value="${f.dateTo || ""}" onchange="specialDiaryFilters['${kind}'].dateTo=this.value; renderSpecialDiaryCards('${kind}')" />
        <button type="button" class="btn-export sm" onclick="specialDiaryFilters['${kind}']={search:'',author:'all',category:'all',dateFrom:'',dateTo:''}; renderSpecialDiaryTab('${kind}')">${t("Сбросить", "Tozalaş")}</button>
      </div>
    </div>

    <div id="specialDiaryCards_${kind}"></div>
  `;
  const catFilterOpts = [{ value: "all", label: t("Все категории", "Barça toifalar") }]
    .concat(cfg.categories.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru })));
  renderCustomSelect(`spFilterCatWrap_${kind}`, catFilterOpts, f.category || "all", (val) => {
    specialDiaryFilters[kind].category = val;
    renderSpecialDiaryTab(kind);
  });
  renderSpecialDiaryCards(kind);
}

function renderSpecialDiaryCards(kind) {
  const container = document.getElementById(`specialDiaryCards_${kind}`);
  if (!container) return;
  const cfg = getSpecialDiaryConfig(kind);
  const f = specialDiaryFilters[kind];

  let list = isLeadershipRole()
    ? (appState[cfg.storeKey] || [])
    : (appState[cfg.storeKey] || []).filter(rec => isUserInvolvedInLog(rec, currentUser.id));

  if (f.category && f.category !== "all") {
    list = list.filter(r => r.category === f.category);
  }
  if (f.dateFrom || f.dateTo) {
    list = list.filter(r => (r.entries || []).some(e => {
      const d = e.date || "";
      if (f.dateFrom && d < f.dateFrom) return false;
      if (f.dateTo && d > f.dateTo) return false;
      return true;
    }));
  }
  const q = (f.search || "").trim().toLowerCase();
  if (q) {
    list = list.filter(r => {
      const hay = [
        r.title || "",
        r.category || "",
        r.venue || "",
        r.room || "",
        r.roomTo || "",
        (r.studentNames || []).join(" "),
        (r.groups || []).join(" "),
        (r.courses || []).join(" "),
        (r.entries || []).map(e => e.notes || "").join(" ")
      ].join(" ").toLowerCase();
      return hay.includes(q);
    });
  }

  if (!list.length) {
    container.innerHTML = `<div class="empty-state">${t("Записей пока нет.", "Qaydlar hozirça yöq.")}</div>`;
    return;
  }

  container.innerHTML = `
    <div class="diary-grid">
      ${list.map(rec => {
        const author = (appState.users || []).find(u => u.id === rec.authorId);
        const targets = [
          (rec.studentNames || []).length ? `${t("Студенты", "Talabalar")}: ${(rec.studentNames || []).join(", ")}` : "",
          (rec.groups || []).length ? `${t("Группы", "Guruhlar")}: ${(rec.groups || []).join(", ")}` : "",
          (rec.courses || []).length ? `${t("Курсы", "Kurslar")}: ${(rec.courses || []).join(", ")}` : "",
          rec.room ? `${t("Комната", "Xona")}: №${rec.room}${rec.roomTo ? ` → №${rec.roomTo}` : ""}` : "",
          rec.venue ? `${t("Место", "Joy")}: ${rec.venue}` : ""
        ].filter(Boolean).join(" • ");

        return `
          <div class="diary-card" data-diary-rec-id="${rec.id}">
            <div class="st-card-top">
              <div>
                <div class="st-name">${getLabelFromDict(cfg.categories, rec.category)}</div>
                <div class="st-meta">${t("Автор", "Muallif")}: ${author ? renderUserBadgeHtml(author) : "—"} • ${t("Записей", "Qaydlar")}: ${(rec.entries || []).length}</div>
              </div>
              ${canDeleteData(rec.authorId) ? `<button type="button" class="btn-del-icon" data-del-trigger="1" onclick="deleteSpecialDiaryRecord('${kind}', '${rec.id}', this)" title="${t("Удалить", "Öçiriş")}">×</button>` : ""}
            </div>
            ${targets ? `<div class="roommates-panel mb-8">${targets}</div>` : ""}
            ${(rec.collaborators || []).length ? `<div class="st-meta mb-8"><strong>${t("Партнёры", "Hamkorlar")}:</strong> ${rec.collaborators.map(c => c.name).join(", ")}</div>` : ""}
            <div class="diary-entries">
              ${(rec.entries || []).map(ent => `
                <div class="diary-entry-item">
                  <div class="diary-entry-date">${ent.date || ""}${ent.parentWho ? ` • ${ent.parentWho} (${ent.parentMode === "phone" ? t("По телефону", "Telefon orqali") : t("Очно", "Yuzma-yuz")})` : ""}</div>
                  <div style="white-space:pre-line;">${ent.notes || ""}</div>
                  ${renderDiaryEntryMediaHtml(ent)}
                </div>
              `).join("")}
            </div>
            <div class="mt-10" style="padding-top:10px; border-top:1px solid var(--border);">
              <textarea id="spQuickNote_${rec.id}" class="form-textarea" rows="2" style="min-height:60px;" placeholder="${t("Продолжить запись...", "Qaydni davom ettiriş...")}"></textarea>
              ${renderQuickMediaBarHtml("sp_q_" + rec.id)}
              <div style="display:flex; justify-content:flex-end; margin-top:6px;">
                <button type="button" class="btn-dark" onclick="addSpecialDiaryQuickEntry('${kind}', '${rec.id}')">${t("Добавить запись", "Qayd qöşiş")}</button>
              </div>
            </div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function getScopedStudentsForSpecialModal(kind, category) {
  let list = getRoleScopedStudents();
  if (kind === "womens_council") {
    list = list.filter(s => s.gender === "Ж");
  } else if (kind === "dorm_pedagogue") {
    list = list.filter(s => s.housingType === "dorm");
    if (category === "Деятельность команды Qalqon") {
      list = list.filter(s => s.isQalqon === true);
    }
  }
  if (!isTutorOnly() && specialModalState.tutorFilter && specialModalState.tutorFilter !== "all") {
    list = list.filter(s => s.tutorId === specialModalState.tutorFilter);
  }
  if (specialModalState.groupFilter && specialModalState.groupFilter !== "all") {
    list = list.filter(s => s.group === specialModalState.groupFilter);
  }
  return list;
}

function openSpecialDiaryModal(kind) {
  const cfg = getSpecialDiaryConfig(kind);
  _diaryMediaDraft.special = { photos: [], files: [] };
  specialModalState = {
    kind,
    category: cfg.categories[0].value,
    venue: "Спортзал",
    tutorFilter: "all",
    groupFilter: "all",
    studentSearch: "",
    partnerSearch: "",
    groupSearch: "",
    studentIds: [],
    groups: [],
    courses: [],
    room: "",
    roomTo: "",
    parentWho: [],
    parentMode: "in_person",
    collaborators: getAutoPartnersForDiaryKind(kind)
  };
  document.getElementById("specialDiaryModalTitle").textContent = `${t("Новая запись", "Yangi qayd")}: ${cfg.title}`;
  renderSpecialDiaryModalBody();
  document.getElementById("specialDiaryModal").classList.remove("hidden");
}

function renderSpecialDiaryModalBody() {
  const body = document.getElementById("specialDiaryModalBody");
  if (!body) return;
  const kind = specialModalState.kind;
  const cfg = getSpecialDiaryConfig(kind);
  const cat = specialModalState.category;
  const showRoomPick = kind === "dorm_pedagogue" && ["Обход комнат", "Выдворение с комнаты", "Перевод в другую комнату", "Просветительские работы", "Творческие кружки"].includes(cat);

  const prevDate = document.getElementById("spDateInput")?.value || new Date().toISOString().slice(0, 10);
  const prevNotes = document.getElementById("spNotesInput")?.value || "";
  const prevCustomCat = document.getElementById("spCustomCategoryInput")?.value || "";
  const prevCustomVenue = document.getElementById("spVenueCustomInput")?.value || "";

  let extraFieldsHtml = "";
  if (kind === "sport") {
    extraFieldsHtml = `
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">${t("Место проведения", "Ötkaziliş joyi")}</label>
          <div class="custom-select" id="spVenueSelectWrap"></div>
        </div>
        <div class="form-group ${specialModalState.venue === 'Другое...' ? '' : 'hidden'}" id="spVenueCustomWrap">
          <label class="form-label">${t("Укажите место вручную", "Joyni qölda kiriting")}</label>
          <input type="text" id="spVenueCustomInput" class="form-input" value="${prevCustomVenue.replace(/"/g, '&quot;')}" placeholder="${t("Стадион, парк...", "Stadion, boğ...")}" />
        </div>
      </div>
      <div class="form-grid-2">
        <div class="form-group">
          <label class="form-label">${t("Группы (мультивыбор)", "Guruhlar (bir neçta)")}</label>
          <div class="custom-select" id="spGroupsMultiWrap"></div>
        </div>
        <div class="form-group">
          <label class="form-label">${t("Курсы (мультивыбор)", "Kurslar (bir neçta)")}</label>
          <div class="custom-select" id="spCoursesMultiWrap"></div>
        </div>
      </div>
    `;
  } else if (kind === "dorm_pedagogue") {
    extraFieldsHtml = `
      ${showRoomPick ? `
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">${cat === "Выдворение с комнаты" ? t("С какой комнаты выдворяется", "Qaysi xonadan çiqariladi") : t("Выбрать комнату (подтянет жильцов)", "Xonani tanlang (xonadoşlarni tanlaydi)")}</label>
            <div class="custom-select" id="spDormRoomSelectWrap"></div>
          </div>
          ${cat === "Перевод в другую комнату" ? `
            <div class="form-group">
              <label class="form-label">${t("В какую комнату переводится", "Qaysi xonaga köçiriladi")}</label>
              <input type="text" id="spDormRoomToInput" class="form-input" value="${(specialModalState.roomTo || "").replace(/"/g, '&quot;')}" placeholder="305" oninput="specialModalState.roomTo=this.value" />
            </div>
          ` : ""}
        </div>
      ` : ""}
      ${cat === "Общение с родителями" ? `
        <div class="form-grid-2">
          <div class="form-group">
            <label class="form-label">${t("Формат общения", "Muloqot şakli")}</label>
            <div class="custom-select" id="spParentModeSelectWrap"></div>
          </div>
          <div class="form-group">
            <label class="form-label">${t("Родители выбранного студента", "Tanlangan talaba ota-onasi")}</label>
            <div class="custom-select" id="spParentsMultiWrap"></div>
          </div>
        </div>
      ` : ""}
    `;
  }

  const studentLabel = kind === "womens_council"
    ? t("Студентки", "Talaba-qizlar")
    : (kind === "dorm_pedagogue" && cat === "Деятельность команды Qalqon"
        ? t("Члены команды Qalqon (общежитие)", "Qalqon jamoasi a’zolari (yotoqxona)")
        : (kind === "dorm_pedagogue"
            ? t("Студенты (общежитие)", "Talabalar (yotoqxona)")
            : t("Студенты", "Talabalar")));

  body.innerHTML = `
    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label">${t("Категория / Тема", "Toifa / Mavzu")} *</label>
        <div class="custom-select" id="spCategorySelectWrap"></div>
      </div>
      <div class="form-group">
        <label class="form-label">${t("Дата", "Sana")}</label>
        <input type="date" id="spDateInput" class="form-input" value="${prevDate}" />
      </div>
    </div>

    ${(cat === "Другое..." || cat === "Свободная тема...") ? `
      <div class="form-group">
        <label class="form-label">${t("Укажите тему вручную", "Mavzuni qölda kiriting")}</label>
        <input type="text" id="spCustomCategoryInput" class="form-input" value="${prevCustomCat.replace(/"/g, '&quot;')}" placeholder="${t("Введите тему...", "Mavzuni kiriting...")}" />
      </div>
    ` : ""}

    ${extraFieldsHtml}

    <div class="form-grid-2 mb-8">
      <div class="form-group ${isTutorOnly() ? 'hidden' : ''}" style="margin-bottom:0;">
        <label class="form-label">${t("Фильтр по тютору", "Tyutor böyiça filtr")}</label>
        <div class="custom-select" id="spStudentTutorFilterWrap"></div>
      </div>
      <div class="form-group" style="margin-bottom:0;">
        <label class="form-label">${t("Фильтр по группе", "Guruh böyiça filtr")}</label>
        <div class="custom-select" id="spStudentGroupFilterWrap"></div>
      </div>
    </div>

    <div class="form-group">
      <div style="display:flex; align-items:center; justify-content:space-between; margin-bottom:6px;">
        <label class="form-label" style="margin:0;">${studentLabel} (${specialModalState.studentIds.length})</label>
        <div style="display:flex; gap:6px;">
          <button type="button" class="btn-export sm" onclick="selectAllSpecialStudents('${kind}')">${t("Выбрать всех", "Barçasini tanlaş")}</button>
          ${specialModalState.studentIds.length ? `<button type="button" class="btn-export sm" onclick="specialModalState.studentIds=[]; renderSpecialStudentsSelect(false);">${t("Очистить", "Tozalaş")}</button>` : ""}
        </div>
      </div>
      <div class="custom-select" id="spStudentsMultiWrap"></div>
    </div>

    <div class="form-group">
      <label class="form-label">${t("Партнёры (мультивыбор)", "Hamkorlar (bir neçta)")}</label>
      <div class="custom-select" id="spPartnersMultiWrap"></div>
    </div>

    <div class="form-group">
      <label class="form-label">${t("Текст записи", "Qayd matni")} *</label>
      <textarea id="spNotesInput" class="form-textarea" rows="3" style="min-height:90px;" placeholder="${t("Опишите проведённую работу, результаты и рекомендации...", "Ötkazilgan işlar, natijalar va tavsiyalarni yozing...")}">${prevNotes}</textarea>
    </div>

    <div class="field-visit-bar">
      <label class="btn-export sm cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 8h.01"/><path d="M3 6a3 3 0 0 1 3 -3h12a3 3 0 0 1 3 3v12a3 3 0 0 1 -3 3h-12a3 3 0 0 1 -3 -3v-12z"/><path d="M3 16l5 -5c.928 -.893 2.072 -.893 3 0l5 5"/></svg>
        <span>${t("Фото (до 10)", "Rasmlar (10 taça)")}</span>
        <input type="file" accept="image/*" multiple class="hidden" onchange="handleDiaryMediaUpload(event, 'special', 'photos')" />
      </label>
      <label class="btn-export sm cursor-pointer">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M15 7l-6.5 6.5a1.5 1.5 0 0 0 3 3l6.5 -6.5a3 3 0 0 0 -6 -6l-6.5 6.5a4.5 4.5 0 0 0 9 9l6.5 -6.5"/></svg>
        <span>${t("Файлы / Протокол", "Fayllar / Bayonnoma")}</span>
        <input type="file" multiple class="hidden" onchange="handleDiaryMediaUpload(event, 'special', 'files')" />
      </label>
      <span id="specialMediaStatus" class="st-meta"></span>
    </div>
  `;

  // 1. Категория / Тема
  const catOpts = cfg.categories.map(c => ({ value: c.value, label: currentLang === "oz" ? c.oz : c.ru }));
  renderCustomSelect("spCategorySelectWrap", catOpts, specialModalState.category, (val) => {
    specialModalState.category = val;
    renderSpecialDiaryModalBody();
  });

  // 2. Спец-поля для Спорт-клуба
  if (kind === "sport") {
    const venueOpts = SPORT_VENUES.map(v => ({ value: v.value, label: currentLang === "oz" ? v.oz : v.ru }));
    renderCustomSelect("spVenueSelectWrap", venueOpts, specialModalState.venue, (val) => {
      specialModalState.venue = val;
      const cw = document.getElementById("spVenueCustomWrap");
      if (cw) cw.classList.toggle("hidden", val !== "Другое...");
      renderCustomSelect("spVenueSelectWrap", venueOpts, val, () => {});
      renderSpecialDiaryModalBody();
    });
    renderSpecialGroupsSelect(false);
    renderSpecialCoursesSelect(false);
  }

  // 3. Спец-поля для Педагога-воспитателя общежития
  if (kind === "dorm_pedagogue") {
    if (showRoomPick) {
      const dormRooms = getAvailableDormRoomsForCurrentUser("all");
      const roomOpts = [{ value: "", label: `— ${t("Не выбрана", "Tanlanmagan")} —` }]
        .concat(dormRooms.map(r => ({ value: r, label: `${t("Комната №", "Xona №")} ${r}` })));
      renderCustomSelect("spDormRoomSelectWrap", roomOpts, specialModalState.room || "", (val) => {
        onSpecialDormRoomChange(val);
      });
    }
    if (cat === "Общение с родителями") {
      const pmOpts = [
        { value: "in_person", label: t("Очно", "Yuzma-yuz") },
        { value: "phone", label: t("По телефону", "Telefon orqali") }
      ];
      renderCustomSelect("spParentModeSelectWrap", pmOpts, specialModalState.parentMode || "in_person", (val) => {
        specialModalState.parentMode = val;
        renderSpecialDiaryModalBody();
      });
      renderSpecialParentsSelect(false);
    }
  }

  // 4. Фильтры студентов (Тютор / Группа)
  if (!isTutorOnly()) {
    const tutors = (appState.users || []).filter(u => u.role === "tutor");
    const tutorOpts = [{ value: "all", label: t("Все тюторы", "Barça tyutorlar") }]
      .concat(tutors.map(tr => ({ value: tr.id, label: tr.name })));
    renderCustomSelect("spStudentTutorFilterWrap", tutorOpts, specialModalState.tutorFilter || "all", (val) => {
      specialModalState.tutorFilter = val;
      specialModalState.groupFilter = "all";
      renderSpecialDiaryModalBody();
    });
  }

  const baseForGroups = getRoleScopedStudents().filter(s => {
    if (kind === "womens_council" && s.gender !== "Ж") return false;
    if (kind === "dorm_pedagogue" && s.housingType !== "dorm") return false;
    if (!isTutorOnly() && specialModalState.tutorFilter !== "all" && s.tutorId !== specialModalState.tutorFilter) return false;
    return true;
  });
  const availGroups = [...new Set(baseForGroups.map(s => s.group).filter(Boolean))].sort();
  if (specialModalState.groupFilter !== "all" && !availGroups.includes(specialModalState.groupFilter)) {
    specialModalState.groupFilter = "all";
  }
  const grpFilterOpts = [{ value: "all", label: t("Все группы", "Barça guruhlar") }]
    .concat(availGroups.map(g => ({ value: g, label: g })));
  renderCustomSelect("spStudentGroupFilterWrap", grpFilterOpts, specialModalState.groupFilter || "all", (val) => {
    specialModalState.groupFilter = val;
    renderSpecialDiaryModalBody();
  });

  // 5. Выпадающие списки студентов и партнёров с умным поиском (в дизайнерском стиле)
  renderSpecialStudentsSelect(false);
  renderSpecialPartnersSelect(false);
  updateDiaryMediaStatusLabel("special");
}

function renderSpecialStudentsSelect(keepOpen = false) {
  const wrap = document.getElementById("spStudentsMultiWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const selectedIds = specialModalState.studentIds || [];
  let triggerText = t("Выберите студента(ов)...", "Talaba(lar)ni tanlang...");
  if (selectedIds.length === 1) {
    const st = (appState.students || []).find(s => s.id === selectedIds[0]);
    triggerText = st ? `${st.name} (${st.group}${st.room ? `, ${t("комн.", "xona")} ${st.room}` : ""})` : triggerText;
  } else if (selectedIds.length > 1) {
    const first = (appState.students || []).find(s => s.id === selectedIds[0]);
    triggerText = first
      ? `${first.name} (+${selectedIds.length - 1})`
      : `${t("Выбрано студентов", "Tanlangan talabalar")}: ${selectedIds.length}`;
  }

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('spStudentsMultiWrap'); setTimeout(() => { const i = document.getElementById('spStudentSearchInput'); if(i) i.focus(); }, 30);">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="width:100%; max-width:none; max-height:none; overflow:visible; padding:8px;" onclick="event.stopPropagation()">
      <input type="text" id="spStudentSearchInput" class="tg-tag-search-input" placeholder="${t("Умный поиск по Ф.И.О., группе, комнате...", "F.I.Ş., guruh, xona böyiça aqlli qidiriş...")}" value="${(specialModalState.studentSearch || "").replace(/"/g, '&quot;')}" oninput="specialModalState.studentSearch=this.value; renderSpecialStudentsOptionsList()" />
      <div id="spStudentsOptionsList" class="tg-tag-search-list" style="max-height:210px;"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderSpecialStudentsOptionsList();
}

function renderSpecialStudentsOptionsList() {
  const listEl = document.getElementById("spStudentsOptionsList");
  if (!listEl) return;
  const students = getScopedStudentsForSpecialModal(specialModalState.kind, specialModalState.category);
  const q = (specialModalState.studentSearch || "").trim().toLowerCase();
  const words = q ? q.split(/\s+/).filter(Boolean) : [];
  const matched = words.length
    ? students.filter(s => {
        const hay = `${s.name || ""} ${s.group || ""} ${s.room || ""} ${s.phone || ""}`.toLowerCase();
        return words.every(w => hay.includes(w));
      })
    : students;

  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M5 12l5 5l10 -10"/></svg>';
  if (!matched.length) {
    listEl.innerHTML = `<div class="st-meta" style="padding:8px 10px;">${t("Подходящие студенты не найдены", "Mos talabalar topilmadi")}</div>`;
    return;
  }
  listEl.innerHTML = matched.map(s => {
    const isSel = (specialModalState.studentIds || []).includes(s.id);
    const meta = s.room ? `${s.group}, ${t("комн.", "xona")} ${s.room}` : s.group;
    return `
      <div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleSpecialStudent('${s.id}')">
        <span>${s.name} (${meta})</span>
        ${isSel ? checkSvg : ''}
      </div>
    `;
  }).join("");
}

function renderSpecialPartnersSelect(keepOpen = false) {
  const wrap = document.getElementById("spPartnersMultiWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const collabs = specialModalState.collaborators || [];
  let triggerText = t("Без партнёров (выберите из списка)...", "Hamkorlarsiz (röyxatdan tanlang)...");
  if (collabs.length === 1) triggerText = collabs[0].name;
  else if (collabs.length > 1) triggerText = `${collabs[0].name} (+${collabs.length - 1})`;

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('spPartnersMultiWrap'); setTimeout(() => { const i = document.getElementById('spPartnerSearchInput'); if(i) i.focus(); }, 30);">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="width:100%; max-width:none; max-height:none; overflow:visible; padding:8px;" onclick="event.stopPropagation()">
      <input type="text" id="spPartnerSearchInput" class="tg-tag-search-input" placeholder="${t("Поиск сотрудника...", "Xodimni qidiriş...")}" value="${(specialModalState.partnerSearch || "").replace(/"/g, '&quot;')}" oninput="specialModalState.partnerSearch=this.value; renderSpecialPartnersOptionsList()" />
      <div id="spPartnersOptionsList" class="tg-tag-search-list" style="max-height:190px;"></div>
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
  renderSpecialPartnersOptionsList();
}

function renderSpecialPartnersOptionsList() {
  const listEl = document.getElementById("spPartnersOptionsList");
  if (!listEl) return;
  const allUsers = (appState.users || []).filter(u => u.id !== (currentUser ? currentUser.id : ""));
  const q = (specialModalState.partnerSearch || "").trim().toLowerCase();
  const matched = q ? allUsers.filter(u => `${u.name || ""} ${localizeRoleTitle(u.role, u.roleTitle)}`.toLowerCase().includes(q)) : allUsers;
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" style="flex-shrink:0;"><path d="M5 12l5 5l10 -10"/></svg>';

  listEl.innerHTML = matched.length
    ? matched.map(u => {
        const isSel = (specialModalState.collaborators || []).some(c => c.id === u.id);
        return `
          <div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleSpecialPartner('${u.id}')">
            <span>${u.name} <span class="st-meta">(${localizeRoleTitle(u.role, u.roleTitle)})</span></span>
            ${isSel ? checkSvg : ''}
          </div>
        `;
      }).join("")
    : `<div class="st-meta" style="padding:8px 10px;">${t("Ничего не найдено", "Heç narsa topilmadi")}</div>`;
}

function renderSpecialGroupsSelect(keepOpen = false) {
  const wrap = document.getElementById("spGroupsMultiWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const allGroups = [...new Set(getRoleScopedStudents().map(s => s.group).filter(Boolean))].sort();
  const sel = specialModalState.groups || [];
  const triggerText = !sel.length ? t("Выберите группы...", "Guruhlarni tanlang...") : (sel.length <= 2 ? sel.join(", ") : `${sel[0]}, ${sel[1]} (+${sel.length - 2})`);
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('spGroupsMultiWrap')">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="width:100%; max-width:none;" onclick="event.stopPropagation()">
      ${allGroups.map(g => {
        const isSel = sel.includes(g);
        return `<div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleArrItem(specialModalState.groups, '${g.replace(/'/g, "\\'")}'); renderSpecialGroupsSelect(true);"><span>${g}</span>${isSel ? checkSvg : ''}</div>`;
      }).join("")}
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
}

function renderSpecialCoursesSelect(keepOpen = false) {
  const wrap = document.getElementById("spCoursesMultiWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const sel = specialModalState.courses || [];
  const triggerText = !sel.length ? t("Выберите курсы...", "Kurslarni tanlang...") : sel.map(c => `${c} ${t("курс", "kurs")}`).join(", ");
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('spCoursesMultiWrap')">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="width:100%; max-width:none;" onclick="event.stopPropagation()">
      ${["1", "2", "3", "4"].map(c => {
        const isSel = sel.includes(c);
        return `<div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleArrItem(specialModalState.courses, '${c}'); renderSpecialCoursesSelect(true);"><span>${c} ${t("курс", "kurs")}</span>${isSel ? checkSvg : ''}</div>`;
      }).join("")}
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
}

function renderSpecialParentsSelect(keepOpen = false) {
  const wrap = document.getElementById("spParentsMultiWrap");
  if (!wrap) return;
  const wasOpen = keepOpen || wrap.classList.contains("open");
  const firstSid = (specialModalState.studentIds || [])[0];
  const opts = firstSid ? getStudentParentOptionsList(firstSid).filter(o => o.value !== "__custom__") : [];
  const sel = specialModalState.parentWho || [];
  const triggerText = !firstSid
    ? t("Сначала выберите студента", "Avval talabani tanlang")
    : (!sel.length ? t("Выберите родителя(ей)...", "Ota-onani tanlang...") : (sel.length === 1 ? sel[0] : `${t("Выбрано", "Tanlangan")}: ${sel.length}`));
  const checkSvg = '<svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5"><path d="M5 12l5 5l10 -10"/></svg>';

  wrap.innerHTML = `
    <div class="cs-trigger" onclick="toggleCustomSelect('spParentsMultiWrap')">
      <span>${triggerText}</span>
      <svg xmlns="http://www.w3.org/2000/svg" width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 9l6 6l6 -6"/></svg>
    </div>
    <div class="cs-menu" style="width:100%; max-width:none;" onclick="event.stopPropagation()">
      ${opts.length
        ? opts.map(o => {
            const isSel = sel.includes(o.value);
            return `<div class="cs-option ${isSel ? 'selected' : ''}" onclick="toggleArrItem(specialModalState.parentWho, '${o.value.replace(/'/g, "\\'")}'); renderSpecialParentsSelect(true);"><span>${o.label}</span>${isSel ? checkSvg : ''}</div>`;
          }).join("")
        : `<div class="st-meta" style="padding:8px 10px;">${t("Родители не указаны в карточке", "Kartada ota-onalar kiritilmagan")}</div>`}
    </div>
  `;
  if (wasOpen) wrap.classList.add("open");
}

function toggleArrItem(arr, val) {
  const idx = arr.indexOf(val);
  if (idx === -1) arr.push(val);
  else arr.splice(idx, 1);
}

function toggleSpecialStudent(sid) {
  toggleArrItem(specialModalState.studentIds, sid);
  renderSpecialStudentsSelect(true);
  const lbl = document.querySelector("#specialDiaryModalBody label[style*='margin:0']");
  if (lbl) {
    lbl.textContent = lbl.textContent.replace(/\(\d+\)$/, `(${specialModalState.studentIds.length})`);
  }
  if (specialModalState.kind === "dorm_pedagogue" && specialModalState.category === "Общение с родителями") {
    renderSpecialParentsSelect(false);
  }
}

function selectAllSpecialStudents(kind) {
  const list = getScopedStudentsForSpecialModal(kind, specialModalState.category);
  specialModalState.studentIds = list.map(s => s.id);
  renderSpecialDiaryModalBody();
}

function onSpecialDormRoomChange(roomVal) {
  specialModalState.room = roomVal;
  if (roomVal) {
    const residents = getRoleScopedStudents().filter(s => s.housingType === "dorm" && String(s.room) === String(roomVal));
    specialModalState.studentIds = residents.map(s => s.id);
  }
  renderSpecialDiaryModalBody();
}

function toggleSpecialPartner(uid) {
  const u = (appState.users || []).find(x => x.id === uid);
  if (!u) return;
  const exists = specialModalState.collaborators.some(c => c.id === uid);
  if (exists) {
    specialModalState.collaborators = specialModalState.collaborators.filter(c => c.id !== uid);
  } else {
    specialModalState.collaborators.push({ type: "user", id: u.id, name: u.name });
  }
  renderSpecialPartnersSelect(true);
}

function saveSpecialDiaryRecord() {
  const kind = specialModalState.kind;
  const cfg = getSpecialDiaryConfig(kind);
  const notes = document.getElementById("spNotesInput")?.value.trim() || "";
  if (!notes) {
    showToast(t("Введите текст записи", "Qayd matnini kiriting"));
    return;
  }
  const customCat = document.getElementById("spCustomCategoryInput")?.value.trim();
  const category = (specialModalState.category === "Другое..." || specialModalState.category === "Свободная тема...") && customCat
    ? customCat
    : specialModalState.category;
  const customVenue = document.getElementById("spVenueCustomInput")?.value.trim();
  const venue = kind === "sport"
    ? (specialModalState.venue === "Другое..." && customVenue ? customVenue : specialModalState.venue)
    : "";
  const date = document.getElementById("spDateInput")?.value || new Date().toISOString().slice(0, 10);
  const studentNames = specialModalState.studentIds.map(id => {
    const s = (appState.students || []).find(x => x.id === id);
    return s ? `${s.name} (${s.group})` : id;
  });

  const rec = {
    id: `${kind}_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    authorId: currentUser.id,
    tutorId: currentUser.id,
    category,
    venue,
    room: specialModalState.room || "",
    roomTo: specialModalState.roomTo || "",
    studentIds: [...specialModalState.studentIds],
    studentNames,
    groups: [...specialModalState.groups],
    courses: [...specialModalState.courses],
    collaborators: [...specialModalState.collaborators],
    entries: [{
      date,
      authorId: currentUser.id,
      parentWho: (specialModalState.parentWho || []).join(", "),
      parentMode: specialModalState.parentMode || "in_person",
      notes,
      photos: [...(_diaryMediaDraft.special.photos || [])],
      files: [...(_diaryMediaDraft.special.files || [])]
    }]
  };

  if (!Array.isArray(appState[cfg.storeKey])) appState[cfg.storeKey] = [];
  appState[cfg.storeKey].unshift(rec);
  _diaryMediaDraft.special = { photos: [], files: [] };
  saveState();
  closeModal("specialDiaryModal");
  renderSpecialDiaryTab(kind);
  showToast(t("Запись сохранена", "Qayd saqlandi"));
}

function addSpecialDiaryQuickEntry(kind, recId) {
  const cfg = getSpecialDiaryConfig(kind);
  const rec = (appState[cfg.storeKey] || []).find(x => x.id === recId);
  const inp = document.getElementById(`spQuickNote_${recId}`);
  const notes = inp ? inp.value.trim() : "";
  if (!rec || !notes) {
    showToast(t("Введите текст продолжения", "Davomiy qayd matnini kiriting"));
    return;
  }
  const qMedia = consumeDiaryMediaDraft(`sp_q_${recId}`);
  rec.entries.push({
    date: new Date().toISOString().slice(0, 10),
    authorId: currentUser.id,
    notes,
    photos: qMedia.photos,
    files: qMedia.files
  });
  saveState();
  renderSpecialDiaryCards(kind);
  showToast(t("Запись добавлена", "Qayd qöşildi"));
}

function deleteSpecialDiaryRecord(kind, recId, btnEl) {
  const cfg = getSpecialDiaryConfig(kind);
  const rec = (appState[cfg.storeKey] || []).find(x => x.id === recId);
  if (!rec || !canDeleteData(rec.authorId)) return;
  askConfirmDelete(btnEl, () => {
    if (rec) moveToTrash(kind, cfg.storeKey, rec, getLabelFromDict(cfg.categories, rec.category), (rec.studentNames || []).slice(0, 2).join(", "), rec.authorId);
    appState[cfg.storeKey] = (appState[cfg.storeKey] || []).filter(x => x.id !== recId);
    saveState();
    renderSpecialDiaryCards(kind);
    showToast(t("Запись удалена", "Qayd öçirildi"));
  });
}


// ==================== 1. ТАЙМЛАЙН (ХРОНОЛОГИЯ) В КАРТОЧКЕ СТУДЕНТА ====================
let activeStudentTimelineFilter = "all";

function switchStudentModalTab(tab) {
  const formDiv = document.getElementById("stModalFormTab");
  const tlDiv = document.getElementById("stModalTimelineTab");
  const btnForm = document.getElementById("stTabFormBtn");
  const btnHist = document.getElementById("stTabHistoryBtn");
  if (!formDiv || !tlDiv) return;

  const isHist = tab === "history";
  formDiv.classList.toggle("hidden", isHist);
  tlDiv.classList.toggle("hidden", !isHist);
  if (btnForm) btnForm.classList.toggle("active", !isHist);
  if (btnHist) btnHist.classList.toggle("active", isHist);

  if (isHist) {
    const sid = document.getElementById("editStudentId")?.value || "";
    renderStudentTimeline(sid);
  }
}

function collectStudentTimelineEvents(studentId) {
  if (!studentId) return [];
  const st = (appState.students || []).find(s => s.id === studentId);
  const events = [];

  // 1. Мониторинг тютора
  (appState.monitoring || []).filter(m => m.studentId === studentId).forEach(m => {
    (m.entries || []).forEach(ent => {
      events.push({
        group: "monitoring",
        tabKey: "monitoring",
        recId: m.id,
        date: ent.date || "",
        time: ent.time || "",
        color: "#ff6b3d",
        badge: `${t("Мониторинг", "Monitoring")}: ${getLabelFromDict(MONITORING_CATEGORIES, m.category)}`,
        text: ent.text || "",
        authorId: m.tutorId
      });
    });
  });

  // 2. Работа с родителями
  (appState.parentMeetings || []).filter(pm => pm.studentId === studentId).forEach(pm => {
    getParentMeetingEntries(pm).forEach(ent => {
      const modeLbl = ent.mode === "phone" ? t("По телефону", "Telefon orqali") : t("Очно", "Yuzma-yuz");
      events.push({
        group: "parents",
        tabKey: "parents",
        recId: pm.id,
        date: ent.date || "",
        time: "",
        color: "#10b981",
        badge: `${t("Родители", "Ota-onalar")} (${modeLbl})`,
        meta: ent.who || "",
        text: ent.notes || "",
        authorId: ent.authorId || pm.tutorId
      });
    });
  });

  // 3. Обходы общежития
  if (st && st.housingType === "dorm" && st.room) {
    (appState.dormLogs || []).filter(d => String(d.room) === String(st.room) || (d.residents || []).some(r => r.id === studentId)).forEach(d => {
      getDormLogEntries(d).forEach(ent => {
        events.push({
          group: "housing",
          tabKey: "dorm",
          recId: d.id,
          date: ent.date || "",
          time: ent.time || "",
          color: "#2563eb",
          badge: `${t("Обход общежития", "Yotoqxona tekşiruvi")} • ${t("Комн.", "Xona")} ${d.room}`,
          meta: getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category),
          text: ent.notes || "",
          authorId: ent.authorId || d.tutorId
        });
      });
    });
  }

  // 4. Обходы съёмных квартир
  (appState.rentLogs || []).filter(r => r.studentId === studentId).forEach(r => {
    getRentLogEntries(r).forEach(ent => {
      events.push({
        group: "housing",
        tabKey: "rent",
        recId: r.id,
        date: ent.date || "",
        time: ent.time || "",
        color: "#059669",
        badge: t("Обход съемной квартиры", "Ijara xonadon tekşiruvi"),
        meta: getLabelFromDict(DORM_CHECK_CATEGORIES, ent.category),
        text: ent.notes || "",
        authorId: ent.authorId || r.tutorId
      });
    });
  });

  // 5. Психологические беседы
  (appState.psychLogs || []).filter(x => x.studentId === studentId).forEach(rec => {
    (rec.entries || []).forEach(ent => {
      events.push({
        group: "sessions",
        tabKey: "psych",
        recId: rec.id,
        date: ent.date || "",
        time: ent.time || "",
        color: "#059669",
        badge: t("Психолог", "Psixolog"),
        meta: getLabelFromDict(PSYCH_SESSION_TYPES, ent.type),
        text: ent.text || "",
        authorId: ent.authorId || rec.authorId
      });
    });
  });

  // 6. Профилактические беседы (Инспектор)
  (appState.preventiveLogs || []).filter(x => x.studentId === studentId).forEach(rec => {
    (rec.entries || []).forEach(ent => {
      events.push({
        group: "sessions",
        tabKey: "preventive",
        recId: rec.id,
        date: ent.date || "",
        time: ent.time || "",
        color: "#d97706",
        badge: t("Инспектор", "Inspektor"),
        meta: getLabelFromDict(PREVENTIVE_SESSION_TYPES, ent.type),
        text: ent.text || "",
        authorId: ent.authorId || rec.authorId
      });
    });
  });

  // 7. Новые службы: Спорт-клуб, Педагог ТТЖ, Женсовет
  [
    { key: "sportLogs", tab: "sport", label: t("Спорт-клуб", "Sport klubi"), color: "#0284c7", dict: SPORT_CATEGORIES },
    { key: "dormPedagogueLogs", tab: "dorm_pedagogue", label: t("Педагог ТТЖ", "TTJ pedagogi"), color: "#7c3aed", dict: DORM_PED_CATEGORIES },
    { key: "womensCouncilLogs", tab: "womens_council", label: t("Женсовет", "Xotin-qizlar kengaşi"), color: "#db2777", dict: WOMENS_COUNCIL_CATEGORIES }
  ].forEach(svc => {
    (appState[svc.key] || []).filter(rec => (rec.studentIds || []).includes(studentId) || rec.studentId === studentId).forEach(rec => {
      (rec.entries || []).forEach(ent => {
        events.push({
          group: "sessions",
          tabKey: svc.tab,
          recId: rec.id,
          date: ent.date || "",
          time: ent.time || "",
          color: svc.color,
          badge: svc.label,
          meta: getLabelFromDict(svc.dict, rec.category),
          text: ent.notes || "",
          authorId: ent.authorId || rec.authorId
        });
      });
    });
  });

  events.sort((a, b) => `${b.date} ${b.time}`.localeCompare(`${a.date} ${a.time}`));
  return events;
}

function renderStudentTimeline(studentId) {
  const wrap = document.getElementById("stModalTimelineTab");
  if (!wrap) return;
  const allEvents = collectStudentTimelineEvents(studentId);
  const filtered = activeStudentTimelineFilter === "all"
    ? allEvents
    : allEvents.filter(e => e.group === activeStudentTimelineFilter);

  const filterBar = `
    <div class="pill-tabs-sm" style="margin-top:0; margin-bottom:10px;">
      <button type="button" class="pill-sm ${activeStudentTimelineFilter === 'all' ? 'active' : ''}" onclick="activeStudentTimelineFilter='all'; renderStudentTimeline('${studentId}')">${t("Все события", "Barça voqealar")} (${allEvents.length})</button>
      <button type="button" class="pill-sm ${activeStudentTimelineFilter === 'monitoring' ? 'active' : ''}" onclick="activeStudentTimelineFilter='monitoring'; renderStudentTimeline('${studentId}')">${t("Мониторинг", "Monitoring")}</button>
      <button type="button" class="pill-sm ${activeStudentTimelineFilter === 'sessions' ? 'active' : ''}" onclick="activeStudentTimelineFilter='sessions'; renderStudentTimeline('${studentId}')">${t("Службы и беседы", "Xizmatlar va suhbatlar")}</button>
      <button type="button" class="pill-sm ${activeStudentTimelineFilter === 'housing' ? 'active' : ''}" onclick="activeStudentTimelineFilter='housing'; renderStudentTimeline('${studentId}')">${t("Жилье", "Turar joy")}</button>
      <button type="button" class="pill-sm ${activeStudentTimelineFilter === 'parents' ? 'active' : ''}" onclick="activeStudentTimelineFilter='parents'; renderStudentTimeline('${studentId}')">${t("Родители", "Ota-onalar")}</button>
    </div>
  `;

  if (!filtered.length) {
    wrap.innerHTML = filterBar + `<div class="empty-state" style="padding:32px 16px;">${t("По данному студенту записей в истории пока нет.", "Uşbu talaba böyiça tarixda qaydlar hozirça yöq.")}</div>`;
    return;
  }

  wrap.innerHTML = filterBar + `
    <div class="st-timeline-list">
      ${filtered.map(ev => {
        const author = (appState.users || []).find(u => u.id === ev.authorId);
        return `
          <div class="st-tl-item">
            <span class="st-tl-dot" style="background:${ev.color};"></span>
            <div class="st-tl-head">
              <div style="display:flex; align-items:center; flex-wrap:wrap; gap:6px;">
                <span class="badge-pill" style="background:${hexToRgba(ev.color, 0.12)}; color:${ev.color};">${ev.badge}</span>
                ${ev.meta ? `<span class="st-meta" style="font-weight:600;">${ev.meta}</span>` : ""}
              </div>
              <div style="display:flex; align-items:center; gap:8px;">
                <span class="st-meta">${ev.date}${ev.time ? ` ${ev.time}` : ""}${author ? ` • ${author.name}` : ""}</span>
                <button type="button" class="btn-link-orange" onclick="closeModal('studentModal'); jumpToDiaryRecord('${ev.tabKey}', '${ev.recId}');">${t("Открыть", "Oçiş")}</button>
              </div>
            </div>
            <div class="st-tl-body">${ev.text || "—"}</div>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

// ==================== 2. ПЛАН-ГРАФИК ОБХОДОВ (КОНТРОЛЬ 30 ДНЕЙ) ====================
let inspectionPlanFilter = "all"; // all | dorm | rent

function renderInspectionPlanWidget() {
  const container = document.getElementById("inspectionPlanContainer");
  if (!container || !currentUser) return;
  const students = getVisibleStudents();
  const nowMs = Date.now();
  const dayMs = 86400000;
  const todayStr = new Date().toISOString().slice(0, 10);

  const overdueItems = [];

  // 1. Комнаты общежития
  const dormRoomsMap = new Map();
  students.filter(s => s.housingType === "dorm" && s.room).forEach(s => {
    const r = String(s.room).trim();
    if (!dormRoomsMap.has(r)) dormRoomsMap.set(r, []);
    dormRoomsMap.get(r).push(s);
  });

  dormRoomsMap.forEach((resList, room) => {
    const logs = (appState.dormLogs || []).filter(d => String(d.room).trim() === room);
    let lastDate = "";
    logs.forEach(d => {
      getDormLogEntries(d).forEach(e => {
        if (e.date && e.date > lastDate) lastDate = e.date;
      });
    });
    const daysSince = lastDate ? Math.floor((nowMs - new Date(lastDate).getTime()) / dayMs) : null;
    if (daysSince === null || daysSince > 30) {
      overdueItems.push({
        kind: "dorm",
        targetKey: `dorm_${room}`,
        title: `${t("Комната №", "Xona №")} ${room}`,
        subtitle: resList.map(s => s.name).slice(0, 2).join(", ") + (resList.length > 2 ? ` (+${resList.length - 2})` : ""),
        lastDate,
        daysSince
      });
    }
  });

  // 2. Съёмные квартиры
  students.filter(s => s.housingType === "rent").forEach(s => {
    const logs = (appState.rentLogs || []).filter(r => r.studentId === s.id);
    let lastDate = "";
    logs.forEach(r => {
      getRentLogEntries(r).forEach(e => {
        if (e.date && e.date > lastDate) lastDate = e.date;
      });
    });
    const daysSince = lastDate ? Math.floor((nowMs - new Date(lastDate).getTime()) / dayMs) : null;
    if (daysSince === null || daysSince > 30) {
      overdueItems.push({
        kind: "rent",
        targetKey: `rent_${s.id}`,
        title: `${s.name} (${s.group})`,
        subtitle: s.address || t("Адрес не указан", "Manzil kiritilmagan"),
        lastDate,
        daysSince
      });
    }
  });

  if (!overdueItems.length) {
    container.innerHTML = "";
    return;
  }

  overdueItems.sort((a, b) => {
    if (a.daysSince === null && b.daysSince !== null) return -1;
    if (a.daysSince !== null && b.daysSince === null) return 1;
    return (b.daysSince || 0) - (a.daysSince || 0);
  });

  const dormCnt = overdueItems.filter(x => x.kind === "dorm").length;
  const rentCnt = overdueItems.filter(x => x.kind === "rent").length;
  const filtered = inspectionPlanFilter === "all" ? overdueItems : overdueItems.filter(x => x.kind === inspectionPlanFilter);

  const scheduledKeys = new Set(
    (appState.calendarEvents || [])
      .filter(ev => ev.userId === currentUser.id && ev.inspectionKey && (ev.date || "") >= todayStr)
      .map(ev => ev.inspectionKey)
  );

  container.innerHTML = `
    <div class="bento-card">
      <div class="card-head" style="margin-bottom:6px; align-items:center;">
        <div>
          <h3 class="card-title">${t("План-график обходов (контроль 30 дней)", "Tekşiruvlar rejasi (30 kunlik nazorat)")}</h3>
          <p class="card-sub">${t("Комнаты общежития и съёмные квартиры, не проверявшиеся более 30 дней", "30 kundan ortiq tekşirilmagan yotoqxona xonalari va ijara xonadonlar")}</p>
        </div>
        <div class="pill-tabs-sm" style="margin-top:0;">
          <button type="button" class="pill-sm ${inspectionPlanFilter === 'all' ? 'active' : ''}" onclick="inspectionPlanFilter='all'; renderInspectionPlanWidget()">${t("Все", "Barçasi")} (${overdueItems.length})</button>
          <button type="button" class="pill-sm ${inspectionPlanFilter === 'dorm' ? 'active' : ''}" onclick="inspectionPlanFilter='dorm'; renderInspectionPlanWidget()">${t("Общежитие", "Yotoqxona")} (${dormCnt})</button>
          <button type="button" class="pill-sm ${inspectionPlanFilter === 'rent' ? 'active' : ''}" onclick="inspectionPlanFilter='rent'; renderInspectionPlanWidget()">${t("Съемные кв.", "Ijara")} (${rentCnt})</button>
        </div>
      </div>
      <div class="inspection-plan-grid">
        ${filtered.slice(0, 12).map(it => {
          const isSched = scheduledKeys.has(it.targetKey);
          const statusTxt = it.daysSince === null
            ? t("Не проверялось", "Tekşirilmagan")
            : `${t("Прошло", "Ötdi")}: ${it.daysSince} ${t("дн.", "kun")}`;
          const safeTitle = it.title.replace(/'/g, "\\'");
          const safeSub = it.subtitle.replace(/'/g, "\\'");
          return `
            <div class="inspection-plan-item ${isSched ? 'scheduled' : (it.daysSince === null || it.daysSince > 60 ? 'critical' : '')}">
              <div style="min-width:0;">
                <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
                  <span class="badge-pill ${it.kind === 'rent' ? 'house' : ''}" style="font-size:10px; padding:2px 7px;">${it.kind === 'dorm' ? t("Общежитие", "Yotoqxona") : t("Аренда", "Ijara")}</span>
                  <strong style="font-size:13px;">${it.title}</strong>
                </div>
                <div class="st-meta" style="margin-top:3px; white-space:nowrap; overflow:hidden; text-overflow:ellipsis; max-width:210px;">${it.subtitle}</div>
                <div class="st-meta" style="color:${isSched ? '#059669' : '#d97706'}; font-weight:700; margin-top:2px;">${statusTxt}</div>
              </div>
              ${isSched
                ? `<span class="badge-pill house" style="flex-shrink:0;">${t("В календаре", "Taqvimda")}</span>`
                : `<button type="button" class="btn-export sm" style="flex-shrink:0;" onclick="addInspectionToCalendar('${it.kind}', '${it.targetKey}', '${safeTitle}', '${safeSub}')">+ ${t("В календарь", "Taqvimga")}</button>`}
            </div>
          `;
        }).join("")}
      </div>
    </div>
  `;
}

function addInspectionToCalendar(kind, targetKey, title, subtitle) {
  if (!currentUser) return;
  const d = new Date();
  d.setDate(d.getDate() + 1);
  const dateStr = d.toISOString().slice(0, 10);
  const prefix = kind === "dorm" ? t("Обход общежития", "Yotoqxona tekşiruvi") : t("Обход съемной квартиры", "Ijara xonadon tekşiruvi");

  appState.calendarEvents.unshift({
    id: `ev_insp_${Date.now()}_${Math.random().toString(36).slice(2, 5)}`,
    userId: currentUser.id,
    date: dateStr,
    time: "15:00",
    title: `${prefix}: ${title}`,
    desc: subtitle,
    color: kind === "dorm" ? "#2563eb" : "#10b981",
    inspectionKey: targetKey
  });
  saveState();
  renderInspectionPlanWidget();
  showToast(`${t("Обход запланирован в календаре на", "Tekşiruv taqvimga rejalashtirildi")}: ${dateStr}`);
}

// ==================== 3. ВРЕМЕННАЯ ЗАМЕНА ТЮТОРА (ОТПУСК / БОЛЬНИЧНЫЙ) ====================
function getActiveSubstitutedTutorIds(userId) {
  if (!userId || !appState || !Array.isArray(appState.tutorSubstitutions)) return [];
  const today = new Date().toISOString().slice(0, 10);
  return appState.tutorSubstitutions
    .filter(sub => sub && sub.toTutorId === userId && sub.fromDate <= today && sub.toDate >= today)
    .map(sub => sub.fromTutorId)
    .filter(Boolean);
}

function getEffectiveTutorIdsForUser(userId) {
  if (!userId) return [];
  return [...new Set([userId, ...getActiveSubstitutedTutorIds(userId)])];
}

let tutorSubDraft = { fromTutorId: "", toTutorId: "", reason: "Отпуск" };

function renderTutorSubstitutionsCard() {
  const wrap = document.getElementById("tutorSubstitutionsCard");
  if (!wrap) return;
  const today = new Date().toISOString().slice(0, 10);
  const list = (appState.tutorSubstitutions || []).filter(s => s.toDate >= today);
  if (!list.length) {
    wrap.innerHTML = "";
    return;
  }

  wrap.innerHTML = `
    <div class="bento-card">
      <div class="card-head" style="margin-bottom:10px;">
        <div>
          <h3 class="card-title">${t("Активные и запланированные замены тюторов", "Faol va rejalashtirilgan tyutor almaşinuvlari")}</h3>
          <p class="card-sub">${t("Группы автоматически вернутся основному тютору по окончании срока", "Muddat tugagandan söng guruhlar avtomatik ravishda asosiy tyutorga qaytadi")}</p>
        </div>
      </div>
      ${list.map(sub => {
        const fromU = (appState.users || []).find(u => u.id === sub.fromTutorId);
        const toU = (appState.users || []).find(u => u.id === sub.toTutorId);
        const isActive = sub.fromDate <= today && sub.toDate >= today;
        return `
          <div class="sub-banner-row">
            <div>
              <strong>${fromU ? fromU.name : sub.fromTutorId}</strong> → <strong>${toU ? toU.name : sub.toTutorId}</strong>
              <span class="badge-pill ${isActive ? 'house' : ''}" style="margin-left:6px;">${isActive ? t("Активна", "Faol") : t("Запланирована", "Rejalashtirilgan")}</span>
              <div class="st-meta" style="margin-top:3px;">${sub.fromDate} — ${sub.toDate} • ${sub.reason || ""}</div>
            </div>
            <button type="button" class="btn-export sm" data-del-trigger="1" onclick="deleteTutorSubstitution('${sub.id}', this)">${t("Завершить досрочно", "Muddatidan oldin yakunlaş")}</button>
          </div>
        `;
      }).join("")}
    </div>
  `;
}

function openTutorSubModal() {
  const tutors = (appState.users || []).filter(u => u.role === "tutor");
  if (tutors.length < 2) {
    showToast(t("Для замены нужно минимум 2 тютора", "Almaştiriş uçun kamida 2 ta tyutor kerak"));
    return;
  }
  tutorSubDraft = { fromTutorId: tutors[0].id, toTutorId: tutors[1].id, reason: "Отпуск" };
  const today = new Date().toISOString().slice(0, 10);
  const next2w = new Date(Date.now() + 14 * 86400000).toISOString().slice(0, 10);

  document.getElementById("tutorSubModalTitle").textContent = t("Временная замена тютора", "Tyutorni vaqtinça almaştiriş");
  document.getElementById("tutorSubModalBody").innerHTML = `
    <div class="form-group">
      <label class="form-label">${t("Кого заменить (основной тютор)", "Kimni almaştiriş (asosiy tyutor)")}</label>
      <div class="custom-select" id="subFromTutorWrap"></div>
    </div>
    <div class="form-group">
      <label class="form-label">${t("Кому временно передать группы", "Guruhlarni kimga vaqtinça ötkaziş")}</label>
      <div class="custom-select" id="subToTutorWrap"></div>
    </div>
    <div class="form-grid-2">
      <div class="form-group">
        <label class="form-label">${t("Дата начала", "Boşlaniş sanasi")}</label>
        <input type="date" id="subFromDate" class="form-input" value="${today}" />
      </div>
      <div class="form-group">
        <label class="form-label">${t("Дата окончания", "Tugaş sanasi")}</label>
        <input type="date" id="subToDate" class="form-input" value="${next2w}" />
      </div>
    </div>
    <div class="form-group" style="margin-bottom:0;">
      <label class="form-label">${t("Причина", "Sabab")}</label>
      <div class="custom-select" id="subReasonWrap"></div>
    </div>
  `;

  const tOpts = tutors.map(u => ({ value: u.id, label: `${u.name} (${u.groups || "—"})` }));
  const rOpts = [
    { value: "Отпуск", label: t("Отпуск", "Mehnat ta’tili") },
    { value: "Больничный", label: t("Больничный", "Kasallik varaqasi") },
    { value: "Командировка", label: t("Командировка", "Xizmat safari") },
    { value: "Другое", label: t("Другое", "Boşqa") }
  ];
  const renderSubSelects = () => {
    renderCustomSelect("subFromTutorWrap", tOpts, tutorSubDraft.fromTutorId, (v) => { tutorSubDraft.fromTutorId = v; renderSubSelects(); });
    renderCustomSelect("subToTutorWrap", tOpts, tutorSubDraft.toTutorId, (v) => { tutorSubDraft.toTutorId = v; renderSubSelects(); });
    renderCustomSelect("subReasonWrap", rOpts, tutorSubDraft.reason, (v) => { tutorSubDraft.reason = v; renderSubSelects(); });
  };
  renderSubSelects();
  document.getElementById("tutorSubModal").classList.remove("hidden");
}

function saveTutorSubstitution() {
  const fromDate = document.getElementById("subFromDate")?.value || "";
  const toDate = document.getElementById("subToDate")?.value || "";
  if (!tutorSubDraft.fromTutorId || !tutorSubDraft.toTutorId || tutorSubDraft.fromTutorId === tutorSubDraft.toTutorId) {
    showToast(t("Выберите двух разных тюторов", "Ikkita har xil tyutorni tanlang"));
    return;
  }
  if (!fromDate || !toDate || fromDate > toDate) {
    showToast(t("Укажите корректный период дат", "Töğri sana oralig‘ini kiriting"));
    return;
  }
  if (!Array.isArray(appState.tutorSubstitutions)) appState.tutorSubstitutions = [];
  appState.tutorSubstitutions.unshift({
    id: `sub_${Date.now()}`,
    fromTutorId: tutorSubDraft.fromTutorId,
    toTutorId: tutorSubDraft.toTutorId,
    fromDate,
    toDate,
    reason: tutorSubDraft.reason,
    createdAt: Date.now()
  });
  saveState();
  closeModal("tutorSubModal");
  renderTutorSubstitutionsCard();
  showToast(t("Временная замена тютора оформлена", "Vaqtinça tyutor almaştiriş rasmiylaştirildi"));
}

function deleteTutorSubstitution(subId, btnEl) {
  askConfirmDelete(btnEl, () => {
    appState.tutorSubstitutions = (appState.tutorSubstitutions || []).filter(s => s.id !== subId);
    saveState();
    renderTutorSubstitutionsCard();
    showToast(t("Замена завершена, группы возвращены основному тютору", "Almaştiriş yakunlandi, guruhlar asosiy tyutorga qaytarildi"));
  }, t("Завершить замену досрочно?", "Almaştirişni muddatidan oldin yakunlaysizmi?"));
}

// ==================== 4. «КОРЗИНА» (ВОССТАНОВЛЕНИЕ УДАЛЁННОГО НА 30 ДНЕЙ) ====================
let trashBinFilter = "all";
let trashBinSearch = "";

function moveToTrash(type, storeKey, item, title, subtitle, ownerId) {
  if (!item) return;
  if (!Array.isArray(appState.trash)) appState.trash = [];
  appState.trash.unshift({
    id: `tr_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
    type,
    storeKey,
    title: String(title || "—"),
    subtitle: String(subtitle || ""),
    ownerId: ownerId || (currentUser ? currentUser.id : ""),
    deletedBy: currentUser ? currentUser.name : "—",
    deletedAt: Date.now(),
    item: JSON.parse(JSON.stringify(item))
  });
}

function openTrashBinModal() {
  trashBinFilter = "all";
  trashBinSearch = "";
  document.getElementById("trashBinModalTitle").textContent = t("Корзина (хранение 30 дней)", "Savatça (30 kun saqlanadi)");
  const emptyBtn = document.getElementById("trashEmptyAllBtn");
  if (emptyBtn) emptyBtn.textContent = t("Очистить корзину", "Savatçani tozalaş");
  renderTrashBinBody();
  document.getElementById("trashBinModal").classList.remove("hidden");
}

function renderTrashBinBody() {
  const body = document.getElementById("trashBinModalBody");
  if (!body) return;
  const allTrash = appState.trash || [];
  let list = allTrash;
  if (trashBinFilter === "student") list = list.filter(x => x.type === "student");
  else if (trashBinFilter === "telegram") list = list.filter(x => x.type === "telegram");
  else if (trashBinFilter === "diaries") list = list.filter(x => x.type !== "student" && x.type !== "telegram");

  const q = trashBinSearch.trim().toLowerCase();
  if (q) {
    list = list.filter(x => `${x.title} ${x.subtitle} ${x.deletedBy}`.toLowerCase().includes(q));
  }

  const typeLabel = (tp) => {
    const map = {
      student: t("Студент", "Talaba"),
      telegram: "Telegram",
      monitoring: t("Мониторинг", "Monitoring"),
      parents: t("Родители", "Ota-onalar"),
      dorm: t("Общежитие", "Yotoqxona"),
      rent: t("Аренда", "Ijara"),
      psych: t("Психолог", "Psixolog"),
      preventive: t("Инспектор", "Inspektor"),
      sport: t("Спорт-клуб", "Sport klubi"),
      dorm_pedagogue: t("Педагог ТТЖ", "TTJ pedagogi"),
      womens_council: t("Женсовет", "Xotin-qizlar kengaşi")
    };
    return map[tp] || tp;
  };

  body.innerHTML = `
    <div style="display:flex; flex-wrap:wrap; align-items:center; justify-content:space-between; gap:8px; margin-bottom:12px;">
      <div class="pill-tabs-sm" style="margin-top:0;">
        <button type="button" class="pill-sm ${trashBinFilter === 'all' ? 'active' : ''}" onclick="trashBinFilter='all'; renderTrashBinBody()">${t("Все", "Barçasi")} (${allTrash.length})</button>
        <button type="button" class="pill-sm ${trashBinFilter === 'student' ? 'active' : ''}" onclick="trashBinFilter='student'; renderTrashBinBody()">${t("Студенты", "Talabalar")}</button>
        <button type="button" class="pill-sm ${trashBinFilter === 'telegram' ? 'active' : ''}" onclick="trashBinFilter='telegram'; renderTrashBinBody()">Telegram</button>
        <button type="button" class="pill-sm ${trashBinFilter === 'diaries' ? 'active' : ''}" onclick="trashBinFilter='diaries'; renderTrashBinBody()">${t("Дневники", "Kundaliklar")}</button>
      </div>
      <input type="text" class="form-input" style="width:220px; height:34px; font-size:12.5px;" placeholder="${t("Поиск в корзине...", "Savatçadan qidiriş...")}" value="${trashBinSearch.replace(/"/g, '&quot;')}" oninput="trashBinSearch=this.value; renderTrashBinBody()" />
    </div>
    ${list.length ? list.map(tr => {
      const daysLeft = Math.max(0, 30 - Math.floor((Date.now() - (tr.deletedAt || Date.now())) / 86400000));
      const delDate = new Date(tr.deletedAt || Date.now()).toLocaleDateString();
      return `
        <div class="trash-item-row">
          <div style="min-width:0; flex:1;">
            <div style="display:flex; align-items:center; gap:6px; flex-wrap:wrap;">
              <span class="badge-pill">${typeLabel(tr.type)}</span>
              <strong style="font-size:13.5px;">${tr.title}</strong>
            </div>
            ${tr.subtitle ? `<div class="st-meta" style="margin-top:2px;">${tr.subtitle}</div>` : ""}
            <div class="st-meta" style="margin-top:2px;">${t("Удалено", "Öçirilgan")}: ${delDate} (${tr.deletedBy}) • ${t("Осталось", "Qoldi")}: ${daysLeft} ${t("дн.", "kun")}</div>
          </div>
          <div style="display:flex; align-items:center; gap:6px; flex-shrink:0;">
            <button type="button" class="btn-orange sm" onclick="restoreFromTrash('${tr.id}')">${t("Восстановить", "Tiklaş")}</button>
            <button type="button" class="btn-del-icon" data-del-trigger="1" onclick="permanentlyDeleteTrashItem('${tr.id}', this)" title="${t("Удалить навсегда", "Butunlay öçiriş")}">×</button>
          </div>
        </div>
      `;
    }).join("") : `<div class="empty-state" style="padding:32px 16px;">${t("Корзина пуста.", "Savatça böş.")}</div>`}
  `;
}

function restoreFromTrash(trashId) {
  const entry = (appState.trash || []).find(x => x.id === trashId);
  if (!entry || !entry.item || !entry.storeKey) return;
  if (!Array.isArray(appState[entry.storeKey])) appState[entry.storeKey] = [];
  appState[entry.storeKey].unshift(entry.item);
  appState.trash = (appState.trash || []).filter(x => x.id !== trashId);
  saveState();
  if (entry.ownerId) syncSpecificTutorFolder(entry.ownerId);
  logAuditAction("student_edit", entry.title, t("Восстановлено из корзины", "Savatçadan tiklandi"));
  renderTrashBinBody();
  renderAllViews();
  showToast(t("Запись успешно восстановлена", "Yozuv muvaffaqiyatli tiklandi"));
}

function permanentlyDeleteTrashItem(trashId, btnEl) {
  askConfirmDelete(btnEl, () => {
    appState.trash = (appState.trash || []).filter(x => x.id !== trashId);
    saveState();
    renderTrashBinBody();
    renderUsersAdminTable();
    showToast(t("Удалено безвозвратно", "Butunlay öçirildi"));
  }, t("Удалить навсегда без возможности восстановления?", "Tiklab bölmaydigan qilib butunlay öçirasizmi?"));
}

function emptyTrashBin(btnEl) {
  if (!(appState.trash || []).length) return;
  askConfirmDelete(btnEl, () => {
    appState.trash = [];
    saveState();
    renderTrashBinBody();
    renderUsersAdminTable();
    showToast(t("Корзина очищена", "Savatça tozalandi"));
  }, t("Очистить всю корзину навсегда?", "Butun savatçani tozalaysizmi?"));
}


// ==================== СВОРАЧИВАНИЕ ВИДЖЕТОВ НА ДАШБОРДЕ (ТОЛЬКО АДМИН И РУКОВОДСТВО) ====================
function getCollapsedWidgetsSet() {
  if (!currentUser) return new Set();
  try {
    const raw = localStorage.getItem(`mytutors_collapsed_widgets_${currentUser.id}`);
    if (raw) {
      const arr = JSON.parse(raw);
      if (Array.isArray(arr)) return new Set(arr);
    }
  } catch (_) {}
  return new Set();
}

function saveCollapsedWidgetsSet(setObj) {
  if (!currentUser) return;
  try {
    localStorage.setItem(`mytutors_collapsed_widgets_${currentUser.id}`, JSON.stringify([...setObj]));
  } catch (_) {}
}

function getAllLeadershipWidgetIds() {
  return [
    "dash_chart_activity",
    "dash_chart_dist",
    "attentionAlertsContainer",
    "birthdaysWidgetContainer",
    "visitPhotosFeedContainer",
    "inspectionPlanContainer",
    "riskTrafficLightContainer",
    "tutorKpiRatingContainer",
    "kpiHistoryChartContainer"
  ];
}

function toggleDashboardWidget(widgetId) {
  if (!isLeadershipRole()) return;
  const setObj = getCollapsedWidgetsSet();
  if (setObj.has(widgetId)) setObj.delete(widgetId);
  else setObj.add(widgetId);
  saveCollapsedWidgetsSet(setObj);

  const card = document.querySelector(`.dash-widget-card[data-widget-id="${widgetId}"]`);
  if (card) {
    const isCol = setObj.has(widgetId);
    card.classList.toggle("dash-widget-collapsed", isCol);
    const btn = card.querySelector(".dash-widget-toggle-btn");
    if (btn) {
      const tip = isCol ? t("Развернуть виджет", "Vidjetni yoyiş") : t("Свернуть виджет", "Vidjetni yiğib qöyiş");
      if (btn.hasAttribute("data-smart-title")) btn.setAttribute("data-smart-title", tip);
      else btn.setAttribute("title", tip);
    }
    if (!isCol && (widgetId === "dash_chart_activity" || widgetId === "dash_chart_dist" || widgetId === "kpiHistoryChartContainer")) {
      setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    }
  }
  updateToggleAllWidgetsBtnUI();
}

function toggleAllDashboardWidgets() {
  if (!isLeadershipRole()) return;
  const visibleCards = [...document.querySelectorAll("#view-dashboard .dash-widget-card[data-widget-id]")];
  const visibleIds = visibleCards.map(c => c.getAttribute("data-widget-id")).filter(Boolean);
  if (!visibleIds.length) return;

  const setObj = getCollapsedWidgetsSet();
  const allCollapsed = visibleIds.every(id => setObj.has(id));
  if (allCollapsed) {
    visibleIds.forEach(id => setObj.delete(id));
  } else {
    visibleIds.forEach(id => setObj.add(id));
  }
  saveCollapsedWidgetsSet(setObj);

  visibleCards.forEach(card => {
    const id = card.getAttribute("data-widget-id");
    const isCol = setObj.has(id);
    card.classList.toggle("dash-widget-collapsed", isCol);
    const btn = card.querySelector(".dash-widget-toggle-btn");
    if (btn) {
      const tip = isCol ? t("Развернуть виджет", "Vidjetni yoyiş") : t("Свернуть виджет", "Vidjetni yiğib qöyiş");
      if (btn.hasAttribute("data-smart-title")) btn.setAttribute("data-smart-title", tip);
      else btn.setAttribute("title", tip);
    }
  });

  if (allCollapsed) {
    setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
  }
  updateToggleAllWidgetsBtnUI();
}

function updateToggleAllWidgetsBtnUI() {
  const btn = document.getElementById("dashToggleAllWidgetsBtn");
  if (!btn) return;
  const visibleIds = [...document.querySelectorAll("#view-dashboard .dash-widget-card[data-widget-id]")]
    .map(c => c.getAttribute("data-widget-id")).filter(Boolean);
  const setObj = getCollapsedWidgetsSet();
  const allCollapsed = visibleIds.length > 0 && visibleIds.every(id => setObj.has(id));
  const lbl = btn.querySelector("span");
  if (lbl) {
    lbl.textContent = allCollapsed
      ? t("Развернуть виджеты", "Vidjetlarni yoyiş")
      : t("Свернуть виджеты", "Vidjetlarni yiğish");
  }
}

function attachCollapsibleToCard(cardEl, widgetId, fallbackTitle = "") {
  if (!cardEl) return;
  const setObj = getCollapsedWidgetsSet();
  const isCol = setObj.has(widgetId);
  cardEl.classList.add("dash-widget-card");
  cardEl.setAttribute("data-widget-id", widgetId);
  cardEl.classList.toggle("dash-widget-collapsed", isCol);

  // Удаляем старую кнопку если перерисовываем статичный блок (графики)
  const oldBtn = cardEl.querySelector(".dash-widget-toggle-btn");
  if (oldBtn) oldBtn.remove();

  const tip = isCol ? t("Развернуть виджет", "Vidjetni yoyiş") : t("Свернуть виджет", "Vidjetni yiğib qöyiş");
  const btn = document.createElement("button");
  btn.type = "button";
  btn.className = "dash-widget-toggle-btn";
  btn.setAttribute("title", tip);
  btn.innerHTML = `<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M6 9l6 6l6 -6"/></svg>`;
  btn.addEventListener("click", (e) => {
    e.stopPropagation();
    toggleDashboardWidget(widgetId);
  });

  const head = cardEl.querySelector(":scope > .card-head");
  if (head) {
    let rightWrap = head.querySelector(":scope > .dash-widget-head-right");
    if (!rightWrap) {
      rightWrap = document.createElement("div");
      rightWrap.className = "dash-widget-head-right";
      // Если справа уже есть блок кнопок (export-btns / visit-feed-controls), переносим его внутрь rightWrap
      const existingRight = head.children.length > 1 ? head.lastElementChild : null;
      if (existingRight && existingRight !== head.firstElementChild) {
        rightWrap.appendChild(existingRight);
      }
      head.appendChild(rightWrap);
    }
    rightWrap.appendChild(btn);

    const titleEl = head.querySelector(".card-title");
    if (titleEl && !titleEl.dataset.collapseBound) {
      titleEl.dataset.collapseBound = "1";
      titleEl.addEventListener("click", () => toggleDashboardWidget(widgetId));
    }
  } else {
    // Для карточек без .card-head (например, risk-strip-card)
    let miniHead = cardEl.querySelector(":scope > .dash-widget-mini-head");
    if (!miniHead) {
      miniHead = document.createElement("div");
      miniHead.className = "dash-widget-mini-head";
      const firstDiv = cardEl.firstElementChild;
      if (firstDiv && firstDiv.querySelector(".card-title")) {
        miniHead.appendChild(firstDiv);
      } else {
        const h3 = document.createElement("h3");
        h3.className = "card-title";
        h3.textContent = fallbackTitle || t("Виджет", "Vidjet");
        miniHead.appendChild(h3);
      }
      miniHead.style.width = "100%";
      cardEl.insertBefore(miniHead, cardEl.firstChild);
    }
    miniHead.appendChild(btn);
    if (!miniHead.dataset.collapseBound) {
      miniHead.dataset.collapseBound = "1";
      miniHead.addEventListener("click", (e) => {
        if (!e.target.closest("button")) toggleDashboardWidget(widgetId);
      });
    }
  }
}

function applyLeadershipCollapsibleWidgets() {
  const filtersBar = document.getElementById("dashboardFilters");
  const existingAllBtn = document.getElementById("dashToggleAllWidgetsBtn");

  if (!isLeadershipRole()) {
    if (existingAllBtn) existingAllBtn.remove();
    document.querySelectorAll("#view-dashboard .dash-widget-toggle-btn").forEach(el => el.remove());
    document.querySelectorAll("#view-dashboard .dash-widget-card").forEach(el => {
      el.classList.remove("dash-widget-card", "dash-widget-collapsed");
    });
    return;
  }

  // Добавляем кнопку «Свернуть / Развернуть виджеты» в панель фильтров дашборда
  if (filtersBar && !existingAllBtn) {
    const allBtn = document.createElement("button");
    allBtn.type = "button";
    allBtn.id = "dashToggleAllWidgetsBtn";
    allBtn.className = "btn-export";
    allBtn.style.height = "40px";
    allBtn.onclick = toggleAllDashboardWidgets;
    allBtn.innerHTML = `
      <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l10 0"/></svg>
      <span>${t("Свернуть виджеты", "Vidjetlarni yiğish")}</span>
    `;
    filtersBar.appendChild(allBtn);
  }

  // 1. Два графика в .charts-grid
  const chartCards = document.querySelectorAll("#view-dashboard .charts-grid > .bento-card");
  if (chartCards[0]) attachCollapsibleToCard(chartCards[0], "dash_chart_activity");
  if (chartCards[1]) attachCollapsibleToCard(chartCards[1], "dash_chart_dist");

  // 2. Все динамические контейнеры виджетов
  const dynamicContainers = [
    { id: "attentionAlertsContainer", title: t("Требует внимания", "E’tibor talab qiladi") },
    { id: "birthdaysWidgetContainer", title: t("Дни рождения", "Tuğilgan kunlar") },
    { id: "visitPhotosFeedContainer", title: t("Лента фото обходов", "Tekşiruv rasmlari lentasi") },
    { id: "inspectionPlanContainer", title: t("План-график обходов", "Tekşiruvlar reja-grafigi") },
    { id: "riskTrafficLightContainer", title: t("Индекс риска студентов", "Talabalar xavf indeksi") },
    { id: "tutorKpiRatingContainer", title: t("KPI-рейтинг тюторов", "Tyutorlar KPI reytingi") },
    { id: "kpiHistoryChartContainer", title: t("История KPI по месяцам", "Oylar böyiça KPI tarixi") }
  ];

  dynamicContainers.forEach(item => {
    const wrap = document.getElementById(item.id);
    if (!wrap || !wrap.innerHTML.trim()) return;
    let card = wrap.querySelector(":scope > .bento-card");
    if (!card) {
      // Если виджет (например, attentionAlertsContainer) рендерит сетку напрямую без .bento-card, оборачиваем в .bento-card
      const innerNodes = [...wrap.childNodes];
      card = document.createElement("div");
      card.className = "bento-card";
      innerNodes.forEach(n => card.appendChild(n));
      wrap.appendChild(card);
    }
    attachCollapsibleToCard(card, item.id, item.title);
  });

  updateToggleAllWidgetsBtnUI();
}
