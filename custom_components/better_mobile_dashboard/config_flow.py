"""Adding the integration: one confirmation, nothing to fill in.

Everything there is to set is a matter of taste, and is set on the dashboard
itself -- but for one secret: a Music Assistant administrator's token, which
switching party mode needs, kept here in the options and never sent to a
phone.
"""

from __future__ import annotations

from typing import Any

import voluptuous as vol
from homeassistant.config_entries import (
    ConfigEntry,
    ConfigFlow,
    ConfigFlowResult,
    OptionsFlow,
)
from homeassistant.core import callback
from homeassistant.helpers.selector import (
    TextSelector,
    TextSelectorConfig,
    TextSelectorType,
)

from .const import CONF_MA_TOKEN, DOMAIN, NAME


class MobileDashboardConfigFlow(ConfigFlow, domain=DOMAIN):
    VERSION = 1

    async def async_step_user(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            return self.async_create_entry(title=NAME, data={})
        return self.async_show_form(step_id="user")

    @staticmethod
    @callback
    def async_get_options_flow(config_entry: ConfigEntry) -> OptionsFlow:
        return MobileDashboardOptionsFlow()


class MobileDashboardOptionsFlow(OptionsFlow):
    """The Music Assistant token; empty takes it away."""

    async def async_step_init(
        self, user_input: dict[str, Any] | None = None
    ) -> ConfigFlowResult:
        if user_input is not None:
            token = str(user_input.get(CONF_MA_TOKEN) or "").strip()
            return self.async_create_entry(data={CONF_MA_TOKEN: token})
        return self.async_show_form(
            step_id="init",
            data_schema=vol.Schema(
                {
                    vol.Optional(
                        CONF_MA_TOKEN,
                        description={
                            "suggested_value": self.config_entry.options.get(
                                CONF_MA_TOKEN, ""
                            )
                        },
                    ): TextSelector(TextSelectorConfig(type=TextSelectorType.PASSWORD))
                }
            ),
        )
