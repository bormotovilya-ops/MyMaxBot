import 'dotenv/config';
import { Bot, Keyboard } from './index.js';

const token = process.env.BOT_TOKEN;
if (!token) {
  throw new Error('BOT_TOKEN не задан. Создайте файл .env на основе .env.example и укажите токен.');
}

const bot = new Bot(token);

// ============== ЗАГЛУШКИ: подставьте свои тексты и ссылки ==============

/** Приветственное сообщение при /start */
const WELCOME_TEXT = 'Привет! Это моя визитка. Выберите раздел:';

/** Текст раздела "Обо мне" */
const ABOUT_TEXT = 'Я — Илья Бормотов, IT-интегратор. Помогаю экспертам масштабировать их смыслы через грамотную и актуальную инженерию процессов.';

/** Текст раздела "Мой бизнес" */
const BUSINESS_TEXT = 'Создаю информационные системы для автоматизации бизнес-процессов, повышая эффективность и упрощая задачи клиентов.';

/** Текст раздела "Контакты" */
const CONTACTS_TEXT = `Контакты
📞
Телефон:
+7 (999) 123-77-88
📧
Email:
bormotovilya@gmail.com`;

/** Ссылка на сайт (кнопка "🌐 Сайт") */
const SITE_URL = 'https://www.spacegrowth.ru';

/** Ссылка на ваш профиль в Max для кнопки "💬 Написать мне" (только http/https) */
const PROFILE_URL = 'https://max.ru/u/f9LHodD0cOIBWx2XthV2WbVLq9c9sXbNuTpKXzgbMZssDvHlr06GJ7xU6Ig';

// ============== Клавиатуры ==============

// intent в API только 'default' | 'positive' | 'negative'; маршрутизация по payload в bot.action()

/** Кнопка "Назад" в главное меню */
const backButton = [
  Keyboard.button.callback('⬅️ Назад', 'main_menu'),
];

/** Главное меню: Обо мне, Бизнес, Контакты + ссылки Сайт и Написать мне */
const mainMenuKeyboard = Keyboard.inlineKeyboard([
  [Keyboard.button.callback('🙋‍♂️ Обо мне', 'about')],
  [Keyboard.button.callback('💼 Мой бизнес', 'business')],
  [Keyboard.button.callback('📞 Контакты', 'contacts')],
  [Keyboard.button.link('🌐 Сайт', SITE_URL)],
  [Keyboard.button.link('💬 Написать мне', PROFILE_URL)],
]);

/** Клавиатура только с кнопкой "Назад" (для разделов Обо мне / Бизнес / Контакты) */
const backOnlyKeyboard = Keyboard.inlineKeyboard([backButton]);

// ============== Команда /start ==============

bot.api.setMyCommands([
  { name: 'start', description: 'Открыть визитку' },
]);

bot.command('start', (ctx) => {
  // Чтобы добавить фото/QR к приветствию: загрузите изображение через API, получите token
  // и добавьте в attachments: [new ImageAttachment({ token }), mainMenuKeyboard]
  return ctx.reply(WELCOME_TEXT, { attachments: [mainMenuKeyboard] });
});

// ============== Обработка нажатий (Callback) ==============

/** При нажатии "Обо мне" — меняем сообщение на текст раздела и кнопку "Назад" */
bot.action('about', (ctx) => {
  return ctx.answerOnCallback({
    message: {
      text: ABOUT_TEXT,
      attachments: [backOnlyKeyboard],
    },
  });
});

/** При нажатии "Мой бизнес" */
bot.action('business', (ctx) => {
  return ctx.answerOnCallback({
    message: {
      text: BUSINESS_TEXT,
      attachments: [backOnlyKeyboard],
    },
  });
});

/** При нажатии "Контакты" */
bot.action('contacts', (ctx) => {
  return ctx.answerOnCallback({
    message: {
      text: CONTACTS_TEXT,
      attachments: [backOnlyKeyboard],
    },
  });
});

/** При нажатии "Назад" — возвращаем главное меню */
bot.action('main_menu', (ctx) => {
  return ctx.answerOnCallback({
    message: {
      text: WELCOME_TEXT,
      attachments: [mainMenuKeyboard],
    },
  });
});

bot.start();
