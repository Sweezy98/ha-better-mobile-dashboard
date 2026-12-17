/**
 * The panel element Home Assistant is showing us in. Events meant for Home
 * Assistant -- open more-info, open the sidebar -- must start inside its
 * DOM to reach its listeners, and from a node that is still connected: a
 * sheet that has just closed is not.
 */
let host: HTMLElement | null = null;

export const setHost = (element: HTMLElement | null): void => {
  host = element;
};

export const getHost = (): HTMLElement | null => host;
