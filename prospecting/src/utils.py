"""Utility functions for the prospecting package."""

import logging
import os
import random
import re
import socket
import time
from functools import lru_cache
from pathlib import Path
from typing import Optional


class Logger:
    """Simple logger wrapper."""

    def __init__(self, name: str = "prospecting", debug: bool = False):
        self.logger = logging.getLogger(name)
        self.debug_enabled = debug
        if not self.logger.handlers:
            handler = logging.StreamHandler()
            handler.setFormatter(logging.Formatter("%(asctime)s [%(levelname)s] %(message)s"))
            self.logger.addHandler(handler)
            self.logger.setLevel(logging.DEBUG if debug else logging.INFO)

    def _log(self, level: str, msg: str) -> None:
        getattr(self.logger, level)(msg)

    def info(self, msg: str) -> None:
        self._log("info", msg)

    def debug(self, msg: str) -> None:
        if self.debug_enabled:
            self._log("debug", msg)

    def warning(self, msg: str) -> None:
        self._log("warning", msg)

    def error(self, msg: str) -> None:
        self._log("error", msg)

    def success(self, msg: str) -> None:
        self._log("info", f"OK: {msg}")


log = Logger()


def smart_delay(min_sec: float, max_sec: float) -> None:
    """Sleep for a random duration between min and max seconds."""
    time.sleep(random.uniform(min_sec, max_sec))


def normalize_domain(url: str) -> str:
    """Normalize a URL to a clean domain."""
    if not url:
        return ""
    url = url.strip()
    if url.startswith(("http://", "https://")):
        from urllib.parse import urlparse
        netloc = urlparse(url).netloc
    else:
        netloc = url
    netloc = netloc.split("/")[0].split("?")[0].split("#")[0]
    netloc = netloc.lower()
    if netloc.startswith("www."):
        netloc = netloc[4:]
    return netloc


#: Known directories, search engines, social networks and media outlets that are
#: never valid prospects. Kept as a superset shared by seed, discovery and CRM.
NOISE_DOMAINS = frozenset({
    "google.com", "google.fr", "googleapis.com", "gstatic.com",
    "bing.com", "bing.fr",
    "youtube.com", "facebook.com", "instagram.com", "twitter.com", "x.com",
    "linkedin.com", "tiktok.com", "pinterest.com", "github.com", "gitlab.com",
    "crunchbase.com", "glassdoor.com", "trustpilot.com",
    "sortlist.com", "goodfirms.com", "techbehemoths.com", "semrush.com",
    "themanifest.com", "listingcanada.com", "ibtimes.com", "blogspot.com",
    "wordpress.com", "medium.com", "substack.com",
    "20minutes.fr", "lefigaro.fr", "lemonde.fr", "leparisien.fr", "lesechos.fr",
    "bfmtv.com", "cnrs.fr", "wikipedia.org", "pagesjaunes.fr", "societe.com",
    "infogreffe.fr", "indeed.fr", "pole-emploi.fr", "francetvinfo.fr",
    "journaldunet.com", "01net.com", "numerama.com", "weforum.org",
    "apple.com", "microsoft.com", "amazon.com", "amazon.fr",
    "kelannuaire.com", "rev3days.fr", "trouvertaformation.com", "verifsites.com",
    "agences-web-france.fr", "mon-expert-digital.com", "prestavis.com",
    "fepsem.org", "annuaire-des-entreprises-locales.fr",
})

NOISE_DOMAIN_SUFFIXES = ("gov.fr", "gouv.fr")
NOISE_HOST_PATTERNS = ("google.", "bing.", "pinterest.", "amazon.")

#: Conservative generated-placeholder patterns found in synthetic seed batches.
#: Patterns target numbered/versioned slugs and are intentionally anchored to
#: avoid flagging legitimate businesses (e.g. mini-studio.fr, zen-studio.com).
SYNTHETIC_DOMAIN_RE = re.compile(
    r"(?:"
    r"-v\d+-\d{3}\."
    r"|-intl-\d+\."
    r"|-(?:marchand-fr|tpe-services-fr)-\d+\."
    r"|-(?:conseil|agence|agency|studio|plus|zen|services|new|factory|web-fr)-"
    r"\d+\.(?:com|fr|io|co|net|eu|agency|org|biz|info)$"
    r")",
    re.IGNORECASE,
)

