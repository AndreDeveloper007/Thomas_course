import fs from 'fs';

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
    const url = await getFileUrl('File:Certhia familiaris 01.jpg');
    console.log(`Found: ${url}`);
}

run();
