---
slug: "projects/nabework"
nameOfClass: "projects-items"
title: "Nabework"
added: "2025-06-01"
video: "false"
listName: "🏢 /Nabework"
popupImageSrc: "nabework-banner.svg"
popupImageAlt: "Nabework project banner"
popupLiveLink: "https://nabework.com"
popupGithubLink: "https://github.com/Nobleezenwa"
techIcons: [
        "react",
        "nextdotjs",
        "nodedotjs",
        "python",
        "fastapi",
        "rust",
        "cplusplus",
        "postgresql",
        "redis",
        "apachekafka",
        "docker",
        "amazonaws",
        "terraform",
        "githubactions",
        "grafana"
      ]
---

### Overview

Nabework is a polyglot SaaS platform built for real estate, hotel, and property management clients. I joined as a founding engineer and architected the system end-to-end — frontend, backend, and infrastructure — from day one.

### The build

The backend is deliberately polyglot: Node.js/Express and Python/FastAPI handle most services and ML workloads, while Rust and C++ power the latency-critical modules, balancing development speed against raw performance where it matters most.

<ul>
<li>- Engineered to support up to 500,000 concurrent users on a single CPU core while maintaining 99.99999% uptime</li>
<li>- Frontend built with React, Vite, TypeScript, and Next.js, backed by PostgreSQL and Redis</li>
<li>- CI/CD and infrastructure-as-code via GitHub Actions, Terraform, and Ansible, containerized with Docker on AWS</li>
<li>- Event streaming with Kafka and a full observability stack — OpenTelemetry Collector, Jaeger, Prometheus, and Grafana</li>
<li>- Cross-language testing standard (Vitest, Playwright, Jest, Pytest, Cargo test, GoogleTest) to keep the polyglot codebase reliable at scale</li>
</ul>
