
async function searchWikimedia(query) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=5&format=json`;
    try {
        const res = await fetch(url, { headers: { 'User-Agent': 'BirdQuizBot/1.0 (test@example.com)' } });
        const data = await res.json();
        console.log(`Query: "${query}" found ${data.query.search.length} results.`);
        if (data.query.search.length > 0) {
            console.log('Top result:', data.query.search[0].title);
        }
    } catch (e) {
        console.error(e);
    }
}

// Test queries
searchWikimedia('Periparus ater song filetype:ogg');
searchWikimedia('Periparus ater .ogg');
searchWikimedia('Periparus ater audio');
