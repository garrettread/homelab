# 🏠 Homelab Platform

A self-hosted infrastructure platform running on an Ubuntu Server virtual machine inside Proxmox.

This homelab is built to simulate a modern production environment while learning DevOps, Cloud Engineering, Linux, Docker, Monitoring, Networking, and eventually Kubernetes.

---

# Architecture

```text
                            Internet
                                │
                        Cloudflare DNS
                                │
                       Cloudflare Tunnel
                                │
                    Nginx Proxy Manager
                                │
     ┌──────────────┬──────────────┬──────────────┬──────────────┐
     │              │              │              │              │
 Homepage      Portainer      Grafana      Uptime Kuma      Dozzle
                                │
                                ▼
                          Prometheus
                          ▲         ▲
                          │         │
                  Node Exporter   cAdvisor
```

---

# Repository Structure

```text
homelab/
├── README.md
├── apps/
├── backups/
├── compose/
│   ├── cadvisor/
│   ├── cloudflared/
│   ├── dozzle/
│   ├── grafana/
│   ├── homepage/
│   ├── nginx-proxy-manager/
│   ├── node-exporter/
│   ├── portainer/
│   ├── prometheus/
│   ├── uptime-kuma/
│   └── whoami/
├── data/
├── docs/
│   ├── architecture.md
│   ├── networking.md
│   ├── recovery.md
│   └── services.md
└── scripts/
```

---

# Directory Overview

| Directory | Purpose |
|-----------|---------|
| `compose/` | Docker Compose stack for every service |
| `data/` | Persistent application data |
| `docs/` | Homelab documentation |
| `scripts/` | Helper and automation scripts |
| `backups/` | Backup archives |
| `apps/` | Future self-hosted applications |

---

# Infrastructure Stack

## Core Infrastructure

| Service | Purpose | URL |
|----------|---------|-----|
| Homepage | Internal dashboard | https://home.flimsyllama.com |
| Portainer | Docker management | https://portainer.flimsyllama.com |
| Nginx Proxy Manager | Reverse proxy | https://npm.flimsyllama.com |
| Cloudflare Tunnel | Secure external access | Internal |
| Whoami | HTTP testing | https://whoami.flimsyllama.com |

---

## Monitoring Stack

| Service | Purpose | URL |
|----------|---------|-----|
| Uptime Kuma | Availability monitoring | https://uptime.flimsyllama.com |
| Prometheus | Metrics collection | https://metrics.flimsyllama.com |
| Grafana | Dashboards | https://grafana.flimsyllama.com |
| Node Exporter | Ubuntu host metrics | Internal |
| cAdvisor | Docker metrics | Internal |
| Dozzle | Live Docker logs | https://logs.flimsyllama.com |

---

# Docker Networking

All public-facing containers are attached to the shared Docker network:

```text
proxy
```

This allows Nginx Proxy Manager to communicate with containers directly using Docker DNS.

Examples:

```text
homepage:3000
grafana:3000
prometheus:9090
uptime-kuma:3001
dozzle:8080
portainer:9000
```

---

# Monitoring Architecture

```text
Ubuntu Host
      │
Node Exporter
      │
      ▼
 Prometheus
      ▲
      │
cAdvisor
      ▲
      │
Docker Containers
      │
      ▼
 Grafana
```

Prometheus currently scrapes:

- Prometheus
- Node Exporter
- cAdvisor

---

# Operational Views

Each tool answers a different operational question.

| Tool | Question Answered |
|------|-------------------|
| Homepage | What services exist? |
| Uptime Kuma | Are services online? |
| Dozzle | What are containers logging? |
| Grafana | How are services performing? |
| Portainer | How are containers managed? |

---

# Current Services

- Homepage
- Portainer
- Nginx Proxy Manager
- Cloudflared
- Whoami
- Uptime Kuma
- Dozzle
- Prometheus
- Grafana
- Node Exporter
- cAdvisor

---

# Current Dashboard

Current Grafana dashboard includes:

### Host Metrics

- CPU Usage
- Memory Usage

### Docker Metrics

- Container CPU Usage
- Container Memory Usage
- Container selector

---

# Goals

## Phase 1 — Infrastructure ✅

- [x] Proxmox
- [x] Ubuntu Server
- [x] Docker
- [x] Docker Compose
- [x] Cloudflare Tunnel
- [x] Nginx Proxy Manager
- [x] Homepage
- [x] Portainer

---

## Phase 2 — Monitoring ✅

- [x] Uptime Kuma
- [x] Dozzle
- [x] Prometheus
- [x] Node Exporter
- [x] cAdvisor
- [x] Grafana

---

## Phase 3 — Platform 🚧

- [ ] Complete documentation
- [ ] Automated backups
- [ ] Helper scripts
- [ ] Homepage polish
- [ ] Gitea
- [ ] Internal Developer Platform

---

## Phase 4 — Kubernetes

- [ ] k3s
- [ ] GitOps
- [ ] Helm
- [ ] ArgoCD
- [ ] High Availability
- [ ] Monitoring Stack Migration

---

# Common Commands

## List running containers

```bash
docker ps
```

---

## List Docker Compose projects

```bash
docker compose ls
```

---

## Inspect Docker network

```bash
docker network inspect proxy
```

---

## Start a service

```bash
cd ~/homelab/compose/<service>
docker compose up -d
```

---

## Stop a service

```bash
cd ~/homelab/compose/<service>
docker compose down
```

---

## Restart a service

```bash
docker compose restart
```

---

## View logs

```bash
docker logs <container> --tail 100
```

---

## View running containers

```bash
docker ps --format "table {{.Names}}\t{{.Status}}\t{{.Networks}}"
```

---

# Documentation

Additional documentation lives in:

```
docs/
```

- architecture.md
- networking.md
- services.md
- recovery.md

---

# Long-Term Vision

The goal of this homelab is to become a production-style internal platform that demonstrates skills in:

- Linux Administration
- Docker
- Docker Compose
- Networking
- Reverse Proxies
- Cloudflare
- Monitoring
- Observability
- Infrastructure as Code
- Git
- Automation
- Kubernetes
- Cloud Engineering
- DevOps
- Site Reliability Engineering (SRE)

Rather than simply hosting services, this environment is intended to mirror the architecture, operational practices, and tooling commonly found in modern engineering organizations.
