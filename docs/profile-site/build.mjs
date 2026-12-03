import { mkdir, writeFile } from "node:fs/promises";
import { dirname, join, resolve } from "node:path";
import { copy, urls } from "./content.mjs";

const rawBase = process.env.SITE_URL;
const base = rawBase ? new URL(rawBase.endsWith("/") ? rawBase : rawBase+"/") : null;
if (base && (base.protocol !== "https:" || base.username || base.password || base.search || base.hash)) {
  throw new Error("SITE_URL must be a public HTTPS URL with no credentials, query, or fragment.");
}
const output = resolve(process.env.OUTPUT_DIR || "dist");
const name = "Emanuele Ielo";
const paths = {
  en:{home:"",note:"notes/context-compaction/"},
  it:{home:"it/",note:"it/note/compattazione-contesto/"},
};
const href = (path) => base ? new URL(path,base).href : "/"+path;
const esc = (x) => String(x).replaceAll("&","&amp;").replaceAll("<","&lt;").replaceAll(">","&gt;").replaceAll('"',"&quot;").replaceAll("'","&#39;");
const anchor = (label,value) => '<a href="'+esc(value)+'">'+esc(label)+'</a>';
const script = (value) => '<script type="application/ld+json">'+JSON.stringify(value).replaceAll("<","\\u003c")+"</script>";
const person = {
  "@type":"Person", name, jobTitle:"Forward Deployed Engineer", url:href(""),
  sameAs:[urls.github,urls.linkedin],
  knowsAbout:["AI agents","context engineering","LangChain","LangGraph","DeepAgents"],
};
if(base) person["@id"]=href("")+"#emanuele-ielo";

function metadata(lang,type,title,description){
  let head = '<meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+esc(title)+'</title><meta name="description" content="'+esc(description)+'"><link rel="stylesheet" href="'+esc(href("style.css"))+'">';
  if(!base) return head+'<meta name="robots" content="noindex">';
  const url=href(paths[lang][type]);
  for(const [rel, attr, value] of [
    ["canonical","", url],
    ["alternate",' hreflang="en"',href(paths.en[type])],
    ["alternate",' hreflang="it"',href(paths.it[type])],
    ["alternate",' hreflang="x-default"',href(paths.en[type])],
  ]) head+='<link rel="'+rel+'"'+attr+' href="'+esc(value)+'">';
  for(const [property,value] of [
    ["og:type",type==="home"?"website":"article"],["og:title",title],["og:description",description],["og:url",url],
    ["og:locale",lang==="it"?"it_IT":"en_US"],
  ]) head+='<meta property="'+property+'" content="'+esc(value)+'">';
  const entity=type==="home"
    ? { "@type":"ProfilePage",name:title,url,inLanguage:lang,mainEntity:person }
    : { "@type":"TechArticle",headline:copy[lang].note.title,description,url,inLanguage:lang,author:person,
         about:["AI agents","context compaction","DeepAgents"],citation:[urls.compact,urls.langchain] };
  return head+script({"@context":"https://schema.org",...entity});
}

function page(lang,type,body){
  const t=copy[lang];
  const alternate=lang==="en"?"it":"en";
  const title=type==="home"?t.title:t.note.title+" | "+name;
  const desc=type==="home"?t.description:t.note.description;
  return '<!doctype html>\n<html lang="'+lang+'"><head>'+metadata(lang,type,title,desc)+'</head><body>'+
    '<a class="skip" href="#main">'+esc(t.skip)+'</a>'+
    '<header class="top wrap"><a class="brand" href="'+esc(href(paths[lang].home))+'">EI<span>'+name+'</span></a>'+
    '<nav aria-label="'+(lang==="en"?"Primary":"Principale")+'">'+
      anchor("GitHub",urls.github)+anchor("LinkedIn",urls.linkedin)+
      '<a class="language" lang="'+alternate+'" hreflang="'+alternate+'" href="'+esc(href(paths[alternate][type]))+'">'+esc(t.language)+'</a>'+
    '</nav></header><main class="wrap" id="main">'+body+'</main>'+
    '<footer class="wrap"><span>'+name+'</span><span>'+(lang==="en"?"Rome, Italy":"Roma, Italia")+'</span></footer></body></html>\n';
}

