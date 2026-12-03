const byId = (id) => document.getElementById(id);
const fields = Object.keys(profileFields);
let profiles = structuredClone(demoProfiles);
let own = profiles[0];
let other;
let shared = [];

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function selectProfile(id) {
  return profiles.find((profile) => profile.id === id);
}

function updateDirectory() {
  const directory = byId("people");
  directory.replaceChildren();
  for (const profile of profiles.filter((entry) => entry !== own)) {
    const button = element("button", "", "person secondary");
    button.type = "button";
    button.setAttribute("aria-pressed", String(other === profile));
    const avatar = element("span", profile.name.split(" ").map((part) => part[0]).join(""), "avatar");
    avatar.setAttribute("aria-hidden", "true");
    const label = element("span", profile.name);
    const interests = profile.restricted.includes("interests") ? "" : profile.fields.interests;
    label.append(element("small", interests ? `${profile.id} · ${interests}` : profile.id));
    button.append(avatar, label);
    button.addEventListener("click", () => explore(profile));
    const item = element("li");
    item.append(button);
    directory.append(item);
  }
}

function isGuidedPair() {
  return own.id === "P017" && other.id === "P024" && !own.edited && !other.edited;
}

function localInsights(allowed) {
  const ownInterests = own.fields.interests.toLowerCase().split(/[,;]+/).map((item) => item.trim().replace(/\.$/, ""));
  const otherInterests = allowed.includes("interests") ? other.fields.interests.toLowerCase() : "";
  const overlap = ownInterests.find((item) => item.length > 3 && otherInterests.includes(item));
  const cards = overlap
    ? [["Shared interest", `Both profiles mention ${overlap}. Ask how each person approaches it.`, ["own:interests", "other:interests"]]]
    : [["Shared interest", "There is no clear shared term in the available interest fields. Ask what each person is curious about.", []]];
  const field = shared[0] ?? (allowed.includes("interests") && other.fields.interests ? "interests" : allowed[0]);
  if (field) {
    const label = profileFields[field].toLowerCase();
    const ownField = own.fields.work ? "work" : "interests";
    cards.push([
      shared.length ? "After sharing: ask about the new detail" : "Opening question",
      `How might ${other.name.split(" ")[0]}’s ${label} relate to ${own.name.split(" ")[0]}’s ${profileFields[ownField].toLowerCase()}? Compare the two excerpts and invite clarification.`,
      [`own:${ownField}`, `other:${field}`],
    ]);
  }
  return cards;
}

function renderCard() {
  const output = byId("result");
  output.replaceChildren();
  if (!other) {
    output.append(element("p", "Choose a researcher to see what you could talk about.", "muted"));
    return;
  }
  const allowed = fields.filter((field) => !other.restricted.includes(field) || shared.includes(field));
  const guided = isGuidedPair();
  const heading = element("h3", `${own.name} + ${other.name}`);
  const basis = shared.length ? "Public fields + selected shared fields" : "Other researcher’s public fields only";
  output.append(heading, element("p", `Private demo card · ${basis}`, "privacy"));
  const preview = element("details", "", "preview");
  preview.append(element("summary", `${other.name}’s public profile`));
  for (const field of allowed.filter((name) => !other.restricted.includes(name) && other.fields[name])) {
    preview.append(element("p", `${profileFields[field]}: ${other.fields[field]}`));
  }
  output.append(preview);
  if (shared.length) {
    const notes = element("div", "", "disclosed");
    const list = element("ul");
    for (const field of shared) list.append(element("li", `${profileFields[field]}: ${other.fields[field]}`));
    notes.append(element("strong", "Newly shared with you"), list);
    output.append(notes);
  }
  const cards = guided
    ? [...guidedInsights, ...shared.map((field) => sharedInsights[field])]
    : localInsights(allowed);
  for (const [title, suggestion, sources] of cards) {
    const card = element("article", "", "insight");
    card.append(element("h3", title), element("p", suggestion));
    if (sources.length) {
      const evidence = element("details", "", "sources");
      evidence.append(element("summary", "Profile evidence"));
      for (const source of sources) {
        const [side, field] = source.split(":");
        const profile = side === "own" ? own : other;
        evidence.append(element("p", `${profile.name} · ${profileFields[field]}: ${profile.fields[field] || "Not provided"}`));
      }
      card.append(evidence);
    }
    output.append(card);
  }
  const source = guided ? "Prepared LLM example; no live model call." : "Local rule-based suggestion; no live model call.";
  output.append(element("p", `${source} Treat suggestions as questions, not conclusions.`, "muted"));
  const meet = element("button", "Meet & request more");
  meet.type = "button";
  meet.addEventListener("click", () => openExchange());
  output.append(meet);
}

function explore(profile, focus = true) {
  other = profile;
  shared = [];
  byId("exchange").hidden = true;
  byId("participant-id").value = profile.id;
  byId("lookup-message").textContent = "";
  updateDirectory();
  renderCard();
  if (focus) byId("comparison-heading").focus();
}

