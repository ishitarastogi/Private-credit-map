// Plain-language glossary, grouped by theme. Search matches term + definition.
export const GLOSSARY = [
  {
    group: 'The credit itself',
    terms: [
      ['Private credit', 'Lending money to companies privately, outside of public bond markets or banks. The lender earns interest. It is "private" because the loans are negotiated directly and not traded on an open exchange.'],
      ['Corporate credit', 'Lending to companies. Public corporate credit means bonds anyone can buy and trade. Private corporate credit means direct loans held by the lender. Same borrower type, different plumbing.'],
      ['Direct lending', 'The most common form of private credit. A fund lends straight to a mid-sized company, usually a single senior secured loan, and holds it to maturity. Needs covenants, monitoring, and sometimes workouts.'],
      ['Asset-based finance (ABF)', 'Lending against a specific pool of assets or cash flows rather than a company\u2019s general promise to pay. Think loans backed by equipment, invoices, card receivables, or consumer loans. The collateral is the safety net.'],
      ['Receivables', 'Money a business is owed but has not collected yet, such as card payments, invoices, or farm sales. These can be bought at a discount and financed. Brazilian versions are wrapped as CRAs and FIDCs.'],
      ['Structured credit', 'Credit that is packaged and sliced by risk with clear rules for who gets paid first. Because the rules are mechanical, it fits neatly onto a blockchain. CLOs are the classic example.'],
    ],
  },
  {
    group: 'Packaging and slicing',
    terms: [
      ['Securitization', 'Pooling many loans and issuing new securities backed by them. The pool\u2019s cash flows are split into tranches and sold to different buyers.'],
      ['Tranche', 'A slice of a pool sorted by risk. Senior is safest and paid first. Then mezzanine, then junior, then equity, which takes the first losses and earns the most.'],
      ['Waterfall', 'The order in which cash flows down the tranches. Senior holders get filled first, and only what is left flows to the pieces below. No negotiation, just rules.'],
      ['Senior / mezzanine / junior / equity', 'The stack, top to bottom. Senior = lowest risk, lowest yield. Equity = first to absorb losses, highest yield. Everything in between trades safety for return.'],
      ['CLO', 'Collateralized Loan Obligation. A pool of company loans sliced into tranches. The AAA slice is the safest and is exactly what JAAA holds.'],
      ['Credit enhancement', 'The cushion protecting a senior tranche, usually the value of all the riskier tranches sitting beneath it. A "20% credit enhancement" means 20% of the pool can go bad before the senior piece is touched.'],
    ],
  },
  {
    group: 'Ratings and pricing',
    terms: [
      ['Credit rating', 'A grade (AAA down to D) from an agency estimating how likely a debt is to be repaid. A high rating is a regulatory-capital passport that lets banks, insurers, and money funds hold the asset cheaply, which creates deep demand.'],
      ['Spread', 'The extra yield a loan pays over a safe benchmark rate, quoted like "SOFR + 120bps." A tighter spread means cheaper funding and a safer, more in-demand asset.'],
      ['Yield / APY', 'The annual return on an investment. APY is the yearly percentage a holder earns. In credit it comes from the interest borrowers pay.'],
    ],
  },
  {
    group: 'On-chain mechanics',
    terms: [
      ['RWA', 'Real-World Asset. Anything off-chain (a loan, a bond, a fund) represented as a token on a blockchain.'],
      ['Tokenize', 'Turn a share of a fund into a digital receipt on a blockchain. Hold the token, you own the share. Sell the token, you sold the share.'],
      ['Fund / feeder fund', 'A fund is a basket of loans you buy a share of. A feeder fund is a wrapper that collects investors and routes their money into a bigger master fund, which is how most tokenized funds are built.'],
      ['Stablecoin', 'A crypto token meant to stay worth one dollar. Some now hold tokenized credit in their reserves to earn yield, which turns them into buyers.'],
      ['Collateral', 'An asset you pledge to borrow against. Accepting a credit token as collateral is what makes it useful on-chain.'],
      ['Looping', 'Deposit a token as collateral, borrow against it, buy more of the token, and repeat. This manufactures leveraged demand that pushes the token\u2019s yield down.'],
      ['LLTV', 'Liquidation Loan-To-Value. The most you can borrow against a token before it gets liquidated. A curator setting a high LLTV on a safe token acts like an on-chain credit rating.'],
      ['Oracle (NAV)', 'A service that feeds off-chain data on-chain. For credit, an oracle reports a fund\u2019s Net Asset Value (what a share is really worth) so protocols can price the token. RedStone and Chainlink are the main ones.'],
      ['NAV', 'Net Asset Value. The real per-share value of a fund. On-chain, an oracle reports it so the token can be priced and used as collateral.'],
    ],
  },
  {
    group: 'Roles and access',
    terms: [
      ['Originator', 'Whoever creates a loan by handing over the money. The loan is an asset to them because it pays interest. Same thing as a lender.'],
      ['Curator', 'A risk manager for on-chain lending markets. Decides which tokens are accepted and how much can be borrowed against them.'],
      ['KYC / permissioned', 'The identity check that lets regulated or accredited investors legally take part. A permissioned market only admits users who pass it.'],
      ['TVL / AUM', 'Total Value Locked and Assets Under Management. Both are quick size gauges for how much money sits in a product.'],
      ['CRA / FIDC', 'Brazilian structured-credit vehicles. A CRA packages agribusiness receivables; an FIDC packages other receivables like pension or card payments. Both are regulated under Brazilian law.'],
    ],
  },
]
