# Services

This document describes every service running in the homelab.

---

# Cloudflared

## Purpose

Provides secure outbound tunnels to Cloudflare.

## Compose

```
compose/cloudflared
```

## Public Access

Internal only

## Depends On

- Cloudflare Zero Trust

---

# Homepage

## Purpose

Landing page for the homelab.

## Compose

```
compose/homepage
```

## URL

https://home.flimsyllama.com

---

# Nginx Proxy Manager

## Purpose

Reverse proxy and SSL termination.

## Compose

```
compose/nginx-proxy-manager
```

## URL

https://npm.flimsyllama.com

---

# Portainer

## Purpose

Docker management interface.

## Compose

```
compose/portainer
```

## URL

https://portainer.flimsyllama.com

---

# Whoami

## Purpose

Simple HTTP service for testing routing and reverse proxy configuration.

## Compose

```
compose/whoami
```

## URL

https://whoami.flimsyllama.com

---

# Uptime Kuma

## Purpose

Service availability monitoring.

## Compose

```
compose/uptime-kuma
```

## URL

https://uptime.flimsyllama.com

Monitors:

- Homepage
- Portainer
- NPM
- Grafana
- Prometheus
- Dozzle
- Whoami

---

# Dozzle

## Purpose

Live Docker logs.

## Compose

```
compose/dozzle
```

## URL

https://logs.flimsyllama.com

---

# Prometheus

## Purpose

Metrics collection and storage.

## Compose

```
compose/prometheus
```

## URL

https://metrics.flimsyllama.com

Current scrape targets:

- Prometheus
- Node Exporter
- cAdvisor

---

# Node Exporter

## Purpose

Exports Ubuntu host metrics.

Collected Metrics

- CPU
- Memory
- Disk
- Filesystems
- Network

Public URL

Internal only

---

# cAdvisor

## Purpose

Exports Docker container metrics.

Collected Metrics

- CPU
- Memory
- Network
- Filesystem
- Restarts

Public URL

Internal only

---

# Grafana

## Purpose

Visualization platform.

## Compose

```
compose/grafana
```

## URL

https://grafana.flimsyllama.com

Current Dashboard

- Homelab Overview

Data Sources

- Prometheus
