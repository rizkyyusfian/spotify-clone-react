import { useEffect, useState } from 'react';

const api = (process.env.REACT_APP_PLAYLIST_API || 'http://127.0.0.1:3000') + '/playlist';

export default function LocalPlaylist() {
    const [songs, setSongs] = useState([]);
    const [message, setMessage] = useState('');
    const [busy, setBusy] = useState(false);

    async function load() {
        const response = await fetch(api + '?sort=most-played');
        if (!response.ok) throw new Error();
        setSongs(await response.json());
    }

    useEffect(() => {
        load().catch(() => setMessage('Start SimpleSpotify on port 3000 to load your playlist.'));
    }, []);

    async function save(song, form) {
        setBusy(true);
        try {
            const response = await fetch(api + (form ? '' : '/play'), {
                method: 'POST', headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(song)
            });
            if (!response.ok) throw new Error();
            if (form) form.reset();
            await load();
            setMessage(form ? 'Track added.' : 'Play counted.');
        } catch {
            setMessage('Could not update the playlist. Check the local API.');
        } finally {
            setBusy(false);
        }
    }

    return <main className="local-playlist">
      <section>
        <header><b>◉ SimpleSpotify</b><span>Local library</span></header>
        <h1>On repeat</h1>
        <p>Save track links and count plays manually. Most played tracks appear first.</p>

        <form onSubmit={event => {
            event.preventDefault();
            const song = Object.fromEntries(new FormData(event.currentTarget));
            if (songs.some(item => item.title === song.title)) return setMessage('Choose a unique title.');
            if (!song.title.trim() || !song.artist.trim()) return setMessage('Enter a title and artist.');
            save(song, event.currentTarget);
        }}>
            <input required name="title" aria-label="Title" placeholder="Track title" />
            <input required name="artist" aria-label="Artist" placeholder="Artist" />
            <input required name="url" type="url" pattern="https?://.+" aria-label="Track URL" placeholder="Track URL" />
            <button disabled={busy}>Add track</button>
        </form>
        <p role="status">{message}</p>
        {!songs.length && !message && <p>Add your first track above.</p>}
        {songs.map(song => <div className="local-track" key={song._id}>
            <span><strong>{song.title}</strong>{song.artist}</span>
            <span>{song.playCount} plays</span>
            {/^https?:\/\//i.test(song.url) && <a href={song.url} target="_blank" rel="noreferrer">Open ↗</a>}
            <button disabled={busy} onClick={() => save({title:song.title})}>Count play</button>
        </div>)}
      </section>
    </main>;
}
