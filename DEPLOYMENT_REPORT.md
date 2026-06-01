# Hermes Docker Build and Publish Deployment Report

This report documents the build and publish status of the Hermes Insurance Platform - Admin Service Docker images executed on the Linux VM.

## VM Details
- **SSH Host Address**: `13.71.83.23`
- **SSO Username**: `adminuser`
- **Workspace Directory**: `/home/adminuser/Hermes-Admin-Service`

## Docker Infrastructure Version
- **Docker Client & Engine Version**: `24.0.7, build 24.0.7-0ubuntu2~22.04.1`
- **Docker Compose Version**: `v2.24.5`

## Docker Hub Registry Details
- **Docker Hub Namespace**: `praveenx03`
- **Authentication**: Pre-authenticated SSO on the VM

---

## Build and Publish Status

### 1. Backend Service Image
- **Module Directory**: `admin-service/`
- **Target Tag**: `praveenx03/hermes-admin-service:latest`
- **Final Built Size**: `216MB`
- **Build Status**: **SUCCESSFUL**
- **Registry Push Status**: **SUCCESSFUL**
- **Docker Hub Repository URL**: [https://hub.docker.com/r/praveenx03/hermes-admin-service](https://hub.docker.com/r/praveenx03/hermes-admin-service)
- **Image Digest**: `sha256:49811c79a9ccfae94d6e902b9e6fa9a82647c2e3af99e2a875a5e9cd9f7c0065`

### 2. Frontend Web Application Image
- **Module Directory**: `admin-ui/`
- **Target Tag**: `praveenx03/hermes-admin-ui:latest`
- **Final Built Size**: `184MB`
- **Build Status**: **SUCCESSFUL**
- **Registry Push Status**: **SUCCESSFUL**
- **Docker Hub Repository URL**: [https://hub.docker.com/r/praveenx03/hermes-admin-ui](https://hub.docker.com/r/praveenx03/hermes-admin-ui)
- **Image Digest**: `sha256:4d70df887dc74135e6c986c7104b20757a6e11bc9170e5b7dfb813be6cf72a39`

---

## Summary of Completed Deployment Steps
1. Mapped SSH pseudo-terminal connection parameters using PuTTY Link (`plink`) to access the VM.
2. Verified local Docker Engine and Docker Compose versions on the Linux VM.
3. Successfully compiled and built the Node/Express backend TS code and packaged the base image.
4. Compiled and compiled the Next.js 15 App router standalone frontend and packaged the UI image.
5. Pushed both tagged images dynamically to the authenticated `praveenx03` Docker Hub namespace, leveraging cached image layers for optimal speed.
