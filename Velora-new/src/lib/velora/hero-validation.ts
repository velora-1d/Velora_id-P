export function validateHeroContent(content: Record<string, unknown>): void {
  for (const lang of ['id', 'en']) {
    const localized = content[lang];
    if (localized === undefined) continue;
    if (!localized || typeof localized !== 'object' || Array.isArray(localized)) throw new Error(`Konten ${lang} harus berupa objek.`);
    for (const unit of ['sceneA','sceneB','sceneC','sceneD','sceneE','sceneF','accessibility','problems','trustTrack','case1']) {
      const copy = (localized as Record<string, unknown>)[unit];
      if (copy === undefined) continue;
      if (!copy || typeof copy !== 'object' || Array.isArray(copy)) throw new Error(`${lang}/${unit} harus berupa objek.`);
      for (const [key, value] of Object.entries(copy)) {
        const optional = /^(prefix|suffix)\d$/.test(key) || key === 'word3';
        if (typeof value !== 'string' || value.length > 1000 || (!value.trim() && !optional)) throw new Error(`${lang}/${unit}/${key}: isi teks yang valid (maksimal 1000 karakter).`);
        if (/^(image\d+|posterDesktop|posterTabletLandscape|posterTabletPortrait|posterMobile)$/.test(key) && (!/^\/uploads\/[a-zA-Z0-9_./-]+$/.test(value) || value.includes('..'))) throw new Error(`${lang}/${unit}/${key}: pilih media /uploads/.`);
        if (key === 'href' && !/^\/(?!\/)[a-zA-Z0-9/_-]*$/.test(value)) throw new Error(`${lang}/${unit}/${key}: gunakan path halaman internal.`);
        if (/^(target|decimals)\d$/.test(key)) {
          const number = Number(value);
          if (!Number.isFinite(number) || number < 0 || number > 1e10) throw new Error(`${lang}/${unit}/${key}: angka tidak valid.`);
          if (key.startsWith('decimals') && (!Number.isInteger(number) || number > 2)) throw new Error(`${lang}/${unit}/${key}: desimal harus 0, 1 atau 2.`);
        }
      }
    }
  }
}
