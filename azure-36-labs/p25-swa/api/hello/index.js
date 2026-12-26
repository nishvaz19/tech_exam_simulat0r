module.exports = async function (context) {
  context.res = { headers: { 'Content-Type': 'application/json' }, body: { price: 42, currency: 'GBP' } };
};
