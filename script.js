// How much cheaper than new a pre-owned piece has to be to count as a good deal
const dealCutoff = { Excellent: 25, Good: 35, Fair: 50 };

const form = document.getElementById("filters");
const designer = document.getElementById("designer");
const category = document.getElementById("category");
const condition = document.getElementById("condition");
const maxPrice = document.getElementById("maxPrice");
const sort = document.getElementById("sort");
const results = document.getElementById("results");
const count = document.getElementById("count");

function total(listing) {
  return listing.price + listing.shipping;
}

function dollars(amount) {
  return "$" + amount.toLocaleString("en-US");
}

function cheapest(listings) {
  if (listings.length === 0) return null;
  return listings.reduce((best, l) => (total(l) < total(best) ? l : best));
}

function percentOff(listing, newListing) {
  return Math.round((1 - total(listing) / total(newListing)) * 100);
}

function newOnly(product) {
  return product.listings.filter(l => l.condition === "New");
}

function usedOnly(product) {
  return product.listings.filter(l => l.condition !== "New");
}

// Savings between the cheapest new and cheapest pre-owned listing
function savings(product) {
  const lowNew = cheapest(newOnly(product));
  const lowUsed = cheapest(usedOnly(product));
  if (!lowNew || !lowUsed) return 0;
  return percentOff(lowUsed, lowNew);
}

function isDeal(listing, lowNew) {
  if (!lowNew || listing.condition === "New") return false;
  return percentOff(listing, lowNew) >= dealCutoff[listing.condition];
}

// The listings that fit the condition and price filters
function matching(product) {
  let list = product.listings;
  if (condition.value === "new") list = newOnly(product);
  if (condition.value === "used") list = usedOnly(product);
  if (maxPrice.value) list = list.filter(l => total(l) <= Number(maxPrice.value));
  return list;
}

function priceCell(label, listing) {
  return `<span><span class="small">${label}</span>${listing ? dollars(total(listing)) : "None"}</span>`;
}

function listingRow(listing, lowNew, lowest) {
  let note = "";
  if (lowNew && listing.condition !== "New") {
    note = `<span class="small">${percentOff(listing, lowNew)}% under new</span>`;
  }
  if (isDeal(listing, lowNew)) {
    note += `<span class="deal">Good deal</span>`;
  }
  const shipping = listing.shipping ? `+ ${dollars(listing.shipping)} shipping` : "free shipping";

  return `
    <tr>
      <td>${listing.store}</td>
      <td>${listing.condition}${note}</td>
      <td>${dollars(listing.price)}<span class="small">${shipping}</span></td>
      <td class="${listing === lowest ? "lowest" : ""}">${dollars(total(listing))}</td>
    </tr>`;
}

function productRow(product) {
  const lowNew = cheapest(newOnly(product));
  const lowUsed = cheapest(usedOnly(product));
  const hasDeal = matching(product).some(l => isDeal(l, lowNew));
  const listings = matching(product).sort((a, b) => total(a) - total(b));

  return `
    <details>
      <summary>
        <span class="piece">
          <span class="name">${product.name}</span>
          <span class="small">${product.designer}, ${product.color.toLowerCase()}</span>
        </span>
        ${priceCell("New", lowNew)}
        ${priceCell("Pre-owned", lowUsed)}
        <span class="deal">${hasDeal ? "Good deal" : ""}</span>
      </summary>
      <div class="listings">
        <table>
          <tr><th>Store</th><th>Condition</th><th>Price</th><th>Total</th></tr>
          ${listings.map(l => listingRow(l, lowNew, listings[0])).join("")}
        </table>
      </div>
    </details>`;
}

function update() {
  const list = products.filter(p =>
    (!designer.value || p.designer === designer.value) &&
    (!category.value || p.category === category.value) &&
    matching(p).length > 0
  );

  const price = p => total(cheapest(matching(p)));
  if (sort.value === "savings") list.sort((a, b) => savings(b) - savings(a));
  if (sort.value === "low") list.sort((a, b) => price(a) - price(b));
  if (sort.value === "high") list.sort((a, b) => price(b) - price(a));

  count.textContent = list.length === 1 ? "1 piece" : list.length + " pieces";
  results.innerHTML = list.length
    ? list.map(productRow).join("")
    : "<p>Nothing matches. Try a higher price or fewer filters.</p>";
}

function fillSelect(select, key) {
  const values = [...new Set(products.map(p => p[key]))].sort();
  values.forEach(value => select.add(new Option(value, value)));
}

fillSelect(designer, "designer");
fillSelect(category, "category");

form.addEventListener("input", update);
form.addEventListener("submit", e => e.preventDefault());
form.addEventListener("reset", () => setTimeout(update)); // wait for the fields to clear

update();
