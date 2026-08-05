# Disaster Recovery

This document describes how to rebuild the homelab from scratch after a complete loss of the Ubuntu VM.

---

# Recovery Goal

Recover the entire platform with minimal downtime while preserving configuration and application data.

---

# Prerequisites

Required:

- Proxmox host
- Ubuntu Server ISO
- Internet access
- Git repository containing homelab configuration
- Backup archive

---

# Step 1 — Create Ubuntu VM

- Create new Ubuntu Server VM
- Configure networking
- Update packages

```bash
sudo apt update
sudo apt upgrade -y
```

---

# Step 2 — Install Docker

Install:

- Docker Engine
- Docker Compose plugin

Verify:

```bash
docker --version
docker compose version
```

---

# Step 3 — Restore Repository

Clone:

```bash
git clone <repository>
```

Restore:

```
~/homelab
```

---

# Step 4 — Restore Persistent Data

Restore:

```
~/homelab/data
```

Verify:

- Portainer database
- NPM certificates
- Homepage configuration
- Grafana data
- Prometheus data

---

# Step 5 — Create Docker Network

```bash
docker network create proxy
```

---

# Step 6 — Start Infrastructure

Recommended order:

1. Cloudflared
2. Nginx Proxy Manager
3. Homepage
4. Portainer

---

# Step 7 — Start Monitoring

1. Prometheus
2. Node Exporter
3. cAdvisor
4. Grafana
5. Uptime Kuma
6. Dozzle

---

# Step 8 — Verification

Verify:

- Homepage accessible
- NPM accessible
- Grafana accessible
- Prometheus targets UP
- Uptime Kuma healthy
- Dozzle receiving logs

---

# Recovery Checklist

- Docker installed
- Compose installed
- Proxy network exists
- Data restored
- Containers running
- Tunnel connected
- DNS resolving
- HTTPS working
- Monitoring healthy

---

# Future Improvements

Planned:

- Automated nightly backups
- Off-site backup storage
- Restore testing
- Infrastructure as Code
- One-command deployment
