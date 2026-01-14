import fs from 'fs';

// Global fetch is available in Node 18+

const birds = [
    { id: 'coaltit', scientificName: 'Periparus ater' },
    { id: 'greattit', scientificName: 'Parus major' },
    { id: 'longtailedtit', scientificName: 'Aegithalos caudatus' },
    { id: 'wren', scientificName: 'Troglodytes troglodytes' },
    { id: 'songthrush', scientificName: 'Turdus philomelos' },
    { id: 'mistlethrush', scientificName: 'Turdus viscivorus' },
    { id: 'redwing', scientificName: 'Turdus iliacus' },
    { id: 'goldcrest', scientificName: 'Regulus regulus' },
    { id: 'nuthatch', scientificName: 'Sitta europaea' },
    { id: 'greenfinch', scientificName: 'Chloris chloris' },
    { id: 'bullfinch', scientificName: 'Pyrrhula pyrrhula' },
    { id: 'chaffinch', scientificName: 'Fringilla coelebs' },
    { id: 'housesparrow', scientificName: 'Passer domesticus' },
    { id: 'treesparrow', scientificName: 'Passer montanus' },
    { id: 'carrioncrow', scientificName: 'Corvus corone' },
    { id: 'magpie', scientificName: 'Pica pica' },
    { id: 'eurasianjay', scientificName: 'Garrulus glandarius' },
    { id: 'jackdaw', scientificName: 'Coloeus monedula' },
    { id: 'greatspottedwoodpecker', scientificName: 'Dendrocopos major' },
    { id: 'herringgull', scientificName: 'Larus argentatus' },
    { id: 'blackheadedgull', scientificName: 'Chroicocephalus ridibundus' },
    { id: 'rockdove', scientificName: 'Columba livia' },
    { id: 'mallard', scientificName: 'Anas platyrhynchos' },
    { id: 'sparrowhawk', scientificName: 'Accipiter nisus' },
    { id: 'commonstarling', scientificName: 'Sturnus vulgaris' },
    { id: 'oystercatcher', scientificName: 'Haematopus ostralegus' },
    { id: 'moorhen', scientificName: 'Gallinula chloropus' },
    { id: 'pheasant', scientificName: 'Phasianus colchicus' },
    { id: 'piedwagtail', scientificName: 'Motacilla alba' },
    { id: 'greywagtail', scientificName: 'Motacilla cinerea' },
    { id: 'commonbuzzard', scientificName: 'Buteo buteo' },
    { id: 'treecreeper', scientificName: 'Certhia familiaris' },
    { id: 'fieldfare', scientificName: 'Turdus pilaris' },
    { id: 'yellowhammer', scientificName: 'Emberiza citrinella' },
    { id: 'chiffchaff', scientificName: 'Phylloscopus collybita' },
    { id: 'willowwarbler', scientificName: 'Phylloscopus trochilus' },
    { id: 'hobby', scientificName: 'Falco subbuteo' },
    { id: 'chough', scientificName: 'Pyrrhocorax pyrrhocorax' },
    { id: 'twite', scientificName: 'Linaria flavirostris' },
    { id: 'skylark', scientificName: 'Alauda arvensis' },
    { id: 'meadowpipit', scientificName: 'Anthus pratensis' }
];

async function searchWikimedia(query, distinctType) {
    // Using more specific params to get better results
    const url = `https://commons.wikimedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(query)}&srnamespace=6&srlimit=1&format=json`;

    try {
        const res = await fetch(url, { headers: { 'User-Agent': 'BirdQuizBot/1.0 (test@example.com)' } }); // User agent is polite
        const data = await res.json();
        if (data.query.search.length > 0) {
            return data.query.search[0].title;
        }
    } catch (e) {
        console.error(`Error searching for ${query}:`, e);
    }
    return null;
}

async function getFileUrl(title, type) {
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

    for (const bird of birds) {
        console.log(`Processing ${bird.scientificName}...`);

        // Audio: Search for "ScientificName .ogg" or "ScientificName audio"
        let audioTitle = await searchWikimedia(`${bird.scientificName} .ogg`, 'audio');
        if (!audioTitle) audioTitle = await searchWikimedia(`${bird.scientificName} audio`, 'audio');
        if (!audioTitle) audioTitle = await searchWikimedia(`${bird.scientificName} song`, 'audio');

        const audioUrl = await getFileUrl(audioTitle, 'audio');

        // Image: Search for "ScientificName"
        let imageTitle = await searchWikimedia(`${bird.scientificName} filetype:jpg`, 'image');
        if (!imageTitle) imageTitle = await searchWikimedia(`${bird.scientificName}`, 'image');

        const imageUrl = await getFileUrl(imageTitle, 'image');

        results[bird.id] = {
            image: imageUrl || '',
            audio: audioUrl || ''
        };

        // Gentle rate limit
        // await new Promise(r => setTimeout(r, 100)); 
    }

    fs.writeFileSync('bird_media_map.json', JSON.stringify(results, null, 2));
    console.log('Done!');
}

run();
