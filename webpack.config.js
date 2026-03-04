module.exports = (options) => ({
  ...options,
  watchOptions: {
    ...(options.watchOptions ?? {}),
    // Use polling to avoid EMFILE watcher limits in large monorepos.
    poll: 1000,
    ignored: ['**/node_modules/**', '**/.git/**'],
  },
})
