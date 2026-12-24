import { describe, expect, it } from 'vitest';
import { RING_MS, WAKE_MS, intercomEntities, isRinging, isWaking, streamUrl, wifiBarsIcon, withoutDevice } from './intercom';
import { mediaConfig } from './media';

const entry = (entity_id: string, translation_key: string, device_id = 'door', platform = 'fermax_blue') => ({
  entity_id,
  device_id,
  platform,
  translation_key,
});

describe('intercom', () => {
  const registry = Object.fromEntries(
    [
      entry('camera.home_visitor', 'visitor'),
      entry('button.home_street_open', 'open_door'),
      entry('button.home_garage_open', 'open_door'),
      entry('button.home_camera_preview', 'camera_preview'),
      entry('switch.home_dnd', 'dnd'),
      entry('event.home_doorbell', 'doorbell'),
      entry('sensor.home_last_call', 'last_call'),
      entry('binary_sensor.home_connection', 'connection'),
      // Another intercom, and another integration on the same device: neither is this one's.
      entry('switch.other_dnd', 'dnd', 'other'),
      entry('switch.home_plug', 'dnd', 'door', 'tplink'),
    ].map(item => [item.entity_id, item])
  );

  it('finds an intercom by its camera, each entity by its translation key', () => {
    expect(intercomEntities('camera.home_visitor', registry)).toEqual({
      camera: 'camera.home_visitor',
      doors: ['button.home_garage_open', 'button.home_street_open'],
      preview: 'button.home_camera_preview',
      dnd: 'switch.home_dnd',
      doorbell: 'event.home_doorbell',
      lastCall: 'sensor.home_last_call',
      connection: 'binary_sensor.home_connection',
    });
  });

  it('is nothing for a camera of another integration', () => {
    const other = { 'camera.porch': entry('camera.porch', 'visitor', 'porch', 'generic') };
    expect(intercomEntities('camera.porch', other)).toBeNull();
    expect(intercomEntities('camera.missing', registry)).toBeNull();
  });

  it('rings for a while after the doorbell event, not for an old or unknown one', () => {
    const now = Date.parse('2026-11-11T12:00:00Z');
    expect(isRinging('2026-11-11T11:59:30Z', now)).toBe(true);
    expect(isRinging(new Date(now - RING_MS - 1).toISOString(), now)).toBe(false);
    expect(isRinging('unknown', now)).toBe(false);
    expect(isRinging(undefined, now)).toBe(false);
  });

  it('counts the camera as waking for a minute after its live picture is asked for', () => {
    const now = Date.parse('2026-11-11T12:00:00Z');
    expect(isWaking(new Date(now - 30_000).toISOString(), now)).toBe(true);
    expect(isWaking(new Date(now - WAKE_MS - 1).toISOString(), now)).toBe(false);
    expect(isWaking('unknown', now)).toBe(false);
  });

  it('streams from the still picture with its token', () => {
    expect(streamUrl('/api/camera_proxy/camera.home_visitor?token=abc')).toBe('/api/camera_proxy_stream/camera.home_visitor?token=abc');
    expect(streamUrl(undefined)).toBeUndefined();
  });

  it('names a door without the device it is on', () => {
    expect(withoutDevice('Fermax Home Open Street', 'Fermax Home Visitor')).toBe('Open Street');
    expect(withoutDevice('Open Street', 'Visitor')).toBe('Open Street');
    // Never down to nothing, however much is shared.
    expect(withoutDevice('Home Visitor', 'Home Visitor')).toBe('Visitor');
  });

  it('draws the intercom bars as Wi-Fi strength', () => {
    expect(wifiBarsIcon(4)).toBe('mdi:wifi-strength-4');
    expect(wifiBarsIcon(0)).toBe('mdi:wifi-strength-outline');
    expect(wifiBarsIcon(null)).toBe('mdi:wifi-strength-off-outline');
  });
});

describe('media art', () => {
  it('keeps the players whose art is ignored, the main one included', () => {
    expect(mediaConfig('media_player.receiver', { no_art: ['media_player.receiver', '', 3] }).noArt).toEqual(['media_player.receiver']);
    expect(mediaConfig('media_player.receiver', {}).noArt).toEqual([]);
  });
});