function openExchange() {
  shared = [];
  renderCard();
  byId("exchange").hidden = false;
  byId("approval").hidden = true;
  byId("review").hidden = false;
  byId("return-card").hidden = true;
  byId("exchange-status").textContent = "";
  byId("exchange-intro").textContent = `Request access to additional fields from ${other.name}. Opening the link or scanning the code never shares a field on its own.`;
  byId("role-copy").textContent = "Try the owner’s view here, or scan on another device to open a fresh simulation. Decisions do not sync between devices.";
  const url = new URL(location.href);
  url.search = "";
  url.hash = `request=${other.id}&from=${own.id}`;
  byId("qr-link").href = url.href;
  const qrArea = byId("qr");
  qrArea.replaceChildren();
  try {
    const code = qrcode(0, "M");
    code.addData(url.href);
    code.make();
    const svg = new DOMParser().parseFromString(code.createSvgTag({ scalable: true }), "image/svg+xml").documentElement;
    svg.setAttribute("aria-hidden", "true");
    qrArea.append(svg);
  } catch {
    qrArea.append(element("p", "QR unavailable. Use the request link below.", "muted"));
  }
  byId("exchange-heading").focus();
}

function reviewExchange() {
  byId("review").hidden = true;
  byId("role-copy").textContent = `Simulated owner view · You are acting as ${other.name}.`;
  byId("approval-label").textContent = `${own.name} requests additional fields`;
  byId("approval-message").textContent = "";
  const options = byId("fields");
  options.replaceChildren();
  const available = other.restricted.filter((field) => other.fields[field]);
  for (const field of available) {
    const label = element("label", "", "choice");
    const input = element("input");
    input.type = "checkbox";
    input.name = "share";
    input.value = field;
    label.append(input, document.createTextNode(profileFields[field]));
    options.append(label);
  }
  if (!available.length) options.append(element("p", "This profile has no additional fields available."));
  byId("approval").querySelector("[type=submit]").disabled = !available.length;
  byId("approval").hidden = false;
  (options.querySelector("input") ?? byId("deny")).focus();
}

function finishExchange(selected) {
  shared = selected;
  byId("approval").hidden = true;
  byId("role-copy").textContent = `Back in the requester’s view · ${own.name}.`;
  const message = shared.length
    ? `${other.name} shared ${shared.length} ${shared.length === 1 ? "field" : "fields"}. The card now includes an updated prompt.`
    : "Request declined. The card still uses only public fields from the other researcher.";
  byId("exchange-status").textContent = message;
  byId("return-card").hidden = false;
  renderCard();
  byId("return-card").focus();
}

function renderEditor() {
  byId("profile-name").textContent = `· ${own.name}`;
  byId("identity").value = own.id;
  const group = byId("editor-fields");
  group.replaceChildren();
  for (const field of fields) {
    const row = element("div", "", "edit-row");
    const label = element("label", profileFields[field]);
    label.htmlFor = `edit-${field}`;
    const input = element("textarea");
    input.id = label.htmlFor;
    input.rows = 2;
    input.maxLength = 300;
    input.value = own.fields[field];
    const visibility = element("label", "", "choice");
    const restricted = element("input");
    restricted.type = "checkbox";
    restricted.id = `restrict-${field}`;
    restricted.checked = own.restricted.includes(field);
    visibility.append(restricted, document.createTextNode(`${profileFields[field]}: share only after confirmation`));
    row.append(label, input, visibility);
    group.append(row);
  }
}

function changeIdentity(profile) {
  own = profile;
  other = undefined;
  shared = [];
  byId("exchange").hidden = true;
  byId("participant-id").value = "";
  byId("lookup-message").textContent = "";
  byId("save-status").textContent = "";
  updateDirectory();
  renderCard();
  renderEditor();
}

byId("guided").addEventListener("click", () => {
  profiles = structuredClone(demoProfiles);
  changeIdentity(profiles[0]);
  if (location.hash.startsWith("#request=")) history.replaceState(null, "", location.pathname + location.search);
  explore(selectProfile("P024"));
});

byId("lookup").addEventListener("submit", (event) => {
  event.preventDefault();
  const profile = selectProfile(byId("participant-id").value.trim().toUpperCase());
  if (!profile || profile === own) {
    byId("lookup-message").textContent = "Enter another demo researcher’s ID, such as one listed below.";
    return;
  }
  explore(profile);
});

byId("review").addEventListener("click", reviewExchange);
byId("approval").addEventListener("submit", (event) => {
  event.preventDefault();
  const selected = new FormData(event.currentTarget).getAll("share")
    .filter((field) => other.restricted.includes(field) && other.fields[field]);
  if (!selected.length) {
    byId("approval-message").textContent = "Choose at least one field, or select Not now.";
    return;
  }
  finishExchange(selected);
});
byId("deny").addEventListener("click", () => finishExchange([]));
byId("return-card").addEventListener("click", (event) => {
  event.preventDefault();
  byId("comparison-heading").focus();
});

for (const profile of profiles) byId("identity").add(new Option(`${profile.name} · ${profile.id}`, profile.id));
byId("identity").addEventListener("change", (event) => changeIdentity(selectProfile(event.target.value)));
byId("editor").addEventListener("submit", (event) => {
  event.preventDefault();
  own.fields = Object.fromEntries(fields.map((field) => [field, byId(`edit-${field}`).value.trim()]));
  own.restricted = fields.filter((field) => byId(`restrict-${field}`).checked);
  own.edited = true;
  byId("save-status").textContent = "Saved for this browser session. Nothing was uploaded.";
  renderCard();
});

changeIdentity(own);

function readRequest() {
  if (!location.hash.startsWith("#request=")) return;
  const request = new URLSearchParams(location.hash.slice(1));
  const requester = selectProfile(request.get("from"));
  const owner = selectProfile(request.get("request"));
  if (!requester || !owner || requester === owner) return;
  if (requester !== own) changeIdentity(requester);
  explore(owner, false);
  openExchange();
}

window.addEventListener("hashchange", readRequest);
readRequest();
