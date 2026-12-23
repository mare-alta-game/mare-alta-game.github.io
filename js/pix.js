/* ============================================================
   MARÉ ALTA — gerador de BR Code Pix (EMV)
   Monta o "Pix copia e cola" com valor opcional e CRC16-CCITT.
   Referência de formato: Manual BR Code (Banco Central do Brasil).
   ============================================================ */
(function (global) {
  'use strict';

  function crc16(str) {
    var crc = 0xFFFF;
    for (var i = 0; i < str.length; i++) {
      crc ^= str.charCodeAt(i) << 8;
      for (var j = 0; j < 8; j++) {
        crc = (crc & 0x8000) ? ((crc << 1) ^ 0x1021) & 0xFFFF : (crc << 1) & 0xFFFF;
      }
    }
    return crc & 0xFFFF;
  }

  function field(id, value) {
    var v = String(value);
    if (v.length > 99) v = v.slice(0, 99);
    var len = v.length < 10 ? '0' + v.length : String(v.length);
    return id + len + v;
  }

  /* remove acentos e caracteres fora do ASCII imprimível; opcionalmente maiúsculas */
  function clean(value, max, upper) {
    var s = String(value == null ? '' : value)
      .normalize('NFD')
      .replace(/[\u0300-\u036f]/g, '')
      .replace(/[^\x20-\x7E]/g, ' ')
      .replace(/\s+/g, ' ')
      .trim();
    if (upper !== false) s = s.toUpperCase();
    if (max && s.length > max) s = s.slice(0, max);
    return s;
  }

  function build(opts) {
    opts = opts || {};
    var key = String(opts.key == null ? '' : opts.key).trim();
    if (!key) throw new Error('Chave Pix vazia');
    if (key.length > 77) key = key.slice(0, 77);

    var name = clean(opts.name, 25) || 'MARE ALTA';
    var city = clean(opts.city, 15) || 'IMBITUBA';
    var txid = clean(opts.txid || '***', 25).replace(/[^A-Za-z0-9]/g, '') || '***';
    if (txid === '') txid = '***';

    var gui = field('00', 'br.gov.bcb.pix');
    var fKey = field('01', key);
    var desc = clean(opts.description, 60);
    var fDesc = desc ? field('02', desc) : '';
    var accountInfo = gui + fKey + fDesc;
    /* o campo 26 inteiro precisa caber em 99 caracteres */
    if (accountInfo.length > 99) {
      fDesc = '';
      accountInfo = gui + fKey;
    }

    var payload = '';
    payload += field('00', '01');
    payload += field('26', accountInfo);
    payload += field('52', '0000');
    payload += field('53', '986');
    var amount = Number(opts.amount);
    if (isFinite(amount) && amount > 0) {
      payload += field('54', amount.toFixed(2));
    }
    payload += field('58', 'BR');
    payload += field('59', name);
    payload += field('60', city);
    payload += field('62', field('05', txid));
    payload += '6304';
    var crc = crc16(payload).toString(16).toUpperCase();
    while (crc.length < 4) crc = '0' + crc;
    return payload + crc;
  }

  global.PixBR = {
    build: build,
    crc16: crc16,
    clean: clean
  };
})(window);
