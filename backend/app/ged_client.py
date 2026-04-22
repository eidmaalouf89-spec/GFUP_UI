"""
ged_client.py — async httpx client for the AxeoBIM GED REST API.

Pulls recent documents so the pipeline can refresh GED_export.xlsx and
re-run the grandfichier workflow. Auth method and endpoint paths are
configurable via env vars (see .env.example):

    GED_BASE_URL      e.g. https://axeobim.example.com/api
    GED_USER          service account login
    GED_PASSWORD      service account password
    GED_TOKEN         optional bearer token; takes precedence over user/pass
    GED_DOCS_PATH     path for document listing (default: /documents)
    GED_PAGE_SIZE     page size for listing (default: 500)
    GED_TIMEOUT_S     per-request timeout seconds (default: 30)

The real AxeoBIM API contract is not finalized in this repo — this client
keeps the surface minimal and JSON-agnostic. Callers consume `documents`
as a list of dicts matching whatever the GED returns and hand it to the
pipeline's own normalization layer.
"""
from __future__ import annotations

import os
from datetime import datetime
from typing import Any, Optional

import httpx


class GEDClient:
    def __init__(
        self,
        base_url: Optional[str] = None,
        user: Optional[str] = None,
        password: Optional[str] = None,
        token: Optional[str] = None,
        timeout_s: Optional[float] = None,
    ) -> None:
        self.base_url = (base_url or os.getenv("GED_BASE_URL", "")).rstrip("/")
        self.user = user or os.getenv("GED_USER")
        self.password = password or os.getenv("GED_PASSWORD")
        self.token = token or os.getenv("GED_TOKEN")
        self.timeout_s = timeout_s or float(os.getenv("GED_TIMEOUT_S", "30"))
        self.docs_path = os.getenv("GED_DOCS_PATH", "/documents")
        self.page_size = int(os.getenv("GED_PAGE_SIZE", "500"))

        if not self.base_url:
            raise RuntimeError("GED_BASE_URL is not configured")
        if not self.token and not (self.user and self.password):
            raise RuntimeError(
                "GED client needs either GED_TOKEN or GED_USER+GED_PASSWORD"
            )

    # ─────────────────────────────────────────────────────────
    def _auth(self) -> dict[str, str]:
        if self.token:
            return {"Authorization": f"Bearer {self.token}"}
        return {}

    def _basic(self) -> Optional[tuple[str, str]]:
        if not self.token and self.user and self.password:
            return (self.user, self.password)
        return None

    async def healthcheck(self) -> bool:
        """Return True if the GED base URL responds. Best-effort only."""
        async with httpx.AsyncClient(timeout=self.timeout_s) as client:
            try:
                r = await client.get(self.base_url, headers=self._auth(), auth=self._basic())
                return r.status_code < 500
            except httpx.HTTPError:
                return False

    async def get_documents(self, since: Optional[datetime] = None) -> list[dict[str, Any]]:
        """
        Fetch documents modified after `since`. Paginates with `page` / `size`
        query parameters until the API returns fewer rows than the page size.
        """
        params_base: dict[str, Any] = {"size": self.page_size}
        if since is not None:
            params_base["since"] = since.isoformat()

        out: list[dict[str, Any]] = []
        page = 1
        url = f"{self.base_url}{self.docs_path}"

        async with httpx.AsyncClient(timeout=self.timeout_s) as client:
            while True:
                params = {**params_base, "page": page}
                r = await client.get(
                    url,
                    params=params,
                    headers=self._auth(),
                    auth=self._basic(),
                )
                r.raise_for_status()
                payload = r.json()
                batch = payload if isinstance(payload, list) else payload.get("items", [])
                if not batch:
                    break
                out.extend(batch)
                if len(batch) < self.page_size:
                    break
                page += 1
        return out


__all__ = ["GEDClient"]
