# SEO для «Курса на Итаку»
Исходные тексты остаются в data.js и readings.js. Сборка создаёт статические HTML-страницы в dist/ и сохраняет интерактивную главную страницу.

Локальная сборка и проверка
    node scripts/build-seo.cjs
    node scripts/test-seo.cjs
    python3 -m http.server 8080 --directory dist

Откройте http://localhost:8080/. Для Vercel предусмотрен vercel.json с командой сборки и каталогом dist. Каталог dist не нужно коммитить.

После публикации проверьте /pismo-synu/, /biblioteka/, /robots.txt и /sitemap.xml. Подтвердите ресурс https://na-itaku.vercel.app/ в Google Search Console и отправьте sitemap.xml. Старые ссылки с # продолжают открывать интерактивную версию на главной.
