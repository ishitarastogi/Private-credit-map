// The seven layers of the tokenized private credit stack.
// `cssVar` maps each layer to its functional color token in tokens.css.
export const LAYERS = [
  {
    key: 'l1', n: '01', name: 'Lenders', short: 'They make the loans', cssVar: '--l1',
    long: 'Where real loans get created. A business needs money, someone lends it, and interest gets paid back. This is the raw material for everything above it. Also called originators.',
  },
  {
    key: 'l2', n: '02', name: 'Packagers', short: 'Bundle loans into a product you can buy', cssVar: '--l2',
    long: 'One loan is too small and risky to buy alone. Many loans get pooled into a fund, and the fund is cut into small shares. That share is the token you hold.',
  },
  {
    key: 'l3', n: '03', name: 'Factories', short: 'Put the fund on a blockchain', cssVar: '--l3',
    long: 'A fund cannot go on-chain by itself. These platforms mint the token, keep the investor register, and handle custody and paperwork. A few of them sit under most of the market.',
  },
  {
    key: 'l4', n: '04', name: 'Slicers', short: 'Cut a fund into safe and risky pieces', cssVar: '--l4',
    long: 'A fund can be split by risk. The safe piece gets paid first and earns less. The risky piece takes losses first and earns more. Cautious big buyers only want the safe piece.',
  },
  {
    key: 'l5', n: '05', name: 'Buyers', short: 'Put money in and spread it around', cssVar: '--l5',
    long: 'A token is worthless if nobody buys it. This is the demand side, and it was always the hard part. Crypto treasuries and stablecoins buy the safe tokens for steady yield.',
  },
  {
    key: 'l6', n: '06', name: 'Lending venues', short: 'Let you borrow against your token', cssVar: '--l6',
    long: 'The clever layer. Once a token is accepted here, you can borrow against it and loop it. That extra demand pulls the yield down and turns a token you hold into collateral you use.',
  },
  {
    key: 'l7', n: '07', name: 'Helpers', short: 'ID checks, risk rules, oracles, and chains', cssVar: '--l7',
    long: 'Support for the whole line. ID-checkers let regulated money in legally. Risk curators set safe borrowing limits, which act like an on-chain credit rating. Oracles feed real-world prices and fund values on-chain. Chains are where it all settles.',
  },
]

export const layerByKey = Object.fromEntries(LAYERS.map((l) => [l.key, l]))
export const layerName = (k) => layerByKey[k]?.name ?? k
export const layerVar = (k) => layerByKey[k]?.cssVar ?? '--l7'
