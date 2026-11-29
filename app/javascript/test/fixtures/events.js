// Fake events for tests. Same shape EventConcern#serialize_event sends.
export const event = {
  id: '2026-12-05-supplies',
  title: 'Free Art Supplies',
  description: 'Get ready for a crafty winter.',
  starts_at: '2026-12-05T14:00:00-06:00',
  ends_at: '2026-12-05T16:00:00-06:00',
  free: true,
  room: 'Foobar Room',
  venue: 'Foobar Library',
  address: '123 Example Street, Springfield IL 00000',
  map_url: 'https://example.com/map',
}

// Newest first, the order EventConcern#past_events sends them.
// The last one has no description, since that field is optional.
export const pastEvents = [
  {
    id: '2026-07-18-supplies',
    title: 'Summer Swap',
    description: 'Donate and/or pick up materials.',
    starts_at: '2026-07-18T10:00:00-05:00',
    ends_at: '2026-07-18T13:00:00-05:00',
    venue: 'Foobar Library',
  },
  {
    id: '2026-05-16-zine',
    title: 'Zine Making Meetup',
    description: 'Cut, paste and staple your own zine.',
    starts_at: '2026-05-16T13:30:00-05:00',
    ends_at: '2026-05-16T15:00:00-05:00',
    venue: 'Foobar Library',
  },
  {
    id: '2026-03-07-supplies',
    title: 'Spring Cleaning Swap',
    starts_at: '2026-03-07T10:00:00-06:00',
    ends_at: '2026-03-07T12:00:00-06:00',
    venue: 'Foobar Community Center',
  },
]
