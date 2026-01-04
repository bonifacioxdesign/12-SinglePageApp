const getHash = () => {
  const hash = location.hash.replace('#', '').toLowerCase();
  return hash.split('/')[1] || '/';
};

export default getHash;
