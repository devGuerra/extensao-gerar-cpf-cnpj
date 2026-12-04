function log() {
  if (import.meta.env.DEV) {
    console.log(...arguments);
  }
}

export default log;
