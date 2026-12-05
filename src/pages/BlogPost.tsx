import { useParams, Link } from "react-router-dom";
import { useState, useEffect } from "react";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { ArrowLeft, Calendar, Tag, MessageCircle } from "lucide-react";
import { getBlogPostBySlug } from "@/data/blogPosts";
import RelatedPosts from "@/components/RelatedPosts";
import ArticleContent from "@/components/ArticleContent";
import { cityPages } from "@/data/cityPages";
import blogPostModified from "@/data/blogPostModified";

const SITE_URL = "https://spiereanorte.adv.br";
const BRAND = "Spier & Anorte";

// Autor dos artigos: advogado nomeado, com OAB (dados do /quem-somos/ e do JSON-LD da home).
const AUTHOR_NAME = "Cassio Fraga Anorte";
const AUTHOR_OAB = "OAB/RS 73.679";
const AUTHOR_ID = `${SITE_URL}/#cassio-fraga-anorte`;

// Corta em palavra inteira (nunca no meio da palavra), com reticências só se cortou.
const cutAtWord = (text: string, max: number): string => {
  const t = text.replace(/\s+/g, " ").trim();
  if (t.length <= max) return t;
  const slice = t.slice(0, max - 1);
  const cut = slice.lastIndexOf(" ");
  return slice.slice(0, cut > 0 ? cut : slice.length).replace(/[\s,;:.\-–]+$/, "") + "…";
};

const formatBr = (iso: string) => iso.split("-").reverse().join("/");

// Converte a data em pt-BR ("29 de maio de 2026", "17 de Março de 2026")
// ou ISO ("2025-07-15") para o formato ISO 8601 (YYYY-MM-DD) exigido pelo schema.
// Se não conseguir interpretar, retorna null (não inventa data).
const MESES_PT: Record<string, string> = {
  janeiro: "01", fevereiro: "02", "março": "03", marco: "03", abril: "04",
  maio: "05", junho: "06", julho: "07", agosto: "08", setembro: "09",
  outubro: "10", novembro: "11", dezembro: "12",
};
const toIsoDate = (raw?: string): string | null => {
  if (!raw) return null;
  if (/^\d{4}-\d{2}-\d{2}$/.test(raw)) return raw;
  const m = raw
    .toLowerCase()
    .match(/(\d{1,2})\s+de\s+([a-zçã]+)\s+de\s+(\d{4})/i);
  if (!m) return null;
  const dia = m[1].padStart(2, "0");
  const mes = MESES_PT[m[2]];
  const ano = m[3];
  if (!mes) return null;
  return `${ano}-${mes}-${dia}`;
};

// Garante uma meta tag <meta name=".."/> ou <meta property=".."/> com o valor dado.
const setMeta = (attr: "name" | "property", key: string, value: string) => {
  let el = document.head.querySelector(`meta[${attr}="${key}"]`);
  if (!el) {
    el = document.createElement("meta");
    el.setAttribute(attr, key);
    document.head.appendChild(el);
  }
  el.setAttribute("content", value);
};

// Gera uma descrição a partir do início do conteúdo quando não há excerpt.
const descFromContent = (content: string | null): string => {
  if (!content) return "";
  const firstText = content
    .split("\n")
    .map(l => l.trim())
    .find(l => l && !l.startsWith("#") && !l.startsWith("|") && !l.startsWith("-") && !l.startsWith("*"));
  if (!firstText) return "";
  const clean = firstText.replace(/\*\*/g, "");
  return cutAtWord(clean, 160);
};

