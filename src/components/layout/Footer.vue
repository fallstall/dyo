<template>
  <footer class="footer-cnt">
    <div class="footer-inner">
      <div class="logo-sub">
        <RouterLink class="brand" to="/" aria-label="Дом у Озера — главная">
          <img src="@/assets/images/logo-white.png" alt="" width="82" height="43">
          <span>Дом у Озера</span>
        </RouterLink>
        <p>Деревня Ваганьково, Нижегородская область</p>
      </div>

      <nav class="footer-nav" aria-label="Разделы сайта">
        <ul v-for="column in 3" :key="column">
          <li><RouterLink to="/houses">Домики</RouterLink></li>
          <li><RouterLink to="/gallery">Галерея</RouterLink></li>
          <li><button type="button" commandfor="booking" command="show-modal">Бронирование</button></li>
        </ul>
      </nav>

      <div class="socials">
        <a href="https://vk.ru/domyozeraa" target="_blank" rel="noopener noreferrer">ВКонтакте ↗</a>
        <a href="https://www.instagram.com/dom_y_ozera_nn/" target="_blank" rel="noopener noreferrer">Instagram ↗</a>
      </div>
    </div>
  </footer>
</template>

<style scoped lang="scss">
.footer-cnt {
  background: var(--color-footer);
  color: #fff9f0;
  font: 500 24px/1 var(--font-inter);
  width: 100%;
}

.footer-inner {
  width: 100%;
  max-width: 1920px;
  min-height: 265px;
  margin-inline: auto;
  padding: 22px 3.9% 34px 2.08%;
  display: grid;
  grid-template-columns: 25.54% 41.38% 1fr;
}

.brand {
  display: inline-flex;
  align-items: flex-start;
  gap: 9px;
  font: 400 39px/48px var(--font-playfair-display);
  letter-spacing: -0.9px;

  img {
    width: 82px;
    height: 43px;
    object-fit: contain;
    margin-top: 2px;
  }
}

.logo-sub p {
  margin-top: 6px;
  font: 400 14px/22px var(--font-inter);
  color: #c8cfbb;
}

.footer-nav {
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-self: start;
  margin-top: 75px;

  ul {
    display: grid;
    gap: 22px;
  }
}

.socials {
  align-self: end;
  justify-self: end;
  width: min(100%, 410px);
  display: flex;
  justify-content: space-between;
  padding-right: 6px;
}

.footer-cnt :is(a, button):hover { text-decoration: underline; }
.footer-cnt a:focus-visible { outline: 2px solid currentColor; outline-offset: 4px; }

@media (max-width: 1500px) {
  .footer-inner { grid-template-columns: 29% 42% 1fr; }
  .footer-cnt { font-size: clamp(15px, 1.32vw, 22px); }
  .brand { font-size: clamp(26px, 2.4vw, 36px); }
  .brand img { width: 65px; }
  .socials { width: auto; gap: clamp(16px, 3vw, 48px); }
}

@media (max-width: 1140px) {
  .footer-inner {
    grid-template-columns: 1fr auto;
    gap: 26px;
    min-height: auto;
    padding: 26px 24px;
  }

  .footer-nav {
    grid-template-columns: 1fr;
    margin: 0;
    ul { gap: 14px; }
    ul ~ ul { display: none; }
  }

  .socials { grid-column: 1 / -1; justify-self: start; padding: 0; }
}

@media (max-width: 560px) {
  .footer-inner { grid-template-columns: 1fr; padding: 24px 20px; }
  .brand { font-size: 28px; }
  .socials { gap: 24px; }
}
</style>