function home(lang) {
  const t=copy[lang];
  const cards=t.cards.map((p,i)=>'<article class="card"><span class="index" aria-hidden="true">0'+(i+1)+'</span><h3>'+esc(p.title)+'</h3><p>'+esc(p.summary)+'</p><p class="links">'+p.links.map(([label,key])=>anchor(label,urls[key])).join("")+'</p></article>').join("");
  return page(lang,"home",
    '<section class="hero"><p class="tag">'+esc(t.label)+'</p><h1>'+name+'</h1><p class="role">'+esc(t.role)+'</p><p class="intro">'+esc(t.intro)+'</p></section>'+
    '<section class="section" aria-labelledby="projects"><h2 id="projects">'+esc(t.projects)+'</h2><div class="grid">'+cards+'</div></section>'+
    '<section class="section feature" aria-labelledby="technical"><p class="tag">'+esc(t.read)+'</p><h2 id="technical">'+anchor(t.note.title,href(paths[lang].note))+'</h2><p>'+esc(t.note.intro)+'</p></section>'+
    '<section class="section" aria-labelledby="research"><h2 id="research">'+esc(t.research)+'</h2><p>'+esc(t.paper)+'</p><p class="links">'+anchor(t.paperLink,urls.paper)+anchor("PROFES 2025",urls.profes)+'</p></section>');
}

function note(lang){
  const t=copy[lang].note;
  const sections=t.sections.map(([title,body])=>'<section class="section"><h2>'+esc(title)+'</h2><p>'+esc(body)+'</p></section>').join("");
  return page(lang,"note",'<article class="note"><header class="hero"><p class="tag">'+esc(t.tag)+'</p><h1>'+esc(t.title)+'</h1><p class="byline">'+anchor(name,href(paths[lang].home))+'</p><p class="intro">'+esc(t.intro)+'</p></header>'+
    sections+'<p class="links">'+anchor(t.source,urls.compact)+anchor(t.outside,urls.langchain)+'</p><p class="back">'+anchor(t.back,href(paths[lang].home))+'</p></article>');
}

const files={
  ".nojekyll":"",
  "style.css":await (await import("node:fs/promises")).readFile(new URL("style.css",import.meta.url),"utf8"),
  "index.html":home("en"), "it/index.html":home("it"),
  "notes/context-compaction/index.html":note("en"),
  "it/note/compattazione-contesto/index.html":note("it"),
};
if(base){
  const locs=["home","note"].flatMap(type=>["en","it"].map(lang=>href(paths[lang][type])));
  files["sitemap.xml"]='<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n'+locs.map(x=>"  <url><loc>"+esc(x)+"</loc></url>").join("\n")+"\n</urlset>\n";
}
files["robots.txt"]=base?"User-agent: *\nAllow: /\nSitemap: "+href("sitemap.xml")+"\n":"User-agent: *\nDisallow: /\n";

if(process.argv.includes("--check")){
  const assert = (await import("node:assert/strict")).default;
  for(const [type,lang] of ["home","note"].flatMap(type=>["en","it"].map(lang=>[type,lang]))){
    const h=files[paths[lang][type]+"index.html"];
    assert.ok(h.includes('<html lang="'+lang+'">'));
    assert.equal((h.match(/<h1>/g)||[]).length,1);
    assert.ok(h.includes('href="#main"')&&h.includes('id="main"'));
    assert.ok(h.includes('href="'+href(paths[lang==="en"?"it":"en"][type])+'"'));
    const matches=[...h.matchAll(/href="([^"]+)"/g)];
    for(const [,u] of matches){
      if(u.startsWith("#")) continue;
      const root=base?.href??"/";
      if(!u.startsWith(root) || (!base&&u.startsWith("//"))) continue;
      const target=u.slice(root.length);
      assert.ok(Object.hasOwn(files, target.endsWith("/")||!target?target+"index.html":target),"Broken local link: "+u);
    }
    if(!base){
      assert.ok(h.includes('<meta name="robots" content="noindex">'));
      assert.ok(!h.includes('rel="canonical"'));
    }else{
      assert.ok(h.includes('rel="canonical" href="'+href(paths[lang][type])+'"'));
      assert.equal((h.match(/rel="alternate"/g)||[]).length,3);
      assert.ok(files["sitemap.xml"].includes("<loc>"+href(paths[lang][type])+"</loc>"));
      const ld=JSON.parse(h.match(/application\/ld\+json">([^<]+)<\/script>/)[1]);
      assert.equal(ld["@type"],type==="home"?"ProfilePage":"TechArticle");
      assert.equal((ld.mainEntity??ld.author).name,name);
      assert.ok(!h.includes("noindex"));
    }
  }
  assert.ok(base ? !files["robots.txt"].includes("Disallow") : files["robots.txt"].includes("Disallow: /"));
  console.log("Passed: four pages, languages, headings, skip links, local links, and indexing metadata for "+(base?base.href:"preview"));
}else{
  for(const [path,content] of Object.entries(files)){
    const dest=join(output,path);
    await mkdir(dirname(dest),{recursive:true});
    await writeFile(dest,content);
  }
  console.log("Wrote "+Object.keys(files).length+" files to "+output);
}
