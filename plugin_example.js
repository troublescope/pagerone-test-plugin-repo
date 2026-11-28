// Example static PagerOne plugin for testing the JS bridge and ScriptProvider.
globalThis.plugin = {
  id: 'example_static',
  name: 'Example Static Plugin',
  types: ['anime', 'series'],
  apiVersion: 1,
  categories: [
    { slug: 'action', name: 'Action', type: 'anime' },
    { slug: 'sci-fi', name: 'Sci-Fi', type: 'series' },
  ],

  async search(query, opts) {
    log('Searching for: ' + query);
    return [
      {
        id: 'sample-1',
        title: 'Sample Show: ' + query,
        url: 'https://example.invalid/show/sample-1',
        posterUrl: 'https://example.invalid/posters/sample-1.jpg',
        type: (opts && opts.type) || 'anime',
        rating: 8.7,
        year: '2026',
        latestEpisode: '12',
        genres: ['Action', 'Sci-Fi'],
      },
    ];
  },

  async getLatest(opts) {
    return [
      {
        id: 'sample-1',
        title: 'Sample Show',
        url: 'https://example.invalid/show/sample-1',
        posterUrl: 'https://example.invalid/posters/sample-1.jpg',
        type: (opts && opts.type) || 'anime',
        rating: 8.7,
        latestEpisode: '12',
      },
    ];
  },

  async getByCategory(categorySlug, opts) {
    return [
      {
        id: 'sample-cat-' + categorySlug,
        title: 'Category Pick (' + categorySlug + ')',
        url: 'https://example.invalid/show/sample-cat',
        type: (opts && opts.type) || 'anime',
        genres: [categorySlug],
      },
    ];
  },

  async getDetail(mediaIdOrUrl, opts) {
    return {
      id: String(mediaIdOrUrl),
      title: 'Sample Show',
      url: 'https://example.invalid/show/sample-1',
      posterUrl: 'https://example.invalid/posters/sample-1.jpg',
      type: (opts && opts.type) || 'anime',
      rating: 8.7,
      year: '2026',
      synopsis: 'A static sample entry used to verify the PagerOne plugin runtime.',
      genres: ['Action', 'Sci-Fi'],
    };
  },

  async getEpisodes(mediaIdOrUrl) {
    return [
      {
        id: 'ep-1',
        number: '1',
        title: 'Pilot',
        url: 'https://example.invalid/watch/sample-1/ep-1',
      },
      {
        id: 'ep-2',
        number: '2',
        title: 'Second Contact',
        url: 'https://example.invalid/watch/sample-1/ep-2',
      },
    ];
  },

  async getStreamSources(episodeIdOrUrl) {
    return [
      {
        url: 'https://example.invalid/streams/master.m3u8',
        quality: '1080p',
        serverName: 'Static CDN',
        isM3u8: true,
        headers: { Referer: 'https://example.invalid/' },
        subtitles: [
          {
            url: 'https://example.invalid/subs/en.vtt',
            label: 'English',
            lang: 'en',
          },
        ],
      },
    ];
  },
};
