"""Where the layouts are kept.

A `Store` rather than config-entry options: a layout is one nested document
each user edits on their own phone, and a config flow has no form for it.
"""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from . import model
from .const import SIGNAL_LAYOUT_UPDATED, STORAGE_KEY, STORAGE_VERSION


class LayoutStore:
    """The stored document, loaded once and written on every change."""

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY, atomic_writes=True
        )
        self.document: dict[str, Any] = model.normalize_document(None)

    async def async_load(self) -> None:
        self.document = model.normalize_document(await self._store.async_load())

    def layout_for(self, user_id: str | None) -> tuple[dict[str, Any], bool]:
        layout, own = model.layout_for(self.document, user_id)
        return copy.deepcopy(layout), own

    async def async_save_user(self, user_id: str, raw: Any) -> dict[str, Any]:
        layout = model.normalize_layout(raw)
        self.document["users"][user_id] = layout
        await self._async_commit(user_id)
        return layout

    async def async_reset_user(self, user_id: str) -> bool:
        if self.document["users"].pop(user_id, None) is None:
            return False
        await self._async_commit(user_id)
        return True

    async def async_save_default(self, raw: Any) -> dict[str, Any]:
        layout = model.normalize_layout(raw)
        self.document["default"] = layout
        await self._async_commit(None)
        return layout

    async def _async_commit(self, user_id: str | None) -> None:
        await self._store.async_save(self.document)
        self._async_notify(user_id)

    @callback
    def _async_notify(self, user_id: str | None) -> None:
        async_dispatcher_send(self._hass, SIGNAL_LAYOUT_UPDATED, user_id)

    async def async_remove(self) -> None:
        """Delete the file, for when the integration itself is removed."""
        await self._store.async_remove()
