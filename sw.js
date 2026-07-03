const cacheName = "hamster-bookkeeping-v85";
const coreAssets = [
  "./",
  "./index.html",
  "./styles.css",
  "./app.js",
  "./manifest.json",
  "./assets/hamster-mascot/app/app-icon-1024.png",
  "./assets/hamster-mascot/app/app-icon-512.png",
  "./assets/hamster-mascot/app/app-icon-192.png",
  "./assets/hamster-mascot/app/app-icon-180.png",
  "./assets/ui/nav-money-pouch-plus.png",
  "./assets/hamster-mascot/app/soft-toy-hamster-ui.webp",
  "./assets/hamster-mascot/app/soft-toy-hamster-ui.png",
  "./assets/hamster-mascot/app/soft-toy-hamster-happy.png",
  "./assets/category-icons/hamster-world/512/bank.png",
  "./assets/category-icons/hamster-world/512/bills.png",
  "./assets/category-icons/hamster-world/512/cash.png",
  "./assets/category-icons/hamster-world/512/communication.png",
  "./assets/category-icons/hamster-world/512/clothes.png",
  "./assets/category-icons/hamster-world/512/credit-card.png",
  "./assets/category-icons/hamster-world/512/credit-card-v2.png",
  "./assets/category-icons/hamster-world/512/daily.png",
  "./assets/category-icons/hamster-world/512/delivery.png",
  "./assets/category-icons/hamster-world/512/entertainment.png",
  "./assets/category-icons/hamster-world/512/financial-planning.png",
  "./assets/category-icons/hamster-world/512/food.png",
  "./assets/category-icons/hamster-world/512/food-meal.png",
  "./assets/category-icons/hamster-world/512/fitness.png",
  "./assets/category-icons/hamster-world/512/gift.png",
  "./assets/category-icons/hamster-world/512/gift-money.png",
  "./assets/category-icons/hamster-world/512/housing.png",
  "./assets/category-icons/hamster-world/512/insurance.png",
  "./assets/category-icons/hamster-world/512/investment.png",
  "./assets/category-icons/hamster-world/512/learning.png",
  "./assets/category-icons/hamster-world/512/medical.png",
  "./assets/category-icons/hamster-world/512/other.png",
  "./assets/category-icons/hamster-world/512/part-time.png",
  "./assets/category-icons/hamster-world/512/pet.png",
  "./assets/category-icons/hamster-world/512/salary.png",
  "./assets/category-icons/hamster-world/512/savings.png",
  "./assets/category-icons/hamster-world/512/shopping.png",
  "./assets/category-icons/hamster-world/512/side-business.png",
  "./assets/category-icons/hamster-world/512/social.png",
  "./assets/category-icons/hamster-world/512/stock-profit.png",
  "./assets/category-icons/hamster-world/512/subscription.png",
  "./assets/category-icons/hamster-world/512/tax.png",
  "./assets/category-icons/hamster-world/512/transfer.png",
  "./assets/category-icons/hamster-world/512/transport.png",
  "./assets/category-icons/hamster-world/512/trip.png",
  "./assets/category-icons/hamster-world/512/utilities.png",
  "./assets/category-icons/hamster-world/512/beauty.png",
  "./assets/category-icons/hamster-world/512/coffee.png"
];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(cacheName).then((cache) => cache.addAll(coreAssets)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== cacheName).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  event.respondWith(
    caches.match(event.request).then((cached) =>
      cached || fetch(event.request).then((response) => {
        const copy = response.clone();
        caches.open(cacheName).then((cache) => cache.put(event.request, copy));
        return response;
      })
    )
  );
});
