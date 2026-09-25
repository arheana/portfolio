import { useState } from "react"

// Shows the project image, or a soft placeholder block until the file exists.
function ProjectImage({ src, alt }) {
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div className="image-fallback" role="img" aria-label={alt}>
        <span>{alt.charAt(0)}</span>
      </div>
    )
  }

  return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      draggable="false"
      onError={() => setFailed(true)}
    />
  )
}

export default ProjectImage
