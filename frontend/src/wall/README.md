# Ported from Better Wall Dashboard

Pure libraries copied from `ha-better-wall-dashboard/frontend/src/lib` with
their tests, unchanged except for imports: the rules for openings, Better
Lighting, Home Connect appliances, Adaptive Cover Pro, Music Assistant, the
home cinema (media, speakers, room), lightning, the moon, and the graphs
(`graph`, a port of mini-graph-card).

Both dashboards read the same integrations the same way. When one of these
is fixed in the wall dashboard, copy the file over; when it is fixed here,
copy it back.
