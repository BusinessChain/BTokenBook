const GLOSSARY = {
  "acceptance-qr-code": ["Acceptance QR code", "A QR code with which a receiver accepts a custom token in advance. It holds the receiver's address and signed acceptance, so the tokens arrive directly and not as an offer. It expires after about two hours."],
  "account": ["Account", "An entry in the BToken account database that records what its owner has, in btokens and in custom tokens. An account pays rent."],
  "address": ["Address", "A series of characters that names an account. Others need it to send something to the account."],
  "atomic-swap": ["Atomic swap", "A sale of tokens for bitcoin without anyone in between. The protocol locks the seller's tokens and releases them to the buyer once the bitcoin payment has arrived in time. If nobody pays, the tokens return to the seller."],
  "anchor-token": ["Anchor token", "A Bitcoin transaction with which a BToken miner proposes the next BToken block. It carries the hash of this block."],
  "block": ["Block", "A batch of new entries that a network adds to its chain. In the Bitcoin chain and in the BToken chain, a new block comes about every ten minutes."],
  "block-height": ["Block height", "The number of a block in its chain. Each new block has a height that is higher by one than the height of the block before it."],
  "block-reward": ["Block reward", "What a miner receives for adding a block to the BToken chain: newly created btokens, the fees of all BToken transactions in the block, and the rent that accounts pay with this block."],
  "bsat": ["bsat", "The smallest unit of btoken. 100'000'000 bsats make one btoken."],
  "btoken": ["btoken", "The BToken network's own currency, BTK for short. Fees and rent are paid in it."],
  "btoken-chain": ["BToken chain", "The public record that all computers in the BToken network keep. It grows by one BToken block at a time."],
  "btoken-database": ["BToken account database", "The list of all accounts with what each of them holds. All computers in the BToken network compute it from the BToken chain and keep a copy of it."],
  "btoken-protocol": ["BToken protocol", "The rules that all computers in the BToken network follow."],
  "btoken-transaction": ["BToken transaction", "A small data package that describes a change of the BToken state, such as of what an account holds. It takes effect once a BToken block contains it."],
  "circulation": ["Circulation", "All tokens of a custom token that somebody other than the issuer holds."],
  "custom-token": ["Custom token", "A contract that a user, its issuer, has created on the BToken network under a name of its own. It says who delivers what and when to whoever returns a token."],
  "fee": ["Fee", "What a BToken transaction costs. The sender chooses it. When a block is full, the transactions that pay the highest fee per byte are served first."],
  "hash": ["Hash", "A value computed from a file or a text. If a single character of the file changes, so does its hash, so the hash shows whether a file is still the same."],
  "holder": ["Holder", "Whoever has some of a custom token on their account."],
  "id": ["ID", "A series of characters that belongs to one custom token alone. The protocol computes it as a hash of all token fields except the ID itself."],
  "issuer": ["Issuer", "The user who has created a custom token. Only the issuer can mint it, and only the issuer can delete it on the accounts of others."],
  "issuing-account": ["Issuing account", "The issuer's account from which a custom token was created and is minted. Holders return their tokens to it."],
  "minting": ["Minting", "Making new tokens of a custom token. Only its issuer can do this, at any time and in any amount."],
  "node": ["Node", "The program that connects a user to the BToken network and the Bitcoin network."],
  "offer": ["Offer", "Custom tokens sent to an account that does not accept them yet. They stay on the sender's account until the receiver accepts them or the sender retracts them."],
  "op-return": ["OP_RETURN", "A type of Bitcoin output that holds data instead of bitcoin. Nobody can spend it."],
  "p2pkh": ["P2PKH", "Short for pay to public key hash, a type of Bitcoin output that pays bitcoin to an address. Only the owner of the address can spend it."],
  "probabilistic-finality": ["Probabilistic finality", "A block of a chain is never completely final, but with every block that follows it, it becomes less likely that the block is replaced."],
  "redeeming": ["Redeeming", "Returning tokens to the issuer in exchange for what the issuer has promised."],
  "rent": ["Rent", "What an account pays in btokens for the space it takes up on all computers of the network: one bsat for each byte, about every two weeks. An account that has no btokens left for it is deleted together with its custom tokens."],
  "reorganization-attack": ["Reorganization attack", "An attempt to replace the newest blocks of a chain on purpose, for example to undo a transaction. The more blocks follow a block, the harder it is to replace."],
  "replace-by-fee": ["Replace-by-fee", "Replacing a Bitcoin transaction that no block contains yet with one that spends the same bitcoin and pays a higher fee, RBF for short. Only one of the two can enter the Bitcoin chain."],
  "retracting": ["Retracting", "Taking back an offer that the receiver has not accepted yet."],
  "revoking": ["Revoking", "Ending the acceptance of a custom token. It destroys the balance of that token on the account. An issuer who revokes their own custom token ends it."],
  "satoshi": ["Satoshi", "The smallest unit of bitcoin. 100'000'000 satoshis make one bitcoin."],
  "stablecoin": ["Stablecoin", "A custom token whose issuer promises to pay a fixed amount of money, such as one dollar, for each returned token."],
  "terms": ["Terms", "A file with the issuer's general terms and conditions. The file stays outside the BToken chain, which stores only a hash of it, so that anyone can check whether a file is the right one."],
  "twelve-words": ["Twelve words", "The secret key of a wallet, written as words. Whoever has them can spend everything in the wallet, and they restore it on a new device."],
  "wallet": ["Wallet", "The program part that keeps a user's keys. It has one or more addresses, shows what arrived there, and signs what the user sends."]
};

function showDefinition(link) {
  const [term, definition] = GLOSSARY[link.hash.slice(1)];
  const popover = document.getElementById("definition") ?? document.body.appendChild(document.createElement("div"));
  const heading = document.createElement("strong");

  popover.id = "definition";
  popover.popover = "auto";
  heading.textContent = term;
  popover.replaceChildren(heading, document.createElement("br"), definition);
  popover.showPopover();

  const place = link.getClientRects()[0];
  const left = Math.min(place.left, document.documentElement.clientWidth - popover.offsetWidth - 12);
  const isBelow = place.bottom + popover.offsetHeight + 12 < window.innerHeight;

  popover.style.left = `${Math.max(12, left)}px`;
  popover.style.top = `${isBelow ? place.bottom + 6 : Math.max(12, place.top - popover.offsetHeight - 6)}px`;
}

function writeGlossary(list) {
  for (const [id, [term, definition]] of Object.entries(GLOSSARY)) {
    const name = document.createElement("dt");
    const text = document.createElement("dd");

    name.id = id;
    name.textContent = term;
    text.textContent = definition;
    list.append(name, text);
  }

  document.getElementById(location.hash.slice(1))?.scrollIntoView();
}

document.addEventListener("click", event => {
  const link = event.target.closest("a.term");

  if (link && !event.ctrlKey && !event.metaKey && !event.shiftKey) {
    event.preventDefault();
    showDefinition(link);
  }
});
