#!/usr/bin/env python3
"""
Deploy FlyFrequentFlyer.com to the Ubuntu VPS.

Builds locally first (so Aviasales data is fetched from a non-blocked IP),
then uploads the pre-built .next output plus source, installs production
dependencies on the server, and restarts PM2.

Usage:
    VPS_PASSWORD="your-password" python scripts/deploy.py

Requires paramiko:
    pip install paramiko
"""

import os
import sys
import tarfile
import tempfile
from pathlib import Path
from datetime import datetime

import paramiko

# Configuration
HOST = "43.156.135.132"
USER = "ubuntu"
APP_DIR = "/var/www/flyfrequentflyer.com"
PM2_NAME = "flyfrequentflyer"
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Secrets from environment (never hardcode)
VPS_PASSWORD = os.environ.get("VPS_PASSWORD")
AVIASALES_API_TOKEN = os.environ.get("AVIASALES_API_TOKEN")
AVIASALES_PARTNER_ID = os.environ.get("AVIASALES_PARTNER_ID")


def _safe_print(text: str) -> None:
    # Windows consoles may not support Unicode; replace unprintable chars.
    safe = text.encode("cp1252", errors="replace").decode("cp1252")
    print(safe)


def log(msg: str) -> None:
    _safe_print(f"[{datetime.now().isoformat()}] {msg}")


def run_local(command: str, cwd: Path = PROJECT_ROOT) -> int:
    log(f"LOCAL: {command}")
    return os.system(f"cd {cwd} && {command}")


def build_tarball(include_next: bool) -> str:
    """Create a gzipped tarball of the project, excluding local artifacts."""
    exclude = {
        ".git",
        "node_modules",
        ".env*.local",
        "*.tar.gz",
        "scripts/deploy.py",
    }
    if not include_next:
        exclude.add(".next")

    fd, tar_path = tempfile.mkstemp(suffix=".tar.gz", prefix="flyfrequentflyer-deploy-")
    os.close(fd)

    log(f"Creating tarball: {tar_path}")
    with tarfile.open(tar_path, "w:gz") as tar:
        for item in PROJECT_ROOT.iterdir():
            if item.name in exclude:
                continue
            arcname = item.name
            tar.add(item, arcname=arcname)

    size_mb = os.path.getsize(tar_path) / (1024 * 1024)
    log(f"Tarball size: {size_mb:.2f} MB")
    return tar_path


def run_remote(ssh: paramiko.SSHClient, command: str) -> tuple[int, str, str]:
    log(f"SSH: {command}")
    stdin, stdout, stderr = ssh.exec_command(command)
    exit_code = stdout.channel.recv_exit_status()
    out = stdout.read().decode("utf-8", errors="replace")
    err = stderr.read().decode("utf-8", errors="replace")
    if out:
        _safe_print(out)
    if err:
        _safe_print(err)
    return exit_code, out, err


def deploy() -> int:
    if not VPS_PASSWORD:
        log("ERROR: VPS_PASSWORD environment variable is required")
        return 1

    if not AVIASALES_API_TOKEN or not AVIASALES_PARTNER_ID:
        log("ERROR: AVIASALES_API_TOKEN and AVIASALES_PARTNER_ID environment variables are required")
        return 1

    log("Building locally (Aviasales API works from this IP)")
    if run_local("npm run build") != 0:
        log("ERROR: Local build failed")
        return 1

    tarball = build_tarball(include_next=True)
    try:
        log(f"Connecting to {HOST} as {USER}")
        ssh = paramiko.SSHClient()
        ssh.set_missing_host_key_policy(paramiko.AutoAddPolicy())
        ssh.connect(HOST, username=USER, password=VPS_PASSWORD, timeout=30)

        remote_tar = f"/tmp/{Path(tarball).name}"
        log(f"Uploading tarball to {remote_tar}")
        sftp = ssh.open_sftp()
        sftp.put(tarball, remote_tar)
        sftp.close()

        log("Preparing app directory and extracting source")
        run_remote(ssh, f"mkdir -p {APP_DIR} && rm -rf {APP_DIR}/*")
        run_remote(ssh, f"tar -xzf {remote_tar} -C {APP_DIR}")

        log("Writing .env.local on VPS")
        env_content = (
            f"AVIASALES_API_TOKEN={AVIASALES_API_TOKEN}\n"
            f"AVIASALES_PARTNER_ID={AVIASALES_PARTNER_ID}\n"
        )
        run_remote(
            ssh,
            f"cat > {APP_DIR}/.env.local << 'EOF'\n{env_content}EOF",
        )

        log("Installing production dependencies on VPS")
        exit_code, _, _ = run_remote(
            ssh, f"cd {APP_DIR} && npm install --production 2>&1 | tail -50"
        )
        if exit_code != 0:
            log("npm install --production failed, trying full install")
            run_remote(ssh, f"cd {APP_DIR} && npm install 2>&1 | tail -50")

        log("Restarting PM2 process")
        run_remote(ssh, f"pm2 restart {PM2_NAME} --update-env || pm2 start npm --name {PM2_NAME} -- start")
        run_remote(ssh, "pm2 save")

        log("Cleaning up remote tarball")
        run_remote(ssh, f"rm -f {remote_tar}")

        log("Deployment complete")
        return 0
    finally:
        try:
            ssh.close()
        except Exception:
            pass
        if os.path.exists(tarball):
            os.remove(tarball)


if __name__ == "__main__":
    sys.exit(deploy())
