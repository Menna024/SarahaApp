import bcrypt from 'bcrypt';
export const hash=async (password) => {
  return await bcrypt.hashSync(password, Number(process.env.SALT_ROUNDS));
}

export const compare = async (password, hash) => {
  return await bcrypt.compare(password, hash);
}
