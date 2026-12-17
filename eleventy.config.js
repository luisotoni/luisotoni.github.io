module.exports = function (eleventyConfig) {
    // Shared static assets live at the repo root (unchanged by this migration)
    // so both the legacy HTML files and the new Eleventy build can use them.
    eleventyConfig.addPassthroughCopy("css");
    eleventyConfig.addPassthroughCopy("js");
    eleventyConfig.addPassthroughCopy("images");
    eleventyConfig.addPassthroughCopy("favicon.svg");
    eleventyConfig.addPassthroughCopy("robots.txt");
    eleventyConfig.addPassthroughCopy("Profile.pdf");
    eleventyConfig.addPassthroughCopy("googled3a1350f7cab44a3.html");
    eleventyConfig.addPassthroughCopy("404.html");
    eleventyConfig.addPassthroughCopy("admin");

    // The homepage's canonical/OG/hreflang URL is the clean root ("" ->
    // https://.../ ), not https://.../index.html - every other page keeps
    // its real filename.
    eleventyConfig.addFilter("urlPath", function (path) {
        return path === "index.html" ? "" : path;
    });

    // For a page nested in a subdirectory (e.g. "services/azure-consulting.html"),
    // the language-selector's same-language option must stay same-directory
    // relative (just the filename), not the full language-relative path.
    eleventyConfig.addFilter("basename", function (path) {
        return path.includes("/") ? path.split("/").pop() : path;
    });

    eleventyConfig.addFilter("startsWith", function (str, prefix) {
        return typeof str === "string" && str.startsWith(prefix);
    });

    // Blog post dates are stored as a plain ISO date (YYYY-MM-DD) in front
    // matter and rendered per-language, in either the short listing-card
    // style ("03 Set 2026" / "Sep 3, 2026") or the long article-header
    // style ("10 de Novembro de 2025" / "November 10, 2025"). Built on
    // Intl so no date-formatting dependency is needed; short month names
    // are normalized to a 3-letter abbreviation since locales disagree on
    // length/punctuation (pt-BR gives "nov.", es-ES gives "sept").
    const DATE_LOCALES = { pt: "pt-BR", en: "en-US", es: "es-ES" };

    function monthName(date, locale, style) {
        let raw = new Intl.DateTimeFormat(locale, { month: style, timeZone: "UTC" }).format(date);
        if (style === "short") {
            raw = raw.replace(/\.$/, "").slice(0, 3);
        }
        return raw.charAt(0).toUpperCase() + raw.slice(1);
    }

    eleventyConfig.addFilter("formatDate", function (isoDate, langKey, style) {
        // Front-matter YAML dates (and Eleventy's own `.date`) are already
        // parsed into Date objects; only wrap plain "YYYY-MM-DD" strings.
        const date = isoDate instanceof Date ? isoDate : new Date(`${isoDate}T00:00:00Z`);
        const locale = DATE_LOCALES[langKey] || DATE_LOCALES.pt;
        const day = date.getUTCDate();
        const year = date.getUTCFullYear();

        if (style === "short") {
            const month = monthName(date, locale, "short");
            return langKey === "en"
                ? `${month} ${day}, ${year}`
                : `${String(day).padStart(2, "0")} ${month} ${year}`;
        }

        const month = monthName(date, locale, "long");
        return langKey === "en" ? `${month} ${day}, ${year}` : `${day} de ${month} de ${year}`;
    });

    // Blog posts live as Markdown files inside any "blog" folder (src/blog,
    // src/en/blog, src/es/blog, ...), tagged implicitly by that location
    // rather than a front-matter tag, so the CMS's "New post" workflow
    // needs nothing beyond creating the file in the right place. The blog
    // listing pages filter this by `langKey` and sort by `date` themselves.
    eleventyConfig.addCollection("blogPosts", (api) =>
        api.getFilteredByGlob("src/**/blog/*.md").sort((a, b) => b.date - a.date)
    );

    // Case studies have no natural date to sort by (they're not published
    // chronologically like posts) - `order` just reproduces the existing
    // curated sequence on the overview page.
    eleventyConfig.addCollection("casesPosts", (api) =>
        api.getFilteredByGlob("src/**/cases/*.md").sort((a, b) => a.data.order - b.data.order)
    );

    eleventyConfig.addCollection("servicesPosts", (api) =>
        api.getFilteredByGlob("src/**/services/*.md").sort((a, b) => a.data.order - b.data.order)
    );

    // A single build-time date, reused for every page's sitemap <lastmod>
    // instead of hand-editing dates per entry.
    eleventyConfig.addGlobalData("buildDate", () => new Date().toISOString().split("T")[0]);

    // The legacy site uses flat per-language file trees (about.html,
    // en/about.html, ...), not Eleventy's default pretty permalinks
    // (about/index.html). Every page's front matter already carries the
    // language-relative `path` and the per-language `dir` prefix for its
    // canonical/OG URL, so reuse those to pin the real output path too.
    eleventyConfig.addGlobalData("eleventyComputed", {
        // Pages outside the pt/en/es content tree (e.g. the sitemap) have no
        // langKey/path and keep whatever permalink they set themselves.
        permalink: (data) => {
            if (!data.langKey || !data.path) return data.permalink;
            return `${data.site[data.langKey].dir}${data.path}`;
        },
    });

    return {
        dir: {
            input: "src",
            output: "_site_eleventy",
            includes: "_includes",
            data: "_data",
        },
        htmlTemplateEngine: "njk",
        markdownTemplateEngine: "njk",
    };
};
