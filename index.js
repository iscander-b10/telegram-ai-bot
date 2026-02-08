console.log("🚀 Запуск бота...");

// 1. Загружаем переменные окружения из .env файла
require('dotenv').config();

// 2. Проверяем, что токен есть
if (!process.env.BOT_TOKEN) {
  console.error("❌ ОШИБКА: BOT_TOKEN не найден в .env файле!");
  console.log("Создайте файл .env и добавьте: BOT_TOKEN=ваш_токен");
  process.exit(1); // Завершаем программу с ошибкой
}

// 3. Подключаем библиотеку Telegraf
const { Telegraf } = require('telegraf');

// 4. Создаем экземпляр бота
const bot = new Telegraf(process.env.BOT_TOKEN);

// 5. Обработчик команды /start
bot.start((ctx) => {
  console.log(`👤 Пользователь ${ctx.from.first_name} (ID: ${ctx.from.id}) запустил бота`);
  
  ctx.reply(
    `Привет, ${ctx.from.first_name}! 👋\n` +
    'Я твой первый телеграм-бот!\n' +
    'Просто напиши мне что-нибудь, и я отвечу!'
  );
});

// 6. Обработчик текстовых сообщений
bot.on('text', (ctx) => {
  const userMessage = ctx.message.text;
  const userName = ctx.from.first_name;
  
  console.log(`💬 ${userName} написал: "${userMessage}"`);
  
  // Простой эхо-ответ
  ctx.reply(`Вы написали: "${userMessage}"`);
});

// 7. Обработчик всех остальных сообщений (стикеры, фото, голосовые)
bot.on('message', (ctx) => {
  if (ctx.message.text) return; // Текстовые уже обработаны
  
  console.log(`📎 ${ctx.from.first_name} отправил ${ctx.messageType}`);
  ctx.reply('Пока что я понимаю только текст! 😊');
});

// 8. Обработчик команды /help
bot.help((ctx) => {
  ctx.reply(
    'Доступные команды:\n' +
    '/start - Начать диалог\n' +
    '/help - Помощь\n\n' +
    'Просто напиши любое сообщение, и я отвечу!'
  );
});

// 9. Обработчик ошибок
bot.catch((err, ctx) => {
  console.error(`⚠️ Ошибка для ${ctx.updateType}:`, err);
  ctx.reply('Упс! Произошла ошибка. Попробуйте еще раз.');
});

// 10. Запускаем бота
console.log('🔄 Запускаю бота...');
bot.launch()
  .then(() => {
    console.log('✅ Бот успешно запущен!');
    console.log('🤖 Перейдите в Telegram и напишите боту /start');
  })
  .catch((err) => {
    console.error('❌ Ошибка запуска бота:', err.message);
    console.log('Проверьте:');
    console.log('1. Правильный ли токен в .env файле?');
    console.log('2. Есть ли интернет-соединение?');
    process.exit(1);
  });

// 11. Graceful shutdown (корректное завершение при Ctrl+C)
process.once('SIGINT', () => {
  console.log('\n🛑 Останавливаю бота...');
  bot.stop('SIGINT');
  process.exit(0);
});

process.once('SIGTERM', () => {
  console.log('\n🛑 Останавливаю бота...');
  bot.stop('SIGTERM');
  process.exit(0);
});