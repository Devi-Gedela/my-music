function App() {
  const songs = [
    { title: "Reddy Gari Ammai", src: "https://open.spotify.com/embed/track/2IEpEovjPzIbNuPoweyCTo" },
    { title: "Love Song (Kannappa)", src: "https://open.spotify.com/embed/track/0PbtWnLqB4HC2GA6BSqWw8" },
    { title: "Samajavaragamana", src: "https://open.spotify.com/embed/track/0PlbefdUlRTAAAQKt60Z91" },
    { title: "Inkem Inkem Inkem Kaavaale (Geetha Govindam)", src: "https://open.spotify.com/embed/track/5JnXwEckWO0oFijOyTZDLf" },
    { title: "Romantic Playlist 1", src: "https://open.spotify.com/embed/playlist/37i9dQZF1E8D3TO3yGK4be" },
    { title: "Telugu Love Songs", src: "https://open.spotify.com/embed/playlist/37i9dQZF1DX44F1QWqYoaV" },
    { title: "Top Telugu Love Songs", src: "https://open.spotify.com/embed/playlist/5McstSASYwE7n9FvLZPyUr" },
    { title: "Telugu Love Songs by Siri", src: "https://open.spotify.com/embed/playlist/5gmyujl9jtRpRgWAfDXBZ4" },
    { title: "Top Telugu Love Songs (90s–2025)", src: "https://open.spotify.com/embed/playlist/6211D6lAXgVRInEs0E1hcY" }
];

  return (
    <div>
      {songs.map((song, idx) => (
        <div key={idx} style={{ marginBottom: "24px" }}>
          <h3>{song.title}</h3>
          <iframe
            style={{ borderRadius: "12px" }}
            src={song.src}
            width="100%"
            height="80"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          ></iframe>
        </div>
      ))}
    </div>
  );
}
export default App;
