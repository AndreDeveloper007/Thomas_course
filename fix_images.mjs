import fs from 'fs';

// Specific list of birds to fix
const birdsToFix = [
    { id: 'wren', scientificName: 'Troglodytes troglodytes', query: 'Troglodytes troglodytes bird -chimpanzee' },
    { id: 'pheasant', scientificName: 'Phasianus colchicus', query: 'Phasianus colchicus bird -skeleton -drawing' },
    { id: 'redwing', scientificName: 'Turdus iliacus', query: 'Turdus iliacus bird -museum -plate' },
    { id: 'songthrush', scientificName: 'Turdus philomelos', query: 'Turdus philomelos bird -museum -plate' },
    { id: 'treecreeper', scientificName: 'Certhia familiaris', query: 'Certhia familiaris bird -museum -plate' },
    { id: 'hobby', scientificName: 'Falco subbuteo', query: 'Falco subbuteo bird -museum -plate' },
    { id: 'chough', scientificName: 'Pyrrhocorax pyrrhocorax', query: 'Pyrrhocorax pyrrhocorax bird -museum -plate' },
    { id: 'meadowpipit', scientificName: 'Anthus pratensis', query: 'Anthus pratensis bird -museum -plate' }
];

async function searchWikimedia(query) {
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=1&format=json`;
    try {
        const res = await fetch(url, { headers: { 'User-Agent': 'BirdQuizBot/1.0 (test@example.com)' } });
        const data = await res.json();
        if (data.query.search.length > 0) {
            return data.query.search[0].title;
        }
    } catch (e) {
        console.error(`Error searching for ${query}:`, e);
    }
    return null;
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
    const results = {};
    for (const bird of birdsToFix) {
        console.log(`Fixing ${bird.id} (${bird.scientificName})...`);

        // Prioritize JPG
        let title = await searchWikimedia(`${bird.query} filetype:jpg`);
        if (!title) title = await searchWikimedia(bird.query);

        const url = await getFileUrl(title);
        results[bird.id] = url;
        console.log(`Found: ${url}`);
    }

    fs.writeFileSync('fixed_images_map.json', JSON.stringify(results, null, 2));
    console.log('Done!');
}

run();
