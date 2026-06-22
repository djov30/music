#!/usr/bin/env bash
set -euo pipefail

# ─────────────────────────────────────────────────────────────────────────────
#  DJOV AI Agent — Installer
#  Usage: curl -fsSL https://djov30.github.io/music/install.sh | bash
# ─────────────────────────────────────────────────────────────────────────────

AGENT_NAME="djov-agent"
REPO="djov30/music"
INSTALL_DIR="${INSTALL_DIR:-}"
VERSION="${VERSION:-latest}"

# ── Colors ────────────────────────────────────────────────────────────────────
if [ -t 1 ]; then
  BOLD="\033[1m"; DIM="\033[2m"; RED="\033[0;31m"; GREEN="\033[0;32m"
  YELLOW="\033[0;33m"; CYAN="\033[0;36m"; RESET="\033[0m"
else
  BOLD=""; DIM=""; RED=""; GREEN=""; YELLOW=""; CYAN=""; RESET=""
fi

# ── Helpers ───────────────────────────────────────────────────────────────────
info()    { printf "  ${CYAN}•${RESET} %s\n" "$*"; }
success() { printf "  ${GREEN}✓${RESET} %s\n" "$*"; }
warn()    { printf "  ${YELLOW}!${RESET} %s\n" "$*" >&2; }
error()   { printf "  ${RED}✗${RESET} %s\n" "$*" >&2; exit 1; }
step()    { printf "\n${BOLD}%s${RESET}\n" "$*"; }

banner() {
  printf "${CYAN}"
  cat << 'EOF'

    ██████╗      ██╗ ██████╗ ██╗   ██╗
    ██╔══██╗     ██║██╔═══██╗██║   ██║
    ██║  ██║     ██║██║   ██║██║   ██║
    ██║  ██║██   ██║██║   ██║╚██╗ ██╔╝
    ██████╔╝╚█████╔╝╚██████╔╝ ╚████╔╝
    ╚═════╝  ╚════╝  ╚═════╝   ╚═══╝

         AI Agent  —  Super Intelligence

EOF
  printf "${RESET}"
}

# ── Platform detection ────────────────────────────────────────────────────────
detect_platform() {
  OS="$(uname -s)"
  ARCH="$(uname -m)"

  case "$OS" in
    Linux)  OS_NAME="linux" ;;
    Darwin) OS_NAME="darwin" ;;
    *)      error "Unsupported operating system: $OS" ;;
  esac

  case "$ARCH" in
    x86_64 | amd64)  ARCH_NAME="x86_64" ;;
    arm64  | aarch64) ARCH_NAME="arm64" ;;
    *)      error "Unsupported architecture: $ARCH" ;;
  esac

  PLATFORM="${OS_NAME}_${ARCH_NAME}"
}

# ── Dependency check ──────────────────────────────────────────────────────────
check_deps() {
  for cmd in curl tar; do
    command -v "$cmd" >/dev/null 2>&1 || error "Required command not found: $cmd"
  done
}

# ── Resolve install directory ─────────────────────────────────────────────────
resolve_install_dir() {
  if [ -n "$INSTALL_DIR" ]; then
    return
  fi

  # Prefer /usr/local/bin when writable, otherwise ~/.local/bin
  if [ -w "/usr/local/bin" ]; then
    INSTALL_DIR="/usr/local/bin"
  else
    INSTALL_DIR="$HOME/.local/bin"
    mkdir -p "$INSTALL_DIR"

    # Warn if not on PATH
    case ":$PATH:" in
      *":$INSTALL_DIR:"*) ;;
      *) warn "$INSTALL_DIR is not on your PATH — add it to your shell profile." ;;
    esac
  fi
}

# ── Fetch latest release tag ──────────────────────────────────────────────────
resolve_version() {
  if [ "$VERSION" = "latest" ]; then
    info "Fetching latest release..."
    VERSION="$(curl -fsSL "https://api.github.com/repos/${REPO}/releases/latest" \
      | grep '"tag_name"' | head -1 | sed 's/.*"tag_name": *"\([^"]*\)".*/\1/')"
    [ -n "$VERSION" ] || error "Could not determine latest version. Set VERSION= to override."
  fi
}

# ── Download & install ────────────────────────────────────────────────────────
download_and_install() {
  TARBALL="${AGENT_NAME}_${PLATFORM}.tar.gz"
  DOWNLOAD_URL="https://github.com/${REPO}/releases/download/${VERSION}/${TARBALL}"

  TMP_DIR="$(mktemp -d)"
  trap 'rm -rf "$TMP_DIR"' EXIT

  info "Downloading ${AGENT_NAME} ${VERSION} for ${PLATFORM}..."
  curl -fsSL --progress-bar "$DOWNLOAD_URL" -o "$TMP_DIR/$TARBALL" \
    || error "Download failed. Check https://github.com/${REPO}/releases for available versions."

  info "Extracting..."
  tar -xzf "$TMP_DIR/$TARBALL" -C "$TMP_DIR"

  BINARY="$TMP_DIR/${AGENT_NAME}"
  [ -f "$BINARY" ] || BINARY="$(find "$TMP_DIR" -type f -name "$AGENT_NAME" | head -1)"
  [ -f "$BINARY" ] || error "Could not locate binary in archive."

  chmod +x "$BINARY"
  mv "$BINARY" "$INSTALL_DIR/$AGENT_NAME"
  success "Installed to $INSTALL_DIR/$AGENT_NAME"
}

# ── Post-install verification ─────────────────────────────────────────────────
verify_install() {
  if command -v "$AGENT_NAME" >/dev/null 2>&1; then
    INSTALLED_VERSION="$("$AGENT_NAME" --version 2>/dev/null || echo "unknown")"
    success "Verified: $AGENT_NAME $INSTALLED_VERSION"
  else
    warn "Could not verify — ensure $INSTALL_DIR is in your PATH."
  fi
}

# ── Main ──────────────────────────────────────────────────────────────────────
main() {
  banner

  step "Checking environment..."
  check_deps
  detect_platform
  resolve_install_dir
  success "Platform: ${PLATFORM}, install dir: ${INSTALL_DIR}"

  step "Downloading..."
  resolve_version
  download_and_install

  step "Verifying..."
  verify_install

  printf "\n${BOLD}${GREEN}All done!${RESET} Run ${CYAN}${AGENT_NAME} --help${RESET} to get started.\n\n"
}

main "$@"
