(async function translateTags() {
    const base = "https://raw.githubusercontent.com/EhTagTranslation/Database/release/";
    const key = "exReader.ehTags.v1";
    const day = 86400000;
    const validRevision = sha => typeof sha === "string" && /^[a-f0-9]{40}$/.test(sha);
    const boxes = document.querySelectorAll(".gtl, .gtw, .gt, .tag");
    if (!boxes.length) return;

    function compact(db) {
        if (!validRevision(db.head?.sha) || !Array.isArray(db.data)) throw Error("Invalid tag database");
        const names = Object.create(null);
        for (const { namespace, data } of db.data) {
            if (namespace === "rows") continue;
            if (!/^[a-z]+$/.test(namespace)) throw Error("Invalid tag namespace");
            for (const [name, entry] of Object.entries(data)) {
                if (typeof entry.name === "string" && entry.name.trim()) {
                    names[namespace + ":" + name] = entry.name;
                }
            }
        }
        if (!names["language:english"] || !names["language:japanese"]) throw Error("Incomplete tag database");
        return { sha: db.head.sha, names };
    }

    let selected;
    function render(names) {
        for (const box of boxes) {
            const tag = box.querySelector("a") || box;
            const original = tag.getAttribute("tagName") || tag.innerText;
            const name = original.trim().toLowerCase();
            // Gallery anchors encode the namespace in their ID, list tags in their title.
            const hint = [tag.id, box.id, box.title, tag.title, name, box.closest("tr")?.querySelector(".tc")?.innerText]
                .find(value => /^(?:ta_|td_)?[a-z]+:/i.test(value));
            const namespace = hint?.toLowerCase().replace(/^(ta_|td_)/, "").split(":")[0];
            const bare = name.replace(/^[a-z]+:\s*/, "");
            let translated;
            if (namespace) {
                translated = names[namespace + ":" + bare];
            } else {
                // Only use a bare name when all matching namespaces agree.
                const matches = new Set();
                for (const ns of namespaces) {
                    const value = names[ns + ":" + bare];
                    if (value) matches.add(value);
                }
                if (matches.size === 1) translated = matches.values().next().value;
            }
            box.classList.add("tag");
            tag.setAttribute("tagName", original);
            tag.setAttribute("translateName", translated || original);
            if (selected !== tag) tag.innerText = translated || original;
            if (tag === box) continue;
            box.onclick = event => {
                if (!tag.contains(event.target)) return;
                if (selected) selected.innerText = selected.getAttribute("translateName");
                selected = selected === tag ? null : tag;
                if (selected) selected.innerText = original;
            };
        }
    }

    async function request(file, read) {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 20000);
        try {
            const response = await fetch(base + file, {
                signal: controller.signal, credentials: "omit", referrerPolicy: "no-referrer", cache: "no-cache"
            });
            if (!response.ok) throw Error("Tag download failed: " + response.status);
            return await response[read]();
        } finally {
            clearTimeout(timer);
        }
    }

    const namespaces = ["language", "reclass", "parody", "character", "group", "artist", "cosplayer",
        "male", "female", "mixed", "other", "location"];
    let cached;
    try {
        const saved = JSON.parse(localStorage.getItem(key));
        if (validRevision(saved?.sha) && saved.names?.["language:english"]) cached = saved;
    } catch { /* Storage may be disabled or corrupt. */ }
    if (cached) {
        render(cached.names);
        const age = Date.now() - cached.checked;
        if (age >= 0 && age < day) return;
    }
    try {
        const revision = cached && (await request("sha", "text")).trim();
        if (!cached || revision !== cached.sha) {
            if (cached && !validRevision(revision)) throw Error("Invalid tag revision");
            const next = compact(await request("db.text.json", "json"));
            if (revision && next.sha !== revision) throw Error("Tag release changed during download");
            cached = next;
            render(cached.names);
        }
        cached.checked = Date.now();
        localStorage.setItem(key, JSON.stringify(cached));
    } catch (error) {
        console.warn("ExHentaiReader could not update tag translations", error);
    }
})();
