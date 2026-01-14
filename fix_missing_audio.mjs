import fs from 'fs';

async function searchWikimedia(query) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=5&format=json`;
    try {
        const res = await fetch(url, { headers: { 'User-Agent': 'BirdQuizBot/1.0 (test@example.com)' } });
        const data = await res.json();
        return data.query.search;
    } catch (e) {
        console.error(`Error searching for ${query}:`, e);
    }
    return [];
}

async function getFileUrl(title) {
    if (!title) return '';
    const url = `https://commons.wikimedia.org/w/api.php?action=query&titles=${encodeURIComponent(title)}&prop=imageinfo&iiprop=url&format=json`;
    try {
        const res = await fetch(url, { headers: { 'User-Agent': 'BirdQuizBot/1.0 (test@example.com)' } });
        const data = await res.json();
        const pages = data.query.pages;
        const pageId = Object.keys(pages)[0];
        if (pages[pageId].imageinfo) {
            return pages[pageId].imageinfo[0].url;
        }
    } catch (e) {
        console.error(`Error getting URL for ${title}:`, e);
    }
    return '';
}

async function run() {
    // 1. Bullfinch
    let url = await getFileUrl('File:Pyrrhula pyrrhula - Eurasian Bullfinch XC539302.mp3');
    console.log(`bullfinch: ${url}`);

    // 2. Eurasian Jay
    url = await getFileUrl('File:Garrulus glandarius - Eurasian Jay XC493584.mp3');
    console.log(`eurasianjay: ${url}`);

    // 3. Herring Gull
    url = await getFileUrl('File:Larus argentatus - European Herring Gull XC488995.mp3');
    console.log(`herringgull: ${url}`);

    // 4. Moorhen
    url = await getFileUrl('File:Gallinula chloropus - Common Moorhen XC553223.mp3');
    console.log(`moorhen: ${url}`);

    // 5. Pied Wagtail
    url = await getFileUrl('File:Motacilla alba - White Wagtail XC501786.mp3');
    console.log(`piedwagtail: ${url}`);

    // 6. Hobby
    url = await getFileUrl('File:Falco subbuteo - Eurasian Hobby XC469763.mp3');
    console.log(`hobby: ${url}`);

    // 7. Twite - Try to find better, otherwise generic
    console.log('Searching for Twite...');
    let attempts = await searchWikimedia('Carduelis flavirostris XC'); // Synonyms
    if (attempts.length === 0) attempts = await searchWikimedia('Twite bird audio');

    if (attempts.length > 0) {
        console.log(`Found Twite candidate: ${attempts[0].title}`);
        url = await getFileUrl(attempts[0].title);
        console.log(`twite: ${url}`);
    } else {
        console.log('Using fallback for Twite');
        url = await getFileUrl('File:De-Berghänfling.ogg');
        console.log(`twite: ${url}`);
    }
}

run();
