<script setup>
import { onMounted, ref } from "vue";
import ProductCard from "./components/ProductCard.vue";

function generateRandomArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }

  return arr;
}

// cards
const count = ref(40);
const openedCards = ref(0);
const randomArray = ref([]);
const arr = [1, 1, 2, 2, 3, 3, 4, 4, 5, 5, 6, 6, 7, 7, 8, 8];

onMounted(() => {
  randomArray.value = generateRandomArray(arr);
});

// timer
const timer = ref(null);
const minutes = ref(null);
const seconds = ref(null);
const isEnded = ref(null);
const endDate = ref(null);
const gameTimer = ref("20:00");

const updateRemaining = async (distance) => {
  minutes.value = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
  seconds.value = Math.floor((distance % (1000 * 60)) / 1000);

  gameTimer.value = `${minutes.value == 0 ? "00" : minutes.value}:${
    seconds.value == 0 ? "00" : seconds.value
  }`;
};

const tick = async () => {
  const currentTime = new Date();
  const distance = Math.max(endDate.value - currentTime, 0);
  updateRemaining(distance);

  if (distance === 0) {
    clearInterval(timer);
    isEnded.value = true;
    resetGameBtn.value = true;
  }
};

// card click
let firstCard = null;
let secondCard = null;
// reset button
const resetGameBtn = ref(false);

const openCard = async (e) => {
  if (firstCard && secondCard) return;

  const card = e.target.closest(".flip-card");
  if (!card || card.classList.contains("exact-active")) return;

  if (count.value === 40) {
    endDate.value = new Date(Date.now() + 20 * 60 * 1000);
    await tick();
    timer.value = setInterval(tick, 1000);
  }

  if (count.value <= 0 || isEnded.value) {
    alert("شما شکست خوردید!");
    resetGameBtn.value = true;
    return;
  }

  // open card
  count.value -= 1;
  card.classList.toggle("active");

  if (!firstCard) firstCard = card;
  else secondCard = card;

  if (firstCard && secondCard) {
    if (firstCard.dataset.value === secondCard.dataset.value) {
      firstCard.classList.add("exact-active");
      secondCard.classList.add("exact-active");

      openedCards.value += 1;
    }

    setTimeout(() => {
      firstCard.classList.remove("active");
      secondCard.classList.remove("active");
      firstCard = null;
      secondCard = null;

      if (openedCards.value >= 8) {
        clearInterval(timer.value);
        resetGameBtn.value = true;
        alert("اتمام بازی با موفقیت");
      }
    }, 1000);
    clearTimeout();
  }
};

const startAgain = () => {
  count.value = 40;
  seconds.value = 0;
  minutes.value = 20;
  timer.value = null;
  endDate.value = null;
  openedCards.value = 0;
  clearInterval(timer.value);
  gameTimer.value = `20:00`;
  randomArray.value = [];

  setTimeout(() => {
    randomArray.value = generateRandomArray(arr);
  }, 300);
};
</script>

<template>
  <main class="h-full flex items-center">
    <article class="container flex-1">
      <h1 class="mb-4">بازی "پیدا کردن محصولات یکسان"</h1>

      <h2 class="mb-2">قوانین بازی</h2>

      <ul class="grid gap-4 list-circle pr-4">
        <li>
          <p>بازی با اولین کلیک روی هر مربع آغاز می‌شود.</p>
        </li>
        <li>
          <p>با اولین کلیک، تایمر شروع به کار می‌کند.</p>
        </li>
        <li>
          <p>
            هر بار روی یک مربع کلیک می‌شود، تعداد حرکت‌ها یک واحد کاهش می‌یابد.
          </p>
        </li>
        <li>
          <p>
            تعداد حرکت‌ها محدود است و تمام شدن آن قبل از پیدا کردن تمام جفت‌ها
            باعث باخت می‌شود.
          </p>
        </li>
        <li>
          <p>
            گر تصاویر یکسان باشند:
            <br />
            هر دو مربع ثابت می‌مانند و دیگر نمی‌توانند برگردند.
          </p>
        </li>
        <li>
          <p>
            گر تصاویر متفاوت باشند:
            <br />
            بعد از یک ثانیه هر دو مربع به حالت اول (تصویر مخفی) بازمی‌گردند. در
            هر صورت ۲ واحد از تعداد حرکت‌ها کم می‌شود.
          </p>
        </li>
        <li>
          <p>
            پایان بازی با موفقیت: اگر همه جفت‌ها قبل از اتمام زمان و تعداد
            حرکت‌ها پیدا شوند.
          </p>
        </li>
        <li>
          <p>
            پایان بازی با شکست: اگر زمان یا تعداد حرکت‌ها به پایان برسد و تمام
            جفت‌ها پیدا نشده باشند.
          </p>
        </li>
      </ul>
    </article>

    <div class="bg-game-container container h-full items-center grid">
      <section class="game-container">
        <div class="flex justify-between">
          <h3>
            تعداد حرکات:
            <span class="moves-counter">{{ count }}</span>
          </h3>

          <h3>
            زمان:
            <span class="game-timer"> {{ gameTimer }}</span>
          </h3>
        </div>

        <ul class="game-match-products">
          <li
            v-for="(item, index) in randomArray"
            :key="index"
            :data-value="item"
            @click="openCard($event)"
            class="product-box flip-card"
          >
            <ProductCard :product-id="item" :product-index="index" />
          </li>
        </ul>

        <button
          id="reset-game"
          @click="startAgain"
          v-show="resetGameBtn"
          class="btn btn-warning"
        >
          شروع دوباره
        </button>
      </section>
    </div>
  </main>
</template>
