import React from "react"
import { Link } from "gatsby"

const Footer = () => {
  return (
    <footer
      style={{ display: "flex", flexDirection: "column", margin: "auto" }}
    >
      <div style={{ margin: "auto" }}>
        <Link to="/">Home</Link> {" | "}
        <a href="mailto:contact@nobleezenwa.com">Contact</a>
        {" | "}
        <a
          href="https://www.github.com/Nobleezenwa"
          target="_blank"
          rel="noopener noreferrer"
        >
          GitHub
        </a>
      </div>
      <span
        style={{
          margin: "auto",
          fontSize: "xx-small",
          textAlign: "center",
          paddingBottom: "10px",
        }}
      >
        © 2025-{new Date().getFullYear()} Noble Ezenwa {" | "} Source code
        distributed under MIT License
      </span>
    </footer>
  )
}

export default Footer
