import { BankVault } from '../models/index.js';
import { encrypt, decrypt } from '../services/encryption.service.js';
import { AppError } from '../middleware/errorHandler.js';

function decryptVault(vault) {
  if (!vault) return vault;
  const v = vault.toJSON ? vault.toJSON() : vault;
  return {
    ...v,
    account_number: decrypt(v.account_number_encrypted),
    card_number: decrypt(v.card_number_encrypted),
    pin: decrypt(v.pin_encrypted),
    cvv: decrypt(v.cvv_encrypted),
  };
}

function sanitizeForStorage(data) {
  return {
    bank_name: data.bank_name || null,
    account_number_encrypted: data.account_number ? encrypt(data.account_number) : null,
    ifsc: data.ifsc || null,
    card_number_encrypted: data.card_number ? encrypt(data.card_number) : null,
    pin_encrypted: data.pin ? encrypt(data.pin) : null,
    cvv_encrypted: data.cvv ? encrypt(data.cvv) : null,
  };
}

export async function getVaults(req, res, next) {
  try {
    const vaults = await BankVault.findAll({
      where: { user_id: req.user.id },
      order: [['created_at', 'DESC']],
    });
    res.json(vaults.map(v => decryptVault(v)));
  } catch (err) {
    next(err);
  }
}

export async function getVault(req, res, next) {
  try {
    const vault = await BankVault.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!vault) throw new AppError('Vault not found', 404);
    res.json(decryptVault(vault));
  } catch (err) {
    next(err);
  }
}

export async function createVault(req, res, next) {
  try {
    const payload = sanitizeForStorage(req.body);
    const vault = await BankVault.create({
      user_id: req.user.id,
      ...payload,
    });
    res.status(201).json(decryptVault(vault));
  } catch (err) {
    next(err);
  }
}

export async function updateVault(req, res, next) {
  try {
    const vault = await BankVault.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!vault) throw new AppError('Vault not found', 404);
    const payload = sanitizeForStorage(req.body);
    await vault.update(payload);
    res.json(decryptVault(vault));
  } catch (err) {
    next(err);
  }
}

export async function deleteVault(req, res, next) {
  try {
    const vault = await BankVault.findOne({
      where: { id: req.params.id, user_id: req.user.id },
    });
    if (!vault) throw new AppError('Vault not found', 404);
    await vault.destroy();
    res.json({ message: 'Vault deleted' });
  } catch (err) {
    next(err);
  }
}
