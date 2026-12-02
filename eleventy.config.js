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
