const blynk = {
  clean: t => t.trim().replace(/^\["?|"?\]$/g, ""),
  async get(pin, token = CONFIG.TOKEN_DEVICE) {
    const r = await fetch(`${CONFIG.BASE_URL}/get?token=${token}&${pin}`);
    if (!r.ok) throw new Error(r.status);
    return this.clean(await r.text());
  },
  async set(pin, value, token = CONFIG.TOKEN_DEVICE) {
    const r = await fetch(`${CONFIG.BASE_URL}/update?token=${token}&${pin}=${value}`);
    if (!r.ok) throw new Error(r.status);
  }
};