_DOMAIN_RE = re.compile(r"^[a-z0-9][a-z0-9.-]*\.[a-z]{2,}$", re.IGNORECASE)


def is_synthetic_domain(domain: str) -> bool:
    """Return True for generated placeholder domains (e.g. foo-v22-001.fr)."""
    d = (domain or "").strip().lower().rstrip(".")
    return bool(d and SYNTHETIC_DOMAIN_RE.search(d))


def is_noise_domain(domain: str) -> bool:
    """Return True for non-prospect platforms, directories and media domains."""
    d = (domain or "").strip().lower().rstrip(".")
    if not d:
        return True
    if d in NOISE_DOMAINS:
        return True
    if any(d.endswith("." + host) for host in NOISE_DOMAINS):
        return True
    if any(d == suffix or d.endswith("." + suffix) for suffix in NOISE_DOMAIN_SUFFIXES):
        return True
    if any(d.startswith(part) or ("." + part) in d for part in NOISE_HOST_PATTERNS):
        return True
    return False


def is_valid_domain(domain: str) -> bool:
    """Check if a string is a syntactically valid, non-synthetic domain."""
    if not isinstance(domain, str):
        return False
    d = domain.strip().lower().rstrip(".")
    if not d or "." not in d or len(d) > 253:
        return False
    if d.startswith(("tel:", "mailto:", "javascript:")):
        return False
    if not _DOMAIN_RE.match(d):
        return False
    if is_synthetic_domain(d):
        return False
    return True


@lru_cache(maxsize=32768)
def _domain_resolves(domain: str) -> bool:
    try:
        return bool(socket.getaddrinfo(domain, 80, type=socket.SOCK_STREAM))
    except (OSError, UnicodeError):
        return False


def is_live_domain(domain: str) -> bool:
    """Return True when DNS resolves the domain (cached)."""
    d = (domain or "").strip().lower().rstrip(".")
    if not d or not is_valid_domain(d):
        return False
    return _domain_resolves(d)


def is_acceptable_domain(domain: str) -> bool:
    """Return True when the domain is valid, non-synthetic and non-noise."""
    return is_valid_domain(domain) and not is_noise_domain(domain)


def is_quality_domain(domain: str, verify_live: bool = False) -> bool:
    """Return True when the domain passes quality and optional DNS checks."""
    if not is_acceptable_domain(domain):
        return False
    return (not verify_live) or is_live_domain(domain)


def ensure_dir(path: str) -> Path:
    """Ensure a directory exists, creating it if necessary.

    If path is a file path, creates the parent directory.
    """
    p = Path(path)
    if p.suffix:  # Has extension, treat as file path
        p = p.parent
    p.mkdir(parents=True, exist_ok=True)
    return p


def read_json(path: str, default=None):
    """Read a JSON file, returning default if missing or invalid."""
    p = Path(path)
    if not p.exists():
        return default
    try:
        with open(p, encoding="utf-8") as f:
            import json
            return json.load(f)
    except Exception:  # noqa: BLE001
        return default


def write_json(path: str, data) -> None:
    """Write data to a JSON file."""
    p = Path(path)
    p.parent.mkdir(parents=True, exist_ok=True)
    with open(p, "w", encoding="utf-8") as f:
        import json
        json.dump(data, f, ensure_ascii=False, indent=2, default=str)


def load_env(path: str = ".env") -> dict:
    """Load environment variables from a .env file."""
    p = Path(path)
    if not p.exists():
        return {}
    env = {}
    for line in p.read_text(encoding="utf-8").splitlines():
        line = line.strip()
        if not line or line.startswith("#") or "=" not in line:
            continue
        key, _, value = line.partition("=")
        env[key.strip()] = value.strip().strip('"').strip("'")
    return env


__all__ = [
    "Logger", "log", "smart_delay", "normalize_domain", "is_valid_domain",
    "NOISE_DOMAINS", "is_noise_domain", "is_synthetic_domain", "is_live_domain",
    "is_acceptable_domain", "is_quality_domain", "ensure_dir", "read_json",
    "write_json", "load_env",
]
