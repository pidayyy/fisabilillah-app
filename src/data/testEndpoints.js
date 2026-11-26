// Shared local fixtures for the Vite development test endpoints.
export const createAmaliyahFixture = (days = 30) => ({
  ok: true,
  mode: 'mock',
  days: Array.from({ length: Math.min(30, Math.max(1, days)) }, (_, index) => ({
    date: new Date(Date.UTC(2026, 9, 1 + index)).toISOString().slice(0, 10),
    activities: Array.from({ length: 18 }, (_, activity) => ({ id: activity + 1, completed: true })),
  })),
})

export const createTaarufFixture = (status = 'MATCHED') => ({
  ok: true,
  mode: 'mock',
  status,
  allowedTransitions: ['MATCHED', 'REQUEST_NADZHAR', 'ON_TAARUF', 'KHITBAH', 'STOPPED'],
})
