import { initializeApp } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-app.js";
import { getFirestore, collection, getDocs, doc, getDoc } from "https://www.gstatic.com/firebasejs/10.12.5/firebase-firestore.js";
import { firebaseConfig } from "./firebase.js";

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);
const WHATSAPP_NUMBER = "918690510852";
const CART_KEY = "girdhara_cart_v1";
const $ = (id) => document.getElementById(id);
const escapeHtml = (value) => String(value ?? "").replace(/[&<>"']/g, (c) => ({
  "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
}[c]));
const imageUrl = (value) => {
  try { const u = new URL(String(value || ""), location.href); return u.protocol === "https:" || u.origin === location.origin ? u.href : ""; }
  catch { return ""; }
};
const getTitle = (p) => p.title || p.name || p.gu || "પ્રોડક્ટ";
const getImage = (p) => p.imageUrl || p.image || "";
const getPrice = (p) => p.price || "";
const getDescription = (p) => p.description || "";
function readCart() {
  try { const value = JSON.parse(localStorage.getItem(CART_KEY) || "[]"); return Array.isArray(value) ? value : []; }
  catch { return []; }
}
function writeCart(cart) { localStorage.setItem(CART_KEY, JSON.stringify(cart)); }
async function getProducts() {
  const snap = await getDocs(collection(db, "products"));
  return snap.docs.map((item) => ({ id: item.id, ...item.data() }))
    .filter((p) => p.active !== false)
    .sort((a,b) => (b.createdAt?.seconds || 0) - (a.createdAt?.seconds || 0));
}
function productCard(p) {
  const img = imageUrl(getImage(p));
  return `<article class="product-card">
    ${img ? `<img loading="lazy" src="${escapeHtml(img)}" alt="${escapeHtml(getTitle(p))}">` : ""}
    <div class="product-info"><h3>${escapeHtml(getTitle(p))}</h3>
    <p>${escapeHtml(getDescription(p))}</p>
    ${getPrice(p) ? `<strong>${escapeHtml(getPrice(p))}</strong>` : ""}
    </div>
    <a class="small-btn" href="product-details.html?id=${encodeURIComponent(p.id)}">વિગતો જુઓ</a>
    <button class="small-btn" type="button" data-add="${escapeHtml(p.id)}">કાર્ટમાં ઉમેરો</button>
  </article>`;
}
function addToCart(product) {
  const cart = readCart();
  const found = cart.find((item) => item.id === product.id);
  if (found) found.quantity = Math.min(99, (Number(found.quantity) || 1) + 1);
  else cart.push({ id: product.id, title: getTitle(product), price: getPrice(product), imageUrl: getImage(product), quantity: 1 });
  writeCart(cart);
  alert("પ્રોડક્ટ કાર્ટમાં ઉમેરાઈ.");
}
async function renderProducts() {
  const el = $("all-products");
  if (!el) return;
  try {
    const products = await getProducts();
    el.innerHTML = products.length ? products.map(productCard).join("") : '<p class="empty">હજુ પ્રોડક્ટ ઉમેરવામાં આવી નથી. કૃપા કરીને WhatsApp પર સંપર્ક કરો.</p>';
    el.querySelectorAll("[data-add]").forEach((button) => button.addEventListener("click", () => {
      const product = products.find((p) => p.id === button.dataset.add);
      if (product) addToCart(product);
    }));
  } catch (error) {
    console.error("Products load error:", error);
    el.innerHTML = '<p class="empty">પ્રોડક્ટ લોડ થઈ શકી નથી. Firebase Firestore Rules તપાસો અથવા WhatsApp પર સંપર્ક કરો.</p>';
  }
}
async function renderProductDetail() {
  const el = $("product-detail");
  if (!el) return;
  const id = new URLSearchParams(location.search).get("id");
  if (!id) { el.innerHTML = '<p class="empty">પ્રોડક્ટ પસંદ કરો. <a href="products.html">બધી પ્રોડક્ટ્સ જુઓ</a>.</p>'; return; }
  try {
    const snap = await getDoc(doc(db, "products", id));
    if (!snap.exists()) { el.innerHTML = '<p class="empty">આ પ્રોડક્ટ મળી નથી. <a href="products.html">બધી પ્રોડક્ટ્સ જુઓ</a>.</p>'; return; }
    const p = { id: snap.id, ...snap.data() };
    const img = imageUrl(getImage(p));
    el.innerHTML = `<div class="detail-layout">${img ? `<img src="${escapeHtml(img)}" alt="${escapeHtml(getTitle(p))}">` : ""}
      <div><span class="eyebrow">GIRDHARA FARM & DAIRY</span><h1>${escapeHtml(getTitle(p))}</h1>
      <p>${escapeHtml(getDescription(p))}</p>${getPrice(p) ? `<h2>${escapeHtml(getPrice(p))}</h2>` : ""}
      <button class="btn" id="detail-add" type="button">કાર્ટમાં ઉમેરો</button>
      <a class="btn btn-light" href="products.html">બધી પ્રોડક્ટ્સ</a></div></div>`;
    $("detail-add").addEventListener("click", () => addToCart(p));
  } catch (error) {
    console.error("Product detail error:", error);
    el.innerHTML = '<p class="empty">પ્રોડક્ટની વિગતો લોડ થઈ શકી નથી. Firebase Rules તપાસો.</p>';
  }
}
function renderCart() {
  const list = $("cart-items"), totalEl = $("cart-total");
  if (!list || !totalEl) return;
  const cart = readCart();
  if (!cart.length) {
    list.innerHTML = '<p class="empty">તમારો કાર્ટ ખાલી છે. <a href="products.html">પ્રોડક્ટ્સ જુઓ</a>.</p>';
    totalEl.textContent = "";
    return;
  }
  list.innerHTML = cart.map((item) => `<div class="cart-row"><div><strong>${escapeHtml(item.title)}</strong><div class="muted">${escapeHtml(item.price)}</div></div>
    <div><button type="button" data-minus="${escapeHtml(item.id)}">−</button> ${Number(item.quantity) || 1} <button type="button" data-plus="${escapeHtml(item.id)}">+</button>
    <button type="button" data-remove="${escapeHtml(item.id)}">દૂર કરો</button></div></div>`).join("");
  totalEl.textContent = "કુલ જથ્થો: " + cart.reduce((sum,item) => sum + (Number(item.quantity) || 1), 0);
  list.querySelectorAll("[data-minus]").forEach((b) => b.addEventListener("click", () => changeQuantity(b.dataset.minus, -1)));
  list.querySelectorAll("[data-plus]").forEach((b) => b.addEventListener("click", () => changeQuantity(b.dataset.plus, 1)));
  list.querySelectorAll("[data-remove]").forEach((b) => b.addEventListener("click", () => { writeCart(readCart().filter(x => x.id !== b.dataset.remove)); renderCart(); }));
}
function changeQuantity(id, delta) {
  const cart = readCart();
  const item = cart.find((x) => x.id === id);
  if (item) item.quantity = Math.max(0, Math.min(99, (Number(item.quantity) || 1) + delta));
  writeCart(cart.filter((x) => x.quantity > 0));
  renderCart();
}
function setupCheckout() {
  const button = $("whatsapp-checkout");
  if (!button) return;
  button.addEventListener("click", () => {
    const cart = readCart();
    const name = $("customer-name")?.value.trim() || "";
    const phone = $("customer-phone")?.value.trim() || "";
    const address = $("customer-address")?.value.trim() || "";
    if (!cart.length) { alert("તમારો કાર્ટ ખાલી છે."); return; }
    if (!name || !phone) { alert("કૃપા કરીને નામ અને મોબાઇલ નંબર લખો."); return; }
    const phoneDigits = phone.split("").filter((ch) => ch >= "0" && ch <= "9").join("");
    if (phoneDigits.length !== 10 || phoneDigits[0] < "6" || phoneDigits[0] > "9") {
      alert("કૃપા કરીને માન્ય 10 અંકનો ભારતીય મોબાઇલ નંબર લખો.");
      $("customer-phone")?.focus();
      return;
    }
    const lines = cart.map((p) => `• ${p.title} — જથ્થો: ${p.quantity} — ${p.price || "કિંમત પૂછો"}`);
    const message = ["નમસ્તે ગિરધારા ફાર્મ & ડેરી,", "મારે આ ઓર્ડર આપવો છે:", ...lines, `નામ: ${name}`, `મોબાઇલ: ${phone}`, `સરનામું: ${address || "પછી જણાવીશ"}`, "કૃપા કરીને ઉપલબ્ધતા અને અંતિમ કિંમત જણાવશો."].join("\n");
    window.open("https://wa.me/" + WHATSAPP_NUMBER + "?text=" + encodeURIComponent(message), "_blank", "noopener");
  });
}
$("year") && ($("year").textContent = new Date().getFullYear());
renderProducts();
renderProductDetail();
renderCart();
setupCheckout();
