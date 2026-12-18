# SimpleSpotify · On repeat

A local React playlist for tracking the links you revisit most. The GIGIH exercise connects a responsive React interface to an Express API backed by MongoDB.

![Desktop view](docs/desktop.png)

[Mobile screenshot](docs/mobile.png)

## Run locally

Start [the paired API](https://github.com/rizkyyusfian/simplespotify) with local MongoDB on port 27018. In the API directory, run `node demo.cjs` once for sample data. In this frontend directory, use Node 24 and Python 3.

```sh
npm ci --ignore-scripts
npm run build
python3 -m http.server 3101 --bind 127.0.0.1 -d build
```

Open [the local demo](http://127.0.0.1:3101/). Both desktop and mobile views were checked in Chrome. This prototype uses the legacy Create React App toolchain and still has build warnings.

## Try it

Add a unique title, an artist and an HTTP(S) URL. Select **Count play** and refresh to confirm persistence and ranking. **Open** follows an external link. The four fictional sample tracks use placeholder links. Counting is manual. This demo does not stream audio.

Port 3101 selects the local playlist. Set REACT_APP_LOCAL_PLAYLIST=true before building to use this mode on another port. The original Spotify OAuth experiment is separate and unverified.

## Author

Muhammad Rizky Yusfian Yusuf ([@rizkyyusfian](https://github.com/rizkyyusfian)). [MIT](LICENSE) covers original contributions only. Third-party assets, datasets and dependencies retain their own terms.
