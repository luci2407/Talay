window.TALAY_ARTICLES = [];

(async function loadArticles() {
  try {
    var client = window.supabaseClient;
    if (!client) throw new Error('supabaseClient no está definido. Revisa que supabase-client.js se cargue antes que este archivo.');

    var result = await client
      .from('articles')
      .select('id, slug, title, excerpt, content, cover_image, cover_credit, author, created_at')
      .eq('published', true)
      .order('created_at', { ascending: false });

    if (result.error) throw result.error;

    window.TALAY_ARTICLES = result.data || [];
  } catch (err) {
    console.error('No se pudieron cargar los artículos desde Supabase:', err);
    window.TALAY_ARTICLES = [];
  } finally {
    document.dispatchEvent(new CustomEvent('talay:articles-ready'));
  }
})();