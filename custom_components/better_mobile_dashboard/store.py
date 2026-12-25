"""Where the dashboard's config and each user's own choices are kept.

A `Store` rather than config-entry options: the config is one nested
document the dashboard's editor writes, and a config flow has no form for
it; a user's favourites are written from their phone.
"""

from __future__ import annotations

import copy
from typing import Any

from homeassistant.core import HomeAssistant, callback
from homeassistant.helpers.dispatcher import async_dispatcher_send
from homeassistant.helpers.storage import Store

from . import model
from .const import SIGNAL_LAYOUT_UPDATED, STORAGE_KEY, STORAGE_VERSION


class DashboardStore:
    """The stored document, loaded once and written on every change.

    A change is announced with the user it concerns, or None for the
    config, which concerns everyone.
    """

    def __init__(self, hass: HomeAssistant) -> None:
        self._hass = hass
        self._store: Store[dict[str, Any]] = Store(
            hass, STORAGE_VERSION, STORAGE_KEY, atomic_writes=True
        )
        self.document: dict[str, Any] = model.normalize_document(None)
        # The appliances behind smart plugs, set up with the entry.
        self.plugs: Any = None

    async def async_load(self) -> None:
        self.document = model.normalize_document(await self._store.async_load())

    def config(self) -> dict[str, Any]:
        return copy.deepcopy(self.document["config"])

    def personal_for(self, user_id: str | None) -> tuple[dict[str, Any], bool]:
        personal, own = model.personal_for(self.document, user_id)
        return copy.deepcopy(personal), own

    async def async_save_personal(self, user_id: str, raw: Any) -> dict[str, Any]:
        personal = model.normalize_personal(raw)
        self.document["users"][user_id] = personal
        await self._async_commit(user_id)
        return personal

    async def async_reset_personal(self, user_id: str) -> bool:
        if self.document["users"].pop(user_id, None) is None:
            return False
        await self._async_commit(user_id)
        return True

    async def async_save_config(self, raw: Any) -> dict[str, Any]:
        config = model.normalize_config(raw)
        self.document["config"] = config
        await self._async_commit(None)
        return config

    async def _async_commit(self, user_id: str | None) -> None:
        await self._store.async_save(self.document)
        self._async_notify(user_id)

    @callback
    def _async_notify(self, user_id: str | None) -> None:
        async_dispatcher_send(self._hass, SIGNAL_LAYOUT_UPDATED, user_id)

    async def async_remove(self) -> None:
        """Delete the file, for when the integration itself is removed."""
        await self._store.async_remove()
