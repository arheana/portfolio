import { useState } from "react"
import { songs } from "../data/songs"

function Playlist() {
  return (
    <section
      id="playlist"
      className="playlist"
    >
      <div>
        <span className="section-number">
          04
        </span>

        <h2>
          currently on repeat
          ♫
        </h2>
      </div>

      <div className="playlist-card">

        <p>
          CURRENTLY PLAYING
        </p>

        <h3>
          Somebody Else
        </h3>

        <p>
          The 1975
        </p>

        <button>
          ▶
        </button>

      </div>

    </section>
  )
}

export default Playlist