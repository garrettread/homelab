# Homelab Architecture

## Purpose

This document describes the overall architecture of the homelab platform and how each component interacts.

---

# High-Level Architecture

```text
                           Internet
                               │
                       Cloudflare DNS
                               │
                      Cloudflare Tunnel
                               │
                  Nginx Proxy Manager
                               │
      ┌──────────────┬──────────────┬──────────────┐
      │              │              │
   Homepage      Portainer      Grafana
      │              │              │
      └──────────────┴──────────────┘
                     │
               Docker Network
                   (proxy)
                     │
        ┌────────────┴────────────┐
        │                         │
   Prometheus               Uptime Kuma
        │
        │
  ┌─────┴─────┐
  │           │
Node Exporter cAdvisor
```

---

# Physical Architecture

```text
Internet
    │
AT&T Fiber
    │
Router
    │
Proxmox Host
    │
Ubuntu Server VM
    │
Docker
    │
Docker Compose
```

---

# Docker Networking

Every public application joins the shared Docker network:

```
proxy
```

Containers communicate internally by Docker DNS.

Examples:

```
grafana:3000

prometheus:9090

homepage:3000

uptime-kuma:3001

dozzle:8080
```

---

# External Traffic Flow

```
Client

↓

Cloudflare DNS

↓

Cloudflare Tunnel

↓

Nginx Proxy Manager

↓

Requested Container
```

No inbound ports are opened on the home network.

---

# Metrics Flow

```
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

---

# Logging Flow

```
Docker Containers

↓

Docker Engine

↓

Dozzle
```

---

# Health Monitoring

```
Uptime Kuma

↓

HTTPS Checks

↓

Homepage
Portainer
Grafana
NPM
Whoami
```

---

# Persistent Data

Persistent application data is stored under:

```
~/homelab/data
```

Configuration is stored under:

```
~/homelab/compose
```

Documentation lives under:

```
~/homelab/docs
```

---

# Future Architecture

Planned additions include:

- Gitea
- Automated backups
- Helper scripts
- Authentik
- Internal developer platform
- k3s
- GitOps
