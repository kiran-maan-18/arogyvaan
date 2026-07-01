# Ambient sound slot

Drop a royalty-free ambient loop (leaves/steam/nature tones work best) at:

```
public/audio/ambient.mp3
```

The cinematic loading screen's speaker toggle (`CinematicLoader.tsx`) plays this file
on user interaction and silently no-ops if the file is missing, so the loader works
fine with or without it.
