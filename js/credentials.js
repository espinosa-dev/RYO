// Local demo credentials only. Supabase Auth will replace this adapter.
globalThis.RyoCredentials = {
	async hash(password, salt) {
		const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
		const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', iterations: 210000, salt: new TextEncoder().encode(salt) }, key, 256);
		return Array.from(new Uint8Array(bits), b => b.toString(16).padStart(2, '0')).join('');
	},
	async create(password) {
		const salt = crypto.randomUUID();
		return { salt, hash: await this.hash(password, salt) };
	},
	async verify(password, credential) {
		return !!credential && (await this.hash(password, credential.salt)) === credential.hash;
	}
};