const BlogPost = () => {
  const { slug } = useParams<{ slug: string }>();
  const post = slug ? getBlogPostBySlug(slug) : undefined;
  const [content, setContent] = useState<string | null>(null);

  useEffect(() => {
    if (post) {
      import("@/data/blogPostContents").then(mod => {
        setContent(mod.default[post.id] || null);
      });
    }
  }, [post]);

  // SEO por post: title/description/OG únicos + JSON-LD BlogPosting.
  // O prerender (puppeteer executa JS) captura esse <head> já preenchido.
  useEffect(() => {
    if (!post) return;

    const url = `${SITE_URL}/blog/${post.id}/`;
    const description = cutAtWord((post.excerpt && post.excerpt.trim()) || descFromContent(content), 160);
    // Title: com a marca se couber em 65 caracteres; senão só o título do artigo.
    // Nunca corta no meio da palavra: título longo vai inteiro (o Google encurta na SERP).
    const withBrand = `${post.title} | ${BRAND}`;
    const fullTitle = withBrand.length <= 65 ? withBrand : post.title;
    const image = post.image ? `${SITE_URL}${post.image}` : `${SITE_URL}/og-image.jpg`;
    const datePublished = toIsoDate(post.date);
    const modifiedRaw = blogPostModified[post.id];
    const dateModified =
      datePublished && modifiedRaw && modifiedRaw > datePublished ? modifiedRaw : datePublished;

    document.title = fullTitle;
    setMeta("name", "description", description);
    setMeta("property", "og:title", fullTitle);
    setMeta("property", "og:description", description);
    setMeta("property", "og:type", "article");
    setMeta("property", "og:url", url);
    setMeta("property", "og:image", image);
    setMeta("name", "twitter:title", fullTitle);
    setMeta("name", "twitter:description", description);
    setMeta("name", "twitter:image", image);

    // JSON-LD BlogPosting específico do post.
    const ld: Record<string, unknown> = {
      "@context": "https://schema.org",
      "@type": "BlogPosting",
      headline: post.title.length > 110 ? post.title.slice(0, 110) : post.title,
      description,
      inLanguage: "pt-BR",
      mainEntityOfPage: { "@type": "WebPage", "@id": url },
      author: {
        "@type": "Person",
        "@id": AUTHOR_ID,
        name: AUTHOR_NAME,
        jobTitle: "Advogado",
        url: `${SITE_URL}/quem-somos/`,
        identifier: { "@type": "PropertyValue", propertyID: "OAB/RS", value: "73.679" },
        worksFor: { "@id": `${SITE_URL}/#organization` },
      },
      publisher: {
        "@type": "Organization",
        name: "Spier & Anorte Sociedade de Advogados",
        logo: { "@type": "ImageObject", url: `${SITE_URL}/favicon.png` },
      },
      articleSection: post.category,
      image,
    };
    if (datePublished) {
      ld.datePublished = datePublished;
      ld.dateModified = dateModified;
    }
    const LD_ID = "ld-blogposting";
    let script = document.getElementById(LD_ID) as HTMLScriptElement | null;
    if (!script) {
      script = document.createElement("script");
      script.type = "application/ld+json";
      script.id = LD_ID;
      document.head.appendChild(script);
    }
    script.textContent = JSON.stringify(ld);

    // JSON-LD BreadcrumbList (Início > Blog > Artigo). Reforça a hierarquia
    // interna para o Google e habilita breadcrumb rich result na SERP.
    const breadcrumb = {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: `${SITE_URL}/` },
        { "@type": "ListItem", position: 2, name: "Blog", item: `${SITE_URL}/blog/` },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    };
    const BC_ID = "ld-breadcrumb";
    let bcScript = document.getElementById(BC_ID) as HTMLScriptElement | null;
    if (!bcScript) {
      bcScript = document.createElement("script");
      bcScript.type = "application/ld+json";
      bcScript.id = BC_ID;
      document.head.appendChild(bcScript);
    }
    bcScript.textContent = JSON.stringify(breadcrumb);

    return () => {
      // Restaura og:type ao sair do post (evita "article" vazar para outras rotas em SPA).
      setMeta("property", "og:type", "website");
      const s = document.getElementById(LD_ID);
      if (s) s.remove();
      const bc = document.getElementById(BC_ID);
      if (bc) bc.remove();
    };
  }, [post, content]);

  const pubIso = toIsoDate(post?.date);
  const modIso = post ? blogPostModified[post.id] : undefined;
  const updatedBr = pubIso && modIso && modIso > pubIso ? formatBr(modIso) : null;

  const handleWhatsApp = () => {
    window.open("https://wa.link/hdn70i", "_blank");
  };

  if (!post) {
    return (
      <div className="min-h-screen bg-background">
        <Header />
        <div className="container mx-auto px-4 py-32 text-center">
          <h1 className="text-3xl font-bold mb-4">Artigo não encontrado</h1>
          <p className="text-muted-foreground mb-8">
            O artigo que você está procurando não existe ou foi removido.
          </p>
          <Link to="/blog/">
            <Button variant="default">
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Blog
            </Button>
          </Link>
        </div>
        <Footer />
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Header />

      {/* Hero */}
      <section className="pt-32 pb-16 hero-gradient text-primary-foreground">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <Link
              to="/blog/"
              className="inline-flex items-center text-primary-foreground/80 hover:text-primary-foreground mb-6 transition-colors"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Voltar ao Blog
            </Link>
            <div className="flex items-center gap-4 mb-4">
              <span className="inline-block px-3 py-1 bg-accent/20 text-accent-foreground text-sm font-medium rounded-full">
                {post.category}
              </span>
            </div>
            <h1 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-6 leading-tight">
              {post.title}
            </h1>
            <div className="flex flex-wrap items-center gap-6 text-primary-foreground/80">
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                <span>{post.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Tag className="w-4 h-4" />
                <span>
                  Por{" "}
                  <Link to="/quem-somos/" rel="author" className="underline underline-offset-2 hover:text-primary-foreground">
                    {AUTHOR_NAME}
                  </Link>
                  , advogado ({AUTHOR_OAB})
                </span>
              </div>
              {updatedBr && (
                <div className="flex items-center gap-2">
                  <span>Atualizado em {updatedBr}</span>
                </div>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Content */}
      <section className="py-16">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <ArticleContent content={content} currentPostId={post.id} />

            {/* CTA */}
            <div className="mt-16 p-8 bg-primary/5 rounded-2xl border border-primary/10">
              <div className="text-center">
                <h3 className="text-2xl font-bold mb-4 text-foreground">
                  Precisa de ajuda com seu benefício?
                </h3>
                <p className="text-muted-foreground mb-6 max-w-2xl mx-auto">
                  Nossa equipe de advogados com atuação em Direito Previdenciário pode analisar o seu caso.
                  Entre em contato agora e descubra seus direitos.
                </p>
                <Button onClick={handleWhatsApp} variant="cta" size="xl">
                  <MessageCircle className="w-5 h-5 mr-2" />
                  Fale com um Advogado Agora
                </Button>
              </div>
            </div>

            {/* Atendimento local (blog -> páginas de cidade) */}
            <div className="mt-12 pt-8 border-t border-border">
              <h3 className="text-lg font-bold mb-2 text-foreground">
                Atendimento previdenciário na sua cidade
              </h3>
              <p className="text-muted-foreground mb-4 text-sm">
                Somos um escritório da Serra Gaúcha com atuação exclusiva em Direito Previdenciário.
                Veja o atendimento na sua região:
              </p>
              <div className="flex flex-wrap gap-2">
                {cityPages.slice(0, 8).map((city) => (
                  <Link
                    key={city.slug}
                    to={`/advogado-previdenciario/${city.slug}/`}
                    className="text-sm px-3 py-1.5 rounded-full border border-primary/20 text-primary hover:bg-primary/5 transition-colors"
                  >
                    Advogado previdenciário em {city.name}
                  </Link>
                ))}
                <Link
                  to="/advogado-previdenciario-rs/"
                  className="text-sm px-3 py-1.5 rounded-full border border-primary/20 text-primary hover:bg-primary/5 transition-colors"
                >
                  Todas as cidades do RS →
                </Link>
              </div>
            </div>

            {/* Related Posts */}
            <RelatedPosts currentPostId={post.id} />

            {/* Back to Blog */}
            <div className="mt-12 pt-8 border-t border-border">
              <Link to="/blog/">
                <Button variant="outline" size="lg">
                  <ArrowLeft className="w-4 h-4 mr-2" />
                  Ver todos os artigos
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default BlogPost;
